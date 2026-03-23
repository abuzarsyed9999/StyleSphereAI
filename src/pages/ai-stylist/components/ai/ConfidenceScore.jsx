// src/pages/ai-stylist/components/ai/ConfidenceScore.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Zap,
  TrendingUp,
  TrendingDown,
  Minus,
  Info,
  Shield,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  BarChart,
  Target,
  Award,
} from "lucide-react";

const ConfidenceScore = ({
  score = 85,
  label = "AI Confidence",
  factors = [],
  size = "md",
  variant = "default", // default, circular, bar, minimal
  showDetails = true,
  showFactors = true,
  onHover,
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState(false);

  const sizeClasses = {
    sm: {
      container: "p-2",
      score: "text-lg",
      label: "text-[10px]",
      icon: 12,
    },
    md: {
      container: "p-3",
      score: "text-xl",
      label: "text-xs",
      icon: 14,
    },
    lg: {
      container: "p-4",
      score: "text-2xl",
      label: "text-sm",
      icon: 16,
    },
  };

  const getScoreColor = () => {
    if (score >= 90) return "text-green-500";
    if (score >= 70) return "text-blue-500";
    if (score >= 50) return "text-orange-500";
    return "text-red-500";
  };

  const getScoreBg = () => {
    if (score >= 90) return "bg-green-100 dark:bg-green-900/20";
    if (score >= 70) return "bg-blue-100 dark:bg-blue-900/20";
    if (score >= 50) return "bg-orange-100 dark:bg-orange-900/20";
    return "bg-red-100 dark:bg-red-900/20";
  };

  const getScoreIcon = () => {
    if (score >= 90)
      return (
        <CheckCircle size={sizeClasses[size].icon} className="text-green-500" />
      );
    if (score >= 70)
      return <Shield size={sizeClasses[size].icon} className="text-blue-500" />;
    if (score >= 50)
      return <Info size={sizeClasses[size].icon} className="text-orange-500" />;
    return (
      <AlertCircle size={sizeClasses[size].icon} className="text-red-500" />
    );
  };

  const getTrendIcon = () => {
    if (score >= 70) return <TrendingUp size={12} className="text-green-500" />;
    if (score >= 40) return <Minus size={12} className="text-orange-500" />;
    return <TrendingDown size={12} className="text-red-500" />;
  };

  if (variant === "circular") {
    const circumference = 2 * Math.PI * 40;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <div className={`relative ${sizeClasses[size].container} text-center`}>
        <svg className="w-24 h-24 mx-auto" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={isDark ? "#374151" : "#e5e7eb"}
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={getScoreColor().replace("text-", "")}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 50 50)"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={`font-bold ${sizeClasses[size].score} ${getScoreColor()}`}
          >
            {score}%
          </span>
        </div>
        <p className={`${sizeClasses[size].label} text-gray-500 mt-2`}>
          {label}
        </p>
      </div>
    );
  }

  if (variant === "bar") {
    return (
      <div className={`${sizeClasses[size].container}`}>
        <div className="flex items-center justify-between mb-1">
          <span className={sizeClasses[size].label}>{label}</span>
          <span className={`font-medium ${getScoreColor()}`}>{score}%</span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.5 }}
            className={`h-full rounded-full transition-all ${
              score >= 90
                ? "bg-green-500"
                : score >= 70
                  ? "bg-blue-500"
                  : score >= 50
                    ? "bg-orange-500"
                    : "bg-red-500"
            }`}
          />
        </div>
      </div>
    );
  }

  if (variant === "minimal") {
    return (
      <div
        className={`inline-flex items-center gap-1 ${sizeClasses[size].container} ${getScoreBg()} rounded-full`}
      >
        {getScoreIcon()}
        <span className={`text-xs font-medium ${getScoreColor()}`}>
          {score}%
        </span>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div
        className={`p-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r ${getScoreBg()}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-full bg-white dark:bg-gray-800">
              <Zap size={14} className={getScoreColor()} />
            </div>
            <div>
              <h4 className="text-sm font-medium">{label}</h4>
              <p className="text-[10px] text-gray-500">AI confidence level</p>
            </div>
          </div>
          <div className="text-right">
            <span className={`text-2xl font-bold ${getScoreColor()}`}>
              {score}%
            </span>
            <div className="flex items-center gap-1 mt-1">
              {getTrendIcon()}
              <span className="text-[8px] text-gray-500">
                {score >= 70 ? "High" : score >= 40 ? "Medium" : "Low"}{" "}
                confidence
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Confidence Bar */}
      <div className="p-3">
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.5 }}
            className={`h-full rounded-full ${
              score >= 90
                ? "bg-green-500"
                : score >= 70
                  ? "bg-blue-500"
                  : score >= 50
                    ? "bg-orange-500"
                    : "bg-red-500"
            }`}
          />
        </div>

        {/* Factors */}
        {showFactors && factors && factors.length > 0 && (
          <div className="mt-3">
            <button
              onClick={() => setExpanded(!expanded)}
              className="w-full flex items-center justify-between text-xs text-gray-500 hover:text-orange-500"
            >
              <span>Confidence factors</span>
              <HelpCircle size={12} />
            </button>

            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-2 space-y-1"
              >
                {factors.map((factor, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-[10px]"
                  >
                    <span className="text-gray-500">{factor.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-orange-500 rounded-full"
                          style={{ width: `${factor.value}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium">
                        {factor.value}%
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        )}

        {/* Interpretation */}
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-start gap-2">
            <Target size={12} className="text-gray-400 mt-0.5" />
            <p className="text-[10px] text-gray-500">
              {score >= 90 &&
                "Highly confident recommendation based on your profile"}
              {score >= 70 &&
                score < 90 &&
                "Good confidence level - matches most preferences"}
              {score >= 50 &&
                score < 70 &&
                "Moderate confidence - consider alternatives"}
              {score < 50 &&
                "Low confidence - you may want to explore other options"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfidenceScore;
