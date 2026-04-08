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
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Calender</h2>
      </div>
      <div className="bg-white rounded-[20px] shadow-sm p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[18px] font-bold text-[#202224]">{MONTHS[month]} {year}</h3>
          <div className="flex items-center gap-2">
            <button onClick={prevMonth} className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#F5F6FA] hover:bg-[#4880FF] hover:text-white transition-colors">
              <i className="fas fa-chevron-left text-[12px]"></i>
            </button>
            <button onClick={nextMonth} className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#F5F6FA] hover:bg-[#4880FF] hover:text-white transition-colors">
              <i className="fas fa-chevron-right text-[12px]"></i>
            </button>
          </div>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 mb-2">
          {DAYS.map((d) => (
            <div key={d} className="text-center text-[13px] font-bold text-[#202224] opacity-40 py-2">{d}</div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((cell, i) => {
            const key = `${year}-${month + 1}-${cell.day}`;
            const ev = cell.current ? events[key] : null;
            const isToday = cell.current && cell.day === today && month === now.getMonth() && year === now.getFullYear();

            return (
              <div key={i} className={`min-h-[80px] p-2 rounded-xl border transition-colors ${cell.current ? "border-transparent hover:border-[#4880FF20] hover:bg-[#F5F6FA]" : "border-transparent"}`}>
                <div className={`w-8 h-8 flex items-center justify-center rounded-full text-[13px] font-bold mb-1 ${isToday ? "bg-[#4880FF] text-white" : cell.current ? "text-[#202224]" : "text-gray-300"}`}>
                  {cell.day}
                </div>
                {ev && ev.map((e, j) => (
                  <div key={j} className="text-[10px] font-bold px-2 py-0.5 rounded-md mb-0.5 truncate text-white" style={{ backgroundColor: e.color }}>
                    {e.title}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
