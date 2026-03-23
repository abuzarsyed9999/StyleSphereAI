// src/pages/checkout/components/CODOption.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const CODOption = ({ isSelected, onSelect, fee = 0 }) => {
  const { isDark } = useTheme();

  return (
    <label
      className={`
        flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all
        ${
          isSelected
            ? "border-green-500 bg-green-50 dark:bg-green-900/20"
            : `${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"} hover:border-gray-300 dark:hover:border-gray-600`
        }
      `}
      onClick={() => onSelect()}
    >
      <input
        type="radio"
        name="cod"
        checked={isSelected}
        onChange={() => {}}
        className="mt-1 mr-3 text-green-600 focus:ring-green-500"
      />
      <div className="flex-1">
        <div className="flex justify-between flex-wrap gap-2">
          <span
            className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
          >
            Cash on Delivery
          </span>
          {fee > 0 && (
            <span
              className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
            >
              + ₹{fee}
            </span>
          )}
        </div>
        <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
          Pay with cash when your order arrives
        </p>
      </div>
    </label>
  );
};

export default CODOption;
