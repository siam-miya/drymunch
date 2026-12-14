"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import { toast } from "react-toastify";
import { useCart } from "@/context/CartContext";

const RelatedHarvestSection = ({ product = {} }) => {
  const { addItem } = useCart();

  const validItems = useMemo(() => {
    const raw = Array.isArray(product?.relatedProducts)
      ? product.relatedProducts
      : [];
    return raw.filter(
      (item) => Boolean(item && (item?.slug || item?.id || item?._id))
    );
  }, [product?.relatedProducts]);

  // Mobile slider shows 2 cards per slide when there are > 2 items
  const perMobileSlide = 2;
  const mobileSlides = useMemo(() => {
    if (validItems.length === 0) return [];
    const chunks = [];
    for (let i = 0; i < validItems.length; i += perMobileSlide) {
      chunks.push(validItems.slice(i, i + perMobileSlide));
    }
    return chunks;
  }, [validItems]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    if (activeSlide >= mobileSlides.length) {
      setActiveSlide(0);
    }
  }, [activeSlide, mobileSlides.length]);

  useEffect(() => {
    if (isPaused || mobileSlides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % mobileSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, mobileSlides.length]);

  if (validItems.length === 0) return null;

  const handleQuickAddToCart = (e, item, price250) => {
    e.preventDefault();
    e.stopPropagation();

    const id = item?.slug || item?.id || item?._id;
    const title = item?.title || "Untitled Product";
    const packKey = item?.defaultPack || "250g";
    const unitPrice = Number(
      item?.variants?.[packKey]?.price ?? item?.variants?.["250g"]?.price ?? price250
    );

    addItem?.(
      {
        id,
        slug: item?.slug || id,
        title,
        pack: packKey,
        weight: packKey,
        quantity: 1,
        unitPrice,
        image: item?.image || "",
      },
      { openDrawer: false }
    );

    toast.success(`${title} added to cart!`);
  };

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) {
      setIsPaused(false);
      return;
    }
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 36 && mobileSlides.length > 1) {
      if (deltaX < 0) {
        setActiveSlide((prev) => (prev + 1) % mobileSlides.length);
      } else {
        setActiveSlide(
          (prev) => (prev - 1 + mobileSlides.length) % mobileSlides.length
        );
      }
    }
    setIsPaused(false);
  };

  const renderCard = (item, index, isMobile = false) => {
    const price250 = item?.variants?.["250g"]?.price ?? 450;
    const regionShort =
      item?.locationPill?.split(",").pop()?.trim() ||
      item?.subOrigin ||
      "Natural Harvest";
    const productId = item?.slug || item?.id || item?._id;

    return (
      <Link
        key={item._id || item.id || item.slug || index}
        href={`/category/product/${productId}`}
        className="group bg-white rounded-2xl border border-[#ECE8DF] p-2.5 hover:border-[#C8C2B4] hover:shadow-md transition-all duration-300 flex flex-col h-full min-w-0"
      >
        {/* Product Image */}
        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#F5F3EE] mb-2">
          {item?.image ? (
            <Image
              src={item.image}
              alt={item?.title || "Related harvest product"}
              fill
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-[#9A9C91] text-xs">
              No Image
            </div>
          )}

          {isMobile && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#F9F6EE]/95 text-[#122911] text-[9px] font-bold shadow-2xs truncate max-w-[85%]">
              {regionShort}
            </span>
          )}
        </div>

        {/* Region (Desktop/Tablet) */}
        {!isMobile && (
          <p className="text-[9px] sm:text-[9.5px] font-semibold text-[#8B5E2B] truncate mb-0.5 sm:mb-1">
            {regionShort}
          </p>
        )}

        {/* Product Name */}
        <h3 className="font-playfair text-xs sm:text-[13px] font-bold text-[#122911] group-hover:text-[#2E7D32] transition-colors line-clamp-2 min-h-[30px] sm:min-h-[32px] mb-1.5 sm:mb-2">
          {item?.title || "Untitled Product"}
        </h3>

        {/* Price + Mobile-only (+) Add to Cart Button */}
        {isMobile ? (
          <div className="flex items-center justify-between gap-2 mt-auto pt-0.5">
            <p className="text-xs font-extrabold text-[#122911]">
              ৳{Number(price250).toLocaleString("en-BD")}
            </p>

            <button
              type="button"
              onClick={(e) => handleQuickAddToCart(e, item, price250)}
              aria-label={`Add ${item?.title || "product"} to cart`}
              className="w-7 h-7 rounded-full bg-[#0D3314] hover:bg-[#14471D] active:scale-95 text-white flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        ) : (
          <p className="text-[10.5px] sm:text-xs font-bold text-[#5C635A] mt-auto">
            ৳{Number(price250).toLocaleString("en-BD")}
            <span className="font-normal text-[#858A82]"> / 250g</span>
          </p>
        )}
      </Link>
    );
  };

  return (
    <section className="mb-10 sm:mb-16 font-jakarta">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-7">
        <div>
          <p className="text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.13em] text-[#8B5E2B] mb-1.5 sm:mb-2">
            {product?.relatedEyebrow || "EXPLORE MORE HARVESTS"}
          </p>

          <h2 className="font-playfair text-2xl sm:text-4xl font-bold text-[#122911] leading-tight">
            {product?.relatedHeading || "Discover More From Our Orchard"}
          </h2>
        </div>

        <p className="text-[11px] text-[#6A6F68] max-w-[330px] leading-[1.65]">
          {product?.relatedSub ||
            "Explore more naturally harvested fruits and carefully selected products."}
        </p>
      </div>

      {/* Mobile Auto Slider (< sm) with (+) button, no left/right arrows */}
      <div
        className="block sm:hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {mobileSlides.map((slideGroup, slideIdx) => (
              <div
                key={slideIdx}
                className="w-full shrink-0 grid grid-cols-2 gap-3 items-stretch"
              >
                {slideGroup.map((item, idx) => renderCard(item, idx, true))}
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        {mobileSlides.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 mt-3.5">
            {mobileSlides.map((_, idx) => {
              const isCurrent = activeSlide === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "w-5 bg-[#122911]"
                      : "w-2 bg-[#D6D1C6] hover:bg-[#B8B2A6]"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Tablet & Desktop Grid (sm+) — No (+) button */}
      <div className="hidden sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3 sm:gap-4 items-stretch">
        {validItems.map((item, index) => renderCard(item, index, false))}
      </div>
    </section>
  );
};

export default RelatedHarvestSection;