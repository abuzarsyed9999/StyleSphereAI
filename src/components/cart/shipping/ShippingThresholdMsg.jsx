import React from "react";

/**
 * ShippingThresholdMsg – Shows how much more needed for free shipping.
 * @param {Object} props
 * @param {number} props.cartTotal – Current cart total (after discounts)
 * @param {number} props.freeShippingThreshold – Minimum amount for free shipping (e.g., 500)
 * @param {string} props.messageTemplate – Optional custom message
 */
const ShippingThresholdMsg = ({
  cartTotal = 0,
  freeShippingThreshold = 500,
  messageTemplate,
}) => {
  const remaining = freeShippingThreshold - cartTotal;
  if (remaining <= 0) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 text-center">
        <p className="text-green-700 dark:text-green-400 text-sm font-medium">
          🎉 Congratulations! You've unlocked FREE shipping!
        </p>
      </div>
    );
  }

  const defaultMessage = `Add ₹${remaining} more to get FREE shipping`;
  const message = messageTemplate || defaultMessage;

  const percent = Math.min((cartTotal / freeShippingThreshold) * 100, 100);

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{message}</p>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-green-600 rounded-full transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ShippingThresholdMsg;
