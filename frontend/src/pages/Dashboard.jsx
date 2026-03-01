import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getProjects, createProject, reset } from '../features/projects/projectSlice';
import Spinner from '../components/Spinner';
import { toast } from 'react-toastify';
import { FolderKanban, Plus, Clock, ArrowRight, X, LayoutDashboard } from 'lucide-react';

function Dashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const { projects, isLoading, isError, message } = useSelector(
        (state) => state.projects
    );

    const [showModal, setShowModal] = useState(false);
    const [projectName, setProjectName] = useState('');
    const [projectDesc, setProjectDesc] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        dispatch(getProjects());

        return () => {
            dispatch(reset());
        };
    }, [user, navigate, dispatch]);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
    }, [isError, message]);

    const onSubmitProject = (e) => {
        e.preventDefault();
        if (!projectName.trim()) {
            toast.error('Project name is required');
            return;
        }
        dispatch(createProject({ name: projectName, description: projectDesc }));
        setProjectName('');
        setProjectDesc('');
        setShowModal(false);
        toast.success('Project created!');
    };

    if (isLoading) {
        return <Spinner />;
    }

    return (
        <div>
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <LayoutDashboard className="text-indigo-600" size={28} />
                        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                            My Projects
                        </h1>
                    </div>
                    <p className="text-slate-500 font-medium ml-[2.6rem]">
                        Manage and track your Agile workflows
                    </p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg shadow-md shadow-indigo-200 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all font-semibold text-sm"
                >
                    <Plus size={18} /> New Project
                </button>
            </div>

            {/* Projects Grid */}
            {projects.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Link
                            to={`/project/${project._id}`}
                            key={project._id}
                            className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 overflow-hidden"
                        >
                            <div className="h-2 bg-gradient-to-r from-indigo-500 to-violet-500" />
                            <div className="p-6">
                                <div className="flex items-start gap-3">
                                    <div className="bg-indigo-50 text-indigo-600 p-2.5 rounded-lg shadow-sm flex-shrink-0">
                                        <FolderKanban size={22} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-700 transition-colors truncate">
                                            {project.name}
                                        </h3>
                                        <p className="text-slate-500 text-sm mt-1 line-clamp-2">
                                            {project.description || 'No description'}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                                        <Clock size={14} />
                                        <span>
                                            {new Date(project.createdAt).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                            })}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-sm text-indigo-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                        Open <ArrowRight size={14} />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-24">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-50 text-indigo-400 mb-6">
                        <FolderKanban size={36} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">No projects yet</h3>
                    <p className="text-slate-500 max-w-sm mx-auto">
                        Create your first project to start managing tasks with beautiful Kanban boards.
                    </p>
                    <button
                        onClick={() => setShowModal(true)}
                        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all font-semibold text-sm"
                    >
                        <Plus size={18} /> Create First Project
                    </button>
                </div>
            )}

            {/* Create Project Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 relative animate-in"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-100">
                            <h2 className="text-xl font-bold text-slate-800">New Project</h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={onSubmitProject} className="p-6 space-y-5">
                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700">Project Name</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm bg-slate-50 focus:bg-white text-slate-900"
                                    placeholder="e.g., Website Redesign"
                                    value={projectName}
                                    onChange={(e) => setProjectName(e.target.value)}
                                    autoFocus
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-semibold text-slate-700">Description <span className="text-slate-400 font-normal">(optional)</span></label>
                                <textarea
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm resize-none bg-slate-50 focus:bg-white text-slate-900"
                                    rows={3}
                                    placeholder="What is this project about?"
                                    value={projectDesc}
                                    onChange={(e) => setProjectDesc(e.target.value)}
                                />
                            </div>
                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2.5 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-all text-sm font-bold"
                                >
                                    Create Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;
