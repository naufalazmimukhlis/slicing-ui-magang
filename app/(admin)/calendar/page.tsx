"use client";
import React, { useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const events: Record<string, { title: string; color: string }[]> = {
  "2026-4-8": [{ title: "Team Meeting", color: "#4880FF" }],
  "2026-4-12": [{ title: "Product Launch", color: "#4AD991" }],
  "2026-4-15": [{ title: "Client Call", color: "#FF9066" }],
  "2026-4-20": [{ title: "Design Review", color: "#8280FF" }],
  "2026-4-25": [{ title: "Sprint Planning", color: "#FEC53D" }],
  "2026-4-28": [{ title: "Quarter Review", color: "#F93C65" }],
};

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDay(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const today = now.getDate();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDay(year, month);
  const prevMonthDays = getDaysInMonth(year, month - 1);

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };

  const cells: { day: number; current: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) cells.push({ day: prevMonthDays - i, current: false });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ day: d, current: true });
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) cells.push({ day: d, current: false });

  return (
    <div className="pb-10 animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="h1">Calendar</h1>
        <button className="btn btn-primary px-8">
            <i className="fas fa-plus mr-2 text-[12px]"></i> Create New Event
        </button>
      </div>

      <div className="card shadow-lg border border-[#E0E0E0] p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-[22px] font-bold text-[#202224] tracking-tight">{MONTHS[month]} {year}</h2>
          <div className="flex items-center gap-3">
            <button onClick={prevMonth} className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#F5F6FA] hover:bg-[#4880FF] hover:text-white transition-all shadow-sm">
              <i className="fas fa-chevron-left text-[12px]"></i>
            </button>
            <button onClick={nextMonth} className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#F5F6FA] hover:bg-[#4880FF] hover:text-white transition-all shadow-sm">
              <i className="fas fa-chevron-right text-[12px]"></i>
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 border-l border-t border-[#F1F4F9]">
          {/* Day Headers */}
          {DAYS.map((d) => (
            <div key={d} className="text-center py-4 bg-[#F5F6FA] border-r border-b border-[#F1F4F9]">
              <span className="text-[12px] font-black text-[#202224] opacity-40 uppercase tracking-widest">{d}</span>
            </div>
          ))}

          {/* Cells */}
          {cells.map((cell, i) => {
            const key = `${year}-${month + 1}-${cell.day}`;
            const ev = cell.current ? events[key] : null;
            const isToday = cell.current && cell.day === today && month === now.getMonth() && year === now.getFullYear();

            return (
              <div key={i} className={`min-h-[140px] p-3 border-r border-b border-[#F1F4F9] transition-all hover:bg-gray-50 group ${cell.current ? "" : "bg-gray-50/30"}`}>
                <div className="flex justify-between items-start mb-2">
                    <span className={`w-8 h-8 flex items-center justify-center rounded-lg text-[14px] font-bold transition-all ${isToday ? "bg-[#4880FF] text-white shadow-lg shadow-blue-500/20" : cell.current ? "text-[#202224]" : "text-gray-300"}`}>
                    {cell.day}
                    </span>
                    {cell.current && (
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 rounded flex items-center justify-center text-gray-400 hover:text-[#4880FF]">
                            <i className="fas fa-plus text-[10px]"></i>
                        </button>
                    )}
                </div>
                <div className="flex flex-col gap-1.5">
                    {ev && ev.map((e, j) => (
                        <div key={j} className="text-[11px] font-bold px-3 py-1.5 rounded-lg truncate shadow-sm text-white" style={{ backgroundColor: e.color }}>
                            {e.title}
                        </div>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
