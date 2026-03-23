// src/pages/payment/components/PaymentLoader.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const PaymentLoader = ({ text = "Processing your payment..." }) => {
  const { isDark } = useTheme();

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mb-4" />
      <p className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}>
        {text}
      </p>
    </div>
  );
};

export default PaymentLoader;
