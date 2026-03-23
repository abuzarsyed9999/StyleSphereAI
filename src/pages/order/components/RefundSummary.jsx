// src/pages/order/components/RefundSummary.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { formatCurrency } from "../data/orderData";

const RefundSummary = ({ refundDetails }) => {
  const { isDark } = useTheme();

  if (!refundDetails) return null;

  return (
    <div
      className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-50"} border ${
        isDark ? "border-gray-700" : "border-gray-200"
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <svg
          className="w-5 h-5 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h4
          className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Refund Summary
        </h4>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className={isDark ? "text-gray-400" : "text-gray-600"}>
            Return ID
          </span>
          <span
            className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {refundDetails.returnId}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={isDark ? "text-gray-400" : "text-gray-600"}>
            Refund Amount
          </span>
          <span
            className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {formatCurrency(refundDetails.amount)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={isDark ? "text-gray-400" : "text-gray-600"}>
            Method
          </span>
          <span className={isDark ? "text-gray-300" : "text-gray-700"}>
            {refundDetails.method}
          </span>
        </div>
        <div className="flex justify-between">
          <span className={isDark ? "text-gray-400" : "text-gray-600"}>
            Status
          </span>
          <span className="text-green-600">{refundDetails.status}</span>
        </div>
      </div>
    </div>
  );
};

export default RefundSummary;
