"use client";
import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ 
    firstName: "Kevin", 
    lastName: "Gilbert", 
    phone: "(+62) 881-1234-567", 
    email: "jaskolski.brent@yahoo.com", 
    dob: "11-08-1995", 
    gender: "Male", 
    country: "Indonesia", 
    language: "English", 
    timezone: "UTC+7", 
    bio: "Passionate designer with a love for high-fidelity admin interfaces. Working on things that matter." 
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="pb-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="h1">Contact</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="card h-fit flex flex-col items-center text-center p-8 bg-white border border-[#E0E0E0] shadow-sm">
          <div className="relative mb-6">
            <div className="w-28 h-28 rounded-full p-1 border-2 border-[#4880FF] shadow-lg shadow-blue-500/10">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin" alt="Profile" className="w-full h-full rounded-full object-cover bg-gray-50" />
            </div>
            <button className="absolute bottom-1 right-1 w-9 h-9 bg-[#4880FF] text-white rounded-full flex items-center justify-center border-4 border-white shadow-md hover:scale-110 transition-transform">
              <i className="fas fa-camera text-[12px]"></i>
            </button>
          </div>
          <h2 className="text-[22px] font-bold text-[#202224]">{form.firstName} {form.lastName}</h2>
          <p className="caption text-[#4880FF] font-black uppercase tracking-widest mt-1">Lead Product Designer</p>
          
          <div className="flex gap-4 mt-6">
            <button className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#202224] hover:bg-[#4880FF] hover:text-white transition-all">
                <i className="fab fa-facebook-f text-sm"></i>
            </button>
            <button className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#202224] hover:bg-[#4880FF] hover:text-white transition-all">
                <i className="fab fa-twitter text-sm"></i>
            </button>
            <button className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#202224] hover:bg-[#4880FF] hover:text-white transition-all">
                <i className="fab fa-instagram text-sm"></i>
            </button>
          </div>

          <div className="w-full border-t border-[#F1F4F9] mt-8 pt-8 space-y-6 text-left">
            {[
              { icon: "fas fa-phone", label: "Phone", value: form.phone },
              { icon: "fas fa-envelope", label: "Email", value: form.email },
              { icon: "fas fa-map-marker-alt", label: "Location", value: form.country },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#F5F6FA] rounded-xl flex items-center justify-center flex-shrink-0 text-[#4880FF]">
                  <i className={`${item.icon} text-[14px]`}></i>
                </div>
                <div>
                  <p className="caption text-gray-400 font-bold uppercase tracking-widest">{item.label}</p>
                  <p className="text-[14px] font-bold text-[#202224]">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2 card p-10 bg-white border border-[#E0E0E0]">
          <h3 className="h3 mb-10">Account Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { label: "First Name", key: "firstName", type: "text" },
              { label: "Last Name", key: "lastName", type: "text" },
              { label: "Email Address", key: "email", type: "email" },
              { label: "Phone Number", key: "phone", type: "tel" },
              { label: "Country", key: "country", type: "text" },
              { label: "Language", key: "language", type: "text" },
            ].map((f) => (
              <div key={f.key}>
                <label className="caption mb-2 block font-black uppercase tracking-widest text-gray-400">{f.label}</label>
                <input
                  type={f.type}
                  value={(form as Record<string, string>)[f.key]}
                  onChange={(e) => set(f.key, e.target.value)}
                  className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl px-5 py-3.5 text-[14px] font-bold text-[#202224] focus:outline-none focus:border-[#4880FF] transition-all"
                />
              </div>
            ))}

            <div className="md:col-span-2">
              <label className="caption mb-2 block font-black uppercase tracking-widest text-gray-400">Biography</label>
              <textarea
                value={form.bio}
                onChange={(e) => set("bio", e.target.value)}
                rows={4}
                className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl px-5 py-4 text-[14px] font-bold text-[#202224] focus:outline-none focus:border-[#4880FF] resize-none transition-all"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-4 mt-12 pt-10 border-t border-[#F1F4F9]">
            <button className="btn btn-secondary h-12 px-8 font-bold border-2 border-[#E0E0E0] hover:bg-gray-50">Cancel</button>
            <button className="btn btn-primary h-12 px-10 shadow-lg shadow-blue-500/20">Update Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}
