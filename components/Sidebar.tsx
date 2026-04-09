"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Products", href: "/products" },
  { label: "Favorites", href: "/favorites" },
  { label: "Inbox", href: "/inbox" },
  { label: "Order Lists", href: "/order-lists" },
  { label: "Product Stock", href: "/product-stock" },
];

const pageItems = [
  { label: "Pricing", href: "/pricing" },
  { label: "Calendar", href: "/calendar" },
  { label: "To-Do", href: "/todo" },
  { label: "Contact", href: "/contact" },
  { label: "Invoice", href: "/invoice" },
  { label: "UI Elements", href: "/ui-elements" },
  { label: "Team", href: "/team" },
  { label: "Table", href: "/table" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[240px] h-full bg-white border-r border-[#E0E0E0] flex flex-col flex-shrink-0 z-20">
      {/* Logo */}
      <div className="px-8 py-8 flex items-center">
        <span className="text-[24px] font-bold text-[#202224] tracking-tight">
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
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="mt-8 mb-4 px-6">
          <span className="text-[12px] font-bold text-[#202224] opacity-40 tracking-wider uppercase">
            Pages
          </span>
        </div>

        <div className="flex flex-col gap-1">
          {pageItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-item ${pathname === item.style ? "active" : pathname === item.href ? "active" : ""}`}
            >
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-gray-100 px-4 py-4 flex flex-col gap-1">
        <Link href="/settings" className={`sidebar-item ${pathname === "/settings" ? "active" : ""}`}>
          <span>Settings</span>
        </Link>
        <Link href="/login" className="sidebar-item">
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );
}