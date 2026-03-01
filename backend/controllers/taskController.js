import Task from '../models/Task.js';
import Project from '../models/Project.js';

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res) => {
    const { title, description, projectId, columnId, priority } = req.body;

    try {
        // 1. Create the task
        const task = await Task.create({
            title,
            description,
            project: projectId,
            priority: priority || 'Medium',
            status: columnId || 'todo',
        });

        // 2. Add task to specific column in project
        const project = await Project.findById(projectId);

        if (project) {
            const colIndex = project.columns.findIndex(c => c.id === (columnId || 'todo'));
            if (colIndex !== -1) {
                project.columns[colIndex].taskIds.push(task._id);
                await project.save();
            }
            res.status(201).json(task);
        } else {
            res.status(404).json({ message: 'Project not found for this task' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update task (used mostly for drag and drop column changes)
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        // Handle column move (drag-and-drop)
        const { sourceColumnId, destColumnId, sourceIndex, destIndex, projectId } = req.body;

        if (sourceColumnId && destColumnId && projectId) {
            const project = await Project.findById(projectId);
            if (!project) {
                return res.status(404).json({ message: 'Project not found' });
            }

            const sourceCol = project.columns.find(c => c.id === sourceColumnId);
            const destCol = project.columns.find(c => c.id === destColumnId);

            if (sourceCol && destCol) {
                // Remove task from source column
                sourceCol.taskIds = sourceCol.taskIds.filter(
                    (tid) => tid.toString() !== task._id.toString()
                );

                // Insert task at destIndex in dest column
                destCol.taskIds.splice(destIndex, 0, task._id);

                await project.save();
            }
        }

        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.status = req.body.status || task.status;
        task.priority = req.body.priority || task.priority;

        const updatedTask = await task.save();

        // Emit socket event if io is available on req
        if (req.io) {
            req.io.to(task.project.toString()).emit('taskUpdated', updatedTask);
        }

        res.json(updatedTask);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
