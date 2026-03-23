// src/pages/ai-stylist/components/budget/PriceRangeSlider.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  IndianRupee,
  Filter,
  TrendingUp,
  TrendingDown,
  Minus,
  Plus,
  Check,
  X,
  AlertCircle,
  Sparkles,
} from "lucide-react";

const PriceRangeSlider = ({
  minValue = 0,
  maxValue = 50000,
  initialMin = 1000,
  initialMax = 10000,
  onRangeChange,
  onApply,
  currency = "₹",
  showInputs = true,
  showPresets = true,
  step = 100,
}) => {
  const { isDark } = useTheme();
  const [min, setMin] = useState(initialMin);
  const [max, setMax] = useState(initialMax);
  const [minInput, setMinInput] = useState(initialMin);
  const [maxInput, setMaxInput] = useState(initialMax);

  useEffect(() => {
    setMin(initialMin);
    setMax(initialMax);
    setMinInput(initialMin);
    setMaxInput(initialMax);
  }, [initialMin, initialMax]);

  const handleMinChange = (e) => {
    const value = parseInt(e.target.value);
    if (value < max) {
      setMin(value);
      setMinInput(value);
      onRangeChange?.({ min: value, max });
    }
  };

  const handleMaxChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > min) {
      setMax(value);
      setMaxInput(value);
      onRangeChange?.({ min, max: value });
    }
  };

  const handleMinInput = (e) => {
    const value = parseInt(e.target.value) || 0;
    setMinInput(value);
  };

  const handleMaxInput = (e) => {
    const value = parseInt(e.target.value) || 0;
    setMaxInput(value);
  };

  const applyInputs = () => {
    if (minInput < maxInput) {
      setMin(minInput);
      setMax(maxInput);
      onRangeChange?.({ min: minInput, max: maxInput });
    }
  };

  const rangePresets = [
    { label: "Budget", min: 0, max: 1000, icon: "💰" },
    { label: "Economy", min: 1000, max: 3000, icon: "💳" },
    { label: "Moderate", min: 3000, max: 7000, icon: "💎" },
    { label: "Premium", min: 7000, max: 15000, icon: "👑" },
    { label: "Luxury", min: 15000, max: 50000, icon: "💫" },
  ];

  const minPos = ((min - minValue) / (maxValue - minValue)) * 100;
  const maxPos = ((max - minValue) / (maxValue - minValue)) * 100;

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-orange-500" />
          <h3 className="text-sm font-medium">Price Range</h3>
        </div>
      </div>

      {/* Range Slider */}
      <div className="p-4">
        <div className="relative h-12 mb-6">
          {/* Track */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 rounded-full -translate-y-1/2" />

          {/* Filled Track */}
          <div
            className="absolute top-1/2 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full -translate-y-1/2"
            style={{ left: `${minPos}%`, right: `${100 - maxPos}%` }}
          />

          {/* Min Handle */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer group"
            style={{ left: `${minPos}%` }}
          >
            <div className="relative">
              <div className="w-4 h-4 bg-white dark:bg-gray-800 border-2 border-orange-500 rounded-full shadow-lg group-hover:scale-125 transition-transform" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {currency}
                  {min}
                </div>
              </div>
            </div>
          </div>

          {/* Max Handle */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 cursor-pointer group"
            style={{ left: `${maxPos}%` }}
          >
            <div className="relative">
              <div className="w-4 h-4 bg-white dark:bg-gray-800 border-2 border-orange-500 rounded-full shadow-lg group-hover:scale-125 transition-transform" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {currency}
                  {max}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Range Inputs */}
        <div className="flex items-center gap-2 mb-4">
          <input
            type="range"
            min={minValue}
            max={maxValue}
            value={min}
            onChange={handleMinChange}
            className="hidden"
          />
          <input
            type="range"
            min={minValue}
            max={maxValue}
            value={max}
            onChange={handleMaxChange}
            className="hidden"
          />

          {showInputs && (
            <>
              <div className="flex-1">
                <label className="text-[10px] text-gray-500 block mb-1">
                  Min
                </label>
                <div className="relative">
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    {currency}
                  </span>
                  <input
                    type="number"
                    value={minInput}
                    onChange={handleMinInput}
                    onBlur={applyInputs}
                    className="w-full pl-6 pr-2 py-1 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex-1">
                <label className="text-[10px] text-gray-500 block mb-1">
                  Max
                </label>
                <div className="relative">
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    {currency}
                  </span>
                  <input
                    type="number"
                    value={maxInput}
                    onChange={handleMaxInput}
                    onBlur={applyInputs}
                    className="w-full pl-6 pr-2 py-1 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Range Presets */}
        {showPresets && (
          <div className="space-y-2">
            <p className="text-xs font-medium">Quick Select</p>
            <div className="flex flex-wrap gap-1">
              {rangePresets.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    setMin(preset.min);
                    setMax(preset.max);
                    setMinInput(preset.min);
                    setMaxInput(preset.max);
                    onRangeChange?.({ min: preset.min, max: preset.max });
                  }}
                  className={`px-2 py-1 rounded-full text-[10px] transition-all ${
                    min === preset.min && max === preset.max
                      ? "bg-orange-500 text-white"
                      : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  <span className="mr-1">{preset.icon}</span>
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Apply Button */}
        {onApply && (
          <button
            onClick={() => onApply({ min, max })}
            className="w-full mt-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all"
          >
            Apply Filter
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">Selected Range</span>
          <span className="font-bold text-orange-500">
            {currency}
            {min} - {currency}
            {max}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PriceRangeSlider;
