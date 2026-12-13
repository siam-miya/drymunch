
"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getProductDetailsBySlug } from "@/data/productDetailsData";
import { useCart } from "@/context/CartContext";

import ProductDetailsHero from "@/components/ProductDetailsHero";
import ProductNutritionSection from "@/components/ProductNutritionSection";
import RelatedHarvestSection from "@/components/RelatedHarvestSection";
import ProductReviewsSection from "@/components/ProductReviewsSection";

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
        <p className="text-sm text-[#5C635A]">
          Product not found.
        </p>
      </section>
    );
  }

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
    <section className="w-full bg-[#FAF9F5] font-jakarta py-4 sm:py-6 lg:py-14 border-b border-[#EFECE6]">
      <div className="container px-3 sm:px-5 lg:px-8">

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
    </section>
  );
};

export default ProductDetailsPage;
