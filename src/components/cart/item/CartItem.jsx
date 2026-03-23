// src/components/cart/item/CartItem.jsx
import React from "react";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import RemoveItemButton from "../buttons/RemoveItemButton";
import SaveForLaterButton from "../buttons/SaveForLaterButton";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

const CartItem = ({ item, isDrawer = false }) => {
  const { updateQuantity, removeItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleIncrement = () =>
    updateQuantity(item.id, item.size, item.quantity + 1);
  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.size, item.quantity - 1);
    } else {
      removeItem(item.id, item.size);
    }
  };

  const handleSaveForLater = () => {
    const wishlistItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      size: item.size,
      brand: item.brand,
    };
    if (isInWishlist(item.id, item.size)) {
      removeFromWishlist(item.id, item.size);
    } else {
      addToWishlist(wishlistItem);
    }
    removeItem(item.id, item.size); // remove from cart after saving
  };

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(item.price);
  const formattedTotal = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(item.price * item.quantity);

  const isSaved = isInWishlist(item.id, item.size);

  return (
    <div
      className={`flex gap-3 py-4 border-b border-gray-200 dark:border-gray-700 last:border-0 ${isDrawer ? "px-2" : "px-4"}`}
    >
      {/* Image */}
      <div className="relative w-20 h-20 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden">
        <Image
          src={item.image || "/placeholder-image.jpg"}
          alt={item.name}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-2">
          <div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">
              {item.name}
            </h3>
            {item.brand && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {item.brand}
              </p>
            )}
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              Size: <span className="font-medium">{item.size}</span>
            </p>
          </div>
          <RemoveItemButton onRemove={() => removeItem(item.id, item.size)} />
        </div>

        {/* Price and controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
          <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
            <button
              onClick={handleDecrement}
              className="px-2 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
              disabled={item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              <MinusIcon className="w-4 h-4" />
            </button>
            <span className="w-8 text-center text-sm font-medium text-gray-900 dark:text-white">
              {item.quantity}
            </span>
            <button
              onClick={handleIncrement}
              className="px-2 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Increase quantity"
            >
              <PlusIcon className="w-4 h-4" />
            </button>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              {formattedTotal}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {formattedPrice} each
            </p>
          </div>
        </div>

        {/* Actions row */}
        <div className="flex justify-end mt-2">
          <SaveForLaterButton
            isSaved={isSaved}
            onToggle={handleSaveForLater}
            size="sm"
          />
        </div>
      </div>
    </div>
  );
};

export default CartItem;
