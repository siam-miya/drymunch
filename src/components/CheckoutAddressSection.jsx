import React from "react";

const districts = [
  "Dhaka (ঢাকা)",
  "Chattogram (চট্টগ্রাম)",
  "Rajshahi (রাজশাহী)",
  "Sylhet (সিলেট)",
  "Khulna (খুলনা)",
  "Rangpur (রংপুর)",
  "Barishal (বরিশাল)",
  "Mymensingh (ময়মনসিংহ)",
];

const CheckoutAddressSection = ({ address, onChangeAddress }) => {
  const handleChange = (field, value) => {
    onChangeAddress({ ...address, [field]: value });
  };

  return (
    <div className="bg-white rounded-[20px] border border-[#ECE8DF] p-4 sm:p-6 shadow-2xs font-jakarta">
      {/* Header */}
      <div className="flex items-center lg:items-start gap-2.5 sm:gap-3 mb-4 sm:mb-5">
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0D3314] lg:bg-[#EEF5EE] text-white lg:text-[#1D4722] flex items-center justify-center text-xs font-extrabold shrink-0 lg:mt-0.5">
          <span className="lg:hidden">2</span>
          <span className="hidden lg:inline">📍</span>
        </div>
        <div>
          <h2 className="font-playfair text-lg sm:text-xl font-bold text-[#122911] leading-snug">
            <span className="lg:hidden">Shipping Address (বাংলাদেশ)</span>
            <span className="hidden lg:inline">
              2. Bangladeshi Shipping Address
            </span>
          </h2>
          <p className="hidden lg:block text-[11px] text-[#6A6F68]">
            Exact premises and street landmark for swift delivery.
          </p>
        </div>
      </div>

      {/* Detailed Street Address */}
      <div className="mb-4">
        <label className="block text-[10.5px] font-bold text-[#1A1D19] mb-1.5">
          Detailed Street Address{" "}
          <span className="lg:hidden text-[#6A6F68] font-normal">*</span>
          <span className="hidden lg:inline text-[#B91C1C]">*</span>
        </label>
        <textarea
          rows={2}
          value={address.street}
          onChange={(e) => handleChange("street", e.target.value)}
          placeholder="Apt 4B, House 12, Road 7, Block C, Banani, Dhaka (Flat No, House, Road, Area)"
          className="w-full rounded-xl bg-[#FAF9F5] border border-[#EAE6DC] focus:border-[#122911] focus:bg-white px-3.5 py-2.5 text-xs text-[#122911] placeholder-[#9BA098] focus:outline-none transition-colors resize-none"
          required
        />
        <p className="hidden lg:block text-[9.5px] text-[#7A7E78] mt-1">
          Example: Flat No, House/Road, Area/Sector (e.g. Apt 4B, House 13,
          Road 7, Block C, Banani).
        </p>
      </div>

      {/* District & Police Station */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5 mb-4">
        <div>
          <label className="block text-[10.5px] font-bold text-[#1A1D19] mb-1.5">
            District (জেলা){" "}
            <span className="lg:hidden text-[#6A6F68] font-normal">*</span>
            <span className="hidden lg:inline text-[#B91C1C]">*</span>
          </label>
          <select
            value={address.district}
            onChange={(e) => handleChange("district", e.target.value)}
            className="w-full rounded-xl bg-[#FAF9F5] border border-[#EAE6DC] focus:border-[#122911] focus:bg-white px-3 sm:px-3.5 py-2.5 text-xs font-medium text-[#122911] focus:outline-none transition-colors cursor-pointer"
          >
            {districts.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10.5px] font-bold text-[#1A1D19] mb-1.5">
            Police Station / Thana (থানা){" "}
            <span className="lg:hidden text-[#6A6F68] font-normal">*</span>
            <span className="hidden lg:inline text-[#B91C1C]">*</span>
          </label>
          <input
            type="text"
            value={address.thana}
            onChange={(e) => handleChange("thana", e.target.value)}
            placeholder="Banani PS"
            className="w-full rounded-xl bg-[#FAF9F5] border border-[#EAE6DC] focus:border-[#122911] focus:bg-white px-3.5 py-2.5 text-xs text-[#122911] placeholder-[#9BA098] focus:outline-none transition-colors"
            required
          />
        </div>
      </div>

      {/* Post Office & Post Code */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
        <div>
          <label className="block text-[10.5px] font-bold text-[#1A1D19] mb-1.5">
            Post Office (ডাকঘর)
          </label>
          <input
            type="text"
            value={address.postOffice}
            onChange={(e) => handleChange("postOffice", e.target.value)}
            placeholder="Banani TSO"
            className="w-full rounded-xl bg-[#FAF9F5] border border-[#EAE6DC] focus:border-[#122911] focus:bg-white px-3.5 py-2.5 text-xs text-[#122911] placeholder-[#9BA098] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-[10.5px] font-bold text-[#1A1D19] mb-1.5">
            Post Code{" "}
            <span className="lg:hidden text-[#6A6F68] font-normal">*</span>
            <span className="hidden lg:inline text-[#B91C1C]">*</span>
          </label>
          <input
            type="text"
            value={address.postCode}
            onChange={(e) => handleChange("postCode", e.target.value)}
            placeholder="1213"
            className="w-full rounded-xl bg-[#FAF9F5] border border-[#EAE6DC] focus:border-[#122911] focus:bg-white px-3.5 py-2.5 text-xs text-[#122911] placeholder-[#9BA098] focus:outline-none transition-colors"
            required
          />
        </div>
      </div>
    </div>
  );
};

export default CheckoutAddressSection;