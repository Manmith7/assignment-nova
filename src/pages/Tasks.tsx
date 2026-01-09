import { useState } from "react";
import Task from "../ui/TaskCard";

type Priority = "Low" | "Medium" | "High";

type TaskType = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
};

const Tasks = () => {
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [taskAdder, setTaskAdder] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Low");

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title, description, completed: false, priority },
    ]);

    setTitle("");
    setDescription("");
    setPriority("Low");
    setTaskAdder(false);
  };

  const toggleComplete = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeTasks = filteredTasks.filter(t => !t.completed);
  const completedTasks = filteredTasks.filter(t => t.completed);
  const completionRate = tasks.length > 0 ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 lg:p-12 font-sans text-slate-900">
      <div className="mx-auto max-w-6xl">
        
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Workspace</h1>
            <div className="mt-4 flex items-center gap-4">
               <div className="h-2 w-48 rounded-full bg-slate-200">
                  <div className="h-2 rounded-full bg-indigo-600 transition-all duration-500" style={{ width: `${completionRate}%` }} />
               </div>
               <span className="text-sm font-medium text-slate-500">{completionRate}% Done</span>
            </div>
          </div>
          <button
            onClick={() => setTaskAdder(true)}
            className="h-fit rounded-xl bg-indigo-600 px-8 py-3.5 font-bold text-white shadow-xl shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-95"
          >
            + New Task
          </button>
        </div>

        <div className="mb-8">
          <input 
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white px-5 py-3 outline-none ring-indigo-500/20 focus:ring-4"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-slate-400">Open Tasks</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {activeTasks.map((task) => (
                <Task key={task.id} task={task} onAction={() => toggleComplete(task.id)} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-widest text-slate-400">Completed</h2>
            <div className="flex flex-col gap-3">
              {completedTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between rounded-xl bg-white p-4 border border-slate-100 shadow-sm opacity-60">
                  <span className="truncate text-sm font-medium line-through text-slate-500">{task.title}</span>
                  <button onClick={() => deleteTask(task.id)} className="text-slate-400 hover:text-rose-500 text-xs font-bold">REMOVE</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {taskAdder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
            <h2 className="mb-6 text-2xl font-bold">New Task</h2>
            <form onSubmit={handleAddTask} className="space-y-5">
              <input
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What is the task?"
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-indigo-500"
              />
              
              <div className="flex gap-2">
                {(['Low', 'Medium', 'High'] as Priority[]).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setPriority(level)}
                    className={`flex-1 rounded-lg py-2 text-xs font-bold transition-all ${
                      priority === level 
                      ? 'bg-slate-900 text-white' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add notes..."
                rows={3}
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-indigo-500"
              />

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setTaskAdder(false)} className="flex-1 font-bold text-slate-400">Cancel</button>
                <button type="submit" className="flex-[2] rounded-xl bg-indigo-600 py-4 font-bold text-white shadow-lg shadow-indigo-100">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;