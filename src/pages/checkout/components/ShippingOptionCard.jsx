import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const ShippingOptionCard = ({ option, isSelected, onSelect }) => {
  const { isDark } = useTheme();

  const formatPrice = (price) => {
    if (price === 0) return "Free";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleSelect = () => {
    if (onSelect) onSelect(option);
  };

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
      onClick={handleSelect}
    >
      <input
        type="radio"
        name="shipping"
        value={option.id}
        checked={isSelected}
        onChange={() => {}} // handled by label click
        className="mt-1 mr-3 text-green-600 focus:ring-green-500"
      />
      <div className="flex-1">
        <div className="flex justify-between flex-wrap gap-2">
          <span
            className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {option.name}
          </span>
          <span
            className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {formatPrice(option.price)}
          </span>
        </div>
        {option.description && (
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
          >
            {option.description}
          </p>
        )}
        {option.duration && (
          <p
            className={`text-xs mt-1 ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            Delivery in {option.duration}
          </p>
        )}
      </div>
    </label>
  );
};

export default ShippingOptionCard;
