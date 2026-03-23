// src/pages/ai-stylist/components/common/EmptyState.jsx
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Package,
  Search,
  Filter,
  Heart,
  ShoppingBag,
  Camera,
  Sparkles,
  Plus,
  ArrowRight,
  RefreshCw,
} from "lucide-react";

const EmptyState = ({
  icon: Icon = Package,
  title = "No items found",
  description = "There are no items to display at the moment.",
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  illustration = "default", // default, search, filter, wishlist, cart
  size = "md",
  className = "",
}) => {
  const { isDark } = useTheme();

  const illustrations = {
    default: Package,
    search: Search,
    filter: Filter,
    wishlist: Heart,
    cart: ShoppingBag,
    camera: Camera,
    sparkles: Sparkles,
  };

  const IllustrationIcon = illustrations[illustration] || Icon;

  const sizeClasses = {
    sm: {
      container: "p-6",
      icon: 32,
      title: "text-base",
      description: "text-xs",
      button: "text-xs",
    },
    md: {
      container: "p-8",
      icon: 48,
      title: "text-lg",
      description: "text-sm",
      button: "text-sm",
    },
    lg: {
      container: "p-12",
      icon: 64,
      title: "text-xl",
      description: "text-base",
      button: "text-base",
    },
  };

  const messages = {
    search: {
      title: "No results found",
      description:
        "Try adjusting your search or filter to find what you're looking for.",
    },
    filter: {
      title: "No items match your filters",
      description: "Try clearing some filters to see more items.",
    },
    wishlist: {
      title: "Your wishlist is empty",
      description:
        "Save items you love to your wishlist and they'll appear here.",
    },
    cart: {
      title: "Your cart is empty",
      description: "Looks like you haven't added anything to your cart yet.",
    },
  };

  const displayTitle = messages[illustration]?.title || title;
  const displayDescription = messages[illustration]?.description || description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`text-center ${sizeClasses[size].container} ${className}`}
    >
      {/* Icon with animated background */}
      <div className="relative inline-block mb-4">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-full blur-xl animate-pulse" />
        <div
          className={`relative w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center`}
        >
          <IllustrationIcon
            size={sizeClasses[size].icon}
            className="text-white"
          />
        </div>
      </div>

      {/* Title */}
      <h3 className={`${sizeClasses[size].title} font-semibold mb-2`}>
        {displayTitle}
      </h3>

      {/* Description */}
      <p
        className={`${sizeClasses[size].description} text-gray-500 mb-6 max-w-sm mx-auto`}
      >
        {displayDescription}
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        {actionLabel && (
          <button
            onClick={onAction}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center gap-2"
          >
            <Plus size={16} />
            {actionLabel}
            <ArrowRight size={16} />
          </button>
        )}

        {secondaryActionLabel && (
          <button
            onClick={onSecondaryAction}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
          >
            <RefreshCw size={16} />
            {secondaryActionLabel}
          </button>
        )}
      </div>

      {/* Suggestions */}
      {illustration === "search" && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 mb-2">Try:</p>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
              Using fewer keywords
            </span>
            <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
              Checking for typos
            </span>
            <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">
              Browsing categories
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default EmptyState;
