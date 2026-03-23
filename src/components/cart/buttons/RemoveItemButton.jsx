import React from "react";
import { TrashIcon } from "@heroicons/react/24/outline";

/**
 * RemoveItemButton – Reusable button to remove an item from cart.
 * @param {Object} props
 * @param {function} props.onRemove – Callback when clicked
 * @param {boolean} props.disabled – Whether the button is disabled
 * @param {string} props.size – Icon size class (default 'w-5 h-5')
 */
const RemoveItemButton = ({ onRemove, disabled = false, size = "w-5 h-5" }) => {
  return (
    <button
      onClick={onRemove}
      disabled={disabled}
      className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      aria-label="Remove item"
    >
      <TrashIcon className={size} />
    </button>
  );
};

export default RemoveItemButton;
