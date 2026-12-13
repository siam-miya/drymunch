"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BadgeCheck } from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "All Fruits / Category", href: "/category" },
  { label: "Nutrition Science", href: "/nutrition-science" },
  { label: "Freeze-Dry Tech", href: "/freeze-dry-tech" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

const Menubar = () => {
  const pathname = usePathname();

  return (
    <div className="w-full bg-white border-b border-[#EFECE6] font-jakarta">
      <div className="container px-4 sm:px-6 py-3 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
        {/* Left: Navigation Links */}
        <ul className="flex items-center gap-2 sm:gap-4 lg:gap-7 shrink-0">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className={`inline-flex items-center justify-center px-4 lg:px-5 py-2.5 rounded-xl text-sm lg:text-[15px] leading-none transition-all duration-200 ${
                    isActive
                      ? "bg-[#122911] text-white font-semibold shadow-xs"
                      : "text-[#1E221D] hover:bg-[#F3F2EE] font-medium"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Guarantee Badge */}
        <div className="hidden xl:flex items-center gap-2 shrink-0 text-[#8A5A1E] text-[14px] font-medium">
          <BadgeCheck className="w-5 h-5 stroke-[2] shrink-0" />
          <span>100% Preservative Free Guarantee</span>
        </div>
      </div>
    </div>
  );
};

export default Menubar;