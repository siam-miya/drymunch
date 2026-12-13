import React from "react";
import Link from "next/link";

const CartOrderSummary = ({
  subtotal = 0,
  discountAmount = 0,
  voucherCode = "",
}) => {
  const netSubtotal = Math.max(0, subtotal - discountAmount);

  return (
    <div className="space-y-3.5 sm:space-y-4 font-jakarta lg:sticky lg:top-24">
      {/* Main Order Summary Card */}
      <div className="bg-white rounded-2xl sm:rounded-[20px] border border-[#ECE8DF] p-4 sm:p-6 shadow-2xs space-y-3.5 sm:space-y-4">
        <div className="flex items-center justify-between gap-2 pb-2.5 sm:pb-3 border-b border-[#F2EFE7]">
          <h2 className="font-playfair text-lg sm:text-xl font-bold text-[#122911]">
            Harvest Bill Breakdown
          </h2>
          <span className="text-[9px] font-bold uppercase tracking-[0.08em] text-[#7A7E78]">
            PRE-TAX DIRECT
          </span>
        </div>

        <div className="space-y-2.5 text-[11px] sm:text-xs">
          <div className="flex items-center justify-between gap-2 text-[#5C635A]">
            <span>Harvest Subtotal</span>
            <span className="font-bold text-[#122911]">
              ৳{subtotal.toLocaleString()}
            </span>
          </div>

          {discountAmount > 0 && (
            <div className="flex items-center justify-between gap-2 text-[#2E7D32]">
              <span>Voucher ({voucherCode})</span>
              <span className="font-bold">
                −৳{discountAmount.toLocaleString()}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 text-[#5C635A]">
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <span className="text-[#8B5E2B] shrink-0">🍃</span>
              <span className="truncate">Vacuum Nitrogen Air-Seal</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-[#EEF5EE] text-[#1D4722] text-[8.5px] sm:text-[9px] font-extrabold uppercase shrink-0">
              COMPLEMENTARY
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 text-[#5C635A]">
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <span className="shrink-0">🚚</span>
              <span className="truncate">Estimated Delivery</span>
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[#FDF1DC] sm:bg-[#F5F3EE] text-[#8B5E2B] sm:text-[#122911] text-[9.5px] sm:text-[10px] font-bold shrink-0">
              Calculated at Checkout
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 text-[#5C635A]">
            <span className="truncate">
              Estimated Local VAT (0% Organic Agri)
            </span>
            <span className="font-bold text-[#122911] shrink-0">৳0</span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#EFECE6] rounded-xl bg-[#FAF8F3] sm:bg-transparent p-3 sm:p-0">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-[10px] sm:font-playfair sm:text-lg font-bold uppercase sm:normal-case tracking-[0.06em] sm:tracking-normal text-[#122911]">
                Estimated Total
              </p>
              <p className="text-[9px] sm:text-[9.5px] text-[#2E7D32] sm:text-[#7A7E78]">
                Includes eco packaging • Shipping next step
              </p>
            </div>

            <div className="text-right">
              <p className="text-lg sm:text-2xl font-extrabold text-[#122911] leading-none">
                ৳{netSubtotal.toLocaleString()}
              </p>
              <p className="text-[8.5px] sm:text-[9px] font-bold text-[#7A7E78] mt-1">
                BDT
              </p>
            </div>
          </div>
        </div>

        <Link
          href="/checkout"
          className="hidden lg:inline-flex w-full h-11 rounded-xl bg-[#0D3314] hover:bg-[#14471D] text-white text-[13px] font-bold items-center justify-center gap-2 transition-colors shadow-xs"
        >
          <span>Proceed to Checkout</span>
          <span>→</span>
        </Link>

        <div className="hidden lg:block text-center space-y-0.5 text-[9.5px] text-[#7A7E78]">
          <p>
            🚚 Dhaka (৳80) &amp; Nationwide (৳120) courier options selected at
            checkout
          </p>
          <p>Instant OTP confirmation • No mandatory registration</p>
        </div>
      </div>

      {/* Security & Payment Badges Box */}
      <div className="bg-white rounded-2xl border border-[#ECE8DF] px-3.5 sm:px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 shadow-2xs">
        <span className="text-[9.5px] sm:text-[10px] font-semibold text-[#5C635A] text-center sm:text-left">
          🔒 256-Bit SSL Encrypted &amp; Trusted Farmers Alliance
        </span>
        <div className="grid grid-cols-4 sm:flex items-center gap-1.5 w-full sm:w-auto text-[9px] font-bold text-center">
          <span className="px-2 py-1 sm:py-0.5 rounded bg-[#FCE7F3] text-[#DB2777]">
            bKash
          </span>
          <span className="px-2 py-1 sm:py-0.5 rounded bg-[#FFEDD5] text-[#EA580C]">
            Nagad
          </span>
          <span className="px-2 py-1 sm:py-0.5 rounded bg-[#F3E8FF] text-[#7E22CE]">
            Rocket
          </span>
          <span className="px-2 py-1 sm:py-0.5 rounded bg-[#F3F2EE] text-[#122911]">
            COD
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartOrderSummary;