"use client";
import React, { useState } from "react";

export default function SettingsPage() {
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifPush, setNotifPush] = useState(false);
  const [notifSms, setNotifSms] = useState(true);
  const [theme, setTheme] = useState("light");
  const [lang, setLang] = useState("en");

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button onClick={onChange} className={`w-12 h-6 rounded-full transition-colors relative ${value ? "bg-[#4880FF]" : "bg-gray-300"}`}>
      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${value ? "translate-x-6" : "translate-x-0.5"}`} />
    </button>
  );

  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Settings</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left - Profile */}
        <div className="bg-white rounded-[20px] shadow-sm p-6">
          <h3 className="text-[16px] font-bold text-[#202224] mb-6">Profile Settings</h3>
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-4">
              <img src="https://i.pravatar.cc/150?u=moni_roy" alt="Admin" className="w-24 h-24 rounded-full object-cover" />
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-[#4880FF] rounded-full flex items-center justify-center">
                <i className="fas fa-camera text-white text-[10px]"></i>
              </button>
            </div>
            <h4 className="text-[16px] font-bold text-[#202224]">Moni Roy</h4>
            <p className="text-[13px] text-gray-400">Admin</p>
          </div>
          <div className="flex flex-col gap-4">
            {[["Display Name", "Moni Roy"], ["Email", "moni.roy@dashstack.com"], ["Phone", "+1 (555) 123-4567"]].map(([label, val]) => (
              <div key={label}>
                <label className="text-[12px] font-bold text-gray-400 uppercase tracking-wide mb-1.5 block">{label}</label>
                <input defaultValue={val} className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] font-semibold focus:outline-none focus:border-[#4880FF]" />
              </div>
            ))}
            <button className="w-full bg-[#4880FF] text-white py-3 rounded-xl font-bold text-[13px] hover:bg-[#3b6fe0] transition-colors mt-2">
              Update Profile
            </button>
          </div>
        </div>

        {/* Right - Settings */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Notifications */}
          <div className="bg-white rounded-[20px] shadow-sm p-6">
            <h3 className="text-[16px] font-bold text-[#202224] mb-5">Notification Settings</h3>
            <div className="flex flex-col gap-4">
              {[
                { label: "Email Notifications", desc: "Receive notifications via email", value: notifEmail, toggle: () => setNotifEmail(!notifEmail) },
                { label: "Push Notifications", desc: "Receive push notifications in browser", value: notifPush, toggle: () => setNotifPush(!notifPush) },
                { label: "SMS Notifications", desc: "Receive SMS for important alerts", value: notifSms, toggle: () => setNotifSms(!notifSms) },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-4 bg-[#F5F6FA] rounded-xl">
                  <div>
                    <p className="text-[14px] font-bold text-[#202224]">{item.label}</p>
                    <p className="text-[12px] text-gray-400 font-semibold mt-0.5">{item.desc}</p>
                  </div>
                  <Toggle value={item.value} onChange={item.toggle} />
                </div>
              ))}
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-white rounded-[20px] shadow-sm p-6">
            <h3 className="text-[16px] font-bold text-[#202224] mb-5">Appearance</h3>
            <div className="grid grid-cols-2 gap-4 mb-5">
              {[{ val: "light", label: "Light Mode", icon: "fas fa-sun" }, { val: "dark", label: "Dark Mode", icon: "fas fa-moon" }].map((t) => (
                <button
                  key={t.val}
                  onClick={() => setTheme(t.val)}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${theme === t.val ? "border-[#4880FF] bg-[#4880FF10]" : "border-gray-100 hover:border-gray-200"}`}
                >
                  <i className={`${t.icon} text-[24px] ${theme === t.val ? "text-[#4880FF]" : "text-gray-400"}`}></i>
                  <span className={`text-[13px] font-bold ${theme === t.val ? "text-[#4880FF]" : "text-gray-400"}`}>{t.label}</span>
                </button>
              ))}
            </div>
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-wide mb-2 block">Language</label>
              <select value={lang} onChange={(e) => setLang(e.target.value)} className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3 text-[13px] font-semibold focus:outline-none focus:border-[#4880FF]">
                <option value="en">English</option>
                <option value="id">Bahasa Indonesia</option>
                <option value="fr">French</option>
                <option value="es">Spanish</option>
              </select>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-[20px] shadow-sm p-6">
            <h3 className="text-[16px] font-bold text-[#202224] mb-5">Security</h3>
            <div className="flex flex-col gap-4">
              {[["Current Password", "password"], ["New Password", "password"], ["Confirm Password", "password"]].map(([label, type]) => (
                <div key={label}>
                  <label className="text-[12px] font-bold text-gray-400 uppercase tracking-wide mb-1.5 block">{label}</label>
                  <input type={type} placeholder="••••••••" className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] font-semibold focus:outline-none focus:border-[#4880FF]" />
                </div>
              ))}
              <button className="bg-[#4880FF] text-white py-3 rounded-xl font-bold text-[13px] hover:bg-[#3b6fe0] transition-colors">
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
