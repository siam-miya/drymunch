"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Search,
  Headphones,
  ShoppingBag,
  User,
  Menu,
  X,
  HelpCircle,
} from "lucide-react";
import mainLogo from "./../../public/mainLogo.png";
import { useCart } from "@/context/CartContext";
import Menubar, { navItems } from "@/components/Menubar";
import TopCartDrawer from "@/components/TopCartDrawer";

const Navbar = () => {
  const pathname = usePathname();
  const { totalCount, subtotal } = useCart();

  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCartDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  return (
    <>
      <div className="w-full bg-[#FAF9F5] border-b border-[#EFECE6] font-jakarta shadow-2xs">
        <nav className="container px-3.5 sm:px-6 py-2.5 sm:py-3.5 md:py-4">
          {/* Mobile Bar (< md) */}
          <div className="flex md:hidden items-center justify-between gap-2">
            {/* Left: Hamburger + Logo */}
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="w-8 h-8 rounded-lg hover:bg-[#EFECE4] active:scale-95 flex items-center justify-center text-[#122911] transition-all cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5 stroke-[2.2]" />
              </button>

              <Link href="/" className="flex items-center min-w-0">
                <Image
                  src={mainLogo}
                  height={36}
                  width={180}
                  alt="Dry Munch Logo"
                  priority
                  className="h-7 w-auto object-contain"
                />
              </Link>
            </div>

            {/* Right: Search, Help, Cart Badge (Direct /cart on Mobile), User */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setMobileSearchOpen((prev) => !prev)}
                aria-label="Toggle search"
                className="w-8 h-8 rounded-full hover:bg-[#EFECE4] flex items-center justify-center text-[#122911] cursor-pointer"
              >
                {mobileSearchOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Search className="w-4 h-4 stroke-[2.1]" />
                )}
              </button>

              <Link
                href="/help-orders"
                aria-label="Help and Orders"
                className="w-8 h-8 rounded-full hover:bg-[#EFECE4] flex items-center justify-center text-[#5C635A]"
              >
                <HelpCircle className="w-4 h-4 stroke-[2]" />
              </Link>

              <Link
                href="/cart"
                aria-label="Go to shopping cart"
                className="relative w-8 h-8 rounded-full hover:bg-[#EFECE4] flex items-center justify-center text-[#122911]"
              >
                <ShoppingBag className="w-4 h-4 stroke-[2.1]" />
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F5A623] text-white text-[9px] font-extrabold flex items-center justify-center">
                  {totalCount}
                </span>
              </Link>

              <Link
                href="/login"
                aria-label="User Account"
                className="w-8 h-8 rounded-full bg-[#122911] hover:bg-[#1B3B19] text-white flex items-center justify-center"
              >
                <User className="w-4 h-4 stroke-[2.1]" />
              </Link>
            </div>
          </div>

          {/* Mobile Expandable Search Input */}
          {mobileSearchOpen && (
            <form onSubmit={handleSearch} className="mt-2.5 md:hidden">
              <div className="relative w-full flex items-center">
                <Search className="w-4 h-4 text-[#5C635A] absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pure dried mango, strawberry..."
                  className="w-full bg-[#F3F2EE] text-[#122911] placeholder-[#787E75] text-xs font-medium pl-10 pr-4 py-2.5 rounded-xl focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#122911]/20"
                />
              </div>
            </form>
          )}

          {/* Tablet & Desktop Bar (>= md) */}
          <div className="hidden md:flex items-center justify-between gap-4 lg:gap-8">
            {/* Left: Logo */}
            <Link href="/" className="flex items-center shrink-0 group">
              <Image
                src={mainLogo}
                height={43}
                width={243}
                alt="Dry Munch Logo"
                priority
                className="h-10 lg:h-11 w-auto object-contain group-hover:scale-105 transition-transform duration-200"
              />
            </Link>

            {/* Center: Search Bar */}
            <form
              onSubmit={handleSearch}
              className="flex items-center flex-1 max-w-[580px] mx-auto"
            >
              <div className="relative w-full flex items-center">
                <Search className="w-[18px] h-[18px] text-[#5C635A] absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pure dried mango, strawberry, pineapple..."
                  className="w-full bg-[#F3F2EE] text-[#122911] placeholder-[#787E75] text-sm font-medium pl-11 pr-4 py-3 rounded-xl border border-transparent focus:border-[#122911]/20 focus:bg-white focus:outline-none transition-all font-jakarta"
                />
              </div>
            </form>

            {/* Right: Action Pills (Help & Orders, Top Cart Drawer Trigger, Profile) */}
            <div className="flex items-center gap-3 lg:gap-3.5 shrink-0">
              <Link
                href="/help-orders"
                className="hidden xl:flex items-center gap-3 bg-[#F3F2EE] hover:bg-[#EAE8E1] px-5 py-2.5 rounded-full transition-colors"
              >
                <div className="text-[#8B5E2B] flex items-center justify-center">
                  <Headphones className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[13.5px] font-bold text-[#1A1D19]">
                    Help & Orders
                  </span>
                  <span className="text-[11px] font-medium text-[#7A7E78] mt-0.5">
                    9 AM - 10 PM
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                aria-label="Open top shopping cart drawer"
                className="flex items-center gap-3 bg-[#F3F2EE] hover:bg-[#EAE8E1] px-5 py-2.5 rounded-2xl transition-colors cursor-pointer"
              >
                <div className="relative flex items-center justify-center text-[#122911]">
                  <ShoppingBag className="w-[22px] h-[22px] stroke-[2]" />
                  <span className="absolute -top-2 -right-2 bg-[#F59E0B] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center shadow-xs">
                    {totalCount}
                  </span>
                </div>
                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[11px] font-medium text-[#666B64]">
                    Cart
                  </span>
                  <span className="text-[14px] sm:text-[15px] font-extrabold text-[#122911]">
                    ৳{subtotal.toLocaleString()}
                  </span>
                </div>
              </button>

              <Link
                href="/login"
                aria-label="User Account"
                className="flex items-center justify-center bg-[#122911] hover:bg-[#1B3B19] text-white px-6 lg:px-7 py-3 lg:py-3.5 rounded-full transition-colors shadow-xs"
              >
                <User className="w-5 h-5 stroke-[2]" />
              </Link>
            </div>
          </div>
        </nav>

        {/* Desktop Menubar */}
        <div className="hidden md:block">
          <Menubar />
        </div>
      </div>

      {/* Desktop/Tablet Top Slide-Down Cart Drawer */}
      <TopCartDrawer
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
      />

      {/* Mobile Left Navigation Drawer */}
      <div
        className={`fixed inset-0 z-[70] md:hidden flex transition-opacity duration-300 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileMenuOpen}
        aria-label="Mobile Navigation Menu"
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`relative z-10 w-[80%] max-w-xs bg-[#FAF9F5] h-full border-r border-[#E6E2D8] shadow-2xl p-5 flex flex-col justify-between transform transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#ECE8DF]">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <Image
                  src={mainLogo}
                  height={34}
                  width={160}
                  alt="Dry Munch Logo"
                  className="h-7 w-auto object-contain"
                />
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="w-8 h-8 rounded-full bg-white border border-[#E2DDD2] text-[#122911] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="space-y-1.5">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-4 py-2.5 rounded-xl text-sm transition-colors ${
                        isActive
                          ? "bg-[#122911] text-white font-semibold"
                          : "text-[#1E221D] hover:bg-[#F3F2EE] font-medium"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#ECE8DF] space-y-2.5 text-xs">
            <Link
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-white border border-[#E2DDD2] flex items-center justify-between font-bold text-[#122911]"
            >
              <span>Cart ({totalCount} items)</span>
              <span>৳{subtotal.toLocaleString()}</span>
            </Link>
            <Link
              href="/help-orders"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#EEF5EE] text-[#1D4722] font-bold flex items-center gap-2"
            >
              <Headphones className="w-4 h-4" />
              <span>Help & Orders (9 AM - 10 PM)</span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Navbar;