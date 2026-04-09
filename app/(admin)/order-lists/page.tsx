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
  Completed: "badge badge-success",
  Processing: "badge badge-warning",
  Rejected: "badge badge-danger",
  "On Hold": "badge badge-info",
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
    <div className="pb-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="h1">Order Lists</h1>
      </div>

      <div className="card">
        {/* Filters Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 bg-[#F5F6FA] px-4 py-2.5 rounded-xl border border-dash-border">
                <i className="fas fa-filter text-gray-400 text-sm"></i>
                <span className="text-[14px] font-bold text-[#202224]">Filter By</span>
            </div>
            <select 
              value={typeFilter} 
              onChange={(e) => setTypeFilter(e.target.value)} 
              className="bg-white border border-dash-border rounded-xl text-[14px] font-bold px-5 py-2.5 focus:outline-none focus:border-[#4880FF] transition-all cursor-pointer"
            >
              <option value="All">All Types</option>
              {["Electric", "Book", "Medical", "Clothing"].map((t) => <option key={t}>{t}</option>)}
            </select>
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)} 
              className="bg-white border border-dash-border rounded-xl text-[14px] font-bold px-5 py-2.5 focus:outline-none focus:border-[#4880FF] transition-all cursor-pointer"
            >
              <option value="All">All Status</option>
              {["Completed", "Processing", "Rejected", "On Hold"].map((s) => <option key={s}>{s}</option>)}
            </select>

            <button className="text-[#4880FF] text-[14px] font-bold hover:underline flex items-center gap-2" onClick={() => { setStatusFilter("All"); setTypeFilter("All"); setSearch(""); }}>
                <i className="fas fa-rotate-left"></i> Reset Filter
            </button>
          </div>
          
          <div className="relative min-w-[300px]">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input 
              type="text" 
              placeholder="Search orders..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="w-full pl-11 pr-4 py-2.5 bg-[#F5F6FA] border border-dash-border rounded-xl text-[14px] focus:outline-none focus:border-[#4880FF] transition-all" 
            />
          </div>
        </div>

        {/* Table Area */}
        <div className="overflow-x-auto">
          <table className="dashstack-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer Name</th>
                <th>Address</th>
                <th>Date</th>
                <th>Order Type</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="font-bold text-[#4880FF]">#{o.id}</td>
                  <td className="font-bold text-[#202224]">{o.name}</td>
                  <td className="body-m">{o.address}</td>
                  <td className="body-m">{o.date}</td>
                  <td className="font-bold text-[#202224]">{o.type}</td>
                  <td><span className={statusStyle[o.status]}>{o.status}</span></td>
                  <td>
                    <div className="flex items-center gap-3">
                      <button className="w-8 h-8 flex items-center justify-center bg-gray-50 hover:bg-[#4880FF] hover:text-white rounded-lg transition-all text-gray-400">
                        <i className="fas fa-edit text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-20">
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <i className="fas fa-search text-gray-200 text-2xl"></i>
                        </div>
                        <p className="text-gray-400 font-bold">No orders found matching your criteria</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-10 gap-4">
          <p className="caption">Showing {filtered.length > 0 ? 1 : 0} to {filtered.length} of {filtered.length} entries</p>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 flex items-center justify-center border border-dash-border rounded-lg text-gray-400 hover:bg-gray-50 transition-all">
                <i className="fas fa-chevron-left text-xs"></i>
            </button>
            {[1, 2, 3].map((p, i) => (
              <button key={i} className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${p === 1 ? "bg-[#4880FF] text-white shadow-lg shadow-blue-500/20" : "bg-white border border-dash-border text-[#202224] hover:bg-gray-50"}`}>{p}</button>
            ))}
            <button className="w-9 h-9 flex items-center justify-center border border-dash-border rounded-lg text-gray-400 hover:bg-gray-50 transition-all">
                <i className="fas fa-chevron-right text-xs"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
