// src/pages/ai-stylist/components/outfit/SizeRecommendation.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Ruler,
  CheckCircle,
  AlertCircle,
  Info,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Award,
  Shield,
  HelpCircle,
} from "lucide-react";

const SizeRecommendation = ({
  product,
  recommendedSize,
  confidence,
  alternatives = [],
  sizeChart,
  onSizeSelect,
  onViewSizeChart,
  showDetails = true,
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [showChart, setShowChart] = useState(false);

  const getConfidenceColor = () => {
    if (confidence >= 90) return "text-green-500";
    if (confidence >= 70) return "text-orange-500";
    return "text-red-500";
  };

  const getConfidenceIcon = () => {
    if (confidence >= 90)
      return <CheckCircle size={14} className="text-green-500" />;
    if (confidence >= 70) return <Info size={14} className="text-orange-500" />;
    return <AlertCircle size={14} className="text-red-500" />;
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Main Recommendation */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Ruler size={16} className="text-orange-500" />
            <h3 className="text-sm font-semibold">AI Size Recommendation</h3>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Size Display */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-orange-500 rounded-lg blur-md opacity-20" />
            <div className="relative text-4xl font-bold text-orange-500 px-4 py-2">
              {recommendedSize}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              {getConfidenceIcon()}
              <span className={`text-xs font-medium ${getConfidenceColor()}`}>
                {confidence}% confidence
              </span>
            </div>
            <p className="text-[10px] text-gray-500">
              Based on your measurements and purchase history
            </p>
          </div>
        </div>

        {/* Confidence Bar */}
        <div className="mt-3 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${confidence}%` }}
            className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
          />
        </div>

        {/* Alternative Sizes */}
        {alternatives.length > 0 && (
          <div className="mt-3">
            <p className="text-[10px] text-gray-500 mb-2">
              Alternative sizes that may work:
            </p>
            <div className="flex gap-2">
              {alternatives.map((size) => (
                <button
                  key={size}
                  onClick={() => onSizeSelect?.(size)}
                  className="px-3 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-500 transition-all"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Expanded Details */}
      {expanded && showDetails && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          className="border-t border-gray-200 dark:border-gray-700"
        >
          <div className="p-4 space-y-3">
            {/* Brand Sizing Info */}
            <div className="flex items-start gap-3">
              <Info size={14} className="text-blue-500 mt-0.5" />
              <div>
                <p className="text-xs font-medium mb-1">Brand Sizing</p>
                <p className="text-[10px] text-gray-500">
                  This brand runs {product?.brandFit || "true to size"}.
                  Consider {product?.sizingAdvice || "ordering your usual size"}
                  .
                </p>
              </div>
            </div>

            {/* Size Chart Preview */}
            {sizeChart && (
              <button
                onClick={() => setShowChart(!showChart)}
                className="w-full p-2 bg-gray-50 dark:bg-gray-700 rounded-lg text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">View Size Chart</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${showChart ? "rotate-180" : ""}`}
                  />
                </div>

                {showChart && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-2 overflow-x-auto"
                  >
                    <table className="w-full text-[10px]">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="py-1 text-left">Size</th>
                          <th className="py-1 text-left">Chest</th>
                          <th className="py-1 text-left">Waist</th>
                          <th className="py-1 text-left">Hips</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sizeChart.map((row, idx) => (
                          <tr
                            key={idx}
                            className="border-b border-gray-100 dark:border-gray-800"
                          >
                            <td className="py-1">{row.size}</td>
                            <td className="py-1">{row.chest}</td>
                            <td className="py-1">{row.waist}</td>
                            <td className="py-1">{row.hips}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                )}
              </button>
            )}

            {/* Fit Tips */}
            <div className="flex items-start gap-3">
              <Award size={14} className="text-orange-500 mt-0.5" />
              <div>
                <p className="text-xs font-medium mb-1">Fit Tips</p>
                <ul className="text-[10px] text-gray-500 space-y-1 list-disc list-inside">
                  <li>
                    If between sizes, size{" "}
                    {product?.betweenSizesAdvice || "up for comfort"}
                  </li>
                  <li>
                    Consider your usual fit preference (slim/regular/relaxed)
                  </li>
                  <li>
                    Check the fabric -{" "}
                    {product?.fabricAdvice || "cotton may shrink"}
                  </li>
                </ul>
              </div>
            </div>

            {/* Return Protection */}
            <div className="flex items-start gap-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Shield size={14} className="text-green-500 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-green-600 dark:text-green-400 mb-1">
                  Free Size Exchange
                </p>
                <p className="text-[10px] text-green-600/80 dark:text-green-400/80">
                  Not sure? Get free size exchange within 30 days
                </p>
              </div>
            </div>

            {/* Help Link */}
            <button className="flex items-center gap-1 text-[10px] text-orange-500 hover:underline">
              <HelpCircle size={10} />
              How to measure yourself
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SizeRecommendation;
