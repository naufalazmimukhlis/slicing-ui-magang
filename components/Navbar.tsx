"use client";

import React, { useState } from "react";

export default function Navbar() {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="h-[70px] bg-white flex items-center justify-between px-8 border-b border-[#E0E0E0] flex-shrink-0">
      {/* Left: Search */}
      <div className="relative w-[380px]">
        <span className="absolute inset-y-0 left-5 flex items-center">
          <i className="fas fa-search text-gray-400 text-[14px]"></i>
        </span>
        <input
          type="text"
          className="w-full pl-12 pr-5 py-2.5 bg-[#F5F6FA] border border-[#D5D5D5] text-[14px] focus:outline-none focus:border-[#4880FF] transition-all"
          placeholder="Search"
          style={{ borderRadius: '20px' }}
        />
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button
          onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
          className="relative w-10 h-10 flex items-center justify-center rounded-full bg-[#F5F6FA] hover:bg-gray-100 transition-colors"
        >
          <i className="fas fa-bell text-[18px] text-[#202224]"></i>
          <span className="absolute top-[-2px] right-[-2px] w-[18px] h-[18px] bg-[#F93C65] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
            6
          </span>
        </button>

        {/* Language Selector (Figma style) */}
        <div className="flex items-center gap-2 cursor-pointer bg-[#F5F6FA] px-3 py-1.5 rounded-lg border border-transparent hover:border-gray-200 transition-all">
          <span className="text-[18px]">🇺🇸</span>
          <span className="text-[14px] font-bold text-[#202224]">English</span>
          <i className="fas fa-chevron-down text-[10px] text-gray-400"></i>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer pl-4 border-l border-gray-100">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Moni"
            className="w-10 h-10 rounded-full bg-[#F5F6FA] border border-gray-100"
            alt="Profile"
          />
          <div className="hidden md:block">
            <p className="text-[14px] font-bold text-[#202224] leading-tight">Moni Roy</p>
            <p className="text-[12px] text-gray-400 font-bold uppercase tracking-wide">Admin</p>
          </div>
          <i className="fas fa-chevron-down text-[10px] text-gray-400 ml-1"></i>
        </div>
      </div>
    </header>
  );
}