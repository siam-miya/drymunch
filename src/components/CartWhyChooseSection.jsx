import React from "react";
import Link from "next/link";

const whyChooseCards = [
  {
    id: "zero-sugar",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 text-[#2E7D32]"
        aria-hidden="true"
      >
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="3" y1="3" x2="21" y2="21" />
      </svg>
    ),
    iconBg: "bg-[#EEF5EE] border-[#DCEAD9]",
    title: "0% Added Sugar & Zero Sulfites",
    description:
      "Unlike conventional candied dried fruits, our harvest contains 0% white sugar, artificial syrups, sulfur dioxide, or synthetic preservatives. Every bite is 100% pure fruit.",
    ctaLabel: "Clean Nutrition Label",
    ctaHref: "/category/product/rajshahi-amrapali-mango#nutrition-facts",
  },
  {
    id: "vitamin-retention",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 text-[#8B5E2B]"
        aria-hidden="true"
      >
        <path d="M9 3h6" />
        <path d="M10 3v6.5L5.2 18.2A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-2.8L14 9.5V3" />
      </svg>
    ),
    iconBg: "bg-[#FDF6E7] border-[#F2E4C4]",
    title: "98% Vitamin Retention",
    description:
      "Traditional sun or heat dehydrators destroy sensitive Vitamin C and enzymes. Our low-temp Vacuum Microwave Dryer removes water molecules in seconds while preserving heat-sensitive micronutrients.",
  },
  {
    id: "fair-trade",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 text-[#2E7D32]"
        aria-hidden="true"
      >
        <path d="M11 17a2 2 0 0 1-2.83 0l-3.17-3.17a2 2 0 0 1 0-2.83L8.5 7.5a2 2 0 0 1 2.83 0L12 8.17" />
        <path d="m14.5 10.5 3.5 3.5a2 2 0 0 1 0 2.83l-1.17 1.17a2 2 0 0 1-2.83 0L11 15" />
        <path d="m8 12 4-4" />
        <path d="m12 16 4-4" />
      </svg>
    ),
    iconBg: "bg-[#EEF5EE] border-[#DCEAD9]",
    title: "Fair Trade Bangladeshi Harvest",
    description:
      "Direct orchard procurement provides our partner farming cooperatives in Rajshahi, Panchagarh, and Srimangal with guaranteed fair market prices, eliminating extortionate intermediary cartels.",
  },
];

const CartWhyChooseSection = () => {
  return (
    <div className="mt-10 sm:mt-16 pt-2 sm:pt-4 font-jakarta">
      {/* Centered Header */}
      <div className="max-w-xl mx-auto text-center mb-6 sm:mb-10">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#8B5E2B] mb-2">
          PURITY BEYOND STANDARDS
        </p>
        <h2 className="font-playfair text-2xl sm:text-[38px] font-bold text-[#122911] leading-[1.15] tracking-tight mb-2.5 sm:mb-3">
          Why Discerning Families Choose
          <span className="block">Shuddho</span>
        </h2>
        <p className="text-[11px] sm:text-xs text-[#6A6F68] leading-[1.6]">
          We bridge direct harvest orchards with groundbreaking sub-ambient
          dehydration science, delivering real superfoods without chemical
          compromises.
        </p>
      </div>

      {/* 3-Column Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
        {whyChooseCards.map((card, idx) => (
          <article
            key={card.id}
            className={`bg-white rounded-2xl sm:rounded-[20px] border border-[#ECE8DF] p-4 sm:p-7 flex flex-col justify-between shadow-2xs ${
              idx === whyChooseCards.length - 1
                ? "sm:col-span-2 md:col-span-1"
                : ""
            }`}
          >
            <div>
              <div
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center mb-3.5 sm:mb-5 ${card.iconBg}`}
              >
                {card.icon}
              </div>

              <h3 className="font-playfair text-base sm:text-[19px] font-bold text-[#122911] leading-snug mb-2 sm:mb-3">
                {card.title}
              </h3>

              <p className="text-[11px] sm:text-[11.5px] text-[#5C635A] leading-[1.62] sm:leading-[1.68]">
                {card.description}
              </p>
            </div>

            {card.ctaLabel && card.ctaHref && (
              <div className="mt-4 sm:mt-5 pt-1">
                <Link
                  href={card.ctaHref}
                  className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#122911] hover:text-[#2E7D32] underline underline-offset-4 transition-colors"
                >
                  <span>{card.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default CartWhyChooseSection;