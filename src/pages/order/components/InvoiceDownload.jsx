// src/pages/order/components/InvoiceDownload.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { formatCurrency } from "../data/orderData";

const InvoiceDownload = ({ order, onDownload }) => {
  const { isDark } = useTheme();

  const handleDownload = () => {
    // In a real implementation, generate PDF and trigger download
    // For now, simulate:
    if (onDownload) onDownload(order);
    else alert("Downloading invoice...");
  };

  return (
    <button
      onClick={handleDownload}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
        isDark
          ? "border-gray-600 text-gray-300 hover:bg-gray-700"
          : "border-gray-300 text-gray-700 hover:bg-gray-100"
      }`}
    >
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
          d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
        />
      </svg>
      Download Invoice
    </button>
  );
};

export default InvoiceDownload;
