import React, { useState } from "react";
import { TicketIcon } from "@heroicons/react/24/outline";

/**
 * PromoCodeInput – Input field with apply button.
 * @param {Object} props
 * @param {function} props.onApply – Callback with code string
 * @param {boolean} props.isLoading – Whether the request is in progress
 * @param {string} props.placeholder – Input placeholder (default "Enter promo code")
 * @param {string} props.buttonText – Text on apply button (default "Apply")
 */
const PromoCodeInput = ({
  onApply,
  isLoading = false,
  placeholder = "Enter promo code",
  buttonText = "Apply",
}) => {
  const [code, setCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.trim() && !isLoading) {
      onApply(code.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <TicketIcon className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={placeholder}
          disabled={isLoading}
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:opacity-50"
        />
      </div>
      <button
        type="submit"
        disabled={!code.trim() || isLoading}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 text-white font-medium rounded-lg transition-colors"
      >
        {isLoading ? "Applying..." : buttonText}
      </button>
    </form>
  );
};

export default PromoCodeInput;
