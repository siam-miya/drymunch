import React from "react";
import CustomerReviewCard from "./CustomerReviewCard";
import { customerReviewsData } from "./../data/customerReviewsData";

const CustomerReview = ({ data = customerReviewsData }) => {
  return (
    <section className="w-full bg-[#FAF9F5] font-jakarta py-10 sm:py-16 lg:py-20">
      <div className="container px-3.5 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <div className="text-center max-w-[680px] mx-auto mb-8 sm:mb-12">
          <p className="text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8B5E2B] mb-2 sm:mb-2.5">
            {data.eyebrow}
          </p>

          <h2 className="font-playfair text-[26px] sm:text-4xl lg:text-[42px] font-bold text-[#122911] leading-tight tracking-tight mb-2.5 sm:mb-3">
            {data.heading}
          </h2>

          <p className="text-xs sm:text-[13.5px] text-[#5F655D] leading-[1.6] sm:leading-[1.65]">
            {data.subtitle}
          </p>
        </div>

        {/* 3 Customer Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {data.reviews.map((review) => (
            <CustomerReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReview;