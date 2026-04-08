"use client";
import React, { useState } from "react";

const products = [
  { name: "Apple Watch Series 4", price: "$120.00", category: "Digital Product", rating: 4, reviews: 131, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" },
  { name: "Microsoft Surface Pro", price: "$540.00", category: "Digital Product", rating: 4, reviews: 42, img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&q=80" },
  { name: "Smart Watch Series 3", price: "$80.00", category: "Digital Product", rating: 4, reviews: 63, img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&q=80" },
  { name: "HP Laptop Core i7", price: "$540.00", category: "Laptop", rating: 5, reviews: 131, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&q=80" },
  { name: "iPhone 13 Pro Max", price: "$999.00", category: "Smartphone", rating: 5, reviews: 63, img: "https://images.unsplash.com/photo-1632661674596-618d8e075571?w=300&q=80" },
  { name: "Beats Headphone", price: "$89.00", category: "Accessories", rating: 4, reviews: 42, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
];

export default function ProductsPage() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const toggle = (i: number) => setFavorites((f) => f.includes(i) ? f.filter((x) => x !== i) : [...f, i]);

  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Products</h2>
      </div>

      {/* Banner */}
      <div className="relative bg-[#4880FF] rounded-[20px] p-10 overflow-hidden mb-8 text-white min-h-[260px] flex flex-col justify-center">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white opacity-5 rounded-full -mr-20 -mt-20" />
        <div className="absolute bottom-0 right-20 w-[200px] h-[200px] bg-white opacity-5 rounded-full" />
        <div className="absolute top-10 right-60 w-[100px] h-[100px] bg-white opacity-5 rounded-full" />
        <div className="relative z-10 max-w-lg">
          <p className="text-[13px] font-semibold opacity-80 mb-2">September 12-22</p>
          <h3 className="text-[34px] font-extrabold leading-tight mb-3">
            Enjoy free home delivery<br />in this summer
          </h3>
          <p className="text-[14px] opacity-70 mb-6 max-w-sm">
            Designer Dresses - Pick from trendy Designer Dress.
          </p>
          <button className="bg-[#FF7A50] hover:bg-[#ff6a3a] text-white px-8 py-3 rounded-xl font-bold text-[14px] transition-all inline-flex items-center gap-2">
            <i className="fas fa-bag-shopping"></i>
            Get Started
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-[20px] shadow-sm relative group hover:shadow-md transition-shadow">
            <button
              onClick={() => toggle(i)}
              className={`absolute top-5 right-5 text-[18px] transition-colors ${favorites.includes(i) ? "text-red-500" : "text-gray-200 hover:text-red-400"}`}
            >
              <i className={`${favorites.includes(i) ? "fas" : "far"} fa-heart`}></i>
            </button>

            <div className="relative flex items-center justify-center h-44 mb-5">
              <img src={item.img} alt={item.name} className="h-full w-full object-contain drop-shadow-lg transition-transform group-hover:scale-105" onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/200?text=Product"; }} />
            </div>

            <p className="text-[12px] font-semibold text-[#4880FF] mb-1">{item.category}</p>
            <h4 className="text-[16px] font-bold text-[#202224] mb-1 truncate">{item.name}</h4>
            <p className="text-[#4880FF] font-extrabold text-[15px] mb-3">{item.price}</p>

            <div className="flex items-center gap-2 mb-5">
              <div className="flex text-orange-400 text-[11px] gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <i key={j} className={`fas fa-star ${j >= item.rating ? "text-gray-200" : ""}`}></i>
                ))}
              </div>
              <span className="text-[12px] font-semibold text-gray-400">({item.reviews})</span>
            </div>

            <button className="w-full py-2.5 bg-[#F5F6FA] text-[#202224] font-bold rounded-xl text-[13px] hover:bg-[#4880FF] hover:text-white transition-colors">
              Edit Product
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}