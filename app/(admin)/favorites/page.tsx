"use client";
import React, { useState } from "react";

const favProducts = [
  { name: "Apple Watch Series 4", price: "$120.00", category: "Digital Product", rating: 4, reviews: 131, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80" },
  { name: "iPhone 13 Pro Max", price: "$999.00", category: "Smartphone", rating: 5, reviews: 63, img: "https://images.unsplash.com/photo-1632661674596-618d8e075571?w=300&q=80" },
  { name: "Beats Headphone", price: "$89.00", category: "Accessories", rating: 4, reviews: 42, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
  { name: "Microsoft Surface Pro", price: "$540.00", category: "Digital Product", rating: 4, reviews: 42, img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&q=80" },
  { name: "HP Laptop Core i7", price: "$540.00", category: "Laptop", rating: 5, reviews: 131, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&q=80" },
  { name: "Samsung Galaxy S22", price: "$799.00", category: "Smartphone", rating: 4, reviews: 88, img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&q=80" },
];

export default function FavoritesPage() {
  const [favs, setFavs] = useState<number[]>(favProducts.map((_, i) => i));
  const toggle = (i: number) => setFavs((f) => f.includes(i) ? f.filter((x) => x !== i) : [...f, i]);

  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Favorites</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favProducts.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-[20px] shadow-sm relative group hover:shadow-md transition-shadow">
            <button
              onClick={() => toggle(i)}
              className={`absolute top-5 right-5 text-[20px] transition-colors ${favs.includes(i) ? "text-red-500" : "text-gray-200 hover:text-red-400"}`}
            >
              <i className={`${favs.includes(i) ? "fas" : "far"} fa-heart`}></i>
            </button>
            <div className="flex items-center justify-center h-44 mb-5">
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