"use client";
import React from "react";

const team = [
  { name: "Jason Price", role: "Admin", email: "janick_parisian@yahoo.com", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jason", active: true },
  { name: "Jukkoe Sisao", role: "CEO", email: "sibyl_kozey@gmail.com", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jukkoe", active: true },
  { name: "Nadia Natchan", role: "Designer", email: "nadia_b@example.com", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nadia", active: true },
  { name: "Alex Turner", role: "Developer", email: "alex.turner@example.com", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex", active: false },
  { name: "Sarah Johnson", role: "Marketing", email: "sarah.j@example.com", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah", active: true },
  { name: "David Kim", role: "DevOps", email: "david.kim@example.com", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=David", active: true },
  { name: "Emily Chen", role: "Product", email: "emily.chen@example.com", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily", active: false },
  { name: "Marcus Bell", role: "Sales", email: "marcus.bell@example.com", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus", active: true },
];

const roleStyle: Record<string, string> = {
  Admin: "badge badge-info", 
  CEO: "badge badge-primary bg-blue-100 text-blue-700",
  Designer: "badge badge-warning", 
  Developer: "badge badge-success",
  Marketing: "badge badge-warning opacity-70", 
  DevOps: "badge badge-danger",
  Product: "badge badge-info opacity-70", 
  Sales: "badge badge-success opacity-70",
};

export default function TeamPage() {
  return (
    <div className="pb-10 animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="h1">Team Members</h1>
        <button className="btn btn-primary px-8">
            <i className="fas fa-plus mr-2 text-[12px]"></i> Add New Member
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member, i) => (
          <div key={i} className="card flex flex-col items-center text-center p-8 hover:shadow-xl transition-all duration-300 group">
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-full p-1 bg-white border-2 border-gray-100 shadow-sm transition-all group-hover:border-[#4880FF]">
                  <img src={member.img} alt={member.name} className="w-full h-full rounded-full object-cover bg-gray-50" />
              </div>
              <div className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-4 border-white shadow-sm ${member.active ? "bg-[#00B69B]" : "bg-gray-300"}`} />
            </div>
            
            <h4 className="h3 mb-1">{member.name}</h4>
            <p className="caption text-gray-400 font-bold uppercase tracking-widest mb-4">Software Department</p>
            
            <div className="mb-6">
                <span className={roleStyle[member.role] || "badge bg-gray-100 text-gray-500"}>
                {member.role}
                </span>
            </div>
            
            <p className="body-m mb-8 truncate w-full text-center px-2">{member.email}</p>
            
            <div className="flex gap-2 w-full pt-6 border-t border-gray-50">
              <button title="Email" className="flex-1 py-3 bg-[#F5F6FA] text-[#202224] font-bold rounded-xl text-[14px] hover:bg-[#4880FF] hover:text-white transition-all">
                <i className="far fa-envelope"></i>
              </button>
              <button title="Message" className="flex-1 py-3 bg-[#F5F6FA] text-[#202224] font-bold rounded-xl text-[14px] hover:bg-[#4880FF] hover:text-white transition-all">
                <i className="far fa-comment-dots"></i>
              </button>
              <button title="Delete" className="flex-1 py-3 bg-[#F5F6FA] text-[#202224] font-bold rounded-xl text-[14px] hover:bg-red-50 hover:text-red-500 transition-all">
                <i className="far fa-trash-alt"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
