"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Plus, Star } from "lucide-react";
import { toast } from "react-toastify";
import addToCardIcon from "./../asset/icon/addToCardIcon.png";
import { useCart } from "@/context/CartContext";

const CategoryProductCard = ({
  product,
  globalWeight = "250g",
  onAddToCart,
}) => {
  const { addItem } = useCart();
  const [selectedWeight, setSelectedWeight] = useState(globalWeight);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setSelectedWeight(globalWeight);
  }, [globalWeight]);

  const activeVariant =
    product.variants?.[selectedWeight] || product.variants?.["250g"];

  const productHref = `/category/product/${product.id}`;

  const handleAdd = () => {
    const itemPayload = {
      id: product.id,
      title: product.title,
      weight: selectedWeight,
      quantity: qty,
      unitPrice: activeVariant.price,
      totalPrice: activeVariant.price * qty,
      image: product.image,
      locationPill: product.locationPill,
    };

    addItem(itemPayload, { openDrawer: false });
    toast.success(
      `${product.title} (${selectedWeight} × ${qty}) added to cart`
    );

    if (onAddToCart) {
      onAddToCart(itemPayload);
    }
  };

  return (
    <article className="group flex flex-col justify-between bg-white rounded-2xl sm:rounded-[18px] border border-[#E8E4DA] p-2.5 sm:p-3.5 shadow-2xs hover:shadow-md hover:border-[#D6CFC0] transition-all duration-300 font-jakarta min-w-0">
      <div>
        {/* Desktop Top Tag + Optional Badge (sm+) */}
        <div className="hidden sm:flex items-center justify-between gap-2 mb-2.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded-[5px] bg-[#EEF5EE] border border-[#D7E6D7] text-[8.5px] font-bold uppercase tracking-[0.06em] text-[#1D4722]">
            {product.topPill}
          </span>

          {product.topBadge && (
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-[5px] text-[8.5px] font-bold ${
                product.topBadge === "Limited Batch"
                  ? "bg-[#FDF2D6] text-[#8A5A14]"
                  : "bg-[#F5F3EE] text-[#5C635A]"
              }`}
            >
              {product.topBadge}
            </span>
          )}
        </div>

        {/* Product Image */}
        <Link
          href={productHref}
          className="block relative w-full h-[126px] sm:h-[180px] rounded-xl sm:rounded-[12px] overflow-hidden bg-[#F5F3EE] mb-2 sm:mb-3"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />

          {/* Mobile Top-Left Pill (< sm) */}
          {product.topPill && (
            <span className="sm:hidden absolute top-2 left-2 z-10 inline-flex items-center px-2 py-0.5 rounded-full bg-[#FDF1DC] text-[#8B5E2B] text-[9px] font-bold shadow-2xs">
              {product.topPill}
            </span>
          )}

          {/* Mobile Top-Right Wishlist Button (< sm) */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setLiked((prev) => !prev);
            }}
            aria-label={`Save ${product.title}`}
            className="sm:hidden absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-white/95 text-[#122911] flex items-center justify-center shadow-2xs cursor-pointer"
          >
            <Heart
              className={`w-3 h-3 ${
                liked ? "fill-[#C62828] text-[#C62828]" : "text-[#5C635A]"
              }`}
            />
          </button>

          {/* Desktop Location Pin Pill (sm+) */}
          <div className="hidden sm:inline-flex absolute bottom-2.5 left-2.5 z-10 items-center gap-1 px-2 py-0.5 rounded-[6px] bg-white/95 backdrop-blur-2xs text-[#1A1D19] text-[9px] font-semibold shadow-2xs border border-black/5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3 h-3 text-[#2E7D32] shrink-0"
              aria-hidden="true"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{product.locationPill}</span>
          </div>
        </Link>

        {/* Mobile Rating + Weight Line (< sm) */}
        <div className="flex sm:hidden items-center gap-1 text-[9.5px] text-[#6A6F68] mb-0.5 truncate">
          <Star className="w-2.5 h-2.5 fill-[#F5A623] text-[#F5A623] shrink-0" />
          <span className="font-bold text-[#122911]">
            {product.rating || "4.9"}
          </span>
          <span>({product.reviewCount || "120"})</span>
          <span>•</span>
          <span className="truncate">{selectedWeight}</span>
        </div>

        {/* Title */}
        <Link href={productHref} className="block">
          <h3 className="font-jakarta sm:font-playfair text-[13px] sm:text-[19.5px] font-bold text-[#122911] group-hover:text-[#2E7D32] transition-colors leading-snug mb-0.5 sm:mb-1 truncate sm:line-clamp-none">
            {product.title}
          </h3>
        </Link>

        {/* Mobile Short Subtitle (< sm) */}
        <p className="sm:hidden text-[9.5px] text-[#7A7E78] leading-snug truncate mb-2">
          {product.metrics?.[0] || product.fullDescription}
        </p>

        {/* Desktop Description & Nutrient Pills (sm+) */}
        <div className="hidden sm:block">
          <p className="text-[10.5px] text-[#5C635A] leading-[1.52] line-clamp-3 mb-2.5">
            {product.fullDescription}
          </p>

          <div className="flex flex-wrap items-center gap-1 mb-3">
            {product.metrics?.map((metric, idx) => (
              <span
                key={idx}
                className="inline-flex items-center px-1.5 py-0.5 rounded-[5px] bg-[#FAF9F5] border border-[#ECE8DF] text-[9px] font-medium text-[#5A5F58]"
              >
                {metric}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Pack Selector, Price & Add Action */}
      <div className="pt-1 sm:pt-2 sm:border-t sm:border-[#F2EFE7]">
        {/* Desktop Portion Selector (sm+) */}
        <div className="hidden sm:block">
          <div className="flex items-center justify-between text-[9.5px] mb-1.5">
            <span className="font-medium text-[#6A6F68]">Select Portion:</span>
            <span className="text-[#858A82]">৳{activeVariant.perGram}/gram</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 mb-3">
            {["250g", "500g"].map((wKey) => {
              const variant = product.variants[wKey];
              const isActive = selectedWeight === wKey;
              return (
                <button
                  key={wKey}
                  type="button"
                  onClick={() => setSelectedWeight(wKey)}
                  className={`flex flex-col items-start px-2.5 py-1.5 rounded-[10px] border text-left transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#F3F8F3] border-[#122911]"
                      : "bg-[#FAF9F5] border-[#ECE8DF] hover:border-[#D5CFC2]"
                  }`}
                >
                  <span className="text-[10.5px] font-bold text-[#122911] leading-tight">
                    {variant.title}
                  </span>
                  <span
                    className={`text-[9px] mt-0.5 font-medium leading-tight ${
                      wKey === "500g" ? "text-[#2E7D32]" : "text-[#7A7E78]"
                    }`}
                  >
                    {variant.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Price + Per-Gram + Green Plus Button (< sm) */}
        <div className="flex sm:hidden items-end justify-between gap-1.5">
          <div className="flex flex-col leading-none min-w-0">
            <span className="text-[14px] font-extrabold text-[#122911] tracking-tight">
              ৳{activeVariant.price * qty}
            </span>
            <span className="text-[9px] text-[#7A7E78] mt-0.5 truncate">
              ৳{activeVariant.perGram}/g
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.title}`}
            className="w-7 h-7 rounded-lg bg-[#122911] hover:bg-[#1B3B19] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>

        {/* Desktop Price + Quantity Stepper + Add CTA (sm+) */}
        <div className="hidden sm:flex items-center justify-between gap-2">
          <div className="flex flex-col leading-none">
            <span className="text-[8.5px] font-medium text-[#858A82] mb-1">
              Total Price:
            </span>
            <span className="text-[19px] font-extrabold text-[#122911] tracking-tight">
              ৳{activeVariant.price * qty}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="inline-flex items-center border border-[#E2DDD2] rounded-[8px] bg-[#FAF9F5] h-[30px]">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                className="px-2 text-xs font-bold text-[#3B4039] hover:text-[#122911] cursor-pointer"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="px-1 text-[10.5px] font-bold text-[#122911]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((prev) => prev + 1)}
                className="px-2 text-xs font-bold text-[#3B4039] hover:text-[#122911] cursor-pointer"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="h-[30px] px-2.5 inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#122911] hover:bg-[#1B3B19] text-white text-[10.5px] font-bold transition-colors cursor-pointer"
            >
              <Image
                src={addToCardIcon}
                alt="Add"
                width={12}
                height={12}
                className="w-3 h-3 object-contain brightness-0 invert shrink-0"
              />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CategoryProductCard;