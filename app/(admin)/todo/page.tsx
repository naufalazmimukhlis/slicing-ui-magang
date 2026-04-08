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

const priorityStyle = { high: "bg-[#F93C6520] text-[#F93C65]", medium: "bg-[#FEC53D20] text-[#E5A400]", low: "bg-[#4AD99120] text-[#4AD991]" };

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

  const done = tasks.filter((t) => t.done).length;

  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">To-Do</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task List */}
        <div className="lg:col-span-2 bg-white rounded-[20px] shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[18px] font-bold text-[#202224]">To-Do List</h3>
            <span className="text-[13px] text-gray-400 font-semibold">{done}/{tasks.length} completed</span>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="w-full bg-[#F5F6FA] rounded-full h-2">
              <div className="h-2 bg-[#4880FF] rounded-full transition-all" style={{ width: `${(done / tasks.length) * 100}%` }} />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {tasks.map((task) => (
              <div key={task.id} className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${task.done ? "border-gray-100 bg-[#F5F6FA]" : "border-gray-100 hover:border-[#4880FF40]"}`}>
                <button onClick={() => toggle(task.id)} className={`todo-check flex-shrink-0 ${task.done ? "checked" : ""}`}>
                  {task.done && <i className="fas fa-check text-white text-[10px]"></i>}
                </button>
                <span className={`flex-1 text-[14px] font-semibold transition-all ${task.done ? "line-through text-gray-400" : "text-[#202224]"}`}>
                  {task.text}
                </span>
                <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${priorityStyle[task.priority]}`}>
                  {task.priority}
                </span>
                <button onClick={() => remove(task.id)} className="w-7 h-7 flex items-center justify-center hover:bg-[#F93C6520] rounded-lg transition-colors">
                  <i className="fas fa-trash text-[#F93C65] text-[12px]"></i>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Add Task */}
        <div className="bg-white rounded-[20px] shadow-sm p-6">
          <h3 className="text-[18px] font-bold text-[#202224] mb-6">Add New Task</h3>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-[13px] font-bold text-[#202224] opacity-60 mb-2 block">Task Name</label>
              <textarea
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Enter task description..."
                rows={4}
                className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl p-3 text-[13px] resize-none focus:outline-none focus:border-[#4880FF]"
              />
            </div>
            <div>
              <label className="text-[13px] font-bold text-[#202224] opacity-60 mb-2 block">Priority</label>
              <div className="flex gap-2">
                {(["high", "medium", "low"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className={`flex-1 py-2 rounded-xl text-[12px] font-bold capitalize transition-colors ${priority === p ? priorityStyle[p] : "bg-[#F5F6FA] text-gray-400"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <button onClick={add} className="w-full bg-[#4880FF] text-white py-3 rounded-xl font-bold text-[14px] hover:bg-[#3b6fe0] transition-colors mt-2">
              <i className="fas fa-plus mr-2"></i>Add Task
            </button>
          </div>

          {/* Stats */}
          <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Total", value: tasks.length, color: "#4880FF" },
              { label: "Done", value: done, color: "#4AD991" },
              { label: "Pending", value: tasks.length - done, color: "#F93C65" },
            ].map((s, i) => (
              <div key={i} className="bg-[#F5F6FA] rounded-xl py-3">
                <div className="text-[20px] font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-[11px] font-semibold text-gray-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
