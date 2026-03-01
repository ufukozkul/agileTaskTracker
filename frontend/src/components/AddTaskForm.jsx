import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { X } from 'lucide-react';

function AddTaskForm({ projectId, columnId, token, onTaskCreated, onCancel }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) {
            toast.error('Task title required');
            return;
        }

        setSubmitting(true);
        try {
            await axios.post(
                'http://localhost:5000/api/tasks',
                {
                    title,
                    description,
                    projectId,
                    columnId,
                    priority,
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            toast.success('Task added!');
            setTitle('');
            setDescription('');
            onTaskCreated();
        } catch (err) {
            toast.error('Failed to create task');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={onSubmit}
            className="bg-white rounded-lg p-4 border border-indigo-200 shadow-md space-y-3"
        >
            <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-slate-700">New Task</span>
                <button
                    type="button"
                    onClick={onCancel}
                    className="p-1 rounded hover:bg-slate-100 text-slate-400"
                >
                    <X size={16} />
                </button>
            </div>
            <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm bg-slate-50 focus:bg-white text-slate-900"
                autoFocus
            />
            <textarea
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm resize-none bg-slate-50 focus:bg-white text-slate-900"
                rows={2}
            />
            <div className="flex gap-2">
                {['Low', 'Medium', 'High'].map((p) => (
                    <button
                        type="button"
                        key={p}
                        onClick={() => setPriority(p)}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold border transition-all ${priority === p
                                ? p === 'High'
                                    ? 'bg-rose-100 text-rose-700 border-rose-300 ring-1 ring-rose-200'
                                    : p === 'Medium'
                                        ? 'bg-amber-100 text-amber-700 border-amber-300 ring-1 ring-amber-200'
                                        : 'bg-emerald-100 text-emerald-700 border-emerald-300 ring-1 ring-emerald-200'
                                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        {p}
                    </button>
                ))}
            </div>
            <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 bg-indigo-600 text-white rounded-md text-sm font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 shadow-sm"
            >
                {submitting ? 'Adding...' : 'Add Task'}
            </button>
        </form>
    );
}

export default AddTaskForm;
