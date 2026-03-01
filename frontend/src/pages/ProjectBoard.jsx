import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getProject, updateProjectBoardLocally } from '../features/projects/projectSlice';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { io } from 'socket.io-client';
import axios from 'axios';
import Spinner from '../components/Spinner';
import TaskCard from '../components/TaskCard';
import AddTaskForm from '../components/AddTaskForm';
import { toast } from 'react-toastify';
import {
    ArrowLeft,
    Plus,
    LayoutList,
    Columns3,
} from 'lucide-react';

const PRIORITY_COLORS = {
    High: 'bg-rose-100 text-rose-700 border-rose-200',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200',
    Low: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const COLUMN_STYLES = {
    todo: {
        accent: 'border-t-slate-400',
        badge: 'bg-slate-100 text-slate-700',
        icon: '📋',
    },
    inProgress: {
        accent: 'border-t-blue-500',
        badge: 'bg-blue-100 text-blue-700',
        icon: '🚀',
    },
    done: {
        accent: 'border-t-emerald-500',
        badge: 'bg-emerald-100 text-emerald-700',
        icon: '✅',
    },
};

function ProjectBoard() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const { project, isLoading } = useSelector((state) => state.projects);

    const [socket, setSocket] = useState(null);
    const [addingToColumn, setAddingToColumn] = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        dispatch(getProject(id));
    }, [user, id, dispatch, navigate]);

    // Socket.io setup
    useEffect(() => {
        const newSocket = io('http://localhost:5000');
        setSocket(newSocket);

        newSocket.on('connect', () => {
            newSocket.emit('joinProject', id);
        });

        newSocket.on('taskUpdated', () => {
            dispatch(getProject(id));
        });

        newSocket.on('boardUpdated', () => {
            dispatch(getProject(id));
        });

        return () => {
            newSocket.disconnect();
        };
    }, [id, dispatch]);

    const onDragEnd = useCallback(
        async (result) => {
            const { source, destination, draggableId } = result;

            if (!destination) return;
            if (
                source.droppableId === destination.droppableId &&
                source.index === destination.index
            )
                return;
            if (!project) return;

            // Clone columns for optimistic update
            const newColumns = project.columns.map((col) => ({
                ...col,
                taskIds: [...col.taskIds],
            }));

            const sourceColIndex = newColumns.findIndex(
                (c) => c.id === source.droppableId
            );
            const destColIndex = newColumns.findIndex(
                (c) => c.id === destination.droppableId
            );

            if (sourceColIndex === -1 || destColIndex === -1) return;

            // Remove from source
            const [movedTask] = newColumns[sourceColIndex].taskIds.splice(
                source.index,
                1
            );

            // Add to destination
            newColumns[destColIndex].taskIds.splice(destination.index, 0, movedTask);

            // Optimistic update
            dispatch(
                updateProjectBoardLocally({
                    ...project,
                    columns: newColumns,
                })
            );

            try {
                // Update task status on backend
                const token = user.token;
                const taskId =
                    typeof movedTask === 'object' ? movedTask._id : movedTask;

                await axios.put(
                    `http://localhost:5000/api/tasks/${taskId}`,
                    {
                        status: destination.droppableId,
                        projectId: project._id,
                        sourceColumnId: source.droppableId,
                        sourceIndex: source.index,
                        destColumnId: destination.droppableId,
                        destIndex: destination.index,
                    },
                    {
                        headers: { Authorization: `Bearer ${token}` },
                    }
                );

                // Emit real-time update to everyone else
                if (socket) {
                    socket.emit('taskMoved', {
                        projectId: project._id,
                    });
                }
            } catch (error) {
                toast.error('Failed to move task');
                dispatch(getProject(id)); // Revert on error
            }
        },
        [project, user, dispatch, id, socket]
    );

    const handleTaskCreated = () => {
        setAddingToColumn(null);
        dispatch(getProject(id));
    };

    if (isLoading || !project) {
        return <Spinner />;
    }

    return (
        <div>
            {/* Board Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/')}
                        className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <div className="flex items-center gap-2.5">
                            <Columns3 className="text-indigo-600" size={24} />
                            <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
                                {project.name}
                            </h1>
                        </div>
                        {project.description && (
                            <p className="text-slate-500 text-sm mt-1 ml-[2.1rem]">
                                {project.description}
                            </p>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <LayoutList size={16} />
                    {project.columns?.reduce(
                        (acc, col) => acc + (col.taskIds?.length || 0),
                        0
                    )}{' '}
                    tasks
                </div>
            </div>

            {/* Kanban Board */}
            <DragDropContext onDragEnd={onDragEnd}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {project.columns?.map((column) => {
                        const style = COLUMN_STYLES[column.id] || COLUMN_STYLES.todo;

                        return (
                            <div
                                key={column.id}
                                className={`bg-slate-100/80 rounded-xl border border-slate-200 flex flex-col min-h-[400px] border-t-4 ${style.accent}`}
                            >
                                {/* Column Header */}
                                <div className="px-4 py-4 flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <span className="text-lg">{style.icon}</span>
                                        <h3 className="font-bold text-slate-700">{column.title}</h3>
                                        <span
                                            className={`text-xs font-bold px-2 py-0.5 rounded-full ${style.badge}`}
                                        >
                                            {column.taskIds?.length || 0}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() =>
                                            setAddingToColumn(
                                                addingToColumn === column.id ? null : column.id
                                            )
                                        }
                                        className="p-1.5 rounded-lg hover:bg-white text-slate-400 hover:text-indigo-600 transition-colors shadow-sm hover:shadow"
                                    >
                                        <Plus size={18} />
                                    </button>
                                </div>

                                {/* Add Task Form */}
                                {addingToColumn === column.id && (
                                    <div className="px-4 pb-3">
                                        <AddTaskForm
                                            projectId={project._id}
                                            columnId={column.id}
                                            token={user.token}
                                            onTaskCreated={handleTaskCreated}
                                            onCancel={() => setAddingToColumn(null)}
                                        />
                                    </div>
                                )}

                                {/* Droppable Area */}
                                <Droppable droppableId={column.id}>
                                    {(provided, snapshot) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.droppableProps}
                                            className={`flex-1 px-3 pb-3 space-y-2.5 transition-colors rounded-b-xl ${snapshot.isDraggingOver
                                                    ? 'bg-indigo-50/60'
                                                    : ''
                                                }`}
                                        >
                                            {column.taskIds?.map((task, index) => {
                                                const taskObj =
                                                    typeof task === 'object' ? task : { _id: task };
                                                return (
                                                    <Draggable
                                                        key={taskObj._id}
                                                        draggableId={taskObj._id}
                                                        index={index}
                                                    >
                                                        {(provided, snapshot) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                                className={`transition-shadow ${snapshot.isDragging
                                                                        ? 'shadow-xl ring-2 ring-indigo-300'
                                                                        : ''
                                                                    }`}
                                                            >
                                                                <TaskCard
                                                                    task={taskObj}
                                                                    priorityColors={PRIORITY_COLORS}
                                                                />
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                );
                                            })}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                            </div>
                        );
                    })}
                </div>
            </DragDropContext>
        </div>
    );
}

export default ProjectBoard;
