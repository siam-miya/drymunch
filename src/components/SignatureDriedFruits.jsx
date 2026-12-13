"use client";

import React from "react";
import ProductCard from "./ProductCard";
import { signatureProducts } from "./../data/signatureFruitsData";

const SignatureDriedFruits = () => {
  const handleQuickAdd = (item) => {
    console.log("Added to cart:", item);
  };

  return (
    <section className="w-full bg-[#FAF9F5] font-jakarta py-11 sm:py-16 lg:py-20 border-b border-[#EFECE6]">
      <div className="container px-3.5 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="text-center max-w-[700px] mx-auto mb-8 sm:mb-12">
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#8B5E2B] mb-2 sm:mb-2.5">
            SINGLE-ORIGIN BANGLADESHI HARVESTS
          </p>

          <h2 className="font-playfair text-[26px] sm:text-4xl lg:text-[44px] font-bold text-[#122911] leading-tight tracking-tight mb-2.5 sm:mb-3">
            The 8 Signature Dried Fruits
          </h2>

          <p className="text-xs sm:text-[14px] text-[#5C635A] leading-[1.6] sm:leading-[1.65]">
            Hand-picked from certified smallholder orchards in Rajshahi,
            Srimangal, Modhupur, and Panchagarh. Freeze-dried within 6 hours of
            harvest to lock in peak ripeness, vibrant flavor, and crunch.
          </p>
        </div>

        {/* Mobile 2-Column / Tablet 2-Column / Desktop 4-Column Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
          {signatureProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickAdd={handleQuickAdd}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureDriedFruits;