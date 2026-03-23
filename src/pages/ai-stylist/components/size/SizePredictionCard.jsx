// src/pages/ai-stylist/components/size/SizePredictionCard.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Ruler,
  Sparkles,
  Check,
  X,
  Info,
  Award,
  TrendingUp,
  Shield,
  ShoppingBag,
  Heart,
  Share2,
  ChevronDown,
  ChevronUp,
  Star,
} from "lucide-react";

const SizePredictionCard = ({
  product,
  predictedSize,
  confidence,
  alternatives = [],
  onSelect,
  onAddToCart,
  onSave,
  onShare,
  isSaved = false,
  showDetails = true,
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState(false);

  const getConfidenceColor = () => {
    if (confidence >= 90) return "text-green-500";
    if (confidence >= 70) return "text-orange-500";
    return "text-red-500";
  };

  const getConfidenceBg = () => {
    if (confidence >= 90) return "bg-green-100 dark:bg-green-900/20";
    if (confidence >= 70) return "bg-orange-100 dark:bg-orange-900/20";
    return "bg-red-100 dark:bg-red-900/20";
  };

  const getConfidenceIcon = () => {
    if (confidence >= 90) return <Award size={16} className="text-green-500" />;
    if (confidence >= 70)
      return <TrendingUp size={16} className="text-orange-500" />;
    return <Info size={16} className="text-red-500" />;
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ruler size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">AI Size Prediction</h3>
          </div>
          <div
            className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 ${getConfidenceBg()}`}
          >
            {getConfidenceIcon()}
            <span className={getConfidenceColor()}>
              {confidence}% confidence
            </span>
          </div>
        </div>
      </div>

      {/* Product Preview */}
      {product && (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex gap-3">
            <img
              src={product.image}
              alt={product.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div>
              <h4 className="text-sm font-medium">{product.name}</h4>
              <p className="text-xs text-gray-500">{product.brand}</p>
              <p className="text-xs font-bold text-orange-500 mt-1">
                ₹{product.price}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Prediction Display */}
      <div className="p-4 text-center">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur-xl opacity-30" />
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl font-bold text-white">
              {predictedSize}
            </span>
          </div>
        </div>
        <p className="text-sm font-medium mb-1">Recommended Size</p>
        <p className="text-xs text-gray-500">Based on your measurements</p>
      </div>

      {/* Confidence Bar */}
      <div className="px-4 pb-2">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-gray-500">Match Score</span>
          <span className={getConfidenceColor()}>{confidence}%</span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            className={`h-full rounded-full ${
              confidence >= 90
                ? "bg-green-500"
                : confidence >= 70
                  ? "bg-orange-500"
                  : "bg-red-500"
            }`}
          />
        </div>
      </div>

      {/* Alternative Sizes */}
      {alternatives.length > 0 && (
        <div className="px-4 pb-4">
          <p className="text-xs font-medium mb-2">
            Alternative sizes that may work:
          </p>
          <div className="flex gap-2">
            {alternatives.map((size) => (
              <button
                key={size}
                className="px-3 py-1 text-sm border border-gray-200 dark:border-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-500 transition-all"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Expanded Details */}
      {showDetails && (
        <>
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full px-4 py-2 text-xs text-gray-500 hover:text-orange-500 flex items-center justify-center gap-1 border-t border-gray-200 dark:border-gray-700"
          >
            {expanded ? "Show less" : "Show more details"}
            {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>

          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="overflow-hidden"
            >
              <div className="p-4 space-y-3 bg-gray-50 dark:bg-gray-700/50">
                {/* Fit Notes */}
                <div className="flex items-start gap-2">
                  <Info size={14} className="text-blue-500 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium mb-1">Why this size?</p>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400">
                      Based on your chest measurement of 96cm, height 170cm, and
                      past purchases, size M is predicted to fit you best.
                    </p>
                  </div>
                </div>

                {/* Brand Comparison */}
                <div className="flex items-start gap-2">
                  <Shield size={14} className="text-green-500 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium mb-1">Brand Sizing</p>
                    <p className="text-[10px] text-gray-600 dark:text-gray-400">
                      This brand runs true to size. Your size in other brands:
                    </p>
                    <div className="grid grid-cols-2 gap-2 mt-1">
                      <div className="text-[10px]">Zara: L</div>
                      <div className="text-[10px]">Uniqlo: M</div>
                      <div className="text-[10px]">Levi's: 32</div>
                      <div className="text-[10px]">H&M: M</div>
                    </div>
                  </div>
                </div>

                {/* Return Protection */}
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <p className="text-[10px] text-green-600 dark:text-green-400 flex items-center gap-1">
                    <Shield size={10} />
                    Free size exchange if it doesn't fit perfectly
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </>
      )}

      {/* Actions */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <button
            onClick={onAddToCart}
            className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag size={16} />
            Add to Cart
          </button>
          <button
            onClick={onSave}
            className={`p-2 rounded-lg border transition-all ${
              isSaved
                ? "bg-orange-500 border-orange-500 text-white"
                : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
            }`}
          >
            <Heart size={16} className={isSaved ? "fill-white" : ""} />
          </button>
          <button
            onClick={onShare}
            className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SizePredictionCard;
