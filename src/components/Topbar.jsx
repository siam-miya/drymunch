import Image from "next/image";
import React from "react";
import topbarImage from "../asset/icon/topbar-icon.svg";

const Topbar = () => {
  return (
    <div className="bg-[#1E3F20] text-white font-jakarta border-b border-white/10">
      <div className="container px-3.5 sm:px-6 py-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-1.5 md:gap-4">
        {/* Left: Bio-Harvest Badge + Promo Copy */}
        <div className="flex items-center gap-2 min-w-0 w-full md:w-auto">
          <Image
            src={topbarImage}
            height={14}
            width={14}
            alt="topbarlogo"
            className="w-3.5 h-3.5 shrink-0"
          />
          <p className="text-[10px] sm:text-[11px] font-semibold leading-[15px] tracking-[0.2px] sm:tracking-[0.35px] text-white/95 truncate sm:whitespace-normal">
            100% Sub-Zero Freeze-Dried • 98%+ Nutrition • Dhaka ৳80 &amp; BD
            ৳120
          </p>
        </div>

        {/* Right: Hotline */}
        <div className="w-full md:w-auto flex items-center justify-between md:justify-end pt-1 md:pt-0 border-t border-white/10 md:border-t-0">
          <span className="md:hidden text-[9.5px] font-medium text-white/75">
            Direct Support
          </span>
          <a
            href="tel:+8801711234567"
            className="text-[10px] sm:text-[11px] font-bold tracking-[0.3px] leading-[14px] text-[#F5C469] md:text-white hover:underline shrink-0"
          >
            Hotline: +880 1711-234567
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;