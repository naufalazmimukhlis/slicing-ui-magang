"use client";
import React, { useState } from "react";

const plans = [
  {
    name: "Free",
    price: { monthly: "$0", yearly: "$0" },
    features: ["Free Setup", "Bandwidth Limit 1 GB", "1 User Connection", "No Analytics Report", "No Public API Access", "No Plugins Integration", "No Custom Content Management"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Basic",
    price: { monthly: "$14.99", yearly: "$149.99" },
    features: ["Free Setup", "Bandwidth Limit 10 GB", "10 User Connection", "Analytics Report", "No Public API Access", "No Plugins Integration", "No Custom Content Management"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Standard",
    price: { monthly: "$49.99", yearly: "$499.99" },
    features: ["Free Setup", "Bandwidth Limit 10 GB", "20 User Connection", "Analytics Report", "Public API Access", "Plugins Integration", "No Custom Content Management"],
    cta: "Get Started",
    featured: true,
  },
  {
    name: "Premium",
    price: { monthly: "$89.99", yearly: "$899.99" },
    features: ["Free Setup", "Bandwidth Limit 10 GB", "Unlimited Connection", "Analytics Report", "Public API Access", "Plugins Integration", "Custom Content Management"],
    cta: "Get Started",
    featured: false,
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Pricing</h2>
      </div>

      {/* Toggle */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <span className={`text-[14px] font-bold ${!yearly ? "text-[#202224]" : "text-gray-400"}`}>Monthly</span>
        <button
          onClick={() => setYearly(!yearly)}
          className={`w-14 h-7 rounded-full transition-colors relative ${yearly ? "bg-[#4880FF]" : "bg-gray-300"}`}
        >
          <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform ${yearly ? "translate-x-7" : "translate-x-0.5"}`} />
        </button>
        <span className={`text-[14px] font-bold ${yearly ? "text-[#202224]" : "text-gray-400"}`}>Yearly</span>
        {yearly && <span className="bg-[#4AD99120] text-[#4AD991] text-[12px] font-bold px-3 py-1 rounded-full">Save 17%</span>}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan, i) => (
          <div key={i} className={`pricing-card relative ${plan.featured ? "featured shadow-xl" : "shadow-sm"}`}>
            {plan.featured && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4880FF] text-white text-[11px] font-bold px-4 py-1 rounded-full">
                Most Popular
              </div>
            )}
            <h3 className="text-[16px] font-bold text-[#202224] mb-2">{plan.name}</h3>
            <p className="text-[12px] text-gray-400 font-semibold mb-4">Monthly Charge</p>
            <div className="text-[40px] font-extrabold text-[#4880FF] mb-6">
              {yearly ? plan.price.yearly : plan.price.monthly}
            </div>
            <div className="border-t border-gray-100 pt-6 flex flex-col gap-3 mb-6">
              {plan.features.map((f, j) => (
                <div key={j} className={`flex items-center gap-3 text-[13px] font-semibold ${f.startsWith("No") ? "text-gray-400 line-through" : "text-[#202224]"}`}>
                  <i className={`fas ${f.startsWith("No") ? "fa-times text-gray-300" : "fa-check text-[#4AD991]"} text-[12px] w-4`}></i>
                  {f.replace("No ", "")}
                </div>
              ))}
            </div>
            <button className={`w-full py-3 rounded-xl font-bold text-[14px] transition-all ${plan.featured ? "bg-[#4880FF] text-white hover:bg-[#3b6fe0]" : "border-2 border-[#4880FF] text-[#4880FF] hover:bg-[#4880FF] hover:text-white"}`}>
              {plan.cta}
            </button>
            <p className="text-[11px] text-gray-400 mt-3 font-semibold">Start Your 30 Day Free Trial</p>
          </div>
        ))}
      </div>
    </div>
  );
}
