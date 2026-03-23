import React from "react";
import { HeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";

/**
 * SaveForLaterButton – Button to move an item to wishlist.
 * @param {Object} props
 * @param {boolean} props.isSaved – Whether the item is already in wishlist
 * @param {function} props.onToggle – Callback to add/remove from wishlist
 * @param {boolean} props.disabled – Whether the button is disabled
 * @param {string} props.size – 'sm', 'md', 'lg' (default 'md')
 */
const SaveForLaterButton = ({
  isSaved = false,
  onToggle,
  disabled = false,
  size = "md",
}) => {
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

  const Icon = isSaved ? HeartSolidIcon : HeartIcon;

  const baseClasses = `flex items-center gap-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 ${
    disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
  }`;

  const activeClasses = isSaved
    ? "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20"
    : "text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400";

  const classes = `${baseClasses} ${activeClasses} ${sizes[size]}`;

  return (
    <button
      onClick={onToggle}
      disabled={disabled}
      className={classes}
      aria-label={isSaved ? "Remove from wishlist" : "Save for later"}
    >
      <Icon className={iconSizes[size]} />
      {isSaved ? "Saved" : "Save for Later"}
    </button>
  );
};

export default SaveForLaterButton;
