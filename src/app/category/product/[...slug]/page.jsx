"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ShoppingCart } from "lucide-react";
import { getProductDetailsBySlug } from "@/data/productDetailsData";
import { useCart } from "@/context/CartContext";

import ProductDetailsHero from "@/components/ProductDetailsHero";
import ProductNutritionSection from "@/components/ProductNutritionSection";
import RelatedHarvestSection from "@/components/RelatedHarvestSection";
import ProductReviewsSection from "@/components/ProductReviewsSection";
import Image from "next/image";
import cartLogo from "../../../../asset/icon/cart.png"
const ProductDetailsPage = ({ onAddToCart }) => {
  const params = useParams();
  const router = useRouter();

  const rawSlug = params?.slug;
  const slug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;

  const product = getProductDetailsBySlug(slug);
  const { addItem } = useCart();

  const [selectedPack, setSelectedPack] = useState("250g");
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <section className="min-h-[50vh] flex items-center justify-center bg-[#FAF9F5]">
        <p className="text-sm text-[#5C635A]">Product not found.</p>
      </section>
    );
  }

  const activePack =
    product.packs?.[selectedPack] || product.packs?.["250g"] || { price: 0 };
  const totalAmount = (activePack.price || 0) * qty;

  const buildCartPayload = (payload = {}) => {
    const packKey = payload.pack || selectedPack;
    const quantity = Math.max(1, Number(payload.qty) || qty || 1);

    const unitPrice =
      product.packs?.[packKey]?.price ||
      product.packs?.["250g"]?.price ||
      0;

    return {
      id: product.id,
      title: product.title,
      weight: packKey,
      quantity,
      unitPrice,
      totalPrice: unitPrice * quantity,
      image: product.galleryItems?.[0]?.image,
      locationPill: product.originPill,
    };
  };

  const handleAdd = (payload) => {
    const itemPayload = buildCartPayload(payload);

    addItem(itemPayload, { openDrawer: false });

    toast.success(
      `${product.title} (${itemPayload.weight} × ${itemPayload.quantity}) added to cart`
    );

    if (onAddToCart) {
      onAddToCart(itemPayload);
    }
  };

  const handleBuyNow = (payload) => {
    const itemPayload = buildCartPayload(payload);

    addItem(itemPayload, { openDrawer: false });

    if (onAddToCart) {
      onAddToCart(itemPayload);
    }

    router.push("/checkout");
  };

  return (
    <section className="w-full bg-[#FAF9F5] font-jakarta pt-2 sm:pt-6 lg:py-14 pb-36 lg:pb-16 border-b border-[#EFECE6]">
      {/* Mobile-e Footer-er niche sticky bar-er jonno extra space */}
      <style jsx global>{`
        @media (max-width: 1023px) {
          footer {
            padding-bottom: 60px !important;
          }
        }
      `}</style>

      <div className="container mx-auto max-w-6xl px-3 sm:px-5 lg:px-8">
        <ProductDetailsHero
          product={product}
          selectedPack={selectedPack}
          onSelectPack={setSelectedPack}
          qty={qty}
          onChangeQty={setQty}
          onAddToCart={handleAdd}
          onBuyNow={handleBuyNow}
        />

        <ProductNutritionSection product={product} />

        <RelatedHarvestSection product={product} />

        <ProductReviewsSection product={product} />
      </div>

      {/* MOBILE STICKY INSTANT ORDER BAR (< lg) */}
      <div className="fixed bottom-[64px] inset-x-0 z-50 lg:hidden bg-white/98 backdrop-blur-xs border-t border-[#E5E0D5] px-3 py-2 shadow-[0_-6px_20px_rgba(18,41,17,0.08)] font-jakarta">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              handleAdd({
                pack: selectedPack,
                qty,
                totalAmount,
              })
            }
            aria-label="Add to cart"
            className="w-11 h-11 rounded-xl bg-[#FAF9F5] hover:bg-[#F2EFE7]  text-[#122911] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
          <Image src={cartLogo} height={20} width={20} alt="logo"/>
          </button>

          <button
            type="button"
            onClick={() =>
              handleBuyNow({
                pack: selectedPack,
                qty,
                totalAmount,
              })
            }
            className="flex-1 h-11 px-3.5 rounded-xl bg-[#0D3314] hover:bg-[#14471D] text-white flex items-center justify-between gap-2 transition-colors shadow-xs cursor-pointer"
          >
            <div className="text-left leading-tight">
              <p className="text-[8.5px] font-extrabold uppercase tracking-[0.1em] text-[#B7E4BC]">
                INSTANT ORDER
              </p>
              <p className="text-[11.5px] font-bold text-white">
                bKash / COD
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold">
              <span>৳{totalAmount.toLocaleString()}</span>
              <span aria-hidden="true">→</span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;