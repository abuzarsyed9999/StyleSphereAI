// src/pages/ai-stylist/components/core/BudgetSlider.jsx
import React, { useState, useEffect } from "react";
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
} from "lucide-react";

// Budget presets for Indian context
const BUDGET_PRESETS = [
  {
    id: "budget",
    label: "Budget",
    range: "Under ₹1,000",
    emoji: "💰",
    color: "#10b981",
    max: 1000,
    icon: Coins,
    description: "Affordable everyday wear",
  },
  {
    id: "economy",
    label: "Economy",
    range: "₹1,000 - ₹2,500",
    emoji: "💳",
    color: "#3b82f6",
    min: 1000,
    max: 2500,
    icon: CreditCard,
    description: "Good quality at reasonable prices",
  },
  {
    id: "moderate",
    label: "Moderate",
    range: "₹2,500 - ₹5,000",
    emoji: "💎",
    color: "#8b5cf6",
    min: 2500,
    max: 5000,
    icon: Sparkles,
    description: "Premium quality brands",
  },
  {
    id: "premium",
    label: "Premium",
    range: "₹5,000 - ₹10,000",
    emoji: "👑",
    color: "#ec4899",
    min: 5000,
    max: 10000,
    icon: Crown,
    description: "Designer and luxury brands",
  },
  {
    id: "luxury",
    label: "Luxury",
    range: "₹10,000+",
    emoji: "💎",
    color: "#f59e0b",
    min: 10000,
    icon: Sparkles,
    description: "High-end luxury fashion",
  },
];

const BudgetSlider = ({
  value,
  onChange,
  min = 100,
  max = 100000,
  step = 100,
  showPresets = true,
  showCurrency = true,
  label = "Your Budget",
}) => {
  const { isDark } = useTheme();
  const [sliderValue, setSliderValue] = useState(value || max / 2);
  const [selectedPreset, setSelectedPreset] = useState(null);

  useEffect(() => {
    if (value) {
      setSliderValue(value);
    }
  }, [value]);

  const handleSliderChange = (e) => {
    const newValue = parseInt(e.target.value);
    setSliderValue(newValue);
    onChange?.(newValue);

    // Check if value matches any preset
    const matchingPreset = BUDGET_PRESETS.find(
      (preset) =>
        newValue >= (preset.min || 0) && newValue <= (preset.max || Infinity),
    );
    setSelectedPreset(matchingPreset?.id || null);
  };

  const handlePresetClick = (preset) => {
    setSliderValue(preset.max || preset.min);
    setSelectedPreset(preset.id);
    onChange?.(preset.max || preset.min);
  };

  // Format currency in Indian format
  const formatIndianCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const currentPreset = BUDGET_PRESETS.find((p) => p.id === selectedPreset);

  return (
    <div className="w-full space-y-4">
      {/* Label and value */}
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
          {label}
        </label>
        <div className="flex items-center gap-1">
          {showCurrency && <IndianRupee size={14} className="text-gray-400" />}
          <span className="text-lg font-bold text-orange-500">
            {sliderValue.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Slider */}
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={sliderValue}
          onChange={handleSliderChange}
          className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #f97316 0%, #f97316 ${(sliderValue / max) * 100}%, ${
              isDark ? "#374151" : "#e5e7eb"
            } ${(sliderValue / max) * 100}%, ${isDark ? "#374151" : "#e5e7eb"} 100%)`,
          }}
        />

        {/* Range markers */}
        <div className="flex justify-between text-[10px] text-gray-500 mt-1 px-1">
          <span>₹{min}</span>
          <span>₹{Math.round(max / 4)}</span>
          <span>₹{Math.round(max / 2)}</span>
          <span>₹{Math.round((max * 3) / 4)}</span>
          <span>₹{max}</span>
        </div>
      </div>

      {/* Preset cards */}
      {showPresets && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mt-4">
          {BUDGET_PRESETS.map((preset) => {
            const Icon = preset.icon;
            const isSelected = selectedPreset === preset.id;

            return (
              <motion.button
                key={preset.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handlePresetClick(preset)}
                className={`
                  p-2 rounded-lg border-2 transition-all text-center
                  ${
                    isSelected
                      ? "border-orange-500 bg-orange-500/10"
                      : isDark
                        ? "border-gray-700 hover:border-gray-600"
                        : "border-gray-200 hover:border-gray-300"
                  }
                `}
              >
                <Icon
                  size={16}
                  className="mx-auto mb-1"
                  style={{
                    color: isSelected
                      ? preset.color
                      : isDark
                        ? "#9ca3af"
                        : "#6b7280",
                  }}
                />
                <span
                  className={`text-[10px] font-medium block ${
                    isSelected
                      ? "text-orange-500"
                      : isDark
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  {preset.label}
                </span>
                <span className="text-[8px] text-gray-500 block">
                  {preset.range}
                </span>
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Current budget description */}
      {currentPreset && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg"
        >
          <p className="text-xs text-orange-700 dark:text-orange-300">
            {currentPreset.description}
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default BudgetSlider;
