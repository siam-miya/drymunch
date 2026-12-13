"use client";

import React, { useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { useCart } from "@/context/CartContext";
import CartHeaderBanner from "@/components/CartHeaderBanner";
import CartItemsList from "@/components/CartItemsList";
import CartBoosterAndVoucher from "@/components/CartBoosterAndVoucher";
import CartHarvestJourney from "@/components/CartHarvestJourney";
import CartOrderSummary from "@/components/CartOrderSummary";
import CartWhyChooseSection from "@/components/CartWhyChooseSection";

const CartPage = () => {
  const { items, addItem, updateQuantity, removeItem, totalCount, subtotal } =
    useCart();

  const [voucherCode, setVoucherCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);

  const handleApplyVoucher = (code) => {
    if (code === "SHUDDHO10" || code === "DRYMUNCH10") {
      setVoucherCode(code);
      setDiscountRate(0.1);
      toast.success(`Voucher ${code} applied (10% off)!`);
    } else {
      setVoucherCode(code);
      setDiscountRate(0);
      toast.error("Invalid voucher code. Try SHUDDHO10");
    }
  };

  const discountAmount = Math.round(subtotal * discountRate);
  const netSubtotal = Math.max(0, subtotal - discountAmount);

  return (
    <section className="w-full bg-[#FAF9F5] font-jakarta py-6 sm:py-10 lg:py-12 pb-24 lg:pb-12 border-b border-[#EFECE6]">
      <div className="container px-3.5 sm:px-6 lg:px-8">
        <CartHeaderBanner totalCount={totalCount} />

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl sm:rounded-[22px] border border-[#ECE8DF] p-7 sm:p-14 text-center shadow-2xs max-w-2xl mx-auto my-6">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#122911] mb-2">
              Your harvest cart is currently empty
            </h2>
            <p className="text-xs sm:text-sm text-[#5C635A] mb-6">
              Add freeze-dried fruits from our catalog or click the booster
              below to start your order.
            </p>
            <Link
              href="/category"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#0D3314] hover:bg-[#14471D] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              Browse Fruits
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7 items-start">
            {/* Left 8 Columns */}
            <div className="lg:col-span-8 space-y-4 sm:space-y-5 min-w-0">
              <CartBoosterAndVoucher
                onAddBooster={(boosterItem) =>
                  addItem(boosterItem, { openDrawer: false })
                }
                voucherCode={voucherCode}
                onApplyVoucher={handleApplyVoucher}
              />

              <CartItemsList
                items={items}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
              />

              <CartHarvestJourney />
            </div>

            {/* Right 4 Columns */}
            <div className="lg:col-span-4 min-w-0">
              <CartOrderSummary
                subtotal={subtotal}
                discountAmount={discountAmount}
                voucherCode={voucherCode}
              />
            </div>
          </div>
        )}

        <CartWhyChooseSection />
      </div>

      {/* Mobile Sticky Bottom Checkout Bar (< lg) */}
      {items.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-xs border-t border-[#E6E2D8] px-3.5 py-2.5 shadow-lg font-jakarta">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[9.5px] font-medium text-[#7A7E78] leading-none">
                Payable Amount
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-base sm:text-lg font-extrabold text-[#122911] leading-none">
                  ৳{netSubtotal.toLocaleString()}
                </span>
                <span className="text-[9px] font-bold text-[#7A7E78]">BDT</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="h-10 px-4 sm:px-5 rounded-xl bg-[#0D3314] hover:bg-[#14471D] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
            >
              <span>Proceed to Checkout</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="text-[8.5px] text-[#7A7E78] text-center mt-1.5 truncate">
            Dhaka (৳80) &amp; Nationwide (৳120) courier options selected at
            checkout
          </p>
        </div>
      )}
    </section>
  );
};

export default CartPage;