// src/pages/ai-stylist/components/wardrobe/MissingItemsList.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  AlertCircle,
  CheckCircle,
  ShoppingBag,
  TrendingUp,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Tag,
  Clock,
  Award,
  Target,
  Zap,
  X,
  Plus,
  ArrowRight,
} from "lucide-react";

const MissingItemsList = ({
  gaps = [],
  onShopItem,
  onMarkAsAdded,
  onViewAll,
  onGeneratePlan,
  priority = "high", // high, medium, all
}) => {
  const { isDark } = useTheme();
  const [expandedId, setExpandedId] = useState(null);
  const [showResolved, setShowResolved] = useState(false);

  const priorityColors = {
    high: "text-red-500 bg-red-100 dark:bg-red-900/20",
    medium: "text-orange-500 bg-orange-100 dark:bg-orange-900/20",
    low: "text-yellow-500 bg-yellow-100 dark:bg-yellow-900/20",
  };

  const filteredGaps = gaps.filter((gap) =>
    priority === "all" ? true : gap.priority === priority,
  );

  if (gaps.length === 0) {
    return (
      <div
        className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg p-6 text-center`}
      >
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
          <CheckCircle size={24} className="text-green-500" />
        </div>
        <h3 className="text-lg font-semibold mb-2">No Missing Items!</h3>
        <p className="text-sm text-gray-500 mb-4">
          Your wardrobe is well-stocked for all occasions
        </p>
        <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all">
          Browse Recommendations
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target size={18} className="text-orange-500" />
            <h3 className="text-sm font-semibold">Missing Items</h3>
            <span className="text-xs px-2 py-0.5 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-full">
              {filteredGaps.length} items
            </span>
          </div>
          <button
            onClick={() => setShowResolved(!showResolved)}
            className="text-xs text-gray-500 hover:text-orange-500"
          >
            {showResolved ? "Hide" : "Show"} resolved
          </button>
        </div>
      </div>

      {/* Priority Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {["high", "medium", "all"].map((p) => (
          <button
            key={p}
            onClick={() => onGeneratePlan?.(p)}
            className={`flex-1 py-2 text-xs font-medium capitalize ${
              priority === p
                ? "text-orange-500 border-b-2 border-orange-500"
                : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {filteredGaps.map((gap) => (
          <motion.div
            key={gap.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`p-4 ${gap.resolved ? "opacity-50" : ""}`}
          >
            <div className="flex items-start gap-3">
              {/* Priority Indicator */}
              <div
                className={`mt-1 w-2 h-2 rounded-full ${
                  gap.priority === "high"
                    ? "bg-red-500"
                    : gap.priority === "medium"
                      ? "bg-orange-500"
                      : "bg-yellow-500"
                }`}
              />

              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h4 className="text-sm font-medium">{gap.title}</h4>
                    <p className="text-xs text-gray-500">{gap.description}</p>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-1 rounded-full capitalize ${
                      priorityColors[gap.priority]
                    }`}
                  >
                    {gap.priority}
                  </span>
                </div>

                {/* Suggested Items */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {gap.suggestedItems.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-[8px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Occasions */}
                {gap.occasions && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {gap.occasions.map((occ, idx) => (
                      <span
                        key={idx}
                        className="text-[8px] px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full"
                      >
                        {occ}
                      </span>
                    ))}
                  </div>
                )}

                {/* Expandable Details */}
                <AnimatePresence>
                  {expandedId === gap.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-[10px] text-gray-500 mb-2">
                          Why you need this:
                        </p>
                        <p className="text-xs mb-2">{gap.reason}</p>

                        {gap.budget && (
                          <div className="flex items-center justify-between text-xs mb-2">
                            <span className="text-gray-500">
                              Estimated budget:
                            </span>
                            <span className="font-bold text-orange-500">
                              ₹{gap.budget}
                            </span>
                          </div>
                        )}

                        {gap.alternatives && (
                          <div>
                            <p className="text-[10px] text-gray-500 mb-1">
                              Alternatives:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {gap.alternatives.map((alt, idx) => (
                                <span
                                  key={idx}
                                  className="text-[8px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                                >
                                  {alt}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => onShopItem?.(gap)}
                  className="p-1.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all"
                  title="Shop this item"
                >
                  <ShoppingBag size={12} />
                </button>
                <button
                  onClick={() =>
                    setExpandedId(expandedId === gap.id ? null : gap.id)
                  }
                  className="p-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  {expandedId === gap.id ? (
                    <ChevronUp size={12} />
                  ) : (
                    <ChevronDown size={12} />
                  )}
                </button>
                {!gap.resolved && (
                  <button
                    onClick={() => onMarkAsAdded?.(gap.id)}
                    className="p-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-green-500 hover:text-white transition-all"
                    title="Mark as added"
                  >
                    <CheckCircle size={12} />
                  </button>
                )}
              </div>
            </div>

            {/* Progress Bar */}
            {gap.progress && (
              <div className="mt-3">
                <div className="flex items-center justify-between text-[8px] mb-1">
                  <span>Progress</span>
                  <span>{gap.progress}%</span>
                </div>
                <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
                    style={{ width: `${gap.progress}%` }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center justify-between">
          <p className="text-[10px] text-gray-500">
            Complete your wardrobe for better outfit combinations
          </p>
          <button
            onClick={onViewAll}
            className="text-xs text-orange-500 hover:underline flex items-center gap-1"
          >
            View All
            <ArrowRight size={10} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MissingItemsList;
