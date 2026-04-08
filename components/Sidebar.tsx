"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: "fas fa-grid-2" },
  { label: "Products", href: "/products", icon: "fas fa-cart-shopping" },
  { label: "Favorites", href: "/favorites", icon: "fas fa-heart" },
  { label: "Inbox", href: "/inbox", icon: "fas fa-envelope" },
  { label: "Order Lists", href: "/order-lists", icon: "fas fa-list-check" },
  { label: "Product Stock", href: "/product-stock", icon: "fas fa-box" },
];

const pageItems = [
  { label: "Pricing", href: "/pricing", icon: "fas fa-tag" },
  { label: "Calender", href: "/calendar", icon: "fas fa-calendar" },
  { label: "To-Do", href: "/todo", icon: "fas fa-clipboard-check" },
  { label: "Contact", href: "/contact", icon: "fas fa-user" },
  { label: "Invoice", href: "/invoice", icon: "fas fa-file-invoice" },
  { label: "UI Elements", href: "/ui-elements", icon: "fas fa-diamond" },
  { label: "Team", href: "/team", icon: "fas fa-users" },
  { label: "Table", href: "/table", icon: "fas fa-table" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[250px] h-full bg-white border-r border-gray-100 flex flex-col flex-shrink-0 z-20">
      {/* Logo */}
      <div className="px-6 py-6 flex items-center gap-1">
        <span className="text-[22px] font-bold text-[#202224]">
          Dash<span className="text-[#4880FF]">Stack</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-4">
        <div className="flex flex-col gap-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-item ${pathname === item.href ? "active" : ""}`}
            >
              <i className={`${item.icon} w-5 text-center text-[16px]`}></i>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="mt-6 mb-3 px-4">
          <span className="text-[11px] font-bold text-[#202224] opacity-40 tracking-wider uppercase">
            Pages
          </span>
        </div>

        <div className="flex flex-col gap-1">
          {pageItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-item ${pathname === item.href ? "active" : ""}`}
            >
              <i className={`${item.icon} w-5 text-center text-[16px]`}></i>
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-gray-100 px-4 py-4 flex flex-col gap-1">
        <Link href="/settings" className={`sidebar-item ${pathname === "/settings" ? "active" : ""}`}>
          <i className="fas fa-gear w-5 text-center text-[16px]"></i>
          <span>Settings</span>
        </Link>
        <Link href="/login" className="sidebar-item">
          <i className="fas fa-right-from-bracket w-5 text-center text-[16px]"></i>
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}