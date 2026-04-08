"use client";
import React, { useState } from "react";

const orders = [
  { id: "00001", name: "Christine Brooks", address: "089 Kutch Green Apt. 448", date: "14 Feb 2026", type: "Electric", status: "Completed" },
  { id: "00002", name: "Rosie Pearson", address: "979 Immanuel Ferry Suite 526", date: "14 Feb 2026", type: "Book", status: "Processing" },
  { id: "00003", name: "Darrell Caldwell", address: "8587 Frida Ports", date: "14 Feb 2026", type: "Medical", status: "Rejected" },
  { id: "00004", name: "Gilbert Johnston", address: "768 Destiny Lake Suite 600", date: "14 Feb 2026", type: "Clothing", status: "Completed" },
  { id: "00005", name: "Alan Cain", address: "042 Mylene Throughway", date: "13 Feb 2026", type: "Electric", status: "Processing" },
  { id: "00006", name: "Alfred Murray", address: "543 Branson Moor", date: "13 Feb 2026", type: "Book", status: "Completed" },
  { id: "00007", name: "Maggie Sullivan", address: "New Scottieview", date: "12 Feb 2026", type: "Medical", status: "Processing" },
  { id: "00008", name: "Rosie Todd", address: "New Jon", date: "12 Feb 2026", type: "Clothing", status: "On Hold" },
  { id: "00009", name: "Dollie Hines", address: "124 City Apt. 8", date: "11 Feb 2026", type: "Electric", status: "Completed" },
];

const statusStyle: Record<string, string> = {
  Completed: "badge badge-delivered",
  Processing: "badge badge-pending",
  Rejected: "badge badge-rejected",
  "On Hold": "badge bg-blue-100 text-blue-600",
};

export default function OrderListsPage() {
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = orders.filter((o) => {
    const matchStatus = statusFilter === "All" || o.status === statusFilter;
    const matchType = typeFilter === "All" || o.type === typeFilter;
    const matchSearch = o.name.toLowerCase().includes(search.toLowerCase()) || o.id.includes(search);
    return matchStatus && matchType && matchSearch;
  });

  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Order Lists</h2>
      </div>
      <div className="bg-white rounded-[20px] shadow-sm p-6">
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#202224] opacity-60">
            <i className="fas fa-filter"></i>
            <span>Filter By</span>
          </div>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="bg-[#F5F6FA] border border-gray-200 rounded-lg text-[13px] font-semibold px-4 py-2.5 focus:outline-none cursor-pointer">
            <option value="All">Order Type</option>
            {["Electric", "Book", "Medical", "Clothing"].map((t) => <option key={t}>{t}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-[#F5F6FA] border border-gray-200 rounded-lg text-[13px] font-semibold px-4 py-2.5 focus:outline-none cursor-pointer">
            <option value="All">Order Status</option>
            {["Completed", "Processing", "Rejected", "On Hold"].map((s) => <option key={s}>{s}</option>)}
          </select>
          <div className="ml-auto relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input type="text" placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 pr-4 py-2.5 bg-[#F5F6FA] border border-gray-200 rounded-lg text-[13px] focus:outline-none focus:border-[#4880FF]" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="dashstack-table">
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>Address</th><th>Date</th><th>Type</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o, i) => (
                <tr key={i}>
                  <td className="text-[#4880FF] font-bold">#{o.id}</td>
                  <td>{o.name}</td>
                  <td className="opacity-60">{o.address}</td>
                  <td className="opacity-60">{o.date}</td>
                  <td>{o.type}</td>
                  <td><span className={statusStyle[o.status]}>{o.status}</span></td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-[#4880FF20] rounded-lg transition-colors"><i className="fas fa-eye text-[#4880FF] text-sm"></i></button>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-[#4AD99120] rounded-lg transition-colors"><i className="fas fa-pen text-[#4AD991] text-sm"></i></button>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-[#F93C6520] rounded-lg transition-colors"><i className="fas fa-trash text-[#F93C65] text-sm"></i></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center py-10 text-gray-400">No orders found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-6">
          <p className="text-[13px] text-gray-400 font-semibold">Showing {filtered.length} of {orders.length} orders</p>
          <div className="flex items-center gap-2">
            {[1, 2, 3, "...", 10].map((p, i) => (
              <button key={i} className={`w-8 h-8 rounded-lg text-[13px] font-bold transition-colors ${p === 1 ? "bg-[#4880FF] text-white" : "text-[#202224] opacity-60 hover:bg-[#F5F6FA]"}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
