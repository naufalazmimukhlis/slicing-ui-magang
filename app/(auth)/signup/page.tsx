"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [form, setForm] = useState({ email: "", username: "", password: "" });
  const [agree, setAgree] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="animate-fade-in">
      <h2 className="text-[30px] font-black text-[#202224] text-center mb-2 tracking-tighter">Join DashStack</h2>
      <p className="caption text-gray-400 font-bold text-center mb-10 uppercase tracking-widest">
        Create a new administrator account
      </p>

      <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        {/* Email */}
        <div>
          <label className="caption mb-2 block font-black uppercase tracking-widest text-gray-400">Email Address</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="new_admin@dashstack.com"
            className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl px-5 py-3.5 text-[14px] font-bold text-[#202224] focus:outline-none focus:border-[#4880FF] transition-all"
          />
        </div>

        {/* Username */}
        <div>
          <label className="caption mb-2 block font-black uppercase tracking-widest text-gray-400">Full Name</label>
          <input
            type="text"
            value={form.username}
            onChange={(e) => set("username", e.target.value)}
            placeholder="John Doe"
            className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl px-5 py-3.5 text-[14px] font-bold text-[#202224] focus:outline-none focus:border-[#4880FF] transition-all"
          />
        </div>

        {/* Password */}
        <div>
          <label className="caption mb-2 block font-black uppercase tracking-widest text-gray-400">Security Password</label>
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#F5F6FA] border-2 border-transparent rounded-xl px-5 py-3.5 pr-12 text-[14px] font-bold text-[#202224] focus:outline-none focus:border-[#4880FF] transition-all"
            />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-[#4880FF] transition-colors">
              <i className={`fas ${showPass ? "fa-eye-slash" : "fa-eye"} text-[16px]`}></i>
            </button>
          </div>
        </div>

        {/* Terms */}
        <label className="flex items-start gap-3 cursor-pointer group mt-2">
          <div
            onClick={() => setAgree(!agree)}
            className={`w-6 h-6 rounded-lg flex items-center justify-center border-2 mt-0.5 flex-shrink-0 transition-all ${agree ? "bg-[#4880FF] border-[#4880FF] shadow-lg shadow-blue-500/20" : "border-gray-200 group-hover:border-[#4880FF]"}`}
          >
            {agree && <i className="fas fa-check text-white text-[12px]"></i>}
          </div>
          <span className="text-[13px] font-bold text-[#202224] leading-tight">
            I certify that I agree to all the <a href="#" className="text-[#4880FF] underline">Terms of Service</a> and <a href="#" className="text-[#4880FF] underline">Data Privacy Policies</a>.
          </span>
        </label>

        {/* Sign Up Button */}
        <button
          type="submit"
          className="btn btn-primary w-full h-[58px] text-[16px] uppercase tracking-[0.2em] shadow-xl shadow-blue-500/20 mt-4"
        >
          Create Free Account
        </button>

        {/* Divider */}
        <div className="flex items-center gap-6 my-2">
          <div className="flex-1 h-px bg-gray-100"></div>
          <span className="caption font-bold text-gray-300">OR</span>
          <div className="flex-1 h-px bg-gray-100"></div>
        </div>

        {/* Google */}
        <button type="button" className="btn btn-secondary w-full h-[54px] border-2 border-gray-100 hover:border-[#4880FF] text-[14px] flex items-center justify-center gap-3">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" className="w-5 h-5" alt="Google" />
          Join with Google
        </button>

        <p className="text-center text-[14px] font-bold text-gray-400 mt-4">
          Joined us before?{" "}
          <Link href="/login" className="text-[#4880FF] underline underline-offset-4 hover:opacity-80 transition-opacity">Login to Portal</Link>
        </p>
      </form>
    </div>
  );
}
