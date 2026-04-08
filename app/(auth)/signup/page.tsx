"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [form, setForm] = useState({ email: "", username: "", password: "", confirm: "" });
  const [agree, setAgree] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="bg-white rounded-[24px] shadow-2xl p-10">
      {/* Logo */}
      <div className="text-center mb-8">
        <h1 className="text-[26px] font-bold text-[#202224]">
          Dash<span className="text-[#4880FF]">Stack</span>
        </h1>
      </div>

      <h2 className="text-[28px] font-extrabold text-[#202224] text-center mb-2">Create an Account</h2>
      <p className="text-[14px] text-gray-400 font-semibold text-center mb-8">
        Create a account to continue
      </p>

      <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        {/* Email */}
        <div>
          <label className="text-[13px] font-bold text-[#202224] mb-2 block">Email address:</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="esteban_schiller@gmail.com"
            className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3.5 text-[14px] font-semibold text-[#202224] placeholder:text-gray-400 focus:outline-none focus:border-[#4880FF] transition-colors"
          />
        </div>

        {/* Username */}
        <div>
          <label className="text-[13px] font-bold text-[#202224] mb-2 block">Username</label>
          <input
            type="text"
            value={form.username}
            onChange={(e) => set("username", e.target.value)}
            placeholder="John Doe"
            className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3.5 text-[14px] font-semibold text-[#202224] placeholder:text-gray-400 focus:outline-none focus:border-[#4880FF] transition-colors"
          />
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[13px] font-bold text-[#202224]">Password</label>
            <span className="text-[11px] text-gray-400">Min 8 characters</span>
          </div>
          <div className="relative">
            <input
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3.5 pr-12 text-[14px] font-semibold text-[#202224] focus:outline-none focus:border-[#4880FF] transition-colors"
            />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <i className={`fas ${showPass ? "fa-eye-slash" : "fa-eye"} text-[16px]`}></i>
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="text-[13px] font-bold text-[#202224] mb-2 block">Forget Password?</label>
          <input
            type="password"
            value={form.confirm}
            onChange={(e) => set("confirm", e.target.value)}
            placeholder="••••••••"
            className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3.5 text-[14px] font-semibold text-[#202224] focus:outline-none focus:border-[#4880FF] transition-colors"
          />
        </div>

        {/* Terms */}
        <label className="flex items-start gap-3 cursor-pointer">
          <div
            onClick={() => setAgree(!agree)}
            className={`w-5 h-5 rounded flex items-center justify-center border-2 mt-0.5 flex-shrink-0 transition-colors ${agree ? "bg-[#4880FF] border-[#4880FF]" : "border-gray-300"}`}
          >
            {agree && <i className="fas fa-check text-white text-[10px]"></i>}
          </div>
          <span className="text-[13px] font-semibold text-[#202224] leading-tight">
            I agree to all the{" "}
            <a href="#" className="text-[#4880FF] hover:underline">Terms</a>
            {" & "}
            <a href="#" className="text-[#4880FF] hover:underline">Privacy Policies</a>
          </span>
        </label>

        {/* Sign Up Button */}
        <button
          type="submit"
          className="w-full bg-[#4880FF] text-white py-4 rounded-xl font-bold text-[15px] hover:bg-[#3b6fe0] transition-colors shadow-lg shadow-[#4880FF40] mt-1"
        >
          Create Account
        </button>

        {/* Divider */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-[12px] font-semibold text-gray-400">or continue with</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Google */}
        <button type="button" className="w-full border-2 border-gray-200 py-3.5 rounded-xl font-bold text-[14px] text-[#202224] flex items-center justify-center gap-3 hover:border-[#4880FF] transition-colors">
          <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 002.38-5.88c0-.57-.05-.66-.15-1.18z"/><path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 01-7.18-2.54H1.83v2.07A8 8 0 008.98 17z"/><path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 010-3.04V5.41H1.83a8 8 0 000 7.18l2.67-2.07z"/><path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 001.83 5.4L4.5 7.49a4.77 4.77 0 014.48-3.3z"/></svg>
          Continue with Google
        </button>

        <p className="text-center text-[13px] font-semibold text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="text-[#4880FF] font-bold hover:underline">Login</Link>
        </p>
      </form>
    </div>
  );
}
