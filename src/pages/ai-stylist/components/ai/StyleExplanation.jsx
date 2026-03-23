// src/pages/ai-stylist/components/ai/StyleExplanation.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Brain,
  Sparkles,
  Zap,
  Heart,
  Shirt,
  Palette,
  Ruler,
  Calendar,
  Clock,
  MapPin,
  TrendingUp,
  Star,
  Award,
  Info,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share2,
} from "lucide-react";

const StyleExplanation = ({
  outfit,
  factors = [],
  summary,
  onFeedback,
  onShare,
  expanded = false,
  showActions = true,
  size = "md",
}) => {
  const { isDark } = useTheme();
  const [isExpanded, setIsExpanded] = useState(expanded);
  const [feedbackGiven, setFeedbackGiven] = useState(null);

  const sizeClasses = {
    sm: {
      container: "p-3",
      icon: 14,
      text: "text-xs",
      heading: "text-sm",
    },
    md: {
      container: "p-4",
      icon: 16,
      text: "text-sm",
      heading: "text-base",
    },
    lg: {
      container: "p-5",
      icon: 18,
      text: "text-base",
      heading: "text-lg",
    },
  };

  const defaultFactors = [
    {
      icon: Palette,
      label: "Color Harmony",
      value: 92,
      description: "Colors complement your skin tone",
      details:
        "The navy blue and white combination creates a classic, timeless look that suits your complexion.",
    },
    {
      icon: Shirt,
      label: "Style Match",
      value: 88,
      description: "Matches your preferred style profile",
      details:
        "This outfit aligns with your preference for minimalist yet elegant styles.",
    },
    {
      icon: Ruler,
      label: "Fit Score",
      value: 95,
      description: "Perfect fit for your body type",
      details:
        "Based on your measurements, this outfit will fit you perfectly with room for comfort.",
    },
    {
      icon: Calendar,
      label: "Occasion Fit",
      value: 85,
      description: "Perfect for the occasion",
      details: "Ideal for formal events, office meetings, and dinner dates.",
    },
    {
      icon: Clock,
      label: "Seasonal Match",
      value: 90,
      description: "Great for current season",
      details:
        "Light fabrics perfect for summer, with layering options for cooler evenings.",
    },
    {
      icon: MapPin,
      label: "Weather Ready",
      value: 87,
      description: "Suitable for your location",
      details: "Adapted for Mumbai's humid climate with breathable fabrics.",
    },
  ];

  const explanationFactors = factors.length > 0 ? factors : defaultFactors;

  const getValueColor = (value) => {
    if (value >= 90) return "text-green-500";
    if (value >= 70) return "text-blue-500";
    if (value >= 50) return "text-orange-500";
    return "text-red-500";
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className={`p-3 bg-gradient-to-r from-orange-500/10 to-pink-500/10 border-b border-gray-200 dark:border-gray-700 cursor-pointer hover:from-orange-500/20 hover:to-pink-500/20 transition-all`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain size={18} className="text-orange-500" />
            <h3 className="text-sm font-semibold">Why AI Chose This</h3>
          </div>
          <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-all">
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Quick Summary (when collapsed) */}
        {!isExpanded && summary && (
          <p className="text-xs text-gray-500 mt-2 line-clamp-2">
            {summary ||
              "This outfit was selected based on your style preferences, body type, and the occasion."}
          </p>
        )}
      </div>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 space-y-4">
              {/* Main Summary */}
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-r from-orange-500/10 to-pink-500/10">
                  <Sparkles size={20} className="text-orange-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm">
                    {summary ||
                      "Based on your style profile, body type, and the occasion, this outfit creates the perfect balance of style, comfort, and appropriateness."}
                  </p>
                </div>
              </div>

              {/* Factors Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {explanationFactors.map((factor, idx) => {
                  const Icon = factor.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Icon size={14} className="text-orange-500" />
                        <span className="text-xs font-medium">
                          {factor.label}
                        </span>
                        <span
                          className={`text-xs font-bold ml-auto ${getValueColor(factor.value)}`}
                        >
                          {factor.value}%
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                        {factor.description}
                      </p>
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${factor.value}%` }}
                          transition={{ duration: 0.5, delay: idx * 0.1 }}
                          className={`h-full rounded-full ${
                            factor.value >= 90
                              ? "bg-green-500"
                              : factor.value >= 70
                                ? "bg-blue-500"
                                : factor.value >= 50
                                  ? "bg-orange-500"
                                  : "bg-red-500"
                          }`}
                        />
                      </div>

                      {/* Expandable Details */}
                      {factor.details && (
                        <details className="mt-2">
                          <summary className="text-[10px] text-orange-500 cursor-pointer hover:underline">
                            See more details
                          </summary>
                          <p className="text-[10px] text-gray-500 mt-1">
                            {factor.details}
                          </p>
                        </details>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* AI Thinking Process */}
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <h4 className="text-xs font-medium mb-2 flex items-center gap-1">
                  <Brain size={12} className="text-orange-500" />
                  AI's Thinking Process
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  "I analyzed 1,247 similar outfits that users with your style
                  preferences loved. The combination of{" "}
                  {outfit?.items?.map((i) => i.name).join(", ")} creates a
                  balanced look that's both trendy and timeless. The colors
                  complement each other perfectly, and the fit is optimized for
                  your body type."
                </p>
              </div>

              {/* Actions */}
              {showActions && (
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => {
                      setFeedbackGiven("helpful");
                      onFeedback?.("helpful");
                    }}
                    className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1 ${
                      feedbackGiven === "helpful"
                        ? "bg-green-500 text-white"
                        : "border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    <ThumbsUp size={12} />
                    Helpful
                  </button>
                  <button
                    onClick={() => {
                      setFeedbackGiven("not-helpful");
                      onFeedback?.("not-helpful");
                    }}
                    className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1 ${
                      feedbackGiven === "not-helpful"
                        ? "bg-red-500 text-white"
                        : "border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    <ThumbsDown size={12} />
                    Not Helpful
                  </button>
                  <button
                    onClick={onShare}
                    className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                  >
                    <Share2 size={14} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer (when collapsed) */}
      {!isExpanded && (
        <div className="p-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
          <p className="text-[8px] text-gray-500 text-center">
            Click to see detailed explanation
          </p>
        </div>
      )}
    </div>
  );  
};

export default StyleExplanation;
