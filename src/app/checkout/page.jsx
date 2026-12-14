"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useCart } from "@/context/CartContext";
import CheckoutStepsHeader from "@/components/CheckoutStepsHeader";
import CheckoutCustomerSection from "@/components/CheckoutCustomerSection";
import CheckoutAddressSection from "@/components/CheckoutAddressSection";
import CheckoutDeliveryAndPayment from "@/components/CheckoutDeliveryAndPayment";
import CheckoutOrderSummary from "@/components/CheckoutOrderSummary";
import styles from "./CheckoutResponsive.module.css";
import Image from "next/image";
import keyLogo from "../../asset/icon/key.png"
const CheckoutPage = () => {
  const { items, removeItem, deliveryZone, setDeliveryZone, clearCart } =
    useCart();

  const [customer, setCustomer] = useState({
    firstName: "Tanvir",
    lastName: "Ahmed",
    phone: "171234567",
    email: "tanvir.ahmed@example.com",
  });

  const [address, setAddress] = useState({
    street: "Apt 4B, House 13, Road 7, Block C, Banani, Dhaka",
    district: "Dhaka (ঢাকা)",
    thana: "Banani PS",
    postOffice: "Banani TSO",
    postCode: "1213",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [riderNote, setRiderNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  useEffect(() => {
    if (address.district?.startsWith("Dhaka")) {
      setDeliveryZone("dhaka");
    } else {
      setDeliveryZone("outside");
    }
  }, [address.district, setDeliveryZone]);

  const hasItems = Array.isArray(items) && items.length > 0;

  const itemsSubtotal = hasItems
    ? items.reduce(
        (sum, item) =>
          sum + Number(item.unitPrice || 0) * Number(item.quantity || 1),
        0
      )
    : 0;

  const shippingCost = !hasItems ? 0 : deliveryZone === "dhaka" ? 80 : 120;
  const totalPayable = itemsSubtotal + shippingCost;

  const handlePlaceOrder = () => {
    if (!hasItems) {
      toast.error("Your cart is empty.");
      return;
    }

    if (!customer.firstName.trim() || !customer.phone.trim()) {
      toast.error("Please enter your name and mobile number.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const orderRef = `DM-${Math.floor(100000 + Math.random() * 900000)}`;

      setPlacedOrder({
        orderRef,
        totalPayable,
        paymentMethod,
        customer,
        address,
      });

      clearCart();
      setIsSubmitting(false);
      toast.success(`Order ${orderRef} confirmed!`);
    }, 500);
  };

  if (placedOrder) {
    return (
      <section className="w-full bg-[#FAF9F5] font-jakarta py-12 sm:py-16 border-b border-[#EFECE6]">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
          <div className="bg-white rounded-[24px] border border-[#ECE8DF] p-7 sm:p-9 text-center shadow-2xs">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EEF5EE] text-[#1D4722] text-xs font-bold mb-4">
              ✓ Harvest Receipt Confirmed
            </span>

            <h1 className="font-playfair text-3xl font-bold text-[#122911] mb-2">
              Thank You, {placedOrder.customer.firstName}!
            </h1>

            <p className="text-xs text-[#5C635A] mb-6">
              Order ID:{" "}
              <strong className="text-[#122911]">
                {placedOrder.orderRef}
              </strong>{" "}
              - Total Payable:{" "}
              <strong className="text-[#122911]">
                ৳{placedOrder.totalPayable.toLocaleString()} BDT
              </strong>
            </p>

            <button
              type="button"
              onClick={() => setPlacedOrder(null)}
              className="px-6 py-2.5 rounded-xl bg-[#122911] hover:bg-[#1B3B19] text-white text-xs font-bold cursor-pointer"
            >
              Back to Checkout
            </button>
          </div>
        </div>
      </section>
    );
  }

 return (
    <section
      className={`${styles.page} w-full bg-[#FAF9F5] font-jakarta pt-6 pb-10 sm:py-12 border-b border-[#EFECE6]`}
    >
      <div className="container px-3 sm:px-6 lg:px-8 mx-auto">
        <CheckoutStepsHeader activeStep={2} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* Order Summary: Mobile-এ সবার উপরে */}
          <div className={`${styles.summary} lg:col-span-5 lg:col-start-8`}>
            <CheckoutOrderSummary
              items={items}
              onRemoveItem={removeItem}
              deliveryZone={deliveryZone}
              onPlaceOrder={handlePlaceOrder}
              isSubmitting={isSubmitting}
            />
          </div>

          {/* Checkout Forms */}
          <div
            className={`${styles.forms} lg:col-span-7 lg:col-start-1 lg:row-start-1 space-y-4 sm:space-y-6`}
          >
            <CheckoutCustomerSection
              customer={customer}
              onChangeCustomer={setCustomer}
            />

            <CheckoutAddressSection
              address={address}
              onChangeAddress={setAddress}
            />

            <CheckoutDeliveryAndPayment
              deliveryZone={deliveryZone}
              onChangeZone={setDeliveryZone}
              paymentMethod={paymentMethod}
              onChangePayment={setPaymentMethod}
              riderNote={riderNote}
              onChangeRiderNote={setRiderNote}
              totalPayable={totalPayable}
            />
          </div>
        </div>
      </div>

      {/* Mobile Sticky Order Bar — Above Bottom Nav */}
      <div
        className={`${styles.mobileOrderBar} lg:hidden bg-[#FAF9F5] border-t border-[#E6E2D8] px-3.5 py-2 shadow-md`}
      >
        <div className="flex items-start gap-2 text-[10px] font-semibold text-[#5C635A] mb-1.5 leading-snug">
          <span className="text-[#9C6214] text-xs shrink-0 mt-0.5">✺</span>
          <span>
            100% Money-Back Freshness Guarantee if moisture seal is breached
          </span>
        </div>

        <div
          className={`${styles.mobileOrderInner} flex items-center justify-between gap-3`}
        >
          <div className="min-w-0 shrink-0">
            <p className="text-[10px] font-medium text-[#5C635A] leading-tight">
              Total Payable
            </p>
            <p className="text-xl font-extrabold text-[#122911] leading-tight">
              ৳{totalPayable.toLocaleString()}
            </p>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={!hasItems || isSubmitting}
            className="flex-1 max-w-[240px] h-10 px-4 rounded-xl bg-[#0D3314] hover:bg-[#14471D] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer shrink-0"
          >
            <span><Image src={keyLogo} height={12} width={12} alt="logo"/></span>
            <span className="truncate">
              {isSubmitting ? "Processing..." : "Confirm & Place Order"}
            </span>
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;