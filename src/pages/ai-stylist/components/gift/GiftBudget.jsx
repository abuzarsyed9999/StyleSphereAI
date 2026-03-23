// src/pages/ai-stylist/components/gift/GiftBudget.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Coins,
  CreditCard,
  Crown,
  Sparkles,
  Gift,
  Check,
  X,
  ChevronRight,
  ChevronLeft,
  Percent,
  Award,
} from "lucide-react";

const GiftBudget = ({
  onSave,
  onNext,
  onBack,
  initialBudget = 5000,
  minBudget = 100,
  maxBudget = 100000,
}) => {
  const { isDark } = useTheme();
  const [budget, setBudget] = useState(initialBudget);
  const [customBudget, setCustomBudget] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState("moderate");

  const budgetPresets = [
    {
      id: "budget",
      label: "Budget",
      range: "Under ₹1,000",
      amount: 1000,
      icon: Coins,
      color: "#10b981",
      description: "Affordable yet thoughtful",
      suggestions: ["Accessories", "Books", "Small gadgets"],
    },
    {
      id: "moderate",
      label: "Moderate",
      range: "₹1,000 - ₹3,000",
      amount: 3000,
      icon: CreditCard,
      color: "#3b82f6",
      description: "Great balance of quality and price",
      suggestions: ["Fashion items", "Beauty hampers", "Smart accessories"],
    },
    {
      id: "premium",
      label: "Premium",
      range: "₹3,000 - ₹7,000",
      amount: 7000,
      icon: Crown,
      color: "#8b5cf6",
      description: "High-quality gifts",
      suggestions: ["Designer wear", "Electronics", "Jewelry"],
    },
    {
      id: "luxury",
      label: "Luxury",
      range: "₹7,000+",
      amount: 15000,
      icon: Sparkles,
      color: "#ec4899",
      description: "Premium luxury items",
      suggestions: ["Luxury watches", "Gold jewelry", "Designer bags"],
    },
  ];

  const getBudgetSuggestions = () => {
    if (budget < 1000) {
      return [
        "Fashion accessories",
        "Books",
        "Small gadgets",
        "Personalized items",
      ];
    } else if (budget < 3000) {
      return [
        "Branded fashion",
        "Smart watches",
        "Beauty hampers",
        "Home decor",
      ];
    } else if (budget < 7000) {
      return [
        "Designer wear",
        "Electronics",
        "Premium jewelry",
        "Experience gifts",
      ];
    } else {
      return [
        "Luxury watches",
        "Gold jewelry",
        "Designer bags",
        "High-end gadgets",
      ];
    }
  };

  const handlePresetSelect = (preset) => {
    setSelectedPreset(preset.id);
    setBudget(preset.amount);
    setCustomBudget(false);
  };

  const handleSubmit = () => {
    onSave?.(budget);
    onNext?.();
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <IndianRupee size={18} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Gift Budget</h3>
        </div>
        <p className="text-sm text-gray-500 mt-1">Set your budget range</p>
      </div>

      {/* Budget Display */}
      <div className="p-4">
        <div className="text-center mb-6">
          <p className="text-xs text-gray-500 mb-1">Your Budget</p>
          <p className="text-4xl font-bold text-orange-500">
            ₹{budget.toLocaleString()}
          </p>
        </div>

        {/* Budget Slider */}
        <div className="mb-6">
          <input
            type="range"
            min={minBudget}
            max={maxBudget}
            step={100}
            value={budget}
            onChange={(e) => {
              setBudget(parseInt(e.target.value));
              setCustomBudget(true);
              setSelectedPreset(null);
            }}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-gray-500 mt-1">
            <span>₹{minBudget}</span>
            <span>₹25k</span>
            <span>₹50k</span>
            <span>₹75k</span>
            <span>₹{maxBudget}</span>
          </div>
        </div>

        {/* Budget Presets */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {budgetPresets.map((preset) => {
            const Icon = preset.icon;
            const isSelected = selectedPreset === preset.id;
            return (
              <motion.button
                key={preset.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => handlePresetSelect(preset)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  isSelected
                    ? "border-orange-500 bg-orange-500/10"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon size={16} style={{ color: preset.color }} />
                  <span className="text-sm font-medium">{preset.label}</span>
                </div>
                <p className="text-xs text-gray-500">{preset.range}</p>
                {isSelected && (
                  <Check
                    size={12}
                    className="absolute top-2 right-2 text-orange-500"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* What You Can Get */}
        <div
          className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"} mb-4`}
        >
          <h4 className="text-xs font-medium mb-2 flex items-center gap-1">
            <Gift size={12} className="text-orange-500" />
            What you can get:
          </h4>
          <div className="flex flex-wrap gap-1">
            {getBudgetSuggestions().map((suggestion, idx) => (
              <span
                key={idx}
                className="text-[10px] px-2 py-1 bg-white dark:bg-gray-600 rounded-full"
              >
                {suggestion}
              </span>
            ))}
          </div>
        </div>

        {/* Savings Tip */}
        <div className="flex items-start gap-2 text-xs text-green-600 dark:text-green-400">
          <Percent size={14} className="flex-shrink-0 mt-0.5" />
          <p>
            Gifts in this range get {budget > 5000 ? "15%" : "10%"} off with our
            festival discount!
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex gap-2">
          <button
            onClick={onBack}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center gap-1"
          >
            <ChevronLeft size={14} />
            Back
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
          >
            Continue
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiftBudget;
