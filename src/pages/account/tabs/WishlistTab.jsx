// src/pages/account/tabs/WishlistTab.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import { useWishlist } from "../../../context/WishlistContext";
import { formatPrice } from "../data/accountData";

const WishlistTab = () => {
  const { isDark } = useTheme();
  const { items, removeFromWishlist } = useWishlist();

  if (items.length === 0) {
    return (
      <div
        className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm text-center`}
      >
        <p className={`mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
          Your wishlist is empty.
        </p>
        <Link to="/shop" className="text-green-600 hover:text-green-700">
          Explore products
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <h2
        className={`text-xl font-semibold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}
      >
        My Wishlist
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className={`flex gap-3 p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div className="flex-1">
              <Link
                to={`/product/${item.id}`}
                className={`font-medium hover:text-green-600 ${isDark ? "text-white" : "text-gray-900"}`}
              >
                {item.name}
              </Link>
              <p
                className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
              >
                {formatPrice(item.price)}
              </p>
              <button
                onClick={() => removeFromWishlist(item.id, item.size)}
                className="text-xs text-red-600 hover:text-red-700 mt-1"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistTab;
