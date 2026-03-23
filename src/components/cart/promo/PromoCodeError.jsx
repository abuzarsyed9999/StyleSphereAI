import React from "react";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

/**
 * PromoCodeError – Displays validation error for promo code.
 * @param {Object} props
 * @param {string} props.message – Error message to display
 * @param {string} props.className – Additional CSS classes
 */
const PromoCodeError = ({ message, className = "" }) => {
  if (!message) return null;

  return (
    <div
      className={`flex items-center gap-2 text-red-600 dark:text-red-400 text-sm mt-2 ${className}`}
    >
      <ExclamationCircleIcon className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
};

export default PromoCodeError;
