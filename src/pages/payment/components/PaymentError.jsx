// src/pages/payment/components/PaymentError.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const PaymentError = ({ error, onRetry }) => {
  const { isDark } = useTheme();

  return (
    <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
        <svg
          className="w-8 h-8 text-red-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <h3
        className={`text-lg font-semibold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        Payment Failed
      </h3>
      <p
        className={`text-sm mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}
      >
        {error ||
          "There was an error processing your payment. Please try again."}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default PaymentError;
