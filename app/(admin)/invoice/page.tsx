"use client";
import React from "react";

const items = [
  { name: "Website Design", desc: "UI/UX Design services for landing page", qty: 2, rate: "$20.00", total: "$40.00" },
  { name: "Mobile App Development", desc: "React Native app development", qty: 1, rate: "$500.00", total: "$500.00" },
  { name: "SEO Optimization", desc: "3 months SEO package", qty: 3, rate: "$50.00", total: "$150.00" },
  { name: "Content Writing", desc: "Blog posts and product descriptions", qty: 10, rate: "$15.00", total: "$150.00" },
];

export default function InvoicePage() {
  return (
    <div className="pb-10 animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="h1">Invoice</h1>
        <div className="flex gap-4">
            <button className="btn btn-secondary px-6">
                <i className="fas fa-download mr-2 text-[12px]"></i> Export PDF
            </button>
            <button className="btn btn-primary px-8 shadow-lg shadow-blue-500/20">
                <i className="fas fa-print mr-2 text-[12px]"></i> Print Invoice
            </button>
        </div>
      </div>

      <div className="card p-12 bg-white border border-[#E0E0E0] shadow-sm">
        {/* Invoice Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 mb-12">
          <div>
            <h2 className="text-[32px] font-bold text-[#202224] tracking-tight mb-4">
              Dash<span className="text-[#4880FF]">Stack</span>
            </h2>
            <div className="space-y-1">
                <p className="caption text-gray-400 font-black uppercase tracking-widest">Office Address</p>
                <p className="text-[14px] font-bold text-[#202224]">6391 Elgin Street, Celina</p>
                <p className="text-[14px] font-bold text-[#202224]">Delaware 10299, United States</p>
                <p className="text-[14px] font-bold text-[#202224]">contact@dashstack.com</p>
            </div>
          </div>
          <div className="text-left md:text-right">
            <div className="bg-[#4880FF] text-white px-8 py-3 rounded-2xl inline-block mb-6 shadow-lg shadow-blue-500/10">
              <span className="text-[18px] font-black uppercase tracking-[0.2em]">Invoice</span>
            </div>
            <div className="space-y-2">
              <p className="caption text-gray-400 font-bold uppercase tracking-widest">Invoice Number: <span className="text-[#202224] font-black ml-2">#INV-2026-001</span></p>
              <p className="caption text-gray-400 font-bold uppercase tracking-widest">Date Issued: <span className="text-[#202224] font-black ml-2">12 Nov 2026</span></p>
              <p className="caption text-gray-400 font-bold uppercase tracking-widest">Valid Until: <span className="text-[#F93C65] font-black ml-2">25 Dec 2026</span></p>
            </div>
          </div>
        </div>

        {/* Bill To / From */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-[#F1F4F9] rounded-2xl overflow-hidden mb-12">
          <div className="p-8 bg-gray-50/50 border-r border-[#F1F4F9]">
            <p className="caption text-gray-400 font-black uppercase tracking-widest mb-4">Billing To:</p>
            <h4 className="text-[18px] font-extrabold text-[#202224] mb-2">Austin Miller</h4>
            <div className="space-y-1 opacity-70">
                <p className="text-[14px] font-bold">Brookview Tech Solutions</p>
                <p className="text-[14px] font-bold">2974 Brookview Dr, San Jose</p>
                <p className="text-[14px] font-bold">austin.miller@example.com</p>
                <p className="text-[14px] font-bold">+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="p-8 bg-white">
            <p className="caption text-gray-400 font-black uppercase tracking-widest mb-4">Payment Method:</p>
            <div className="flex items-center gap-4 mb-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center p-1">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1000px-Mastercard-logo.svg.png" className="h-full object-contain" alt="Mastercard" />
                </div>
                <div>
                    <p className="text-[14px] font-bold text-[#202224]">Mastercard •••• 4567</p>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Expiry: 12/28</p>
                </div>
            </div>
            <div className="space-y-1 opacity-70">
                <p className="text-[14px] font-bold">Transaction ID: #TID-009988</p>
                <p className="text-[14px] font-bold">Payment Status: <span className="text-[#00B69B]">Success</span></p>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="overflow-hidden rounded-2xl border border-[#F1F4F9] mb-10">
            <table className="dashstack-table w-full">
                <thead>
                    <tr className="bg-gray-50">
                        <th className="w-[80px]">Ref.</th>
                        <th>Product / Service</th>
                        <th className="text-center">Qty</th>
                        <th className="text-right">Rate</th>
                        <th className="text-right">Total</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item, i) => (
                    <tr key={i} className="hover:bg-gray-50/30 transition-colors">
                        <td className="caption font-black text-gray-400">{i + 1}</td>
                        <td className="py-6">
                            <p className="text-[15px] font-bold text-[#202224]">{item.name}</p>
                            <p className="text-[12px] text-gray-400 font-semibold mt-1">{item.desc}</p>
                        </td>
                        <td className="text-center font-bold">{item.qty}</td>
                        <td className="text-right font-bold text-gray-400">{item.rate}</td>
                        <td className="text-right font-bold text-[#202224]">{item.total}</td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {/* Totals Section */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
            <div className="max-w-md">
                <p className="caption text-gray-400 font-black uppercase tracking-widest mb-3">Notes & Instructions:</p>
                <p className="text-[13px] font-bold text-gray-400 leading-relaxed">
                    Please ensure payment is made within 30 days of invoice issuance. Late payments may be subject to a 2% monthly interest fee. For bank transfers, use the invoice number as the reference.
                </p>
            </div>
            <div className="w-full md:w-[360px] space-y-4">
                <div className="flex justify-between items-center bg-gray-50/50 p-4 rounded-xl border border-transparent">
                    <span className="text-[14px] font-bold text-gray-400">Net Subtotal</span>
                    <span className="text-[16px] font-bold text-[#202224]">$840.00</span>
                </div>
                <div className="flex justify-between items-center px-4">
                    <span className="text-[14px] font-bold text-gray-400">VAT (10%)</span>
                    <span className="text-[16px] font-bold text-[#202224]">$84.00</span>
                </div>
                <div className="flex justify-between items-center px-4">
                    <span className="text-[14px] font-bold text-gray-400">Seasonal Discount</span>
                    <span className="text-[16px] font-bold text-[#F93C65]">-$50.00</span>
                </div>
                <div className="flex justify-between items-center bg-[#4880FF] text-white p-6 rounded-2xl shadow-xl shadow-blue-500/20">
                    <span className="text-[18px] font-black uppercase tracking-widest">Total Amount</span>
                    <span className="text-[32px] font-black tracking-tight leading-none">$874.00</span>
                </div>
            </div>
        </div>

        {/* Brand Signoff */}
        <div className="mt-12 pt-10 border-t border-[#F1F4F9] text-center">
            <p className="text-[14px] font-bold text-gray-400 italic">
                Thank you for choosing <span className="text-[#4880FF] not-italic">DashStack</span> for your business needs. 
            </p>
        </div>
      </div>
    </div>
  );
}
