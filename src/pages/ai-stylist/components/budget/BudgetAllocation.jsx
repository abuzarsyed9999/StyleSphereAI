// src/pages/ai-stylist/components/budget/BudgetAllocation.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  PieChart,
  TrendingUp,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Umbrella,
  Coffee,
  Briefcase,
  PartyPopper,
  Flower2,
  Plus,
  Minus,
  Edit,
  Save,
  X,
  Check,
  Award,
  Target,
  Sparkles,
} from "lucide-react";

const BudgetAllocation = ({
  totalBudget = 10000,
  onSave,
  onAdjust,
  initialAllocation = null,
}) => {
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [allocation, setAllocation] = useState(
    initialAllocation || {
      clothing: 40,
      footwear: 15,
      accessories: 10,
      ethnic: 20,
      activewear: 5,
      others: 10,
    },
  );

  const categories = [
    {
      id: "clothing",
      label: "Clothing",
      icon: Shirt,
      color: "#3b82f6",
      emoji: "👕",
    },
    {
      id: "footwear",
      label: "Footwear",
      icon: Footprints,
      color: "#f97316",
      emoji: "👟",
    },
    {
      id: "accessories",
      label: "Accessories",
      icon: Watch,
      color: "#8b5cf6",
      emoji: "⌚",
    },
    {
      id: "ethnic",
      label: "Ethnic Wear",
      icon: Flower2,
      color: "#ec4899",
      emoji: "👘",
    },
    {
      id: "activewear",
      label: "Activewear",
      icon: TrendingUp,
      color: "#10b981",
      emoji: "🏃",
    },
    {
      id: "others",
      label: "Others",
      icon: Coffee,
      color: "#64748b",
      emoji: "✨",
    },
  ];

  const updateAllocation = (category, value) => {
    const newAllocation = { ...allocation, [category]: value };
    // Normalize to 100%
    const total = Object.values(newAllocation).reduce(
      (sum, val) => sum + val,
      0,
    );
    if (total !== 100) {
      const diff = 100 - total;
      // Adjust the last category to make total 100
      const lastCategory = Object.keys(newAllocation).find(
        (key) => key !== category,
      );
      if (lastCategory) {
        newAllocation[lastCategory] += diff;
      }
    }
    setAllocation(newAllocation);
    onAdjust?.(newAllocation);
  };

  const totalSpent = Object.values(allocation).reduce(
    (sum, val) => sum + val,
    0,
  );
  const isBalanced = totalSpent === 100;

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PieChart size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Budget Allocation</h3>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <Edit size={16} />
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(false)}
              className="p-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
            >
              <Save size={16} />
            </button>
          )}
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Total Budget: ₹{totalBudget.toLocaleString()}
        </p>
      </div>

      {/* Allocation Chart */}
      <div className="p-4">
        {/* Donut Chart Preview */}
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            {categories.map((cat, index) => {
              const percentage = allocation[cat.id] || 0;
              const previousPercentage = categories
                .slice(0, index)
                .reduce((sum, c) => sum + (allocation[c.id] || 0), 0);

              const startAngle = (previousPercentage / 100) * 360;
              const endAngle = ((previousPercentage + percentage) / 100) * 360;

              const startX = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
              const startY = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
              const endX = 50 + 40 * Math.cos((endAngle * Math.PI) / 180);
              const endY = 50 + 40 * Math.sin((endAngle * Math.PI) / 180);

              const largeArcFlag = percentage > 50 ? 1 : 0;

              return (
                <path
                  key={cat.id}
                  d={`M 50 50 L ${startX} ${startY} A 40 40 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                  fill={cat.color}
                  opacity="0.8"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">
                ₹{totalBudget}
              </p>
              <p className="text-[10px] text-gray-500">Total</p>
            </div>
          </div>
        </div>

        {/* Allocation Sliders */}
        <div className="space-y-3">
          {categories.map((cat) => {
            const percentage = allocation[cat.id] || 0;
            const amount = Math.round((totalBudget * percentage) / 100);
            const Icon = cat.icon;

            return (
              <div key={cat.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon size={14} style={{ color: cat.color }} />
                    <span className="text-xs font-medium">{cat.label}</span>
                    <span className="text-[10px] text-gray-500">
                      {cat.emoji}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-bold"
                      style={{ color: cat.color }}
                    >
                      {percentage}%
                    </span>
                    <span className="text-xs text-gray-500">
                      ₹{amount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={percentage}
                      onChange={(e) =>
                        updateAllocation(cat.id, parseInt(e.target.value))
                      }
                      className="flex-1"
                      style={{ accentColor: cat.color }}
                    />
                    <input
                      type="number"
                      value={percentage}
                      onChange={(e) =>
                        updateAllocation(cat.id, parseInt(e.target.value) || 0)
                      }
                      className="w-12 px-1 py-0.5 text-xs text-center border border-gray-200 dark:border-gray-700 rounded"
                    />
                  </div>
                ) : (
                  <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Balance Indicator */}
        <div className="mt-4 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Total Allocation</span>
            <span
              className={`text-xs font-bold ${isBalanced ? "text-green-500" : "text-red-500"}`}
            >
              {totalSpent}% {isBalanced ? "✓ Balanced" : "! Adjust to 100%"}
            </span>
          </div>
        </div>

        {/* AI Suggestion */}
        <div className="mt-3 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
          <div className="flex items-start gap-2">
            <Sparkles size={14} className="text-purple-500 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-purple-700 dark:text-purple-300">
                AI Suggestion
              </p>
              <p className="text-[10px] text-purple-600 dark:text-purple-400">
                Based on your style profile, consider increasing ethnic wear
                allocation for the upcoming festival season.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <button
          onClick={() => onSave?.(allocation)}
          className="w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
        >
          Save Allocation
        </button>
      </div>
    </div>
  );
};

export default BudgetAllocation;
