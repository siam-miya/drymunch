"use client";

import React from "react";
import Link from "next/link";
import { toast } from "react-toastify";

const CheckoutOrderSummary = ({
  items = [],
  onRemoveItem,
  deliveryZone = "dhaka",
  onPlaceOrder,
  isSubmitting = false,
}) => {
  const hasItems = Array.isArray(items) && items.length > 0;

  const itemsSubtotal = hasItems
    ? items.reduce(
        (sum, item) =>
          sum + Number(item.unitPrice || 0) * Number(item.quantity || 1),
        0
      )
    : 0;

  const shippingCost = !hasItems ? 0 : deliveryZone === "dhaka" ? 80 : 120;
  const totalPayable = itemsSubtotal + shippingCost;

  const totalUnits = hasItems
    ? items.reduce((sum, item) => sum + Number(item.quantity || 1), 0)
    : 0;

  const handleRemove = (item) => {
    if (onRemoveItem) {
      onRemoveItem(item.lineKey);
      toast.info(`${item.title} (${item.weight}) removed from order`);
    }
  };

  return (
    <div className="space-y-4 font-jakarta lg:sticky lg:top-24">
      {/* Main Harvest Basket Card */}
      <div className="bg-white rounded-[20px] border border-[#ECE8DF] p-5 shadow-2xs">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#F2EFE7]">
          <div className="flex items-center gap-2">
            <span className="text-[#8B5E2B] text-sm">🧺</span>
            <div>
              <h2 className="font-playfair text-lg font-bold text-[#122911] leading-tight">
                Harvest Basket
              </h2>
              <p className="text-[10px] text-[#7A7E78]">
                {totalUnits} Artisanal {totalUnits === 1 ? "Item" : "Items"} in
                Order
              </p>
            </div>
          </div>

          <Link
            href="/category"
            className="text-[10.5px] font-bold text-[#5C635A] hover:text-[#122911] underline underline-offset-2"
          >
            Edit Cart
          </Link>
        </div>

        {/* Basket Items or Empty State */}
        {!hasItems ? (
          <div className="rounded-2xl bg-[#FAF9F5] border border-[#ECE8DF] p-6 text-center mb-4">
            <p className="font-playfair text-base font-bold text-[#122911] mb-1">
              Your Harvest Basket is empty
            </p>
            <p className="text-[10.5px] text-[#6A6F68] mb-4">
              You removed all items. Add fresh freeze-dried fruits to place an
              order.
            </p>
            <Link
              href="/category"
              className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#122911] hover:bg-[#1B3B19] text-white text-xs font-bold transition-colors"
            >
              Browse Fruits
            </Link>
          </div>
        ) : (
          <div className="space-y-3 mb-4">
            {items.map((item) => {
              const lineTotal =
                Number(item.unitPrice || 0) * Number(item.quantity || 1);
              const perGram =
                item.perGramText ||
                `৳${(Number(item.unitPrice || 0) / 250).toFixed(2)}/gram`;

              return (
                <div
                  key={item.lineKey}
                  className="rounded-2xl bg-[#FAF9F5] border border-[#ECE8DF] p-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-12 h-12 rounded-xl bg-[#EFECE4] overflow-hidden shrink-0 flex items-center justify-center border border-[#E2DDD2]">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-[10px] font-extrabold text-[#122911]">
                          {item.weight}
                        </span>
                      )}
                      <span className="absolute bottom-0 inset-x-0 bg-[#122911]/85 text-white text-[8px] font-bold text-center py-0.5">
                        {item.weight}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#122911] truncate">
                        {item.title}
                      </p>
                      <p className="text-[9.5px] text-[#6A6F68] truncate">
                        {item.subtitle ||
                          `Vacuum Dried Orchard Harvest • ${item.weight} Pouch`}
                      </p>
                      <div className="flex items-center gap-2.5 mt-1">
                        <span className="text-[9.5px] text-[#7A7E78]">
                          Qty: {item.quantity}{" "}
                          {item.quantity > 1 ? "pouches" : "pouch"}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemove(item)}
                          className="text-[9.5px] font-bold text-[#B91C1C] hover:text-[#7F1D1D] underline underline-offset-2 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-extrabold text-[#122911]">
                      ৳{lineTotal.toLocaleString()}
                    </p>
                    <p className="text-[9px] text-[#858A82] mt-0.5">{perGram}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Dark Green Vacuum Microwave Dried Info Box */}
        <div className="rounded-2xl bg-[#0D3314] text-white p-4 mb-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#C7DEC9] mb-1">
            ✦ VACUUM MICROWAVE DRIED
          </p>
          <p className="text-[10px] text-[#E3EFE4] leading-[1.55] mb-3">
            Processed under vacuum pressure at 40°C in Dhaka processing plant.
            Preserves 98% bioactive vitamins, vitamin C, and enzymes with 0%
            added cane sugar or sulfites.
          </p>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-white/10 py-2 px-1.5">
              <p className="text-xs font-extrabold text-[#FBBF48]">0%</p>
              <p className="text-[8.5px] text-[#DCE8DD] mt-0.5">Added Sugar</p>
            </div>
            <div className="rounded-xl bg-white/10 py-2 px-1.5">
              <p className="text-xs font-extrabold text-white">98%</p>
              <p className="text-[8.5px] text-[#DCE8DD] mt-0.5">Nutrient Ret.</p>
            </div>
            <div className="rounded-xl bg-white/10 py-2 px-1.5">
              <p className="text-xs font-extrabold text-white">12 Mo</p>
              <p className="text-[8.5px] text-[#DCE8DD] mt-0.5">Shelf Life</p>
            </div>
          </div>
        </div>

        {/* Totals Breakdown */}
        <div className="space-y-2 text-[11px] pb-3.5 border-b border-[#EFECE6]">
          <div className="flex items-center justify-between text-[#5C635A]">
            <span>Items Subtotal</span>
            <span className="font-bold text-[#122911]">
              ৳{itemsSubtotal.toLocaleString()} BDT
            </span>
          </div>
          <div className="flex items-center justify-between text-[#5C635A]">
            <span>
              Shipping Cost (
              {deliveryZone === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"})
            </span>
            <span className="font-bold text-[#122911]">
              ৳{shippingCost} BDT
            </span>
          </div>
          <div className="flex items-center justify-between text-[#5C635A]">
            <span>Estimated VAT &amp; SD (5%) ⓘ</span>
            <span className="font-bold text-[#2E7D32]">Included</span>
          </div>
        </div>

        {/* Total Payable */}
        <div className="flex items-baseline justify-between gap-2 py-3.5">
          <div>
            <p className="text-[9.5px] font-extrabold uppercase tracking-[0.06em] text-[#122911]">
              TOTAL PAYABLE
            </p>
            <p className="text-[9px] text-[#7A7E78]">All local taxes inclusive</p>
          </div>
          <div className="text-right">
            <p className="text-xl sm:text-2xl font-extrabold text-[#122911] leading-none">
              ৳{totalPayable.toLocaleString()}
            </p>
            <p className="text-[8.5px] font-bold uppercase tracking-[0.06em] text-[#8A5A14] mt-1">
              BDT (BANGLADESHI TAKA)
            </p>
          </div>
        </div>

        {/* Confirm & Place Order CTA */}
        <button
          type="button"
          onClick={() =>
            onPlaceOrder?.({ itemsSubtotal, shippingCost, totalPayable })
          }
          disabled={!hasItems || isSubmitting}
          className="checkout-summary-main-cta w-full h-12 rounded-xl bg-[#0D3314] hover:bg-[#14471D] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
        >
          <span>🔒</span>
          <span>
            {isSubmitting
              ? "Processing Order..."
              : `Confirm & Place Order (৳${totalPayable.toLocaleString()} BDT)`}
          </span>
          <span>→</span>
        </button>

        <p className="text-[9.5px] text-center text-[#7A7E78] mt-2.5">
          🛡 Money-Back Freshness Guarantee if vacuum seal is breached.
        </p>

        {/* Instant Help Box */}
        <div className="mt-4 rounded-2xl bg-[#FAF9F5] border border-[#ECE8DF] p-3.5">
          <p className="text-[11px] font-bold text-[#122911] mb-1">
            🎧 Need Instant Help Ordering?
          </p>
          <p className="text-[9.5px] text-[#6A6F68] leading-[1.5] mb-3">
            Direct concierge line open 9 AM – 10 PM. Our food scientists can
            guide diabetic-friendly portions or bulk wedding/corporate gifting.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="tel:+8801711254867"
              className="px-3 py-1.5 rounded-lg bg-white border border-[#E2DDD2] text-[10px] font-bold text-[#122911] hover:border-[#122911]"
            >
              📞 +880 1711-254867
            </a>
            <a
              href="https://wa.me/8801711254867"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#EEF5EE] border border-[#CBE0CC] text-[10px] font-bold text-[#1D4722] hover:bg-[#E2EFE2]"
            >
              💬 WhatsApp Concierge
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 2 Trust Badges */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl border border-[#ECE8DF] p-3 flex items-center gap-2.5 shadow-2xs">
          <span className="text-sm text-[#8B5E2B]">🍃</span>
          <div>
            <p className="text-[10.5px] font-bold text-[#122911]">
              Zero Chemicals
            </p>
            <p className="text-[9px] text-[#7A7E78]">No artificial sulfur</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DF] p-3 flex items-center gap-2.5 shadow-2xs">
          <span className="text-sm text-[#2E7D32]">🧪</span>
          <div>
            <p className="text-[10.5px] font-bold text-[#122911]">
              Lab Verified
            </p>
            <p className="text-[9px] text-[#7A7E78]">BSTI ISO-17025 test</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutOrderSummary;