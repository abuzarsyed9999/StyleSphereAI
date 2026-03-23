import React from "react";

const CartCount = ({ count, showLabel = true, className = "" }) => {
  if (!count) return null;
  return (
    <span
      className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${className}`}
    >
      {count} {showLabel && (count === 1 ? "item" : "items")}
    </span>
  );
};

export default CartCount;
