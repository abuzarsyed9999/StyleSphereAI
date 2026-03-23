// src/pages/ai-stylist/components/ai/AISuggestions.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Sparkles,
  Lightbulb,
  TrendingUp,
  Shirt,
  Palette,
  Scissors,
  Clock,
  Calendar,
  Heart,
  Star,
  Zap,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ThumbsUp,
  ThumbsDown,
  X,
  Check,
} from "lucide-react";

const AISuggestions = ({
  suggestions = [],
  onSelect,
  onDismiss,
  onFeedback,
  title = "AI Suggestions",
  showIcons = true,
  maxHeight = 400,
  variant = "default", // default, compact, carousel
}) => {
  const { isDark } = useTheme();
  const [expandedId, setExpandedId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dismissedIds, setDismissedIds] = useState([]);

  const filteredSuggestions = suggestions.filter(
    (s) => !dismissedIds.includes(s.id),
  );

  const getIcon = (type) => {
    switch (type) {
      case "style":
        return Shirt;
      case "color":
        return Palette;
      case "fit":
        return Scissors;
      case "trend":
        return TrendingUp;
      case "occasion":
        return Calendar;
      case "time":
        return Clock;
      default:
        return Lightbulb;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-red-500 bg-red-100 dark:bg-red-900/20";
      case "medium":
        return "text-orange-500 bg-orange-100 dark:bg-orange-900/20";
      case "low":
        return "text-yellow-500 bg-yellow-100 dark:bg-yellow-900/20";
      default:
        return "text-blue-500 bg-blue-100 dark:bg-blue-900/20";
    }
  };

  if (variant === "carousel") {
    if (filteredSuggestions.length === 0) return null;

    return (
      <div
        className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
      >
        {/* Header */}
        <div className="p-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-orange-500" />
              <h3 className="text-sm font-medium">{title}</h3>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded disabled:opacity-50"
              >
                <ChevronDown size={16} className="rotate-90" />
              </button>
              <span className="text-xs">
                {currentIndex + 1}/{filteredSuggestions.length}
              </span>
              <button
                onClick={() =>
                  setCurrentIndex((prev) =>
                    Math.min(filteredSuggestions.length - 1, prev + 1),
                  )
                }
                disabled={currentIndex === filteredSuggestions.length - 1}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded disabled:opacity-50"
              >
                <ChevronUp size={16} className="rotate-90" />
              </button>
            </div>
          </div>
        </div>

        {/* Current Suggestion */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-4"
          >
            {filteredSuggestions[currentIndex] && (
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  {showIcons &&
                    (() => {
                      const Icon = getIcon(
                        filteredSuggestions[currentIndex].type,
                      );
                      return (
                        <div className="p-2 rounded-lg bg-gradient-to-r from-orange-500/10 to-pink-500/10">
                          <Icon size={20} className="text-orange-500" />
                        </div>
                      );
                    })()}
                  <div className="flex-1">
                    <h4 className="text-sm font-medium mb-1">
                      {filteredSuggestions[currentIndex].title}
                    </h4>
                    <p className="text-xs text-gray-500">
                      {filteredSuggestions[currentIndex].description}
                    </p>
                  </div>
                </div>

                {/* Tags/Actions */}
                <div className="flex flex-wrap gap-2">
                  <span
                    className={`text-[10px] px-2 py-1 rounded-full ${getPriorityColor(filteredSuggestions[currentIndex].priority)}`}
                  >
                    {filteredSuggestions[currentIndex].priority} priority
                  </span>
                  {filteredSuggestions[currentIndex].tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() =>
                      onSelect?.(filteredSuggestions[currentIndex])
                    }
                    className="flex-1 py-2 bg-orange-500 text-white text-xs rounded-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-1"
                  >
                    Apply Suggestion
                    <ArrowRight size={12} />
                  </button>
                  <button
                    onClick={() => {
                      setDismissedIds((prev) => [
                        ...prev,
                        filteredSuggestions[currentIndex].id,
                      ]);
                      onDismiss?.(filteredSuggestions[currentIndex].id);
                    }}
                    className="px-3 py-2 border border-gray-200 dark:border-gray-700 text-xs rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
      >
        <div className="p-3 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium flex items-center gap-1">
            <Sparkles size={14} className="text-orange-500" />
            {title}
          </h3>
        </div>
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredSuggestions.slice(0, 3).map((suggestion) => {
            const Icon = getIcon(suggestion.type);
            return (
              <div
                key={suggestion.id}
                className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all"
              >
                <div className="flex items-center gap-3">
                  <Icon size={14} className="text-orange-500" />
                  <div className="flex-1">
                    <p className="text-xs font-medium">{suggestion.title}</p>
                    <p className="text-[10px] text-gray-500">
                      {suggestion.description}
                    </p>
                  </div>
                  <button
                    onClick={() => onSelect?.(suggestion)}
                    className="text-orange-500 hover:text-orange-600"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-3 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-medium flex items-center gap-1">
          <Sparkles size={14} className="text-orange-500" />
          {title}
        </h3>
      </div>

      {/* Suggestions List */}
      <div
        className="divide-y divide-gray-200 dark:divide-gray-700"
        style={{ maxHeight, overflowY: "auto" }}
      >
        {filteredSuggestions.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            <Lightbulb size={24} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm">No suggestions available</p>
          </div>
        ) : (
          filteredSuggestions.map((suggestion) => {
            const Icon = getIcon(suggestion.type);
            const isExpanded = expandedId === suggestion.id;

            return (
              <motion.div
                key={suggestion.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all"
              >
                <div className="flex items-start gap-3">
                  {showIcons && (
                    <div className="p-2 rounded-lg bg-gradient-to-r from-orange-500/10 to-pink-500/10">
                      <Icon size={16} className="text-orange-500" />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-sm font-medium">
                          {suggestion.title}
                        </h4>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {suggestion.description}
                        </p>
                      </div>
                      <span
                        className={`text-[8px] px-2 py-0.5 rounded-full ${getPriorityColor(suggestion.priority)}`}
                      >
                        {suggestion.priority}
                      </span>
                    </div>

                    {/* Tags */}
                    {suggestion.tags && suggestion.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {suggestion.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[8px] px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Expandable Details */}
                    <AnimatePresence>
                      {isExpanded && suggestion.details && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                            <p className="text-xs">{suggestion.details}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Actions */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onSelect?.(suggestion)}
                        className="text-xs text-orange-500 hover:text-orange-600 flex items-center gap-1"
                      >
                        Apply
                        <ArrowRight size={10} />
                      </button>
                      <button
                        onClick={() =>
                          setExpandedId(isExpanded ? null : suggestion.id)
                        }
                        className="text-xs text-gray-500 hover:text-gray-700"
                      >
                        {isExpanded ? "Show less" : "Show more"}
                      </button>
                      <button
                        onClick={() => onFeedback?.("helpful", suggestion.id)}
                        className="text-xs text-gray-500 hover:text-green-500"
                        title="Helpful"
                      >
                        <ThumbsUp size={10} />
                      </button>
                      <button
                        onClick={() =>
                          onFeedback?.("not-helpful", suggestion.id)
                        }
                        className="text-xs text-gray-500 hover:text-red-500"
                        title="Not helpful"
                      >
                        <ThumbsDown size={10} />
                      </button>
                      <button
                        onClick={() => {
                          setDismissedIds((prev) => [...prev, suggestion.id]);
                          onDismiss?.(suggestion.id);
                        }}
                        className="text-xs text-gray-500 hover:text-red-500 ml-auto"
                      >
                        <X size={10} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Footer */}
      {filteredSuggestions.length > 3 && (
        <div className="p-2 border-t border-gray-200 dark:border-gray-700 text-center">
          <button className="text-xs text-orange-500 hover:underline">
            View all {filteredSuggestions.length} suggestions
          </button>
        </div>
      )}
    </div>
  );
};

export default AISuggestions;
