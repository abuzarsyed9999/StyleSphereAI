// src/pages/ai-stylist/components/ai/AIRecommendationBadge.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Sparkles,
  Zap,
  Award,
  Check,
  Info,
  Star,
  TrendingUp,
  Heart,
  Shield,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const AIRecommendationBadge = ({
  score,
  reason,
  features = [],
  size = "md",
  variant = "default", // default, compact, detailed, floating
  showDetails = true,
  position = "top-right", // top-right, top-left, bottom-right, bottom-left
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const sizeClasses = {
    sm: {
      badge: "px-2 py-0.5",
      icon: 10,
      text: "text-[8px]",
      score: "text-xs",
    },
    md: {
      badge: "px-2.5 py-1",
      icon: 12,
      text: "text-[10px]",
      score: "text-sm",
    },
    lg: {
      badge: "px-3 py-1.5",
      icon: 14,
      text: "text-xs",
      score: "text-base",
    },
  };

  const getScoreColor = () => {
    if (score >= 90) return "text-green-500";
    if (score >= 70) return "text-blue-500";
    if (score >= 50) return "text-orange-500";
    return "text-yellow-500";
  };

  const getScoreBg = () => {
    if (score >= 90) return "bg-green-100 dark:bg-green-900/20";
    if (score >= 70) return "bg-blue-100 dark:bg-blue-900/20";
    if (score >= 50) return "bg-orange-100 dark:bg-orange-900/20";
    return "bg-yellow-100 dark:bg-yellow-900/20";
  };

  if (variant === "floating") {
    const positionClasses = {
      "top-right": "top-2 right-2",
      "top-left": "top-2 left-2",
      "bottom-right": "bottom-2 right-2",
      "bottom-left": "bottom-2 left-2",
    };

    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`absolute ${positionClasses[position]} z-10`}
      >
        <div
          className={`relative flex items-center gap-1 ${sizeClasses[size].badge} bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full shadow-lg`}
        >
          <Sparkles size={sizeClasses[size].icon} />
          <span className={sizeClasses[size].text}>AI Pick</span>
        </div>

        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && reason && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-48 p-2 bg-gray-900 text-white text-[10px] rounded-lg shadow-xl z-20"
            >
              <p>{reason}</p>
              {score && (
                <div className="flex items-center gap-1 mt-1">
                  <Zap size={8} className="text-yellow-500" />
                  <span>{score}% match</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className={`inline-flex items-center gap-1 ${sizeClasses[size].badge} ${getScoreBg()} rounded-full`}
      >
        <Sparkles size={sizeClasses[size].icon} className={getScoreColor()} />
        <span
          className={`${sizeClasses[size].text} font-medium ${getScoreColor()}`}
        >
          AI {score}%
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative ${isDark ? "bg-gray-800" : "bg-white"} rounded-lg shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div
        onClick={() => setExpanded(!expanded)}
        className={`flex items-center justify-between p-3 cursor-pointer bg-gradient-to-r from-orange-500/10 to-pink-500/10 border-b border-gray-200 dark:border-gray-700`}
      >
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-full ${getScoreBg()}`}>
            <Sparkles size={14} className={getScoreColor()} />
          </div>
          <div>
            <h4 className="text-sm font-medium">AI Recommendation</h4>
            {score && (
              <div className="flex items-center gap-1 mt-0.5">
                <Zap size={10} className={getScoreColor()} />
                <span className={`text-xs font-medium ${getScoreColor()}`}>
                  {score}% match
                </span>
              </div>
            )}
          </div>
        </div>
        <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-all">
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Content */}
      <AnimatePresence>
        {expanded && showDetails && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-3 space-y-3">
              {/* Reason */}
              {reason && (
                <div className="flex items-start gap-2">
                  <Info
                    size={12}
                    className="text-blue-500 mt-0.5 flex-shrink-0"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {reason}
                  </p>
                </div>
              )}

              {/* Features */}
              {features && features.length > 0 && (
                <div>
                  <p className="text-[10px] font-medium mb-1">
                    Why we recommend this:
                  </p>
                  <ul className="space-y-1">
                    {features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-1 text-[10px] text-gray-500"
                      >
                        <Check size={8} className="text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Trust Indicators */}
              <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                <Shield size={10} className="text-green-500" />
                <span className="text-[8px] text-gray-500">Verified by AI</span>
                <Star size={10} className="text-yellow-500 ml-auto" />
                <span className="text-[8px] text-gray-500">Personalized</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIRecommendationBadge;
