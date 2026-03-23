import React from "react";
// import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";

/**
 * MoveToCartButton – Button to move an item from wishlist to cart.
 * @param {Object} props
 * @param {function} props.onMove – Callback when clicked
 * @param {boolean} props.disabled – Whether the button is disabled
 * @param {string} props.size – 'sm', 'md', 'lg' (default 'md')
 */
const MoveToCartButton = ({ onMove, disabled = false, size = "md" }) => {
  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  const classes = `flex items-center gap-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 ${
    disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
  } ${sizes[size]}`;

  return (
    <button
      onClick={onMove}
      disabled={disabled}
      className={classes}
      aria-label="Move to cart"
    >
      <ShoppingCartIcon className={iconSizes[size]} />
      Move to Cart
    </button>
  );
};

export default MoveToCartButton;
