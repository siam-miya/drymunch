import React from "react";
import Link from "next/link";
import { customerReviewsData } from "./../data/customerReviewsData";

const CashOnDelivery = ({ data = customerReviewsData.cashOnDelivery }) => {
  if (!data) return null;

  return (
    <section className="w-full bg-[#FAF9F5] font-jakarta pb-16 sm:pb-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-[24px] px-6 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11 shadow-md border border-[#1E4422]"
          style={{
            background:
              "linear-gradient(115deg, #09260D 0%, #0E3313 55%, #163E19 100%)",
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            {/* Left Side: Logistics Pill, Title, Description & Delivery Badges */}
            <div className="max-w-[640px]">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-1 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5 text-[#F5A623] shrink-0"
                  aria-hidden="true"
                >
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                  <path d="M15 18H9" />
                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                  <circle cx="17" cy="18" r="2" />
                  <circle cx="7" cy="18" r="2" />
                </svg>
                <span className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#E6EFE7]">
                  {data.pill}
                </span>
              </div>

              <h2 className="font-playfair text-2xl sm:text-3xl lg:text-[36px] font-bold text-white leading-tight mb-3">
                {data.heading}
              </h2>

              <p className="text-xs sm:text-[13.5px] text-[#C7D5C9] leading-[1.65] mb-6">
                {data.description}
              </p>

              {/* Delivery Speed & Fee Meta */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[11.5px] font-semibold text-white">
                <div className="inline-flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-[#F5A623] shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{data.dhakaInfo}</span>
                </div>

                <div className="inline-flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-[#78C257] shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                  <span>{data.nationwideInfo}</span>
                </div>
              </div>
            </div>

            {/* Right Side: Assistance Box + Amber CTA Button */}
            <div className="flex flex-col items-stretch sm:items-end gap-3 shrink-0 lg:min-w-[260px]">
              <div className="w-full sm:w-[260px] rounded-2xl bg-white/[0.07] border border-white/15 px-5 py-4 text-center backdrop-blur-2xs">
                <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#B8C9BA] mb-1">
                  {data.assistanceLabel}
                </p>
                <p className="font-playfair text-lg sm:text-[19px] font-bold text-white tracking-wide">
                  {data.phoneNumber}
                </p>
                <p className="text-[10px] text-[#9FB2A2] mt-1">
                  {data.hoursLabel}
                </p>
              </div>

              <Link
                href={data.ctaHref || "/category"}
                className="w-full sm:w-[260px] h-[44px] inline-flex items-center justify-center rounded-xl bg-[#F5A623] hover:bg-[#E59614] text-[#111812] text-xs sm:text-[13px] font-bold transition-colors duration-200 shadow-sm"
              >
                {data.ctaText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CashOnDelivery;