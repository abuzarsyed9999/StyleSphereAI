import React from "react";
import { TrashIcon } from "@heroicons/react/24/outline";

/**
 * ClearCartButton – Button to remove all items from cart.
 * @param {Object} props
 * @param {function} props.onClear – Callback when clicked
 * @param {boolean} props.disabled – Whether the button is disabled
 * @param {string} props.variant – 'text' or 'outline' (default 'text')
 * @param {string} props.size – 'sm', 'md', 'lg' (default 'md')
 */
const ClearCartButton = ({
  onClear,
  disabled = false,
  variant = "text",
  size = "md",
}) => {
  const baseClasses =
    "flex items-center gap-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-500";

  const variants = {
    text: "text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300",
    outline:
      "border border-red-600 text-red-600 hover:bg-red-50 dark:border-red-400 dark:text-red-400 dark:hover:bg-red-900/20",
  };

  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${
    disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
  }`;

  return (
    <button
      onClick={onClear}
      disabled={disabled}
      className={classes}
      aria-label="Clear cart"
    >
      <TrashIcon className="w-4 h-4" />
      Clear Cart
    </button>
  );
};

export default ClearCartButton;
