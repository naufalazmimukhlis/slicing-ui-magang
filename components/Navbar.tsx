"use client";

import React, { useState } from "react";

export default function Navbar() {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="h-[70px] bg-white flex items-center justify-between px-8 border-b border-gray-50 flex-shrink-0">
      {/* Search */}
      <div className="relative w-[300px]">
        <span className="absolute inset-y-0 left-4 flex items-center">
          <i className="fas fa-search text-gray-400 text-sm"></i>
        </span>
        <input
          type="text"
          className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6FA] border border-[#D5D5D5] rounded-full text-[13px] focus:outline-none focus:border-[#4880FF] transition-colors"
          placeholder="Search"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
            className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F5F6FA] transition-colors"
          >
            <i className="fas fa-bell text-[18px] text-[#202224] opacity-60"></i>
            <span className="absolute top-1 right-1 w-[18px] h-[18px] bg-[#F93C65] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              6
            </span>
          </button>
          {showNotif && (
            <div className="absolute right-0 top-12 w-[300px] bg-white rounded-xl shadow-lg border border-gray-100 py-3 z-50">
              <div className="px-4 pb-2 border-b border-gray-100">
                <h4 className="text-[14px] font-bold text-[#202224]">Notifications</h4>
              </div>
              {[
                { text: "New order received #1234", time: "2 min ago" },
                { text: "Server backup completed", time: "1 hour ago" },
                { text: "New user registered", time: "3 hours ago" },
              ].map((notif, i) => (
                <div key={i} className="px-4 py-3 hover:bg-[#F5F6FA] cursor-pointer transition-colors">
                  <p className="text-[13px] font-semibold text-[#202224]">{notif.text}</p>
                  <p className="text-[11px] text-gray-400 mt-1">{notif.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Language */}
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="text-[20px]">🇬🇧</span>
          <span className="text-[13px] font-semibold text-[#202224] opacity-70">English</span>
          <i className="fas fa-chevron-down text-[10px] text-gray-400"></i>
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img
              src="https://i.pravatar.cc/150?u=moni_roy"
              className="w-9 h-9 rounded-full border-2 border-gray-100 object-cover"
              alt="Profile"
            />
            <div className="text-left">
              <p className="text-[13px] font-bold text-[#202224] leading-tight">Moni Roy</p>
              <p className="text-[11px] text-gray-400 font-semibold">Admin</p>
            </div>
            <i className="fas fa-chevron-down text-[10px] text-gray-400 ml-1"></i>
          </button>
          {showProfile && (
            <div className="absolute right-0 top-14 w-[200px] bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
              <a href="#" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F5F6FA] transition-colors">
                <i className="fas fa-user text-gray-400 text-sm"></i>
                <span className="text-[13px] font-semibold text-[#202224]">Profile</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F5F6FA] transition-colors">
                <i className="fas fa-gear text-gray-400 text-sm"></i>
                <span className="text-[13px] font-semibold text-[#202224]">Settings</span>
              </a>
              <hr className="my-1 border-gray-100" />
              <a href="/login" className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F5F6FA] transition-colors">
                <i className="fas fa-right-from-bracket text-gray-400 text-sm"></i>
                <span className="text-[13px] font-semibold text-[#F93C65]">Logout</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}