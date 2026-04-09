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
    <div className="pb-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="h1">Pricing</h1>
      </div>

      {/* Toggle */}
      <div className="flex flex-col items-center justify-center gap-6 mb-12">
        <div className="flex items-center gap-4">
            <span className={`text-[15px] font-bold ${!yearly ? "text-[#202224]" : "text-gray-400"}`}>Monthly</span>
            <button
            onClick={() => setYearly(!yearly)}
            className={`w-14 h-7 rounded-full transition-all relative ${yearly ? "bg-[#4880FF]" : "bg-gray-300"}`}
            >
            <div className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-lg transition-transform ${yearly ? "translate-x-7" : "translate-x-0.5"}`} />
            </button>
            <span className={`text-[15px] font-bold ${yearly ? "text-[#202224]" : "text-gray-400"}`}>Yearly</span>
        </div>
        {yearly && (
            <span className="bg-[#4AD99120] text-[#00B69B] text-[12px] font-extrabold px-4 py-1.5 rounded-full border border-emerald-100 shadow-sm animate-bounce">
                Special Offer: Save 17% via Yearly Billing
            </span>
        )}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan, i) => (
          <div key={i} className={`card flex flex-col items-center text-center p-10 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border-2 ${plan.featured ? "border-[#4880FF] bg-white" : "border-transparent bg-white shadow-sm"}`}>
            {plan.featured && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#4880FF] text-white text-[11px] font-black uppercase tracking-widest px-6 py-1.5 rounded-full shadow-lg">
                Recommended
              </div>
            )}
            <h3 className="h2 mb-2">{plan.name}</h3>
            <p className="caption mb-10 text-gray-400 font-bold uppercase tracking-widest">Pricing Plan</p>
            
            <div className="flex items-start justify-center gap-1 mb-10 group">
                <span className="text-[20px] font-bold text-[#4880FF] mt-2">$</span>
                <span className="text-[52px] font-bold text-[#4880FF] leading-none tracking-tight group-hover:scale-110 transition-transform">
                   {yearly ? plan.price.yearly.replace("$", "") : plan.price.monthly.replace("$", "")}
                </span>
            </div>

            <div className="w-full border-t border-[#E0E0E0] pt-10 flex flex-col gap-5 mb-10">
              {plan.features.map((f, j) => (
                <div key={j} className={`flex items-center gap-4 text-[14px] font-bold ${f.startsWith("No") ? "text-gray-300 line-through opacity-50" : "text-[#202224]"}`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${f.startsWith("No") ? "bg-gray-100" : "bg-emerald-50 text-emerald-500"}`}>
                    <i className={`fas ${f.startsWith("No") ? "fa-times" : "fa-check"} text-[10px]`}></i>
                  </div>
                  <span className="flex-1 text-left">{f.replace("No ", "")}</span>
                </div>
              ))}
            </div>

            <button className={`btn w-full h-[52px] text-[15px] font-bold uppercase tracking-widest transition-all ${plan.featured ? "btn-primary shadow-xl shadow-blue-500/20" : "bg-white border-2 border-[#4880FF] text-[#4880FF] hover:bg-[#4880FF] hover:text-white"}`}>
              {plan.cta}
            </button>
            
            <p className="caption mt-6 font-bold cursor-pointer hover:text-[#4880FF] transition-colors underline underline-offset-4">Terms & Conditions</p>
          </div>
        ))}
      </div>
    </div>
  );
}
