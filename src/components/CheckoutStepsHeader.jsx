import React from "react";

const CheckoutStepsHeader = ({ activeStep = 2 }) => {
  const steps = [
    { id: 1, label: "Fruit Cart", icon: "🛍" },
    { id: 2, label: "Shipping & Billing", icon: "📍" },
    { id: 3, label: "MFS & Gateway", icon: "💳" },
    { id: 4, label: "Harvest Receipt", icon: "✓" },
  ];

  return (
    <div className="font-jakarta mb-7">
      {/* Top Progress Stepper Bar */}
      <div className="bg-white rounded-2xl border border-[#ECE8DF] px-4 py-3 mb-7 shadow-2xs overflow-x-auto">
        <div className="checkout-steps-track flex items-center justify-between gap-3 min-w-[540px]">
          {steps.map((step, idx) => {
            const isCompleted = step.id < activeStep;
            const isCurrent = step.id === activeStep;

            return (
              <React.Fragment key={step.id}>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`w-6 h-6 rounded-full text-[10px] font-bold inline-flex items-center justify-center ${
                      isCompleted
                        ? "bg-[#122911] text-white"
                        : isCurrent
                        ? "bg-[#EEF5EE] text-[#122911] border border-[#122911]"
                        : "bg-[#F4F2EC] text-[#8A8F87]"
                    }`}
                  >
                    {isCompleted ? "✓" : step.icon}
                  </span>
                  <span
                    className={`text-[11px] font-bold ${
                      isCurrent || isCompleted
                        ? "text-[#122911]"
                        : "text-[#8A8F87]"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {idx < steps.length - 1 && (
                  <div className="h-[1px] flex-1 bg-[#EAE6DC] min-w-[24px]" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main Title & Hub Dispatch Pill */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#8B5E2B] mb-1.5">
            DIRECT FROM ORCHARD LAB
          </p>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-[#122911] leading-tight mb-1.5">
            Finalize Your Harvest Order
          </h1>
          <p className="text-xs text-[#5C635A]">
            Carefully packaged inside oxygen-barrier metallic foils with natural
            nitrogen flushing.
          </p>
        </div>

        <div className="self-start md:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FDF8EC] border border-[#EFE3C2] text-[10.5px] text-[#5C635A] shrink-0">
          <span className="text-[#8B5E2B]">🚚</span>
          <span>
            Despatching within{" "}
            <strong className="font-bold text-[#122911]">14 hours</strong> from
            Tejgaon Hub
          </span>
        </div>
      </div>
    </div>
  );
};

export default CheckoutStepsHeader;