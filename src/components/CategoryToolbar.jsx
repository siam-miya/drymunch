"use client";

import React from "react";
import { categorySortOptions } from "./../data/categoryPageData";

const CategoryToolbar = ({
  visibleCount,
  totalCount,
  defaultWeight,
  onChangeDefaultWeight,
  sortBy,
  onChangeSortBy,
}) => {
  return (
    <div className="bg-white rounded-xl sm:rounded-2xl border border-[#ECE8DF] px-3 sm:px-4 py-2.5 sm:py-3 mb-3.5 sm:mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 shadow-2xs font-jakarta">
      {/* Left: Count + Quick Size Switcher */}
      <div className="flex items-center justify-between sm:justify-start flex-wrap gap-2 text-[10.5px] sm:text-[11px]">
        <span className="text-[#5C635A] font-medium">
          Showing{" "}
          <strong className="font-bold text-[#122911]">{visibleCount}</strong>{" "}
          of{" "}
          <strong className="font-bold text-[#122911]">{totalCount}</strong>{" "}
          <span className="hidden xs:inline sm:inline">Harvest Masterpieces</span>
        </span>

        <div className="flex items-center gap-1.5">
          <span className="hidden sm:inline text-[#D8D3C8]">|</span>

          <button
            type="button"
            onClick={() => onChangeDefaultWeight("250g")}
            className={`px-2 py-1 rounded-full sm:rounded-md text-[10px] sm:text-[10.5px] font-semibold transition-colors cursor-pointer ${
              defaultWeight === "250g"
                ? "bg-[#122911] text-white"
                : "bg-[#F5F3EE] text-[#4E544C] hover:bg-[#ECE9E0]"
            }`}
          >
            250g
          </button>

          <button
            type="button"
            onClick={() => onChangeDefaultWeight("500g")}
            className={`px-2 py-1 rounded-full sm:rounded-md text-[10px] sm:text-[10.5px] font-semibold transition-colors cursor-pointer ${
              defaultWeight === "500g"
                ? "bg-[#122911] text-white"
                : "bg-[#F5F3EE] text-[#4E544C] hover:bg-[#ECE9E0]"
            }`}
          >
            500g
          </button>
        </div>
      </div>

      {/* Right: Sort By Select */}
      <div className="flex items-center justify-between sm:justify-end gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F2EFE7]">
        <label
          htmlFor="category-sort"
          className="text-[10px] sm:text-[10.5px] font-medium text-[#7A7E78]"
        >
          Sort by:
        </label>
        <select
          id="category-sort"
          value={sortBy}
          onChange={(e) => onChangeSortBy(e.target.value)}
          className="bg-[#FAF9F5] border border-[#E5E1D7] rounded-lg px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10.5px] sm:text-[11px] font-bold text-[#122911] focus:outline-none focus:border-[#122911] cursor-pointer"
        >
          {categorySortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default CategoryToolbar;