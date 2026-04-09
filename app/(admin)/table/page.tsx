"use client";
import React, { useState } from "react";

const data = [
  { id: "00001", name: "Christine Brooks", address: "089 Kutch Green Apt. 448", date: "14 Feb 2026", type: "Electric", status: "Completed" },
  { id: "00002", name: "Rosie Pearson", address: "979 Immanuel Ferry Suite 526", date: "14 Feb 2026", type: "Book", status: "Processing" },
  { id: "00003", name: "Darrell Caldwell", address: "8587 Frida Ports", date: "14 Feb 2026", type: "Medical", status: "Rejected" },
  { id: "00004", name: "Gilbert Johnston", address: "768 Destiny Lake Suite 600", date: "14 Feb 2026", type: "Clothing", status: "Completed" },
  { id: "00005", name: "Alan Cain", address: "042 Mylene Throughway", date: "13 Feb 2026", type: "Electric", status: "Processing" },
  { id: "00006", name: "Alfred Murray", address: "543 Branson Moor", date: "13 Feb 2026", type: "Book", status: "Completed" },
  { id: "00007", name: "Maggie Sullivan", address: "New Scottieview", date: "12 Feb 2026", type: "Medical", status: "Processing" },
  { id: "00008", name: "Rosie Todd", address: "New Jon", date: "12 Feb 2026", type: "Clothing", status: "On Hold" },
  { id: "00009", name: "Dollie Hines", address: "124 City Apt. 8", date: "11 Feb 2026", type: "Electric", status: "Completed" },
  { id: "00010", name: "Patricia Nash", address: "55 Westchester Drive", date: "10 Feb 2026", type: "Book", status: "Rejected" },
];

const statusStyle: Record<string, string> = {
  Completed: "badge badge-success",
  Processing: "badge badge-warning",
  Rejected: "badge badge-danger",
  "On Hold": "badge badge-info",
};

type SortKey = "id" | "name" | "date" | "status";

export default function TablePage() {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortAsc, setSortAsc] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = data
    .filter((r) => r.name.toLowerCase().includes(search.toLowerCase()) || r.id.includes(search))
    .sort((a, b) => {
      const va = a[sortKey]; const vb = b[sortKey];
      return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
    });

  const toggleSort = (k: SortKey) => { if (sortKey === k) setSortAsc(!sortAsc); else { setSortKey(k); setSortAsc(true); } };
  const toggleAll = () => setSelected(selected.length === filtered.length ? [] : filtered.map((r) => r.id));
  const toggleOne = (id: string) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

  const SortIcon = ({ k }: { k: SortKey }) => (
    <i className={`fas fa-sort${sortKey === k ? (sortAsc ? "-up" : "-down") : ""} ml-1.5 text-[10px] opacity-40`}></i>
  );

  return (
    <div className="pb-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="h1">Data Tables</h1>
      </div>

      <div className="card shadow-lg border border-[#E0E0E0]">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4 px-2">
          <div className="relative min-w-[320px]">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input 
              type="text" 
              placeholder="Search table data..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="w-full pl-11 pr-4 py-2.5 bg-[#F5F6FA] border border-dash-border rounded-xl text-[14px] focus:outline-none focus:border-[#4880FF] transition-all" 
            />
          </div>
          <div className="flex items-center gap-3">
            {selected.length > 0 && (
              <button className="btn bg-red-50 text-red-500 border border-red-100 px-5 py-2 h-auto text-[13px]">
                Bulk Delete ({selected.length})
              </button>
            )}
            <button className="btn btn-secondary px-6">
              <i className="fas fa-file-export mr-2"></i> Export Data
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#F1F4F9]">
          <table className="dashstack-table w-full">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="w-[60px] text-center">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 cursor-pointer accent-[#4880FF] rounded" 
                    checked={selected.length === filtered.length && filtered.length > 0} 
                    onChange={toggleAll} 
                  />
                </th>
                <th className="cursor-pointer select-none" onClick={() => toggleSort("id")}>ID <SortIcon k="id" /></th>
                <th className="cursor-pointer select-none" onClick={() => toggleSort("name")}>Full Name <SortIcon k="name" /></th>
                <th>Mailing Address</th>
                <th className="cursor-pointer select-none" onClick={() => toggleSort("date")}>Order Date <SortIcon k="date" /></th>
                <th>Category</th>
                <th className="cursor-pointer select-none" onClick={() => toggleSort("status")}>Status <SortIcon k="status" /></th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr key={i} className={`hover:bg-gray-50/50 transition-colors ${selected.includes(row.id) ? "bg-[#4880FF]/5" : ""}`}>
                  <td className="text-center">
                    <input 
                        type="checkbox" 
                        className="w-4 h-4 cursor-pointer accent-[#4880FF] rounded" 
                        checked={selected.includes(row.id)} 
                        onChange={() => toggleOne(row.id)} 
                    />
                  </td>
                  <td className="text-[#4880FF] font-bold">#{row.id}</td>
                  <td className="font-bold text-[#202224]">{row.name}</td>
                  <td className="body-m">{row.address}</td>
                  <td className="body-m">{row.date}</td>
                  <td className="font-bold text-[#202224]">{row.type}</td>
                  <td><span className={statusStyle[row.status]}>{row.status}</span></td>
                  <td>
                    <div className="flex items-center justify-center gap-3">
                      <button title="Edit" className="w-8 h-8 flex items-center justify-center bg-gray-50 hover:bg-[#4880FF] hover:text-white rounded-lg transition-all text-gray-400">
                        <i className="fas fa-edit text-xs"></i>
                      </button>
                      <button title="Archive" className="w-8 h-8 flex items-center justify-center bg-gray-50 hover:bg-gray-800 hover:text-white rounded-lg transition-all text-gray-400">
                        <i className="fas fa-archive text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between mt-10 gap-4">
          <p className="caption">Showing {filtered.length} of {data.length} records</p>
          <div className="flex items-center gap-2">
            {[1, 2, 3, "...", 10].map((p, i) => (
              <button key={i} className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${p === 1 ? "bg-[#4880FF] text-white shadow-lg shadow-blue-500/10" : "bg-white border border-dash-border text-[#202224] hover:bg-gray-50"}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
