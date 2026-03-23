import React from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

/**
 * PromoCodeBadge – Shows applied coupon with remove button.
 * @param {Object} props
 * @param {string} props.code – Coupon code
 * @param {function} props.onRemove – Callback when remove is clicked
 * @param {string} props.className – Additional CSS classes
 */
const PromoCodeBadge = ({ code, onRemove, className = "" }) => {
  return (
    <div
      className={`flex items-center gap-2 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1.5 rounded-full text-sm ${className}`}
    >
      <span className="font-medium">{code}</span>
      <button
        onClick={onRemove}
        className="hover:bg-green-200 dark:hover:bg-green-800 rounded-full p-0.5 transition-colors"
        aria-label="Remove promo code"
      >
        <XMarkIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

export default PromoCodeBadge;
