import React from "react";

const journeyCards = [
  {
    id: "origin",
    icon: "📍",
    title: "Pure Origin",
    subtitle: "Rajshahi & North Bengal",
    description:
      "Hand-plucked Fazli & Amrapali mangoes from certified non-toxic orchards along the Padma basin.",
  },
  {
    id: "process",
    icon: "🌡",
    title: "Vacuum Dry",
    subtitle: "40°C Low Thermal Lock",
    description:
      "Processed at low temperature under negative pressure. Retains crunchy fiber, aroma, and natural color.",
  },
  {
    id: "packaging",
    icon: "🛡",
    title: "Airtight Seal",
    subtitle: "Triple Foil & Nitrogen Flush",
    description:
      "Packaged in food-grade barrier pouches with resealable zippers for zero moisture intrusion.",
  },
];

const CartHarvestJourney = () => {
  return (
    <div className="bg-[#122911] sm:bg-white rounded-2xl sm:rounded-[20px] border border-[#122911] sm:border-[#ECE8DF] p-4 sm:p-6 shadow-2xs font-jakarta text-white sm:text-[#122911]">
      <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
        <h2 className="font-playfair text-base sm:text-xl font-bold text-white sm:text-[#122911]">
          🌿 Traceable Harvest Journey
        </h2>
        <span className="hidden sm:inline text-[10px] font-bold text-[#8B5E2B]">
          100% Direct From Growers
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
        {journeyCards.map((card) => (
          <div
            key={card.id}
            className="rounded-xl sm:rounded-2xl bg-[#1C3A1C] sm:bg-[#FAF9F5] border border-white/10 sm:border-[#ECE8DF] p-2.5 sm:p-4 text-center sm:text-left"
          >
            <div className="w-6 h-6 sm:w-7 sm:h-7 mx-auto sm:mx-0 rounded-lg bg-white/10 sm:bg-[#EEF5EE] text-[#A3E6A8] sm:text-[#1D4722] flex items-center justify-center text-xs mb-1.5 sm:mb-2.5">
              {card.icon}
            </div>
            <h3 className="text-[10.5px] sm:text-xs font-bold text-white sm:text-[#122911] leading-tight">
              {card.title}
            </h3>
            <p className="text-[8.5px] sm:text-[10px] text-[#B7CBB8] sm:text-[#5C635A] leading-[1.45] sm:leading-[1.55] mt-0.5 sm:mt-1">
              {card.subtitle}
            </p>
            <p className="hidden sm:block text-[10px] text-[#5C635A] leading-[1.55] mt-1">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartHarvestJourney;