"use client";
import React, { useState } from "react";

const folders = [
  { label: "Inbox", icon: "fas fa-inbox", count: 3 },
  { label: "Starred", icon: "fas fa-star", count: 0 },
  { label: "Sent", icon: "fas fa-paper-plane", count: 0 },
  { label: "Drafts", icon: "fas fa-file-lines", count: 2 },
  { label: "Spam", icon: "fas fa-triangle-exclamation", count: 0 },
  { label: "Trash", icon: "fas fa-trash", count: 0 },
];

const messages = [
  { from: "Marcus Bell", email: "marcus@example.com", subject: "Project Update - Q4 Goals", preview: "Hi, I wanted to share the latest updates on our Q4 project goals and what we need to achieve before the deadline.", time: "10:42 AM", read: false, avatar: "https://i.pravatar.cc/150?u=marcus" },
  { from: "Sarah Johnson", email: "sarah@example.com", subject: "Design Review Meeting", preview: "Let's schedule a design review meeting for next week. I think we have a lot to cover regarding the new dashboard design.", time: "9:15 AM", read: false, avatar: "https://i.pravatar.cc/150?u=sarah" },
  { from: "David Kim", email: "david@example.com", subject: "Invoice #1234 - Payment Confirmation", preview: "Your payment has been confirmed for invoice #1234. Thank you for your prompt payment.", time: "Yesterday", read: true, avatar: "https://i.pravatar.cc/150?u=david" },
  { from: "Emily Chen", email: "emily@example.com", subject: "New Feature Request", preview: "I have a feature request for the admin dashboard. Could we add a dark mode toggle?", time: "Yesterday", read: true, avatar: "https://i.pravatar.cc/150?u=emily" },
  { from: "Alex Turner", email: "alex@example.com", subject: "Weekly Report Summary", preview: "Please find attached the weekly report summary for the past week. The metrics look good overall.", time: "Mon", read: false, avatar: "https://i.pravatar.cc/150?u=alex" },
  { from: "Lisa Park", email: "lisa@example.com", subject: "Server Maintenance Notice", preview: "We will be performing scheduled server maintenance this weekend. Please save your work.", time: "Sun", read: true, avatar: "https://i.pravatar.cc/150?u=lisa" },
];

export default function InboxPage() {
  const [activeFolder, setActiveFolder] = useState("Inbox");
  const [selected, setSelected] = useState<number | null>(0);
  const msg = selected !== null ? messages[selected] : null;

  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Inbox</h2>
      </div>
      <div className="bg-white rounded-[20px] shadow-sm overflow-hidden flex h-[calc(100vh-220px)] min-h-[500px]">
        {/* Sidebar */}
        <div className="w-[220px] border-r border-gray-100 flex flex-col flex-shrink-0">
          <div className="p-5">
            <button className="w-full bg-[#4880FF] text-white py-3 rounded-xl font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-[#3b6fe0] transition-colors">
              <i className="fas fa-pen"></i> Compose
            </button>
          </div>
          <nav className="flex-1 px-3 flex flex-col gap-1">
            {folders.map((f) => (
              <button
                key={f.label}
                onClick={() => setActiveFolder(f.label)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-[13px] font-semibold transition-colors ${activeFolder === f.label ? "bg-[#4880FF] text-white" : "text-[#202224] opacity-70 hover:bg-[#F5F6FA] hover:opacity-100"}`}
              >
                <div className="flex items-center gap-3">
                  <i className={`${f.icon} w-4 text-center`}></i>
                  {f.label}
                </div>
                {f.count > 0 && (
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${activeFolder === f.label ? "bg-white text-[#4880FF]" : "bg-[#4880FF] text-white"}`}>{f.count}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Message List */}
        <div className="w-[300px] border-r border-gray-100 flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-[15px] font-bold text-[#202224]">{activeFolder}</h3>
            <p className="text-[12px] text-gray-400 mt-0.5">{messages.length} messages</p>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {messages.map((m, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={`w-full text-left p-4 border-b border-gray-50 hover:bg-[#F5F6FA] transition-colors ${selected === i ? "bg-[#F5F6FA] border-l-4 border-l-[#4880FF]" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <img src={m.avatar} alt={m.from} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className={`text-[13px] truncate ${!m.read ? "font-bold text-[#202224]" : "font-semibold text-[#202224] opacity-70"}`}>{m.from}</span>
                      <span className="text-[11px] text-gray-400 ml-2 flex-shrink-0">{m.time}</span>
                    </div>
                    <p className={`text-[12px] truncate ${!m.read ? "font-bold text-[#202224]" : "text-gray-400"}`}>{m.subject}</p>
                    <p className="text-[11px] text-gray-400 truncate mt-0.5">{m.preview}</p>
                  </div>
                  {!m.read && <div className="w-2 h-2 rounded-full bg-[#4880FF] flex-shrink-0 mt-1.5"></div>}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Message Detail */}
        <div className="flex-1 flex flex-col">
          {msg ? (
            <>
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-[18px] font-bold text-[#202224] mb-3">{msg.subject}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={msg.avatar} alt={msg.from} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="text-[14px] font-bold text-[#202224]">{msg.from}</p>
                      <p className="text-[12px] text-gray-400">{msg.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] text-gray-400">{msg.time}</span>
                    <button className="w-8 h-8 flex items-center justify-center hover:bg-[#F5F6FA] rounded-lg transition-colors">
                      <i className="fas fa-reply text-gray-400 text-sm"></i>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center hover:bg-[#F5F6FA] rounded-lg transition-colors">
                      <i className="fas fa-trash text-gray-400 text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                <p className="text-[14px] text-[#202224] opacity-70 leading-relaxed">{msg.preview}</p>
                <br />
                <p className="text-[14px] text-[#202224] opacity-70 leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </p>
                <br />
                <p className="text-[14px] text-[#202224] opacity-70">Best regards,<br />{msg.from}</p>
              </div>
              <div className="p-4 border-t border-gray-100">
                <div className="bg-[#F5F6FA] rounded-xl p-4 flex items-center gap-3">
                  <input type="text" placeholder="Reply..." className="flex-1 bg-transparent text-[13px] focus:outline-none text-[#202224]" />
                  <button className="bg-[#4880FF] text-white px-5 py-2 rounded-lg font-bold text-[13px] hover:bg-[#3b6fe0] transition-colors">Send</button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <i className="fas fa-envelope-open text-[48px] text-gray-200 mb-4"></i>
                <p className="text-gray-400 font-semibold">Select a message to read</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}