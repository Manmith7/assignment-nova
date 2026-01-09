const Task = ({ task, onAction }: any) => {
  const priorityColors = {
    High: "bg-rose-100 text-rose-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className={`rounded-md px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${priorityColors[task.priority as keyof typeof priorityColors]}`}>
            {task.priority}
          </span>
        </div>
        <h3 className="mb-2 text-lg font-bold text-slate-800">{task.title}</h3>
        <p className="mb-6 text-sm leading-relaxed text-slate-500 line-clamp-3">
          {task.description || "No description provided."}
        </p>
      </div>

      <button
        onClick={onAction}
        className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-bold text-white transition-all hover:bg-indigo-600"
      >
        Complete Task
      </button>
    </div>
  );
};

export default Task;