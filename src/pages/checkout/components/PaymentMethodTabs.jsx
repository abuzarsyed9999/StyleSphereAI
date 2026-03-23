// src/pages/checkout/components/PaymentMethodTabs.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import { PAYMENT_METHODS } from "../data/checkoutData";

const PaymentMethodTabs = ({ activeMethod, onSelect }) => {
  const { isDark } = useTheme();

  return (
    <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
      <div className="flex flex-wrap gap-2 -mb-px">
        {PAYMENT_METHODS.filter((m) => m.enabled).map((method) => (
          <button
            key={method.id}
            onClick={() => onSelect(method.id)}
            className={`
              flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors
              ${
                activeMethod === method.id
                  ? "border-green-500 text-green-600 dark:text-green-400"
                  : `border-transparent ${isDark ? "text-gray-400 hover:text-gray-200" : "text-gray-500 hover:text-gray-700"}`
              }
            `}
          >
            <span className="text-lg">{method.icon}</span>
            {method.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodTabs;
