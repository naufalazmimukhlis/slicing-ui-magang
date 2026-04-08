"use client";
import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ firstName: "Kevin", lastName: "Gilbert", phone: "(+62) 881-1234-567", email: "jaskolski.brent@yahoo.com", dob: "11-08-1995", gender: "Male", country: "Indonesia", language: "English", timezone: "UTC+7", bio: "" });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Contact</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-[20px] shadow-sm p-6 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <img src="https://i.pravatar.cc/150?u=kevin_gilbert" alt="Profile" className="w-24 h-24 rounded-full object-cover" />
            <button className="absolute bottom-0 right-0 w-7 h-7 bg-[#4880FF] rounded-full flex items-center justify-center">
              <i className="fas fa-camera text-white text-[10px]"></i>
            </button>
          </div>
          <h3 className="text-[18px] font-bold text-[#202224]">{form.firstName} {form.lastName}</h3>
          <p className="text-[13px] text-gray-400 font-semibold mt-1">{form.email}</p>
          <p className="text-[12px] text-gray-300 mt-0.5">{form.country}</p>

          <div className="w-full border-t border-gray-100 mt-6 pt-6 flex flex-col gap-4 text-left">
            {[
              { icon: "fas fa-phone", label: "Phone", value: form.phone },
              { icon: "fas fa-envelope", label: "Email", value: form.email },
              { icon: "fas fa-calendar", label: "Birthday", value: form.dob },
              { icon: "fas fa-venus-mars", label: "Gender", value: form.gender },
              { icon: "fas fa-earth-asia", label: "Country", value: form.country },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#F5F6FA] rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className={`${item.icon} text-[#4880FF] text-[12px]`}></i>
                </div>
                <div>
                  <p className="text-[11px] text-gray-400 font-semibold">{item.label}</p>
                  <p className="text-[13px] font-bold text-[#202224]">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2 bg-white rounded-[20px] shadow-sm p-6">
          <h3 className="text-[18px] font-bold text-[#202224] mb-6">Edit Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { label: "First Name", key: "firstName", type: "text" },
              { label: "Last Name", key: "lastName", type: "text" },
              { label: "Email Address", key: "email", type: "email" },
              { label: "Phone Number", key: "phone", type: "tel" },
              { label: "Date of Birth", key: "dob", type: "text" },
              { label: "Country", key: "country", type: "text" },
            ].map((f) => (
              <div key={f.key}>
                <label className="text-[13px] font-bold text-[#202224] opacity-70 mb-2 block">{f.label}</label>
                <input
                  type={f.type}
                  value={(form as Record<string, string>)[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3 text-[14px] font-semibold text-[#202224] focus:outline-none focus:border-[#4880FF] transition-colors"
                />
              </div>
            ))}

            {/* Gender */}
            <div>
              <label className="text-[13px] font-bold text-[#202224] opacity-70 mb-2 block">Gender</label>
              <div className="flex gap-4">
                {["Male", "Female", "Other"].map((g) => (
                  <label key={g} className="flex items-center gap-2 cursor-pointer">
                    <div
                      onClick={() => set("gender", g)}
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${form.gender === g ? "border-[#4880FF]" : "border-gray-300"}`}
                    >
                      {form.gender === g && <div className="w-2.5 h-2.5 rounded-full bg-[#4880FF]" />}
                    </div>
                    <span className="text-[13px] font-semibold text-[#202224]">{g}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Language */}
            <div>
              <label className="text-[13px] font-bold text-[#202224] opacity-70 mb-2 block">Language</label>
              <select value={form.language} onChange={(e) => set("language", e.target.value)} className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3 text-[14px] font-semibold text-[#202224] focus:outline-none focus:border-[#4880FF]">
                <option>English</option>
                <option>Bahasa Indonesia</option>
                <option>French</option>
                <option>Spanish</option>
              </select>
            </div>

            {/* Bio - full width */}
            <div className="md:col-span-2">
              <label className="text-[13px] font-bold text-[#202224] opacity-70 mb-2 block">Bio</label>
              <textarea
                value={form.bio}
                onChange={(e) => set("bio", e.target.value)}
                placeholder="Write a short bio about yourself..."
                rows={3}
                className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3 text-[14px] font-semibold text-[#202224] focus:outline-none focus:border-[#4880FF] resize-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-100">
            <button className="px-6 py-2.5 border border-gray-200 rounded-xl font-bold text-[13px] text-[#202224] hover:bg-[#F5F6FA] transition-colors">Cancel</button>
            <button className="px-6 py-2.5 bg-[#4880FF] text-white rounded-xl font-bold text-[13px] hover:bg-[#3b6fe0] transition-colors">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
