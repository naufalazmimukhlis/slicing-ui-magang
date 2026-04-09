"use client";
import React, { useState } from "react";

type Task = { id: number; text: string; done: boolean; priority: "high" | "medium" | "low" };

const initialTasks: Task[] = [
  { id: 1, text: "Review Q4 project goals with the team", done: false, priority: "high" },
  { id: 2, text: "Update the product roadmap document", done: true, priority: "medium" },
  { id: 3, text: "Send weekly report to stakeholders", done: false, priority: "high" },
  { id: 4, text: "Schedule design review meeting", done: true, priority: "low" },
  { id: 5, text: "Fix critical bugs in the dashboard", done: false, priority: "high" },
  { id: 6, text: "Write unit tests for new features", done: false, priority: "medium" },
  { id: 7, text: "Update documentation for API endpoints", done: true, priority: "low" },
  { id: 8, text: "Conduct user interviews for UX research", done: false, priority: "medium" },
];

const priorityStyle = { 
  high: "badge badge-danger", 
  medium: "badge badge-warning", 
  low: "badge badge-success" 
};

export default function TodoPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");

  const toggle = (id: number) => setTasks((t) => t.map((x) => x.id === id ? { ...x, done: !x.done } : x));
  const remove = (id: number) => setTasks((t) => t.filter((x) => x.id !== id));
  const add = () => {
    if (!newTask.trim()) return;
    setTasks((t) => [...t, { id: Date.now(), text: newTask.trim(), done: false, priority }]);
    setNewTask("");
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="pb-10 animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="h1">To-Do List</h1>
        <div className="flex bg-white px-5 py-2 rounded-xl shadow-sm border border-[#E0E0E0]">
            <span className="caption font-black">{doneCount} of {tasks.length} Tasks Completed</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Task List */}
        <div className="lg:col-span-2 card p-8 h-fit">
          <div className="flex flex-col gap-4">
            {tasks.map((task) => (
              <div key={task.id} className={`flex items-center gap-5 p-5 rounded-xl border-2 transition-all duration-200 ${task.done ? "border-transparent bg-gray-50/50" : "border-gray-50 hover:border-[#4880FF20] hover:shadow-md"}`}>
                <button 
                  onClick={() => toggle(task.id)} 
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${task.done ? "bg-[#00B69B] text-white shadow-lg shadow-emerald-500/20" : "bg-white border-2 border-gray-100 hover:border-[#4880FF] text-transparent"}`}
                >
                  <i className="fas fa-check text-[14px]"></i>
                </button>
                <div className="flex-1">
                    <span className={`text-[15px] font-bold block transition-all ${task.done ? "line-through text-gray-300" : "text-[#202224]"}`}>
                    {task.text}
                    </span>
                    <span className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-1 block">Due: Tomorrow</span>
                </div>
                <div className="flex items-center gap-6">
                    <span className={priorityStyle[task.priority]}>
                    {task.priority}
                    </span>
                    <button onClick={() => remove(task.id)} className="w-9 h-9 flex items-center justify-center bg-gray-50 hover:bg-red-50 hover:text-red-500 rounded-lg text-gray-300 transition-all">
                    <i className="fas fa-trash-alt text-sm"></i>
                    </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-8">
            <div className="card p-8 bg-white border border-[#E0E0E0]">
                <h3 className="h3 mb-6">Add New Task</h3>
                <div className="space-y-5">
                    <div>
                        <textarea
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                            placeholder="Type task details..."
                            rows={4}
                            className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl p-4 text-[14px] font-bold resize-none focus:outline-none focus:border-[#4880FF] transition-all"
                        />
                    </div>
                    <div>
                        <p className="caption mb-2 font-black uppercase tracking-widest text-gray-400">Set Priority</p>
                        <div className="flex gap-2">
                            {(["high", "medium", "low"] as const).map((p) => (
                            <button
                                key={p}
                                onClick={() => setPriority(p)}
                                className={`flex-1 py-3 rounded-xl text-[12px] font-black uppercase tracking-widest transition-all ${priority === p ? priorityStyle[p] + " shadow-lg" : "bg-[#F5F6FA] text-gray-400 hover:bg-gray-100"}`}
                            >
                                {p}
                            </button>
                            ))}
                        </div>
                    </div>
                    <button onClick={add} className="btn btn-primary w-full h-[52px] shadow-lg shadow-blue-500/20">
                        <i className="fas fa-plus mr-3"></i> Add Task
                    </button>
                </div>
            </div>

            {/* Task Stats Card */}
            <div className="card p-8 bg-[#4880FF] text-white">
                <h3 className="h3 text-white mb-6">Overall Progress</h3>
                <div className="relative h-2.5 w-full bg-white/20 rounded-full mb-8 overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-white rounded-full transition-all duration-1000" style={{ width: `${(doneCount / tasks.length) * 100}%` }}></div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <p className="text-[28px] font-bold leading-none">{doneCount}</p>
                        <p className="text-[12px] font-bold uppercase opacity-60 mt-1">Done</p>
                    </div>
                    <div>
                        <p className="text-[28px] font-bold leading-none">{tasks.length - doneCount}</p>
                        <p className="text-[12px] font-bold uppercase opacity-60 mt-1">Pending</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
