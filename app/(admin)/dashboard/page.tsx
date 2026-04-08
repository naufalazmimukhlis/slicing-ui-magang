"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { month: "5k", value: 40 }, { month: "10k", value: 55 }, { month: "15k", value: 48 },
  { month: "20k", value: 80 }, { month: "25k", value: 65 }, { month: "30k", value: 72 },
  { month: "35k", value: 90 }, { month: "40k", value: 75 }, { month: "45k", value: 85 },
  { month: "50k", value: 78 }, { month: "55k", value: 95 }, { month: "60k", value: 88 },
];

const stats = [
  { label: "Total User", value: "40,689", color: "#8280FF", bg: "#8280FF20", trend: "8.5%", isUp: true, desc: "Up from yesterday", icon: "fas fa-users" },
  { label: "Total Order", value: "10,293", color: "#FEC53D", bg: "#FEC53D20", trend: "1.3%", isUp: true, desc: "Up from past week", icon: "fas fa-clipboard-list" },
  { label: "Total Sales", value: "$89,000", color: "#4AD991", bg: "#4AD99120", trend: "4.3%", isUp: false, desc: "Down from yesterday", icon: "fas fa-chart-line" },
  { label: "Total Pending", value: "2,040", color: "#FF9066", bg: "#FF906620", trend: "1.8%", isUp: true, desc: "Up from yesterday", icon: "fas fa-clock" },
];

const deals = [
  { name: "Apple Watch", location: "6096 Marjolaine Landing", date: "12.09.2026 - 12:53 PM", piece: 423, amount: "$34,295", status: "Delivered" },
  { name: "MacBook Pro", location: "4517 Washington Ave", date: "11.09.2026 - 08:22 AM", piece: 117, amount: "$12,490", status: "Pending" },
  { name: "iPhone 13", location: "3891 Ranchview Dr.", date: "10.09.2026 - 10:45 AM", piece: 294, amount: "$28,910", status: "Delivered" },
  { name: "AirPods Pro", location: "8502 Preston Rd. Inglewood", date: "09.09.2026 - 03:14 PM", piece: 52, amount: "$4,820", status: "Rejected" },
  { name: "iPad Air", location: "2464 Royal Ln. Mesa", date: "08.09.2026 - 11:30 AM", piece: 178, amount: "$15,600", status: "Pending" },
];

const statusClass: Record<string, string> = {
  Delivered: "badge badge-delivered",
  Pending: "badge badge-pending",
  Rejected: "badge badge-rejected",
};

export default function DashboardPage() {
  return (
    <div className="pb-10">
      <div className="mb-8">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Dashboard</h2>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[20px] shadow-sm flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[14px] font-semibold text-[#202224] opacity-60">{stat.label}</p>
                <h3 className="text-[26px] font-bold mt-2 text-[#202224]">{stat.value}</h3>
              </div>
              <div
                className="w-12 h-12 rounded-[14px] flex items-center justify-center"
                style={{ backgroundColor: stat.bg, color: stat.color }}
              >
                <i className={`${stat.icon} text-[20px]`}></i>
              </div>
            </div>
            <div className="flex items-center text-[13px] font-bold gap-2">
              <span className={`flex items-center gap-1 ${stat.isUp ? "text-[#00B69B]" : "text-[#F93C65]"}`}>
                <i className={`fas ${stat.isUp ? "fa-arrow-trend-up" : "fa-arrow-trend-down"} text-[12px]`}></i>
                {stat.trend}
              </span>
              <span className="text-[#202224] opacity-60 font-semibold">{stat.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Sales Chart + Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-[20px] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[18px] font-bold text-[#202224]">Sales Details</h3>
            <select className="bg-[#F5F6FA] border-none rounded-lg text-[13px] font-bold px-4 py-2 focus:outline-none cursor-pointer">
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={salesData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F4F9" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "13px" }}
                formatter={(v) => [`${v}%`, "Sales"]}
              />
              <Line type="monotone" dataKey="value" stroke="#4880FF" strokeWidth={3} dot={{ r: 5, fill: "#4880FF", strokeWidth: 2, stroke: "white" }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Overview */}
        <div className="bg-white p-6 rounded-[20px] shadow-sm flex flex-col gap-5">
          <h3 className="text-[18px] font-bold text-[#202224]">Overview</h3>
          {[
            { label: "Customers", value: "3,781", pct: 72, color: "#4880FF" },
            { label: "Orders", value: "1,219", pct: 54, color: "#FF9066" },
            { label: "Revenue", value: "$695.00", pct: 60, color: "#4AD991" },
            { label: "Growth", value: "30.00%", pct: 30, color: "#FEC53D" },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[13px] font-bold text-[#202224] opacity-70">{item.label}</span>
                <span className="text-[13px] font-bold text-[#202224]">{item.value}</span>
              </div>
              <div className="w-full bg-[#F5F6FA] rounded-full h-2">
                <div className="h-2 rounded-full transition-all" style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deals Details Table */}
      <div className="bg-white rounded-[20px] shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[18px] font-bold text-[#202224]">Deals Details</h3>
          <select className="bg-[#F5F6FA] border-none rounded-lg text-[13px] font-bold px-4 py-2 focus:outline-none cursor-pointer">
            <option>October</option>
            <option>November</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="dashstack-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Location</th>
                <th>Date - Time</th>
                <th>Piece</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((d, i) => (
                <tr key={i}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-[10px] bg-[#F5F6FA] flex items-center justify-center flex-shrink-0">
                        <i className="fas fa-box text-[#4880FF] text-sm"></i>
                      </div>
                      {d.name}
                    </div>
                  </td>
                  <td className="text-[#202224] opacity-60">{d.location}</td>
                  <td className="text-[#202224] opacity-60">{d.date}</td>
                  <td>{d.piece}</td>
                  <td className="font-bold">{d.amount}</td>
                  <td>
                    <span className={statusClass[d.status]}>{d.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
