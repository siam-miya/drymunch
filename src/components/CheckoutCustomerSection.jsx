"use client";

import React, { useState } from "react";

const CheckoutCustomerSection = ({ customer, onChangeCustomer }) => {
  const [channel, setChannel] = useState("SMS");
  const [otpDigits, setOtpDigits] = useState(["4", "8", "2", "9", "1", "6"]);
  const [mobileOtp, setMobileOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isVerified, setIsVerified] = useState(true);

  const handleFieldChange = (field, value) => {
    onChangeCustomer({ ...customer, [field]: value });
  };

  const handleOtpChange = (index, val) => {
    const clean = val.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    setIsVerified(false);
  };

  const handleSendOtp = () => {
    setOtpSent(true);
    setIsVerified(false);
  };

  const handleVerifyOtp = () => {
    if (otpDigits.join("").length >= 4 || mobileOtp.trim().length >= 4) {
      setIsVerified(true);
    }
  };

  return (
    <div className="bg-white rounded-[20px] border border-[#ECE8DF] p-4 sm:p-6 shadow-2xs font-jakarta">
      {/* Section Header */}
      <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5">
        <div className="flex items-center lg:items-start gap-2.5 sm:gap-3">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0D3314] lg:bg-[#EEF5EE] text-white lg:text-[#1D4722] flex items-center justify-center text-xs font-extrabold shrink-0 lg:mt-0.5">
            <span className="lg:hidden">1</span>
            <span className="hidden lg:inline">👤</span>
          </div>
          <div>
            <h2 className="font-playfair text-lg sm:text-xl font-bold text-[#122911] leading-snug">
              <span className="hidden lg:inline">1. </span>Customer Contact
            </h2>
            <p className="hidden lg:block text-[11px] text-[#6A6F68]">
              Rider phone verification &amp; order confirmation receipt.
            </p>
          </div>
        </div>

        <span className="hidden lg:inline-block px-2.5 py-0.5 rounded-md bg-[#EEF5EE] text-[#1D4722] text-[9.5px] font-bold shrink-0">
          Required
        </span>
      </div>

      {/* First Name & Last Name */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5 mb-4">
        <div>
          <label className="block text-[10.5px] font-bold text-[#1A1D19] mb-1.5">
            First Name{" "}
            <span className="lg:hidden text-[#6A6F68] font-normal">*</span>
            <span className="hidden lg:inline text-[#B91C1C]">*</span>
          </label>
          <input
            type="text"
            value={customer.firstName}
            onChange={(e) => handleFieldChange("firstName", e.target.value)}
            placeholder="Tanvir"
            className="w-full rounded-xl bg-[#FAF9F5] border border-[#EAE6DC] focus:border-[#122911] focus:bg-white px-3.5 py-2.5 text-xs text-[#122911] placeholder-[#9BA098] focus:outline-none transition-colors"
            required
          />
        </div>

        <div>
          <label className="block text-[10.5px] font-bold text-[#1A1D19] mb-1.5">
            Last Name{" "}
            <span className="lg:hidden text-[#6A6F68] font-normal">*</span>
            <span className="hidden lg:inline text-[#B91C1C]">*</span>
          </label>
          <input
            type="text"
            value={customer.lastName}
            onChange={(e) => handleFieldChange("lastName", e.target.value)}
            placeholder="Ahmed"
            className="w-full rounded-xl bg-[#FAF9F5] border border-[#EAE6DC] focus:border-[#122911] focus:bg-white px-3.5 py-2.5 text-xs text-[#122911] placeholder-[#9BA098] focus:outline-none transition-colors"
            required
          />
        </div>
      </div>

      {/* Phone Notification & OTP Box */}
      <div className="rounded-2xl bg-[#FAF9F5] border border-[#ECE8DF] p-3.5 sm:p-4 mb-4">
        <div className="flex items-start lg:items-center justify-between gap-2 mb-3">
          <div className="flex items-start lg:items-center gap-2">
            <span className="text-[#1D4722] lg:text-[#8B5E2B] text-xs mt-0.5 lg:mt-0">
              📱
            </span>
            <div>
              <p className="text-[11px] font-bold text-[#122911]">
                Phone Verification (Rider Call &amp; OTP)
              </p>
              <p className="hidden lg:block text-[9.5px] text-[#6A6F68]">
                Our dispatch rider contacts this number right before arrival.
              </p>
            </div>
          </div>

          <span className="px-2 py-0.5 rounded-md bg-[#FDF2D6] text-[#8A5A14] text-[9px] font-bold shrink-0">
            Required for Delivery
          </span>
        </div>

        {/* Mobile Number Input + Send Code / Send OTP */}
        <div className="mb-3">
          <label className="block text-[10px] font-bold text-[#1A1D19] mb-1">
            Mobile Number <span className="text-[#B91C1C]">*</span>
          </label>
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-white border border-[#E2DDD2] rounded-xl px-3 h-10 min-w-0">
              <span className="text-[11px] font-bold text-[#122911] pr-2 mr-2 border-r border-[#EAE6DC] shrink-0">
                <span className="hidden lg:inline">🇧🇩 </span>+880
              </span>
              <input
                type="tel"
                value={customer.phone}
                onChange={(e) => handleFieldChange("phone", e.target.value)}
                placeholder="171234567"
                className="w-full text-xs font-medium text-[#122911] placeholder-[#9BA098] focus:outline-none"
                required
              />
            </div>

            <button
              type="button"
              onClick={handleSendOtp}
              className="h-10 px-3.5 sm:px-4 rounded-xl bg-[#0D3314] hover:bg-[#14471D] text-white text-[10.5px] sm:text-[11px] font-bold shrink-0 transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <span className="lg:hidden">✉</span>
              <span className="lg:hidden">Send Code</span>
              <span className="hidden lg:inline">Send OTP</span>
            </button>
          </div>
        </div>

        {/* Channel Selector + Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="text-[10px] text-[#6A6F68]">Receive code via:</span>
            {["SMS", "WhatsApp"].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setChannel(mode)}
                className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition-colors cursor-pointer ${
                  channel === mode
                    ? "bg-[#EEF5EE] lg:bg-[#122911] text-[#1D4722] lg:text-white border-[#86C78A] lg:border-[#122911]"
                    : "bg-white text-[#4E544C] border-[#E2DDD2] hover:border-[#C8C2B4]"
                }`}
              >
                {mode === "WhatsApp" ? "💬 WhatsApp" : `✉ ${mode}`}
              </button>
            ))}
          </div>

          {otpSent ? (
            <span className="text-[9.5px] font-semibold text-[#6A6F68]">
              OTP sent via {channel}
            </span>
          ) : isVerified ? (
            <span className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EEF5EE] border border-[#C8E0C8] text-[#1D4722] text-[9.5px] font-bold">
              ✓ Number Verified
            </span>
          ) : null}
        </div>

        {/* MOBILE OTP ROW (< lg) */}
        <div className="lg:hidden flex items-center gap-2.5 mb-2.5">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={mobileOtp}
            onChange={(e) => {
              setMobileOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
              setIsVerified(false);
            }}
            placeholder="••••••"
            aria-label="6-digit OTP code"
            className="mobile-otp-input flex-1 min-w-0 h-10 px-3.5 rounded-xl bg-white border border-[#DCD7CC] text-center text-xs font-bold tracking-[0.25em] text-[#122911] placeholder-[#9BA098] focus:outline-none focus:border-[#122911]"
          />

          <button
            type="button"
            onClick={handleVerifyOtp}
            className="h-10 px-4 rounded-xl bg-[#0D3314] hover:bg-[#14471D] text-white text-xs font-bold shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5"
          >
            <span>✓</span>
            <span>Verify</span>
          </button>
        </div>

        {/* DESKTOP 6-DIGIT OTP INPUT + VERIFY (lg+) */}
        <div className="hidden lg:block pt-3 border-t border-[#EAE6DC]">
          <div className="flex items-center justify-between gap-2 mb-2">
            <label className="text-[10px] font-bold text-[#1A1D19]">
              Enter 6-digit verification code
            </label>
            <span className="text-[9.5px] text-[#7A7E78]">
              SMS sent to +880 {customer.phone || "171234567"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="w-9 h-10 rounded-lg bg-white border border-[#DCD7CC] focus:border-[#122911] text-center text-xs font-extrabold text-[#122911] focus:outline-none"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleVerifyOtp}
              className="h-10 px-4 rounded-xl bg-[#0D3314] hover:bg-[#14471D] text-white text-[11px] font-bold transition-colors cursor-pointer"
            >
              ✓ Verify
            </button>
          </div>
        </div>

        <p className="text-[9.5px] text-[#7A7E78] mt-1.5">
          Didn&apos;t receive code?{" "}
          <button
            type="button"
            onClick={handleSendOtp}
            className="font-bold text-[#8A5A14] lg:text-[#122911] underline underline-offset-2 cursor-pointer"
          >
            Resend SMS (30s)
          </button>{" "}
          •{" "}
          <button
            type="button"
            onClick={() => {
              setChannel("WhatsApp");
              handleSendOtp();
            }}
            className="font-bold text-[#1D4722] lg:text-[#5C635A] underline underline-offset-2 cursor-pointer"
          >
            Send via WhatsApp
          </button>
        </p>
      </div>

      {/* Email Address */}
      <div>
        <label className="block text-[10.5px] font-bold text-[#1A1D19] mb-1.5">
          <span className="lg:hidden">
            Email Address (For BSTI Tax Invoice)
          </span>
          <span className="hidden lg:inline">
            Email Address (For Tax Invoice){" "}
            <span className="text-[#B91C1C]">*</span>
          </span>
        </label>
        <input
          type="email"
          value={customer.email}
          onChange={(e) => handleFieldChange("email", e.target.value)}
          placeholder="tanvir.ahmed@example.com"
          className="w-full rounded-xl bg-[#FAF9F5] border border-[#EAE6DC] focus:border-[#122911] focus:bg-white px-3.5 py-2.5 text-xs text-[#122911] placeholder-[#9BA098] focus:outline-none transition-colors"
          required
        />
        <p className="hidden lg:block text-[9.5px] text-[#7A7E78] mt-1.5">
          Digital BSTI quality certificate &amp; official invoice sent here.
        </p>
      </div>
    </div>
  );
};

export default CheckoutCustomerSection;