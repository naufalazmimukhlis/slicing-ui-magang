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
    <div className="pb-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="h1">Products</h1>
      </div>

      {/* Banner */}
      <div className="relative bg-[#4880FF] rounded-[20px] p-12 overflow-hidden mb-10 text-white min-h-[280px] flex flex-col justify-center shadow-xl shadow-blue-500/10">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-white opacity-5 rounded-full -mr-20 -mt-20" />
        <div className="absolute bottom-[-10%] right-20 w-[200px] h-[200px] bg-white opacity-5 rounded-full" />
        <div className="relative z-10 max-w-lg">
          <p className="caption text-white opacity-80 mb-2 uppercase tracking-[0.2em]">Limited Offer • September 2026</p>
          <h2 className="text-[38px] font-bold leading-[1.1] mb-4 tracking-tighter">
            Free Home Delivery<br />This Summer Season
          </h2>
          <p className="body-m text-white opacity-70 mb-8 max-w-sm">
            Explore our curated selection of premium electronics with guaranteed next-day delivery.
          </p>
          <button className="btn bg-[#FF7A50] hover:bg-[#ff6a3a] text-white px-10 py-3.5 shadow-lg shadow-orange-500/20 text-[14px]">
            Get Started Now
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((item, i) => (
          <div key={i} className="card relative group">
            <button
              onClick={() => toggle(i)}
              className={`absolute top-6 right-6 text-[20px] transition-all hover:scale-110 ${favorites.includes(i) ? "text-red-500" : "text-gray-200 hover:text-red-400"}`}
            >
              <i className={`${favorites.includes(i) ? "fas" : "far"} fa-heart`}></i>
            </button>

            <div className="relative flex items-center justify-center h-48 mb-6 overflow-hidden rounded-xl bg-gray-50 px-4">
              <img 
                src={item.img} 
                alt={item.name} 
                className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110" 
              />
            </div>

            <div className="space-y-1">
              <p className="caption text-[#4880FF] uppercase tracking-widest">{item.category}</p>
              <h4 className="h3 line-clamp-1">{item.name}</h4>
              <p className="text-[#4880FF] font-bold text-[18px] mt-1">{item.price}</p>
            </div>

            <div className="flex items-center gap-2 mt-3 mb-6">
              <div className="flex text-orange-400 text-[12px] gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <i key={j} className={`fas fa-star ${j >= item.rating ? "text-gray-200" : ""}`}></i>
                ))}
              </div>
              <span className="caption">({item.reviews} reviews)</span>
            </div>

            <button className="btn btn-secondary w-full py-3 h-auto border-[#E0E0E0] hover:bg-[#4880FF] hover:text-white transition-all font-bold">
              Product Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}