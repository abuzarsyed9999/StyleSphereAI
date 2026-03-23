// src/pages/checkout/components/CheckoutProgress.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const STEPS = [
  { id: "bag", label: "Bag" },
  { id: "address", label: "Address" },
  { id: "shipping", label: "Shipping" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
];

const CheckoutProgress = ({ currentStep }) => {
  const { isDark } = useTheme();

  return (
    <div className="w-full py-4 overflow-x-auto">
      <div className="flex items-center justify-center min-w-max gap-2 md:gap-4">
        {STEPS.map((step, idx) => {
          const isActive = idx === currentStep;
          const isCompleted = idx < currentStep;

          return (
            <React.Fragment key={step.id}>
              {/* Step circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm font-semibold
                    transition-all duration-200
                    ${isCompleted ? "bg-green-600 text-white" : ""}
                    ${isActive ? "bg-green-600 text-white ring-4 ring-green-600/30" : ""}
                    ${!isActive && !isCompleted ? (isDark ? "bg-gray-700 text-gray-300" : "bg-gray-200 text-gray-600") : ""}
                  `}
                >
                  {isCompleted ? (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <polyline
                        points="20 6 9 17 4 12"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    idx + 1
                  )}
                </div>
                <span
                  className={`text-xs mt-1 ${isActive ? "text-green-600 font-medium" : isDark ? "text-gray-400" : "text-gray-500"}`}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {idx < STEPS.length - 1 && (
                <div
                  className={`w-6 md:w-10 h-0.5 ${idx < currentStep ? "bg-green-600" : isDark ? "bg-gray-700" : "bg-gray-300"}`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default CheckoutProgress;
