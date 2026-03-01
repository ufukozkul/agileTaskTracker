import { GripVertical, Flag } from 'lucide-react';

function TaskCard({ task, priorityColors }) {
    if (!task || !task.title) {
        return (
            <div className="bg-white rounded-lg p-3 border border-slate-200 shadow-sm">
                <span className="text-xs text-slate-400 italic">Loading...</span>
            </div>
        );
    }

    const prioClass =
        priorityColors[task.priority] || priorityColors['Medium'];

    return (
        <div className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all group cursor-grab active:cursor-grabbing">
            <div className="flex items-start gap-2">
                <GripVertical
                    size={16}
                    className="text-slate-300 group-hover:text-slate-500 mt-0.5 flex-shrink-0 transition-colors"
                />
                <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-slate-800 text-sm leading-snug">
                        {task.title}
                    </h4>
                    {task.description && (
                        <p className="text-slate-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                            {task.description}
                        </p>
                    )}
                    <div className="flex items-center justify-between mt-3">
                        <span
                            className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border ${prioClass}`}
                        >
                            <Flag size={10} />
                            {task.priority}
                        </span>
                        {task.createdAt && (
                            <span className="text-[11px] text-slate-400">
                                {new Date(task.createdAt).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                })}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;
