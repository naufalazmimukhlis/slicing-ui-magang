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
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Invoice</h2>
      </div>
      <div className="bg-white rounded-[20px] shadow-sm p-8">
        {/* Invoice Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <h3 className="text-[22px] font-bold text-[#202224] mb-1">
              Dash<span className="text-[#4880FF]">Stack</span>
            </h3>
            <p className="text-[13px] text-gray-400 font-semibold">6391 Elgin Street, Celina</p>
            <p className="text-[13px] text-gray-400 font-semibold">Delaware 10299</p>
            <p className="text-[13px] text-gray-400 font-semibold">billing@dashstack.com</p>
          </div>
          <div className="text-right">
            <div className="bg-[#4880FF] text-white px-6 py-2 rounded-xl inline-block mb-4">
              <span className="text-[16px] font-bold">INVOICE</span>
            </div>
            <div>
              <p className="text-[13px] font-semibold text-gray-400">Invoice No: <span className="text-[#202224] font-bold">#INV-2026-001</span></p>
              <p className="text-[13px] font-semibold text-gray-400 mt-1">Invoice Date: <span className="text-[#202224] font-bold">12 Nov 2026</span></p>
              <p className="text-[13px] font-semibold text-gray-400 mt-1">Due Date: <span className="text-[#F93C65] font-bold">25 Dec 2026</span></p>
            </div>
          </div>
        </div>

        {/* Bill To / From */}
        <div className="grid grid-cols-2 gap-8 mb-10 p-6 bg-[#F5F6FA] rounded-[16px]">
          <div>
            <p className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-3">Invoice To:</p>
            <h4 className="text-[16px] font-bold text-[#202224]">Austin Miller</h4>
            <p className="text-[13px] text-gray-400 font-semibold">Brookview</p>
            <p className="text-[13px] text-gray-400 font-semibold">2974 Brookview Dr.</p>
            <p className="text-[13px] text-gray-400 font-semibold">austin.miller@example.com</p>
            <p className="text-[13px] text-gray-400 font-semibold">+1 (555) 123-4567</p>
          </div>
          <div>
            <p className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-3">Pay To:</p>
            <h4 className="text-[16px] font-bold text-[#202224]">DashStack Inc.</h4>
            <p className="text-[13px] text-gray-400 font-semibold">1234 Main Street</p>
            <p className="text-[13px] text-gray-400 font-semibold">Suite 100, San Francisco</p>
            <p className="text-[13px] text-gray-400 font-semibold">billing@dashstack.com</p>
            <p className="text-[13px] text-gray-400 font-semibold">+1 (555) 987-6543</p>
          </div>
        </div>

        {/* Items Table */}
        <table className="dashstack-table mb-6">
          <thead>
            <tr>
              <th>#</th>
              <th>Item Description</th>
              <th>Quantity</th>
              <th>Base Cost</th>
              <th>Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i}>
                <td className="text-gray-400">{i + 1}</td>
                <td>
                  <p className="font-bold text-[#202224]">{item.name}</p>
                  <p className="text-[12px] text-gray-400 mt-0.5">{item.desc}</p>
                </td>
                <td>{item.qty}</td>
                <td>{item.rate}</td>
                <td className="font-bold text-[#202224]">{item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-72">
            <div className="flex justify-between py-2">
              <span className="text-[13px] font-semibold text-gray-400">Subtotal</span>
              <span className="text-[14px] font-bold text-[#202224]">$840.00</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[13px] font-semibold text-gray-400">Tax (10%)</span>
              <span className="text-[14px] font-bold text-[#202224]">$84.00</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[13px] font-semibold text-gray-400">Discount</span>
              <span className="text-[14px] font-bold text-[#F93C65]">-$50.00</span>
            </div>
            <div className="flex justify-between py-3 border-t-2 border-[#4880FF] mt-2">
              <span className="text-[15px] font-bold text-[#202224]">Total</span>
              <span className="text-[18px] font-extrabold text-[#4880FF]">$874.00</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
          <div>
            <p className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-2">Payment Info:</p>
            <p className="text-[13px] font-semibold text-[#202224]">Bank: Global Commerce Bank</p>
            <p className="text-[13px] font-semibold text-[#202224]">Account No: 1234 5678 9012 3456</p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-2.5 border border-gray-200 rounded-xl font-bold text-[13px] text-[#202224] hover:bg-[#F5F6FA] transition-colors flex items-center gap-2">
              <i className="fas fa-download"></i> Download
            </button>
            <button className="px-6 py-2.5 bg-[#4880FF] text-white rounded-xl font-bold text-[13px] hover:bg-[#3b6fe0] transition-colors flex items-center gap-2">
              <i className="fas fa-print"></i> Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
