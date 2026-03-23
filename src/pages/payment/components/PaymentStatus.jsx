// src/pages/payment/components/PaymentStatus.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { usePaymentStatus } from "../hooks/usePaymentStatus";

const PaymentStatus = () => {
  const { isDark } = useTheme();
  const { status, message, isSuccess, isFailed, isProcessing } =
    usePaymentStatus();

  if (!isProcessing && !isSuccess && !isFailed) return null;

  return (
    <div
      className={`rounded-lg p-4 text-center ${
        isSuccess
          ? "bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200"
          : isFailed
            ? "bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200"
            : "bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200"
      }`}
    >
      <div className="flex items-center justify-center gap-2">
        {isProcessing && (
          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {isSuccess && (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
        {isFailed && (
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        )}
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  );
};

export default PaymentStatus;
