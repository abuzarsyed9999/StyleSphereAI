import React from "react";

/**
 * ShippingProgressBar – Visual progress toward free shipping.
 * @param {Object} props
 * @param {number} props.cartTotal – Current cart total (after discounts)
 * @param {number} props.threshold – Minimum amount for free shipping (e.g., 500)
 * @param {string} props.barColor – Tailwind background class for progress bar (default 'bg-green-600')
 * @param {string} props.backgroundColor – Tailwind background class for empty bar (default 'bg-gray-200')
 */
const ShippingProgressBar = ({
  cartTotal = 0,
  threshold = 500,
  barColor = "bg-green-600",
  backgroundColor = "bg-gray-200 dark:bg-gray-700",
}) => {
  const percentage = Math.min((cartTotal / threshold) * 100, 100);

  return (
    <div className="w-full">
      <div className={`h-2 rounded-full overflow-hidden ${backgroundColor}`}>
        <div
          className={`h-full ${barColor} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ShippingProgressBar;
