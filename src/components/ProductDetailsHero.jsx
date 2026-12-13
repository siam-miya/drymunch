
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const ProductDetailsHero = ({
  product,
  selectedPack,
  onSelectPack,
  qty,
  onChangeQty,
  onAddToCart,
  onBuyNow,
}) => {
  const [activeThumbIdx, setActiveThumbIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activePack =
    product.packs?.[selectedPack] || product.packs?.["250g"];

  const galleryItems = product.galleryItems || [];
  const currentMedia =
    galleryItems[activeThumbIdx] || galleryItems[0] || {};

  const totalAmount = (activePack?.price || 0) * qty;

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (e.key === "ArrowRight" && galleryItems.length > 0) {
        setActiveThumbIdx((prev) => (prev + 1) % galleryItems.length);
      } else if (e.key === "ArrowLeft" && galleryItems.length > 0) {
        setActiveThumbIdx(
          (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, galleryItems.length]);

  const GuaranteeCards = () => (
    <div className="grid grid-cols-3 gap-2.5 pt-1">
      {(product.guarantees || []).map((g) => (
        <div
          key={g.id}
          className="bg-white rounded-xl border border-[#ECE8DF] px-2 sm:px-3 py-2.5 text-center shadow-2xs min-w-0"
        >
          <p className="text-[10px] sm:text-[10.5px] font-bold text-[#122911] leading-tight">
            {g.title}
          </p>

          <p className="text-[8px] sm:text-[9px] text-[#7A7E78] mt-0.5 leading-tight">
            {g.subtitle}
          </p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="mb-10 sm:mb-12 lg:mb-16 font-jakarta">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-9 items-start">

        {/* LEFT: PRODUCT GALLERY */}

        <div className="lg:col-span-6 space-y-2.5 sm:space-y-3.5">

          {/* Main Image */}

          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsLightboxOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsLightboxOpen(true);
              }
            }}
            aria-label={`Open full view image of ${product.title}`}
            className="relative w-full h-[230px] sm:h-[340px] md:h-[390px] lg:h-[385px] rounded-[15px] sm:rounded-[20px] overflow-hidden bg-[#EFECE4] border border-[#E6E2D8] shadow-2xs cursor-zoom-in group"
          >
            {currentMedia.image && (
              <Image
                src={currentMedia.image}
                alt={product.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                priority
              />
            )}

            {/* Origin Pill */}

            <div className="absolute top-2.5 sm:top-3.5 left-2.5 sm:left-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-[#112614]/90 text-white text-[8px] sm:text-[9.5px] font-bold uppercase tracking-[0.07em] shadow-xs">
              <span className="text-[#F5A623]">✦</span>
              <span>{product.originPill}</span>
            </div>

            {/* Tech Badge */}

            <div className="absolute bottom-2.5 sm:bottom-3.5 right-2.5 sm:right-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-2xs text-[#122911] text-[8px] sm:text-[10px] font-bold shadow-xs border border-black/5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5 text-[#2E7D32]"
                aria-hidden="true"
              >
                <path d="M12 3v18" />
                <path d="m8 7 4-4 4 4" />
                <path d="M5 14h14" />
              </svg>

              <span>{product.galleryBadge}</span>
            </div>
          </div>

          {/* Thumbnail Gallery */}

          <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
            {galleryItems.map((thumb, idx) => {
              const isSelected = idx === activeThumbIdx;

              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveThumbIdx(idx)}
                  className={`group flex flex-col rounded-lg sm:rounded-xl overflow-hidden bg-white border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#122911] ring-1 ring-[#122911]"
                      : "border-[#E6E2D8] hover:border-[#C8C2B4]"
                  }`}
                >
                  <div className="relative w-full h-[48px] sm:h-[62px] bg-[#F5F3EE]">
                    {thumb.image && (
                      <Image
                        src={thumb.image}
                        alt={thumb.tabLabel}
                        fill
                        sizes="150px"
                        className="object-cover"
                      />
                    )}
                  </div>

                  <span
                    className={`py-1 text-center text-[8px] sm:text-[10px] font-semibold ${
                      isSelected
                        ? "bg-[#F4F8F4] text-[#122911] font-bold"
                        : "text-[#5C635A]"
                    }`}
                  >
                    {thumb.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* DESKTOP GUARANTEES - Original Position */}

          <div className="hidden lg:block">
            <GuaranteeCards />
          </div>

        </div>

        {/* RIGHT: PRODUCT INFORMATION */}

        <div className="lg:col-span-6 space-y-3 sm:space-y-4">

          {/* Batch Code */}

          <p className="text-[8px] sm:text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#8B5E2B]">
            | {product.batchCode}
          </p>

          {/* Product Title */}

          <div>
            <h1 className="font-playfair text-[25px] sm:text-3xl md:text-4xl lg:text-[38px] font-bold text-[#122911] leading-[1.15] tracking-tight mb-2">
              {product.title}
            </h1>

            <p className="text-[11px] sm:text-xs lg:text-[12.5px] text-[#5C635A] leading-[1.62]">
              {product.shortSubtitle}
            </p>
          </div>

          {/* Rating */}

          <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-[11px] pb-0.5">
            <span className="text-[#F5A623] tracking-tight text-xs">
              ★★★★★
            </span>

            <span className="font-extrabold text-[#122911]">
              {product.rating}
            </span>

            <a
              href="#customer-reviews"
              className="text-[#5C635A] underline underline-offset-2 hover:text-[#122911]"
            >
              {product.reviewCountText}
            </a>

            <span className="text-[#C8C3B8]">•</span>

            <span className="font-bold text-[#2E7D32]">
              {product.stockText}
            </span>
          </div>

          {/* Price Card */}

          <div className="bg-white rounded-xl sm:rounded-2xl border border-[#ECE8DF] px-3.5 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between gap-3 shadow-2xs">
            <div>
              <p className="text-[8px] sm:text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#858A82] mb-1">
                ARTISANAL PRICE
              </p>

              <div className="flex items-baseline gap-1.5">
                <span className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-[#122911] tracking-tight">
                  ৳{activePack.price}
                </span>

                <span className="text-[9px] sm:text-[11px] font-medium text-[#7A7E78]">
                  (৳{activePack.perGram}/gram)
                </span>
              </div>
            </div>

            <span className="px-2 sm:px-2.5 py-1 rounded-md bg-[#FAF9F5] border border-[#EAE6DC] text-[8px] sm:text-[9.5px] font-semibold text-[#5C635A]">
              {product.vatNote}
            </span>
          </div>

          {/* Pack Selector */}

          <div>
            <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10.5px] mb-2">
              <span className="font-bold text-[#1A1D19]">
                Select Pack Size
              </span>

              <span className="text-[#7A7E78]">
                {product.packNote}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {["250g", "500g"].map((packKey) => {
                const pack = product.packs[packKey];
                const isSelected = selectedPack === packKey;

                return (
                  <button
                    key={packKey}
                    type="button"
                    onClick={() => onSelectPack(packKey)}
                    className={`p-2.5 sm:p-3.5 rounded-lg sm:rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#F3F8F3] border-[#122911] ring-1 ring-[#122911]"
                        : "bg-white border-[#E5E1D7] hover:border-[#CFC9BC]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[11px] sm:text-xs font-bold text-[#122911]">
                        {pack.label}
                      </span>

                      {isSelected && (
                        <span className="w-4 h-4 rounded-full bg-[#122911] text-white text-[9px] inline-flex items-center justify-center font-bold">
                          ✓
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-[9px] sm:text-[10px] font-medium mb-1.5 ${
                        packKey === "500g"
                          ? "text-[#2E7D32]"
                          : "text-[#7A7E78]"
                      }`}
                    >
                      {pack.subtitle}
                    </p>

                    <p className="text-xs sm:text-sm font-extrabold text-[#122911]">
                      ৳{pack.price}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Add To Cart */}

          <div className="flex items-center gap-2 sm:gap-3 pt-0.5">
            <div className="inline-flex items-center border border-[#DFDBD0] rounded-lg sm:rounded-xl bg-white h-10 sm:h-11 px-1 shrink-0">
              <button
                type="button"
                onClick={() => onChangeQty(Math.max(1, qty - 1))}
                className="px-2 sm:px-2.5 text-sm font-bold text-[#3B4039] hover:text-[#122911] cursor-pointer"
                aria-label="Decrease quantity"
              >
                −
              </button>

              <span className="px-2 text-xs font-bold text-[#122911] min-w-[24px] text-center">
                {qty}
              </span>

              <button
                type="button"
                onClick={() => onChangeQty(qty + 1)}
                className="px-2 sm:px-2.5 text-sm font-bold text-[#3B4039] hover:text-[#122911] cursor-pointer"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onAddToCart({
                  pack: selectedPack,
                  qty,
                  totalAmount,
                })
              }
              className="flex-1 min-w-0 h-10 sm:h-11 rounded-lg sm:rounded-xl bg-white hover:bg-[#F5F3EE] border border-[#DDD8CD] text-[#122911] text-[10px] sm:text-xs lg:text-[13px] font-bold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-colors cursor-pointer"
            >
              <span>🛍</span>
              <span>Add to Cart</span>
            </button>
          </div>

          {/* MOBILE + TABLET GUARANTEES */}

          <div className="lg:hidden">
            <GuaranteeCards />
          </div>

          {/* Buy Now */}

          <button
            type="button"
            onClick={() =>
              onBuyNow({
                pack: selectedPack,
                qty,
                totalAmount,
              })
            }
            className="w-full h-10 sm:h-11 rounded-lg sm:rounded-xl bg-[#0D3314] hover:bg-[#14471D] text-white text-[10px] sm:text-xs lg:text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer"
          >
            <span className="text-[#F5A623]">⚡</span>
            <span>
              Buy Now with bKash / COD (৳{totalAmount})
            </span>
          </button>

          {/* Delivery Information */}

          <div className="bg-white rounded-xl sm:rounded-2xl border border-[#ECE8DF] p-3 sm:p-4 space-y-2.5 sm:space-y-3 shadow-2xs">

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="text-[#8B5E2B] text-sm mt-0.5">
                  🚚
                </span>

                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold text-[#122911]">
                    {product.delivery.dhakaTitle}
                  </p>

                  <p className="text-[9px] sm:text-[10px] text-[#6A6F68] mt-0.5">
                    {product.delivery.dhakaSub}
                  </p>
                </div>
              </div>

              <span className="text-[10px] sm:text-[11px] font-extrabold text-[#122911] shrink-0">
                {product.delivery.dhakaFee}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3 pt-2.5 border-t border-[#F3F0E8]">
              <div className="flex items-start gap-2.5">
                <span className="text-[#2E7D32] text-sm mt-0.5">
                  📦
                </span>

                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold text-[#122911]">
                    {product.delivery.nationwideTitle}
                  </p>

                  <p className="text-[9px] sm:text-[10px] text-[#6A6F68] mt-0.5">
                    {product.delivery.nationwideSub}
                  </p>
                </div>
              </div>

              <span className="text-[10px] sm:text-[11px] font-extrabold text-[#122911] shrink-0">
                {product.delivery.nationwideFee}
              </span>
            </div>

            <div className="pt-2.5 border-t border-[#F3F0E8] flex items-center gap-2 text-[9px] sm:text-[10px] font-semibold text-[#5C635A]">
              <span>💳</span>
              <span>{product.delivery.codNote}</span>
            </div>

          </div>

        </div>
      </div>

      {/* IMAGE LIGHTBOX */}

      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={product.title}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-[#FAF9F5] rounded-xl sm:rounded-[22px] border border-[#E5E1D7] p-3 sm:p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 sm:mb-4 border-b border-[#ECE8DF]">
              <div className="min-w-0">
                <p className="font-playfair text-sm sm:text-lg font-bold text-[#122911]">
                  {product.title}
                </p>

                <p className="text-[9px] sm:text-[11px] text-[#6A6F68]">
                  {currentMedia.tabLabel} — {currentMedia.caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close image popup"
                className="w-8 h-8 rounded-full bg-white hover:bg-[#EFECE4] border border-[#E2DDD2] text-[#122911] text-sm font-bold inline-flex items-center justify-center cursor-pointer shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="relative w-full h-[250px] sm:h-[420px] rounded-xl sm:rounded-2xl overflow-hidden bg-[#EFECE4] mb-3 sm:mb-4">
              {currentMedia.image && (
                <Image
                  src={currentMedia.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-contain"
                />
              )}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {galleryItems.map((thumb, idx) => {
                const isSelected = idx === activeThumbIdx;

                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveThumbIdx(idx)}
                    className={`py-1.5 px-1 sm:px-2 rounded-lg text-[9px] sm:text-[11px] font-semibold border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#122911] text-white border-[#122911]"
                        : "bg-white text-[#4E544C] border-[#E5E1D7] hover:border-[#CFC9BC]"
                    }`}
                  >
                    {thumb.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ProductDetailsHero;
