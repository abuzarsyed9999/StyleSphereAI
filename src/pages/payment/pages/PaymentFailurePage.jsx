// src/pages/payment/pages/PaymentFailurePage.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import { usePayment } from "../context/PaymentContext";

const PaymentFailurePage = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const { resetPayment } = usePayment();

  const handleTryAgain = () => {
    resetPayment();
    navigate("/checkout");
  };

  const handleGoToSupport = () => {
    navigate("/contact");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div
        className={`max-w-md w-full rounded-lg p-8 text-center ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl`}
      >
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-10 h-10 text-red-600"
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
        </div>
        <h1
          className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Payment Failed
        </h1>
        <p className={`mb-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
          We couldn't process your payment. Please try again or use a different
          payment method.
        </p>
        <div className="space-y-3">
          <button
            onClick={handleTryAgain}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Try Again
          </button>
          <button
            onClick={handleGoToSupport}
            className="w-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailurePage;
