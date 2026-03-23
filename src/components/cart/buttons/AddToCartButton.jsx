import React from "react";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

/**
 * AddToCartButton – Primary button to add product to cart.
 * @param {Object} props
 * @param {function} props.onAdd – Callback when clicked
 * @param {boolean} props.disabled – Whether the button is disabled
 * @param {boolean} props.loading – Whether the button is in loading state
 * @param {string} props.size – 'sm', 'md', 'lg' (default 'md')
 * @param {boolean} props.fullWidth – Whether the button takes full width
 */
const AddToCartButton = ({
  onAdd,
  disabled = false,
  loading = false,
  size = "md",
  fullWidth = false,
}) => {
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  const widthClass = fullWidth ? "w-full" : "";

  const classes = `flex items-center justify-center gap-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 ${
    disabled || loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
  } ${sizes[size]} ${widthClass}`;

  return (
    <button
      onClick={onAdd}
      disabled={disabled || loading}
      className={classes}
      aria-label="Add to cart"
    >
      {loading ? (
        <svg
          className="animate-spin h-4 w-4 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
        <ShoppingCartIcon className={iconSizes[size]} />
      )}
      {loading ? "Adding..." : "Add to Cart"}
    </button>
  );
};

export default AddToCartButton;
