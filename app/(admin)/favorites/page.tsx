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
    <div className="pb-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="h1">Favorites</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {favProducts.map((item, i) => (
          <div key={i} className="card relative group">
            <button
              onClick={() => toggle(i)}
              className={`absolute top-6 right-6 text-[20px] transition-all hover:scale-110 ${favs.includes(i) ? "text-red-500" : "text-gray-200 hover:text-red-400"}`}
            >
              <i className={`${favs.includes(i) ? "fas" : "far"} fa-heart`}></i>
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
              View Product
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}