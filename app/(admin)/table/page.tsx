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
  Completed: "badge badge-delivered",
  Processing: "badge badge-pending",
  Rejected: "badge badge-rejected",
  "On Hold": "badge bg-blue-100 text-blue-600",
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
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Table</h2>
      </div>
      <div className="bg-white rounded-[20px] shadow-sm p-6">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 pr-4 py-2.5 bg-[#F5F6FA] border border-gray-200 rounded-lg text-[13px] focus:outline-none focus:border-[#4880FF] w-64" />
          </div>
          <div className="flex items-center gap-3">
            {selected.length > 0 && (
              <button className="px-4 py-2.5 bg-[#F93C6520] text-[#F93C65] font-bold rounded-xl text-[13px]">
                Delete ({selected.length})
              </button>
            )}
            <button className="bg-[#4880FF] text-white px-5 py-2.5 rounded-xl font-bold text-[13px] flex items-center gap-2 hover:bg-[#3b6fe0] transition-colors">
              <i className="fas fa-download"></i> Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="dashstack-table">
            <thead>
              <tr>
                <th className="w-10">
                  <input type="checkbox" className="w-4 h-4 cursor-pointer accent-[#4880FF]" checked={selected.length === filtered.length && filtered.length > 0} onChange={toggleAll} />
                </th>
                <th className="cursor-pointer select-none" onClick={() => toggleSort("id")}>ID <SortIcon k="id" /></th>
                <th className="cursor-pointer select-none" onClick={() => toggleSort("name")}>Name <SortIcon k="name" /></th>
                <th>Address</th>
                <th className="cursor-pointer select-none" onClick={() => toggleSort("date")}>Date <SortIcon k="date" /></th>
                <th>Type</th>
                <th className="cursor-pointer select-none" onClick={() => toggleSort("status")}>Status <SortIcon k="status" /></th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <tr key={i} className={selected.includes(row.id) ? "bg-[#4880FF08]" : ""}>
                  <td>
                    <input type="checkbox" className="w-4 h-4 cursor-pointer accent-[#4880FF]" checked={selected.includes(row.id)} onChange={() => toggleOne(row.id)} />
                  </td>
                  <td className="text-[#4880FF] font-bold">#{row.id}</td>
                  <td>{row.name}</td>
                  <td className="opacity-60">{row.address}</td>
                  <td className="opacity-60">{row.date}</td>
                  <td>{row.type}</td>
                  <td><span className={statusStyle[row.status]}>{row.status}</span></td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-[#4880FF20] rounded-lg transition-colors">
                        <i className="fas fa-pen text-[#4880FF] text-sm"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-[#F93C6520] rounded-lg transition-colors">
                        <i className="fas fa-trash text-[#F93C65] text-sm"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-6">
          <p className="text-[13px] text-gray-400 font-semibold">Showing {filtered.length} of {data.length} records</p>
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
