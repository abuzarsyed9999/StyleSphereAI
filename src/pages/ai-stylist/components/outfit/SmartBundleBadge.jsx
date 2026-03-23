// src/pages/ai-stylist/components/outfit/SmartBundleBadge.jsx
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Gift,
  Sparkles,
  TrendingDown,
  Award,
  Zap,
  CheckCircle,
  Percent,
} from "lucide-react";

const SmartBundleBadge = ({
  savings,
  discount,
  itemsCount,
  bundleName,
  onViewBundle,
  size = "md",
  variant = "default", // default, compact, floating
}) => {
  const { isDark } = useTheme();

  const sizeClasses = {
    sm: {
      badge: "px-2 py-1",
      icon: 12,
      text: "text-[10px]",
      title: "text-xs",
    },
    md: {
      badge: "px-3 py-1.5",
      icon: 14,
      text: "text-xs",
      title: "text-sm",
    },
    lg: {
      badge: "px-4 py-2",
      icon: 16,
      text: "text-sm",
      title: "text-base",
    },
  };

  const discountText =
    discount ||
    (savings ? `${Math.round((savings / (savings + 1000)) * 100)}%` : null);

  if (variant === "floating") {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-24 left-4 z-40"
      >
        <button onClick={onViewBundle} className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur-lg opacity-50 animate-pulse" />
          <div className="relative flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-3 rounded-full shadow-xl">
            <Gift size={20} />
            <div className="text-left">
              <p className="text-xs font-medium">Smart Bundle</p>
              <p className="text-[10px] opacity-90">Save ₹{savings}</p>
            </div>
          </div>
        </button>
      </motion.div>
    );
  }

  if (variant === "compact") {
    return (
      <button
        onClick={onViewBundle}
        className={`flex items-center gap-1 ${sizeClasses[size].badge} bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full hover:shadow-lg transition-all`}
      >
        <Zap size={sizeClasses[size].icon} />
        <span className={sizeClasses[size].text}>Save ₹{savings}</span>
      </button>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`relative rounded-xl overflow-hidden cursor-pointer ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg hover:shadow-xl transition-all border-2 border-orange-500`}
      onClick={onViewBundle}
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-pink-500/10 animate-pulse" />

      <div className={`relative ${sizeClasses[size].badge}`}>
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className="relative">
            <div className="absolute inset-0 bg-orange-500 rounded-full blur-md opacity-50" />
            <div className="relative w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center">
              <Gift size={16} className="text-white" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className={`${sizeClasses[size].title} font-semibold`}>
                {bundleName || "Smart Bundle"}
              </h4>
              <Sparkles size={12} className="text-orange-500" />
            </div>

            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <TrendingDown size={12} className="text-green-500" />
                <span
                  className={`${sizeClasses[size].text} text-green-500 font-medium`}
                >
                  Save ₹{savings}
                </span>
              </div>

              {discountText && (
                <div className="flex items-center gap-1">
                  <Percent size={10} className="text-orange-500" />
                  <span
                    className={`${sizeClasses[size].text} text-orange-500 font-medium`}
                  >
                    {discountText} off
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Items count */}
          {itemsCount && (
            <div className="text-right">
              <span className={`${sizeClasses[size].text} text-gray-500`}>
                {itemsCount} items
              </span>
            </div>
          )}
        </div>

        {/* Benefits list */}
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="text-[8px] px-2 py-0.5 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full flex items-center gap-1">
            <CheckCircle size={8} />
            Complete look
          </span>
          <span className="text-[8px] px-2 py-0.5 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full flex items-center gap-1">
            <Award size={8} />
            AI curated
          </span>
          <span className="text-[8px] px-2 py-0.5 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full flex items-center gap-1">
            <Zap size={8} />
            Free shipping
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default SmartBundleBadge;
