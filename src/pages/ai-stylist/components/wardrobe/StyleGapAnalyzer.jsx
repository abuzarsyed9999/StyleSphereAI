// src/pages/ai-stylist/components/wardrobe/StyleGapAnalyzer.jsx
import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  AlertCircle,
  ShoppingBag,
  TrendingUp,
  Sparkles,
  ChevronRight,
  ExternalLink,
  Share2,
  Bookmark,
  X,
  Check,
  Info,
} from "lucide-react";

// Animation variants
const animations = {
  fadeIn: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
  },
  stagger: {
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  },
};

// Priority color mapping
const PRIORITY_COLORS = {
  high: {
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    text: "text-red-500",
    badge: "bg-red-500 text-white",
  },
  medium: {
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/30",
    text: "text-yellow-500",
    badge: "bg-yellow-500 text-black",
  },
  low: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-500",
    badge: "bg-blue-500 text-white",
  },
};

const StyleGapAnalyzer = ({
  gaps = [],
  onRefresh,
  onShopItem,
  onShare, // ✅ ADDED: Define onShare prop with default
  onAddToWishlist,
  className = "",
}) => {
  const { isDark } = useTheme();
  const [expandedGap, setExpandedGap] = useState(null);
  const [dismissedGaps, setDismissedGaps] = useState([]);

  // ✅ FIX: Safe handler for onShare with fallback
  const handleShare = useCallback(
    (gap) => {
      if (typeof onShare === "function") {
        onShare({
          type: "style-gap",
          title: gap.title,
          description: gap.description,
          items: gap.items,
        });
      } else {
        // Fallback: copy to clipboard
        const text = `StyleGap: ${gap.title} - ${gap.description}`;
        navigator.clipboard?.writeText(text);
      }
    },
    [onShare],
  );

  // ✅ FIX: Safe handler for onAddToWishlist with fallback
  const handleAddToWishlist = useCallback(
    (gap, item) => {
      if (typeof onAddToWishlist === "function") {
        onAddToWishlist({ gapId: gap.id, item });
      }
    },
    [onAddToWishlist],
  );

  // ✅ FIX: Safe handler for onShopItem with fallback
  const handleShopItem = useCallback(
    (gap, item) => {
      if (typeof onShopItem === "function") {
        onShopItem({ gapId: gap.id, item });
      }
    },
    [onShopItem],
  );

  // Dismiss a gap recommendation
  const dismissGap = (gapId) => {
    setDismissedGaps((prev) => [...prev, gapId]);
  };

  // Filter out dismissed gaps
  const visibleGaps = gaps.filter((gap) => !dismissedGaps.includes(gap.id));

  // If no gaps to show
  if (visibleGaps.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`p-4 sm:p-6 rounded-xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-lg ${className}`}
      >
        <div className="text-center py-8">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-500/10 flex items-center justify-center">
            <Check size={20} className="text-green-500" />
          </div>
          <h3 className="text-sm font-semibold mb-2">
            Your wardrobe looks great! 🎉
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            No style gaps detected. Keep adding items to maintain your perfect
            wardrobe balance.
          </p>
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="mt-4 text-xs text-emerald-500 hover:text-emerald-600 font-medium"
            >
              Re-analyze wardrobe
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={animations.fadeIn}
      initial="hidden"
      animate="visible"
      className={`p-4 sm:p-6 rounded-xl ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Style Gap Analysis</h3>
            <p className="text-[10px] text-gray-500">
              {visibleGaps.length} recommendation
              {visibleGaps.length !== 1 ? "s" : ""} to complete your wardrobe
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {onRefresh && (
            <button
              onClick={onRefresh}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              title="Re-analyze"
            >
              <TrendingUp size={14} />
            </button>
          )}
          <button
            onClick={() => {}}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            title="Learn more"
          >
            <Info size={14} />
          </button>
        </div>
      </div>

      {/* Gaps List */}
      <motion.div variants={animations.stagger} className="space-y-3">
        {visibleGaps.map((gap, index) => {
          const colors =
            PRIORITY_COLORS[gap.priority] || PRIORITY_COLORS.medium;
          const isExpanded = expandedGap === gap.id;

          return (
            <motion.div
              key={gap.id}
              variants={animations.fadeIn}
              className={`rounded-lg border ${colors.border} ${colors.bg} overflow-hidden`}
            >
              {/* Gap Header */}
              <button
                onClick={() => setExpandedGap(isExpanded ? null : gap.id)}
                className="w-full p-3 sm:p-4 flex items-start gap-3 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-all"
              >
                {/* Priority Badge */}
                <span
                  className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-medium ${colors.badge}`}
                >
                  {gap.priority.toUpperCase()}
                </span>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold truncate">
                      {gap.title}
                    </h4>
                    <ChevronRight
                      size={14}
                      className={`flex-shrink-0 text-gray-400 transition-transform ${
                        isExpanded ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                    {gap.description}
                  </p>

                  {/* Suggested Items Preview */}
                  {gap.items?.length > 0 && (
                    <div className="flex items-center gap-1 mt-2">
                      <span className="text-[10px] text-gray-400">Try:</span>
                      {gap.items.slice(0, 2).map((item, i) => (
                        <span
                          key={i}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-gray-200 dark:bg-gray-700 truncate max-w-[80px]"
                        >
                          {item}
                        </span>
                      ))}
                      {gap.items.length > 2 && (
                        <span className="text-[10px] text-gray-400">
                          +{gap.items.length - 2} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-3 sm:px-4 pb-3 sm:pb-4 pt-0 border-t border-gray-200/50 dark:border-gray-700/50"
                >
                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    {/* ✅ FIX: Safe onShare call */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShare(gap);
                      }}
                      className="flex items-center gap-1 px-2 py-1 text-[10px] rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                    >
                      <Share2 size={10} />
                      Share
                    </button>

                    {/* ✅ FIX: Safe onAddToWishlist call */}
                    {gap.items?.[0] && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToWishlist(gap, gap.items[0]);
                        }}
                        className="flex items-center gap-1 px-2 py-1 text-[10px] rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                      >
                        <Bookmark size={10} />
                        Wishlist
                      </button>
                    )}

                    {/* ✅ FIX: Safe onShopItem call */}
                    {onShopItem && gap.items?.[0] && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShopItem(gap, gap.items[0]);
                        }}
                        className="flex items-center gap-1 px-2 py-1 text-[10px] rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all"
                      >
                        <ShoppingBag size={10} />
                        Shop Now
                      </button>
                    )}

                    {/* Dismiss */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        dismissGap(gap.id);
                      }}
                      className="ml-auto flex items-center gap-1 px-2 py-1 text-[10px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all"
                    >
                      <X size={10} />
                      Dismiss
                    </button>
                  </div>

                  {/* Detailed Suggestions */}
                  {gap.items?.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-gray-200/50 dark:border-gray-700/50">
                      <p className="text-[10px] font-medium text-gray-500 mb-2">
                        Recommended items:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {gap.items.map((item, i) => (
                          <button
                            key={i}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleShopItem?.(gap, item);
                            }}
                            className="px-2 py-1 text-[10px] rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all truncate max-w-[120px]"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* Footer Note */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-[10px] text-gray-400 text-center">
          AI analyzes your wardrobe to suggest items that complete your style.
          Recommendations are personalized based on your preferences.
        </p>
      </div>
    </motion.div>
  );
};

export default StyleGapAnalyzer;
