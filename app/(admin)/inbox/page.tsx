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
    <div className="pb-10 animate-fade-in h-[calc(100vh-140px)]">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="h1">Inbox</h1>
        <div className="flex gap-3">
            <button className="btn btn-primary px-8">
               <i className="fas fa-plus mr-2 text-[12px]"></i> Compose
            </button>
        </div>
      </div>

      <div className="card p-0 flex h-full shadow-lg border border-[#E0E0E0] overflow-hidden">
        {/* Inbox Internal Sidebar */}
        <div className="w-[240px] border-r border-[#E0E0E0] flex flex-col bg-white">
          <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
            {folders.map((f) => (
              <button
                key={f.label}
                onClick={() => setActiveFolder(f.label)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-[14px] font-bold transition-all duration-200 ${activeFolder === f.label ? "bg-[#4880FF] text-white" : "text-[#202224] opacity-70 hover:bg-gray-50"}`}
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
        <div className="w-[340px] border-r border-[#E0E0E0] flex flex-col bg-white">
          <div className="px-6 py-5 border-b border-[#E0E0E0] flex items-center justify-between">
            <div>
                <h3 className="h3 italic text-[14px]">{activeFolder}</h3>
                <p className="caption">{messages.length} messages</p>
            </div>
            <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <i className="fas fa-ellipsis-v"></i>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {messages.map((m, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={`w-full text-left p-6 border-b border-gray-50 hover:bg-gray-50 transition-all ${selected === i ? "bg-gray-50 border-l-4 border-l-[#4880FF]" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <img src={m.avatar} alt={m.from} className="w-10 h-10 rounded-full object-cover flex-shrink-0 bg-gray-100" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[14px] truncate ${!m.read ? "font-bold text-[#202224]" : "font-semibold text-gray-500"}`}>{m.from}</span>
                      <span className="text-[11px] text-gray-400 ml-2">{m.time}</span>
                    </div>
                    <p className={`text-[13px] truncate mb-0.5 ${!m.read ? "font-bold text-[#202224]" : "text-gray-400"}`}>{m.subject}</p>
                    <p className="text-[12px] text-gray-400 truncate opacity-80">{m.preview}</p>
                  </div>
                  {!m.read && <div className="w-2 h-2 rounded-full bg-[#4880FF] flex-shrink-0 mt-2"></div>}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Message Detail */}
        <div className="flex-1 flex flex-col bg-white">
          {msg ? (
            <>
              <div className="p-8 border-b border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-[22px] font-bold text-[#202224] tracking-tight">{msg.subject}</h2>
                    <div className="flex items-center gap-3">
                        <button className="w-9 h-9 flex items-center justify-center bg-gray-50 hover:bg-gray-100 rounded-lg text-gray-400 transition-all">
                            <i className="fas fa-trash-alt text-sm"></i>
                        </button>
                        <button className="w-9 h-9 flex items-center justify-center bg-gray-50 hover:bg-gray-100 rounded-lg text-gray-400 transition-all">
                            <i className="fas fa-archive text-sm"></i>
                        </button>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                  {/* Sender Info */}
                  <div className="flex items-center gap-4">
                    <img src={msg.avatar} alt={msg.from} className="w-12 h-12 rounded-full object-cover border border-gray-100" />
                    <div>
                      <p className="text-[15px] font-bold text-[#202224]">{msg.from}</p>
                      <p className="text-[13px] text-gray-400 font-semibold">{msg.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="caption text-gray-400">{msg.time}</span>
                    <button className="btn btn-secondary h-9 px-4 text-[12px] flex items-center gap-2">
                      <i className="fas fa-reply"></i> Reply
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
                <article className="prose prose-sm max-w-none text-[#202224] opacity-80 space-y-6">
                    <p className="text-[15px] leading-relaxed font-semibold">{msg.preview}</p>
                    <p className="text-[15px] leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam nec enim scelerisque, porttitor magna quis, vulputate ex. Etiam facilisis sodales nibh sit amet scelerisque. 
                    </p>
                    <p className="text-[15px] leading-relaxed">
                        Best regards,<br />
                        <span className="font-bold text-[#202224]">{msg.from}</span>
                    </p>
                </article>
              </div>
              <div className="p-6 border-t border-[#E0E0E0] bg-gray-50/50">
                <div className="bg-white border border-[#E0E0E0] rounded-xl p-4 flex items-center gap-4 shadow-sm focus-within:border-[#4880FF] transition-all">
                  <input type="text" placeholder="Write your reply here..." className="flex-1 bg-transparent text-[14px] font-semibold focus:outline-none text-[#202224]" />
                  <button className="btn btn-primary h-10 px-6 text-[13px]">Send Message</button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <i className="far fa-envelope-open text-[32px] text-gray-200"></i>
                </div>
                <h3 className="h3">No Message Selected</h3>
                <p className="body-m mt-2">Choose an email from the list to view its contents.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}