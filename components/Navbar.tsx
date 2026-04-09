"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="h-[70px] bg-white flex items-center justify-between px-8 border-b border-[#E0E0E0] flex-shrink-0 relative">
      {/* Left: Search */}
      <div className="relative w-[380px]">
        <span className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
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
        <div className="relative">
          <button
            onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
            className="relative w-10 h-10 flex items-center justify-center rounded-full bg-[#F5F6FA] hover:bg-gray-100 transition-colors"
            title="Notifications"
          >
            <i className="fas fa-bell text-[18px] text-[#202224]"></i>
            <span className="absolute top-[-2px] right-[-2px] w-[18px] h-[18px] bg-[#F93C65] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
              6
            </span>
          </button>
          
          {showNotif && (
            <div className="absolute right-0 top-12 w-[300px] bg-white rounded-xl shadow-xl border border-gray-100 py-3 z-50 animate-fade-in">
              <div className="px-5 pb-2 border-b border-gray-100">
                <h4 className="text-[14px] font-bold text-[#202224]">Notifications</h4>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                <div className="px-5 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50">
                  <p className="text-[13px] font-bold text-[#202224]">New order received #1234</p>
                  <p className="text-[11px] text-gray-400 mt-1 font-semibold">2 minutes ago</p>
                </div>
                <div className="px-5 py-3 hover:bg-gray-50 cursor-pointer transition-colors">
                  <p className="text-[13px] font-bold text-[#202224]">Server backup completed</p>
                  <p className="text-[11px] text-gray-400 mt-1 font-semibold">1 hour ago</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Language Selector */}
        <div className="flex items-center gap-2 cursor-pointer bg-[#F5F6FA] px-3 py-1.5 rounded-lg border border-transparent hover:border-gray-200 transition-all">
          <span className="text-[18px]">🇺🇸</span>
          <span className="text-[14px] font-bold text-[#202224]">English</span>
          <i className="fas fa-chevron-down text-[10px] text-gray-400"></i>
        </div>

        {/* Profile */}
        <div className="relative">
          <div 
            onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
            className="flex items-center gap-3 cursor-pointer pl-4 border-l border-gray-100"
          >
            <div className="w-10 h-10 relative rounded-full overflow-hidden bg-[#F5F6FA] border border-gray-100">
              <Image
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Moni"
                alt="Profile"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="hidden md:block">
              <p className="text-[14px] font-bold text-[#202224] leading-tight">Moni Roy</p>
              <p className="text-[12px] text-gray-400 font-bold uppercase tracking-wide">Admin</p>
            </div>
            <i className="fas fa-chevron-down text-[10px] text-gray-400 ml-1"></i>
          </div>

          {showProfile && (
            <div className="absolute right-0 top-14 w-[220px] bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fade-in">
              <Link href="/settings" className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 transition-colors">
                <i className="fas fa-user-circle text-gray-400"></i>
                <span className="text-[14px] font-bold text-[#202224]">My Profile</span>
              </Link>
              <Link href="/settings" className="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 transition-colors">
                <i className="fas fa-cog text-gray-400"></i>
                <span className="text-[14px] font-bold text-[#202224]">Settings</span>
              </Link>
              <hr className="my-2 border-gray-100" />
              <Link href="/login" className="flex items-center gap-3 px-5 py-2.5 hover:bg-red-50 transition-colors group">
                <i className="fas fa-sign-out-alt text-gray-400 group-hover:text-red-500"></i>
                <span className="text-[14px] font-bold text-[#202224] group-hover:text-red-500">Logout</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}