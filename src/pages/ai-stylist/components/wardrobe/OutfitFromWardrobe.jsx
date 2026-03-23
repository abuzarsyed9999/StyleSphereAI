// src/pages/ai-stylist/components/wardrobe/OutfitFromWardrobe.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Sparkles,
  Heart,
  Share2,
  Save,
  ShoppingBag,
  RefreshCw,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Plus,
  Minus,
  Star,
  Clock,
  Award,
} from "lucide-react";

const OutfitFromWardrobe = ({
  outfit,
  onSave,
  onShare,
  onAddToCart,
  onRegenerate,
  onCustomize,
  isSaved = false,
  showActions = true,
}) => {
  const { isDark } = useTheme();
  const [selectedItems, setSelectedItems] = useState(outfit?.items || []);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!outfit) return null;

  const {
    id,
    name,
    occasion,
    season,
    items,
    totalPrice,
    matchScore,
    aiConfidence,
    image,
  } = outfit;

  const handleReplaceItem = (itemId, newItem) => {
    setSelectedItems((prev) =>
      prev.map((item) => (item.id === itemId ? newItem : item)),
    );
  };

  const handleRemoveItem = (itemId) => {
    setSelectedItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-orange-500" />
            <h3 className="text-sm font-semibold">Outfit from Your Wardrobe</h3>
          </div>
          {matchScore && (
            <div className="flex items-center gap-1 px-2 py-1 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <Award size={12} className="text-orange-500" />
              <span className="text-[10px] font-medium text-orange-600 dark:text-orange-400">
                {matchScore}% match
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Outfit Preview */}
      <div className="relative aspect-video bg-gray-100 dark:bg-gray-900 overflow-hidden">
        <img
          src={image || items[0]?.image}
          alt={name}
          className="w-full h-full object-cover"
        />

        {/* Item indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                idx === currentIndex ? "w-4 bg-orange-500" : "bg-white"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Current Item Display */}
      <div className="p-4">
        <div className="flex gap-3 mb-4">
          <img
            src={items[currentIndex]?.image}
            alt={items[currentIndex]?.name}
            className="w-16 h-16 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h4 className="text-sm font-medium">{items[currentIndex]?.name}</h4>
            <p className="text-xs text-gray-500">
              {items[currentIndex]?.brand}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold text-orange-500">
                ₹{items[currentIndex]?.price}
              </span>
              {items[currentIndex]?.wearCount > 0 && (
                <span className="text-[8px] text-gray-500 flex items-center gap-1">
                  <Clock size={8} />
                  Worn {items[currentIndex]?.wearCount} times
                </span>
              )}
            </div>
          </div>
        </div>

        {/* All Items Grid */}
        <div className="space-y-2 mb-4">
          <h5 className="text-xs font-medium">Complete Look</h5>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {selectedItems.map((item) => (
              <div
                key={item.id}
                className={`relative p-2 rounded-lg border-2 transition-all ${
                  isDark ? "border-gray-700" : "border-gray-200"
                } hover:border-orange-500`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-12 object-cover rounded mb-1"
                />
                <p className="text-[8px] font-medium truncate">{item.name}</p>
                <p className="text-[8px] text-gray-500 truncate">
                  {item.brand}
                </p>
                <p className="text-[8px] font-bold text-orange-500">
                  ₹{item.price}
                </p>

                {/* Remove button */}
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={8} className="m-auto" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Total Price */}
        <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg mb-4">
          <span className="text-xs font-medium">Total Value</span>
          <span className="text-lg font-bold text-orange-500">
            ₹{totalPrice?.toLocaleString("en-IN")}
          </span>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <button
                onClick={onAddToCart}
                className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-xs font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag size={14} />
                Add All to Cart
              </button>
              <button
                onClick={onSave}
                className={`px-4 py-2 rounded-lg border transition-all ${
                  isSaved
                    ? "bg-orange-500 border-orange-500 text-white"
                    : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <Save size={14} className={isSaved ? "fill-white" : ""} />
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onRegenerate}
                className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw size={12} />
                Regenerate
              </button>
              <button
                onClick={onCustomize}
                className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
              >
                <Plus size={12} />
                Customize
              </button>
              <button
                onClick={onShare}
                className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              >
                <Share2 size={12} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutfitFromWardrobe;
