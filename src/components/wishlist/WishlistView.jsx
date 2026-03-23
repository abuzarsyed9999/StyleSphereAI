// src/components/wishlist/WishlistView.jsx
import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useTheme } from "../../context/ThemeContext";
import WishlistButton from "../cart/buttons/WishlistButton";
import MoveToCartButton from "../cart/buttons/MoveToCartButton";
import {
  HeartIcon,
  ShareIcon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import QRCode from "react-qr-code";

const WishlistView = () => {
  const { isDark } = useTheme();
  const {
    items: wishlistItems,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
  } = useWishlist();
  const { addItem: addToCart } = useCart();
  const { addToast } = useToast();

  const [sortBy, setSortBy] = useState("date-desc");
  const [filterCategory, setFilterCategory] = useState("all");
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareLink, setShareLink] = useState("");

  useEffect(() => {
    setShareLink(window.location.href);
  }, []);

  const categories = useMemo(() => {
    const cats = wishlistItems.map((item) => item.category).filter(Boolean);
    return ["all", ...new Set(cats)];
  }, [wishlistItems]);

  const processedItems = useMemo(() => {
    let items = [...wishlistItems];
    if (filterCategory !== "all") {
      items = items.filter((item) => item.category === filterCategory);
    }
    switch (sortBy) {
      case "price-asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        items.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
        break;
    }
    return items;
  }, [wishlistItems, sortBy, filterCategory]);

  const handleMoveToCart = (item) => {
    const cartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      size: item.size || "M",
      quantity: 1,
    };
    addToCart(cartItem);
    removeFromWishlist(item.id, item.size);
    addToast("Item moved to cart", "success");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "My Wishlist",
        text: "Check out my wishlist on StyleSphere AI!",
        url: shareLink,
      });
    } else {
      setIsShareModalOpen(true);
    }
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <HeartIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
        <h2
          className={`text-2xl font-semibold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}
        >
          Your wishlist is empty
        </h2>
        <p className={`mb-6 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
          Save your favorite items here and never lose them.
        </p>
        <Link
          to="/shop"
          className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1
            className={`text-2xl md:text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            My Wishlist
          </h1>
          <p className={`mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            {wishlistItems.length} items
          </p>
        </div>
        <div className="flex gap-3">
          {wishlistItems.length > 1 && (
            <button
              onClick={() => clearWishlist()}
              className={`px-4 py-2 rounded-lg transition-colors ${
                isDark
                  ? "text-red-400 hover:bg-red-900/20"
                  : "text-red-600 hover:bg-red-50"
              }`}
            >
              Clear All
            </button>
          )}
          <button
            onClick={handleShare}
            className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
              isDark
                ? "border-gray-600 text-gray-300 hover:bg-gray-800"
                : "border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <ShareIcon className="w-5 h-5" />
            Share
          </button>
        </div>
      </div>

      {/* Controls: Sort & Filter */}
      <div
        className={`flex flex-wrap justify-between items-center gap-4 mb-6 pb-4 border-b ${
          isDark ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                filterCategory === cat
                  ? "bg-green-600 text-white"
                  : isDark
                    ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat === "all" ? "All" : cat}
            </button>
          ))}
        </div>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={`appearance-none pl-4 pr-8 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
              isDark ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-900"
            }`}
          >
            <option value="date-desc">Recently Added</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
          <ChevronDownIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>
      </div>

      {/* Wishlist Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {processedItems.map((item) => (
          <div
            key={`${item.id}-${item.size}`}
            className={`group rounded-xl border overflow-hidden hover:shadow-lg transition-shadow ${
              isDark
                ? "bg-gray-800 border-gray-700 hover:shadow-gray-700/30"
                : "bg-white border-gray-200"
            }`}
          >
            {/* Product Image */}
            <div className="relative aspect-square bg-gray-100 dark:bg-gray-700">
              <img
                src={item.image || "/placeholder-image.jpg"}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2">
                <WishlistButton
                  isInWishlist={isInWishlist(item.id, item.size)}
                  onToggle={() => removeFromWishlist(item.id, item.size)}
                  size="sm"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <Link to={`/product/${item.id}`} className="block">
                <h3
                  className={`text-sm font-medium line-clamp-2 hover:text-green-600 transition-colors ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  {item.name}
                </h3>
              </Link>
              {item.brand && (
                <p
                  className={`text-xs mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                >
                  {item.brand}
                </p>
              )}
              <div className="mt-2 flex items-center gap-2">
                <span
                  className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  ₹{item.price.toLocaleString("en-IN")}
                </span>
                {item.originalPrice && item.originalPrice > item.price && (
                  <span className="text-xs text-gray-500 line-through">
                    ₹{item.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>
              {item.size && (
                <p
                  className={`text-xs mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                >
                  Size: {item.size}
                </p>
              )}
              {item.stockStatus === "low" && (
                <p className="text-xs text-orange-600 mt-1">Only few left!</p>
              )}

              {/* Action Buttons */}
              <div className="mt-4 flex gap-2">
                <MoveToCartButton
                  onMove={() => handleMoveToCart(item)}
                  size="sm"
                />
                <button
                  onClick={() => removeFromWishlist(item.id, item.size)}
                  className={`px-3 py-1.5 text-sm border rounded-lg transition-colors ${
                    isDark
                      ? "text-gray-400 hover:text-red-400 border-gray-600 hover:bg-gray-700"
                      : "text-gray-600 hover:text-red-600 border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div
            className={`rounded-lg max-w-md w-full p-6 ${
              isDark ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <h3
                className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
              >
                Share Wishlist
              </h3>
              <button onClick={() => setIsShareModalOpen(false)}>
                <XMarkIcon
                  className={`w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-500"}`}
                />
              </button>
            </div>
            <p
              className={`text-sm mb-4 ${isDark ? "text-gray-300" : "text-gray-600"}`}
            >
              Share this link with friends:
            </p>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={shareLink}
                readOnly
                className={`flex-1 px-3 py-2 border rounded-lg text-sm ${
                  isDark
                    ? "bg-gray-700 border-gray-600 text-white"
                    : "bg-gray-50 border-gray-300 text-gray-900"
                }`}
              />
              <button
                onClick={() => {
                  navigator.clipboard.writeText(shareLink);
                  addToast("Link copied to clipboard!", "success");
                }}
                className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700"
              >
                Copy
              </button>
            </div>
            {typeof window !== "undefined" && (
              <div className="flex justify-center mb-4">
                <QRCode value={shareLink} size={120} />
              </div>
            )}
            <div className="flex justify-center gap-4">
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareLink)}&text=Check out my wishlist!`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600"
              >
                Twitter
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareLink)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-700 text-white rounded-lg text-sm hover:bg-blue-800"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WishlistView;
