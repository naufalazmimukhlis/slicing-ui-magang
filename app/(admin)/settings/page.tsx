"use client";
import React, { useState } from "react";

export default function SettingsPage() {
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifPush, setNotifPush] = useState(false);
  const [notifSms, setNotifSms] = useState(true);
  const [theme, setTheme] = useState("light");
  const [lang, setLang] = useState("en");

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button onClick={onChange} className={`w-14 h-7 rounded-full transition-all relative ${value ? "bg-[#4880FF]" : "bg-gray-300"}`}>
      <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-lg transition-transform ${value ? "translate-x-7" : "translate-x-0.5"}`} />
    </button>
  );

  return (
    <div className="pb-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="h1">Settings</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left - Profile Summary */}
        <div className="card h-fit p-8 bg-white border border-[#E0E0E0]">
          <h3 className="h3 mb-8">Profile Details</h3>
          <div className="flex flex-col items-center mb-10">
            <div className="relative mb-6">
              <div className="w-28 h-28 rounded-full p-1 border-2 border-[#4880FF] shadow-lg shadow-blue-500/10">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Moni" alt="Admin" className="w-full h-full rounded-full object-cover bg-gray-50" />
              </div>
              <button className="absolute bottom-1 right-1 w-9 h-9 bg-[#4880FF] text-white rounded-full flex items-center justify-center border-4 border-white shadow-md">
                <i className="fas fa-camera text-[12px]"></i>
              </button>
            </div>
            <h4 className="text-[20px] font-bold text-[#202224]">Moni Roy</h4>
            <p className="caption text-[#4880FF] font-black uppercase tracking-widest mt-1">Super Admin</p>
          </div>
          
          <div className="space-y-6">
            {[["Full Name", "Moni Roy"], ["Email", "moni@dashstack.com"], ["Phone", "+1 (555) 123-4567"]].map(([label, val]) => (
              <div key={label}>
                <label className="caption mb-2 block font-black uppercase tracking-widest text-gray-400">{label}</label>
                <input defaultValue={val} className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl px-4 py-3 text-[14px] font-bold text-[#202224] focus:outline-none focus:border-[#4880FF] transition-all" />
              </div>
            ))}
            <button className="btn btn-primary w-full h-[52px] shadow-lg shadow-blue-500/20 mt-4">
              Update Profile
            </button>
          </div>
        </div>

        {/* Right - Global Config */}
        <div className="lg:col-span-2 space-y-8">
          {/* Notifications */}
          <div className="card p-8 bg-white border border-[#E0E0E0]">
            <h3 className="h3 mb-8">Notifications</h3>
            <div className="space-y-4">
              {[
                { label: "Internal Activity", desc: "Get notified on member activities", value: notifEmail, toggle: () => setNotifEmail(!notifEmail) },
                { label: "Desktop Push", desc: "Show alerts when browser is open", value: notifPush, toggle: () => setNotifPush(!notifPush) },
                { label: "Critical Alerts", desc: "Direct SMS for system failures", value: notifSms, toggle: () => setNotifSms(!notifSms) },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-5 bg-[#F5F6FA] rounded-2xl border-2 border-transparent hover:border-[#4880FF10] transition-all">
                  <div>
                    <p className="text-[15px] font-bold text-[#202224]">{item.label}</p>
                    <p className="text-[12px] text-gray-400 font-bold mt-1 uppercase tracking-wide">{item.desc}</p>
                  </div>
                  <Toggle value={item.value} onChange={item.toggle} />
                </div>
              ))}
            </div>
          </div>

          {/* Appearance & Security */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-8 bg-white border border-[#E0E0E0]">
                <h3 className="h3 mb-8">Appearance</h3>
                <div className="grid grid-cols-2 gap-4 mb-8">
                {[{ val: "light", label: "Light", icon: "fas fa-sun" }, { val: "dark", label: "Dark", icon: "fas fa-moon" }].map((t) => (
                    <button
                        key={t.val}
                        onClick={() => setTheme(t.val)}
                        className={`p-6 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${theme === t.val ? "border-[#4880FF] bg-blue-50/30 shadow-lg shadow-blue-500/5" : "border-gray-50 bg-gray-50/30 hover:border-gray-200"}`}
                    >
                        <i className={`${t.icon} text-[24px] ${theme === t.val ? "text-[#4880FF]" : "text-gray-300"}`}></i>
                        <span className={`text-[12px] font-black uppercase tracking-widest ${theme === t.val ? "text-[#4880FF]" : "text-gray-400"}`}>{t.label}</span>
                    </button>
                ))}
                </div>
                <div>
                    <label className="caption mb-2 block font-black uppercase tracking-widest text-gray-400">Language</label>
                    <select value={lang} onChange={(e) => setLang(e.target.value)} className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl px-5 py-3.5 text-[14px] font-bold focus:outline-none focus:border-[#4880FF] transition-all">
                        <option value="en">English (US)</option>
                        <option value="id">Indonesia</option>
                    </select>
                </div>
            </div>

            <div className="card p-8 bg-white border border-[#E0E0E0]">
                <h3 className="h3 mb-8">Pass Management</h3>
                <div className="space-y-4">
                    {["New Password", "Repeat Password"].map((label) => (
                        <div key={label}>
                            <label className="caption mb-1.5 block font-black uppercase tracking-widest text-gray-400">{label}</label>
                            <input type="password" placeholder="••••••••" className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl px-5 py-3 text-[14px] font-bold focus:outline-none focus:border-[#4880FF] transition-all" />
                        </div>
                    ))}
                    <button className="btn btn-secondary w-full h-[48px] border-2 border-[#E0E0E0] mt-2">
                        Update Security
                    </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
