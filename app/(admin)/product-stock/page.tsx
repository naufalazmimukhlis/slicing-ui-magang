"use client";
import React from "react";

const stocks = [
  { name: "Apple Watch Series 4", category: "Digital Product", price: "$690.00", piece: 63, colors: ["#FF6B6B", "#4880FF", "#4AD991"], img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80" },
  { name: "Microsoft Headsquare", category: "Digital Product", price: "$190.00", piece: 13, colors: ["#202224", "#8280FF"], img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80" },
  { name: "Women's Dress", category: "Fashion", price: "$640.00", piece: 635, colors: ["#FF9066", "#FEC53D", "#F93C65"], img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=200&q=80" },
  { name: "Samsung A50", category: "Mobile", price: "$400.00", piece: 167, colors: ["#202224", "#4880FF"], img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200&q=80" },
  { name: "HP Laptop Core i7", category: "Laptop", price: "$540.00", piece: 25, colors: ["#8280FF", "#202224"], img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&q=80" },
  { name: "iPhone 13 Pro Max", category: "Mobile", price: "$999.00", piece: 49, colors: ["#202224", "#F5F6FA", "#4880FF"], img: "https://images.unsplash.com/photo-1632661674596-618d8e075571?w=200&q=80" },
  { name: "Leather Jacket", category: "Fashion", price: "$320.00", piece: 214, colors: ["#202224", "#6B4423"], img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80" },
  { name: "Nike Sneakers", category: "Footwear", price: "$185.00", piece: 532, colors: ["#FFFFFF", "#FF6B6B", "#202224"], img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80" },
];

export default function ProductStockPage() {
  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">Product Stock</h2>
      </div>
      <div className="bg-white rounded-[20px] shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input type="text" placeholder="Search products..." className="pl-9 pr-4 py-2.5 bg-[#F5F6FA] border border-gray-200 rounded-lg text-[13px] focus:outline-none focus:border-[#4880FF]" />
          </div>
          <button className="bg-[#4880FF] text-white px-5 py-2.5 rounded-xl font-bold text-[13px] flex items-center gap-2 hover:bg-[#3b6fe0] transition-colors">
            <i className="fas fa-plus"></i>
            Add Product
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="dashstack-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Piece</th>
                <th>Colors</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((s, i) => (
                <tr key={i}>
                  <td>
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F5F6FA]">
                      <img src={s.img} alt={s.name} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/50?text=P"; }} />
                    </div>
                  </td>
                  <td className="font-bold">{s.name}</td>
                  <td className="opacity-60">{s.category}</td>
                  <td className="font-bold text-[#4880FF]">{s.price}</td>
                  <td>
                    <span className={`font-bold ${s.piece < 30 ? "text-[#F93C65]" : s.piece < 100 ? "text-[#FEC53D]" : "text-[#4AD991]"}`}>
                      {s.piece}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      {s.colors.map((c, j) => (
                        <div key={j} className="w-5 h-5 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-[#4880FF20] rounded-lg transition-colors">
                        <i className="fas fa-pen text-[#4880FF] text-sm"></i>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-[#F93C6520] rounded-lg transition-colors">
                        <i className="fas fa-trash text-[#F93C65] text-sm"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
