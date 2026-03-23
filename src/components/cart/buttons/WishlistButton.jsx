// src/components/cart/buttons/WishlistButton.jsx
import React from "react";
import { HeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import { useWishlist } from "../../../context/WishlistContext";

/**
 * WishlistButton – Icon button for wishlist (usually on product cards).
 * @param {Object} props
 * @param {Object} props.product – Product object (may have id or _id)
 * @param {boolean} props.isInWishlist – Whether the item is already in wishlist (optional)
 * @param {function} props.onToggle – Optional external handler (if not using internal)
 * @param {string} props.size – 'sm', 'md', 'lg' (default 'md')
 */
const WishlistButton = ({
  product,
  isInWishlist: externalIsIn,
  onToggle,
  size = "md",
}) => {
  const { toggleWishlist, isInWishlist: contextIsIn } = useWishlist();

  // Normalize product: ensure id field exists
  const normalizedProduct = React.useMemo(
    () => ({
      ...product,
      id: product.id || product._id, // fallback to _id
    }),
    [product],
  );

  const isIn =
    externalIsIn !== undefined
      ? externalIsIn
      : contextIsIn(normalizedProduct.id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggle) {
      onToggle(normalizedProduct);
    } else {
      toggleWishlist(normalizedProduct);
    }
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const Icon = isIn ? HeartSolidIcon : HeartIcon;
  const baseClasses = `rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500`;
  const activeClasses = isIn
    ? "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-900/20"
    : "text-gray-400 hover:text-red-600 dark:text-gray-500 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-800";

  return (
    <button
      onClick={handleClick}
      className={`${baseClasses} ${activeClasses}`}
      aria-label={isIn ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Icon className={iconSizes[size]} />
    </button>
  );
};

export default WishlistButton;
