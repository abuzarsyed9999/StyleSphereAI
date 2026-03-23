// src/pages/checkout/components/CheckoutLayout.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const CheckoutLayout = ({ children, summary, progress }) => {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {progress && <div className="mb-8">{progress}</div>}

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 order-2 lg:order-1">{children}</div>
          <div className="lg:w-96 order-1 lg:order-2">{summary}</div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutLayout;
