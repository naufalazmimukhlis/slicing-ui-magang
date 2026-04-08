"use client";
import React from "react";

const team = [
  { name: "Jason Price", role: "Admin", email: "janick_parisian@yahoo.com", img: "https://i.pravatar.cc/150?u=jason_price", active: true },
  { name: "Jukkoe Sisao", role: "CEO", email: "sibyl_kozey@gmail.com", img: "https://i.pravatar.cc/150?u=jukkoe", active: true },
  { name: "Nadia Natchan", role: "Designer", email: "nadia_b@example.com", img: "https://i.pravatar.cc/150?u=nadia", active: true },
  { name: "Alex Turner", role: "Developer", email: "alex.turner@example.com", img: "https://i.pravatar.cc/150?u=alex_turner", active: false },
  { name: "Sarah Johnson", role: "Marketing", email: "sarah.j@example.com", img: "https://i.pravatar.cc/150?u=sarah_j", active: true },
  { name: "David Kim", role: "DevOps", email: "david.kim@example.com", img: "https://i.pravatar.cc/150?u=david_k", active: true },
  { name: "Emily Chen", role: "Product", email: "emily.chen@example.com", img: "https://i.pravatar.cc/150?u=emily_c", active: false },
  { name: "Marcus Bell", role: "Sales", email: "marcus.bell@example.com", img: "https://i.pravatar.cc/150?u=marcus_b", active: true },
];

const roleColors: Record<string, string> = {
  Admin: "bg-[#8280FF20] text-[#8280FF]", CEO: "bg-[#4880FF20] text-[#4880FF]",
  Designer: "bg-[#FF906620] text-[#FF9066]", Developer: "bg-[#4AD99120] text-[#4AD991]",
  Marketing: "bg-[#FEC53D20] text-[#E5A400]", DevOps: "bg-[#F93C6520] text-[#F93C65]",
  Product: "bg-[#8280FF20] text-[#8280FF]", Sales: "bg-[#4AD99120] text-[#4AD991]",
};

export default function TeamPage() {
  return (
    <div className="pb-10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Team</h2>
        <button className="bg-[#4880FF] text-white px-5 py-2.5 rounded-xl font-bold text-[13px] flex items-center gap-2 hover:bg-[#3b6fe0] transition-colors">
          <i className="fas fa-plus"></i> Add Member
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member, i) => (
          <div key={i} className="bg-white rounded-[20px] shadow-sm p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="relative mb-4">
              <img src={member.img} alt={member.name} className="w-20 h-20 rounded-full object-cover border-4 border-[#F5F6FA]" />
              <div className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-white ${member.active ? "bg-[#4AD991]" : "bg-gray-300"}`} />
            </div>
            <h4 className="text-[15px] font-bold text-[#202224] mb-1">{member.name}</h4>
            <span className={`text-[11px] font-bold px-3 py-1 rounded-full mb-2 ${roleColors[member.role] || "bg-gray-100 text-gray-500"}`}>
              {member.role}
            </span>
            <p className="text-[12px] text-gray-400 font-semibold mb-4 truncate max-w-full">{member.email}</p>
            <div className="flex gap-1 w-full">
              <button className="flex-1 py-2 bg-[#F5F6FA] text-[#202224] font-bold rounded-xl text-[12px] hover:bg-[#4880FF] hover:text-white transition-colors">
                <i className="fas fa-envelope text-[11px]"></i>
              </button>
              <button className="flex-1 py-2 bg-[#F5F6FA] text-[#202224] font-bold rounded-xl text-[12px] hover:bg-[#4AD991] hover:text-white transition-colors">
                <i className="fas fa-message text-[11px]"></i>
              </button>
              <button className="flex-1 py-2 bg-[#F5F6FA] text-[#202224] font-bold rounded-xl text-[12px] hover:bg-[#F93C65] hover:text-white transition-colors">
                <i className="fas fa-trash text-[11px]"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
