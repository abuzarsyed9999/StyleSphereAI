// src/pages/ai-stylist/components/budget/AlternativeSuggestion.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Sparkles,
  TrendingDown,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Tag,
  Percent,
  Check,
  X,
  Eye,
  Heart,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Award,
  Star,
  ThumbsUp,
  ThumbsDown,
  Info,
} from "lucide-react";

const AlternativeSuggestion = ({
  originalItem,
  alternatives = [], // ✅ Default to empty array
  onSelect,
  onDismiss,
  onViewDetails,
  onLike,
}) => {
  const { isDark } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showComparison, setShowComparison] = useState(false);

  const sampleAlternatives = [
    {
      id: 1,
      name: "Premium Linen Shirt",
      brand: "H&M",
      price: 1299,
      originalPrice: 2499,
      discount: 48,
      rating: 4.3,
      reviews: 234,
      image:
        "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
      matchScore: 95,
      savings: 1200,
      reason: "Similar style, better price",
      features: ["100% Cotton", "Regular fit", "5 colors"],
    },
    {
      id: 2,
      name: "Classic Formal Shirt",
      brand: "Arrow",
      price: 1599,
      originalPrice: 2799,
      discount: 43,
      rating: 4.5,
      reviews: 567,
      image:
        "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
      matchScore: 92,
      savings: 1200,
      reason: "Better quality, slightly higher price",
      features: ["Premium cotton", "Wrinkle-free", "6 colors"],
    },
    {
      id: 3,
      name: "Casual Linen Shirt",
      brand: "Zara",
      price: 1899,
      originalPrice: 2999,
      discount: 37,
      rating: 4.2,
      reviews: 189,
      image:
        "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
      matchScore: 88,
      savings: 1100,
      reason: "Trendy design, good value",
      features: ["Linen blend", "Slim fit", "4 colors"],
    },
  ];

  // ✅ FIXED: Safe array handling
  const items =
    Array.isArray(alternatives) && alternatives.length > 0
      ? alternatives
      : sampleAlternatives;

  const currentItem = items?.[currentIndex]; // ✅ Safe optional chaining

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  // ✅ Early return if no items
  if (!currentItem) {
    return (
      <div
        className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg p-4`}
      >
        <p className="text-sm text-gray-500 text-center">
          No alternatives available
        </p>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Smart Alternatives</h3>
          </div>
          <span className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900/20 text-orange-600 rounded-full">
            Save up to ₹{Math.max(...items.map((i) => i?.savings || 0))}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Better value options for you
        </p>
      </div>

      {/* Original Item Preview */}
      {originalItem && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
          <p className="text-xs font-medium mb-2">You're viewing:</p>
          <div className="flex items-center gap-3">
            <img
              src={originalItem.image}
              alt={originalItem.name}
              className="w-12 h-12 object-cover rounded"
            />
            <div>
              <p className="text-sm font-medium">{originalItem.name}</p>
              <p className="text-xs text-gray-500">₹{originalItem.price}</p>
            </div>
          </div>
        </div>
      )}

      {/* Alternative Item */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium">
            Alternative {currentIndex + 1} of {items.length}
          </h4>
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrev}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <ArrowLeft size={14} />
            </button>
            <button
              onClick={handleNext}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-3"
        >
          {/* Item Image */}
          <div className="relative h-48 rounded-lg overflow-hidden">
            <img
              src={currentItem.image}
              alt={currentItem.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">
              Save ₹{currentItem.savings}
            </div>
            <div className="absolute top-2 left-2 px-2 py-1 bg-green-500 text-white text-[10px] rounded-full flex items-center gap-1">
              <TrendingDown size={10} />
              {currentItem.discount}% off
            </div>
          </div>

          {/* Item Details */}
          <div>
            <h4 className="text-base font-semibold">{currentItem.name}</h4>
            <p className="text-sm text-gray-500">{currentItem.brand}</p>

            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-bold text-orange-500">
                ₹{currentItem.price}
              </span>
              {currentItem.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  ₹{currentItem.originalPrice}
                </span>
              )}
            </div>

            {/* Match Score */}
            <div className="flex items-center gap-1 mt-1">
              <Star size={12} className="fill-yellow-400 text-yellow-400" />
              <span className="text-xs">{currentItem.rating}</span>
              <span className="text-xs text-gray-500">
                ({currentItem.reviews} reviews)
              </span>
              <span className="text-xs ml-2 px-1.5 py-0.5 bg-green-100 dark:bg-green-900/20 text-green-600 rounded">
                {currentItem.matchScore}% match
              </span>
            </div>

            {/* AI Reason */}
            <div className="mt-2 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <p className="text-xs text-purple-700 dark:text-purple-300">
                <Sparkles size={10} className="inline mr-1" />
                {currentItem.reason}
              </p>
            </div>

            {/* Features */}
            <div className="mt-2">
              <p className="text-xs font-medium mb-1">Features:</p>
              <div className="flex flex-wrap gap-1">
                {currentItem.features?.map((feature, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Comparison Toggle */}
            <button
              onClick={() => setShowComparison(!showComparison)}
              className="mt-2 text-xs text-orange-500 hover:underline flex items-center gap-1"
            >
              <Info size={12} />
              Compare with original
            </button>

            {/* Comparison View */}
            <AnimatePresence>
              {showComparison && originalItem && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 p-2 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="font-medium text-gray-500">Original</p>
                        <p>₹{originalItem.price}</p>
                      </div>
                      <div>
                        <p className="font-medium text-green-500">
                          Alternative
                        </p>
                        <p>₹{currentItem.price}</p>
                      </div>
                      <div className="col-span-2 text-center text-green-500 font-medium">
                        You save ₹{originalItem.price - currentItem.price}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => onSelect?.(currentItem)}
              className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-1"
            >
              <ShoppingBag size={14} />
              Select This
            </button>
            <button
              onClick={() => onLike?.(currentItem.id)}
              className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
            >
              <Heart size={16} />
            </button>
            <button
              onClick={() => onDismiss?.(currentItem.id)}
              className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Footer - FIXED */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">
            Found {items?.length || 0} alternatives{" "}
            {/* ✅ Safe optional chaining */}
          </span>
          <button className="text-orange-500 hover:underline flex items-center gap-1">
            View All
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlternativeSuggestion;
