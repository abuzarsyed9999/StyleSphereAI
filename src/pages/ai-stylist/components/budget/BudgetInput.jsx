// src/pages/ai-stylist/components/budget/BudgetInput.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Wallet,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Coins,
  CreditCard,
  Crown,
  Sparkles,
  Check,
  Edit,
  Save,
  X,
  AlertCircle,
  Award,
  Target,
} from "lucide-react";

const BudgetInput = ({
  initialBudget = 5000,
  onSave,
  onCancel,
  currency = "₹",
  minBudget = 100,
  maxBudget = 100000,
  showPresets = true,
  label = "Monthly Fashion Budget",
}) => {
  const { isDark } = useTheme();
  const [budget, setBudget] = useState(initialBudget);
  const [isEditing, setIsEditing] = useState(false);
  const [tempBudget, setTempBudget] = useState(initialBudget);
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");

  const periodOptions = [
    { id: "weekly", label: "Weekly", multiplier: 4 },
    { id: "monthly", label: "Monthly", multiplier: 1 },
    { id: "yearly", label: "Yearly", multiplier: 0.0833 },
  ];

  const budgetPresets = [
    {
      id: "economy",
      label: "Economy",
      amount: 2000,
      icon: Coins,
      color: "#10b981",
      desc: "Smart saving",
    },
    {
      id: "moderate",
      label: "Moderate",
      amount: 5000,
      icon: CreditCard,
      color: "#3b82f6",
      desc: "Balanced",
    },
    {
      id: "premium",
      label: "Premium",
      amount: 10000,
      icon: Crown,
      color: "#8b5cf6",
      desc: "Quality focus",
    },
    {
      id: "luxury",
      label: "Luxury",
      amount: 25000,
      icon: Sparkles,
      color: "#ec4899",
      desc: "No limits",
    },
  ];

  const getBudgetLevel = () => {
    if (budget < 2000)
      return { level: "Economy", color: "#10b981", icon: Coins };
    if (budget < 5000)
      return { level: "Moderate", color: "#3b82f6", icon: CreditCard };
    if (budget < 10000)
      return { level: "Premium", color: "#8b5cf6", icon: Crown };
    return { level: "Luxury", color: "#ec4899", icon: Sparkles };
  };

  const handleSave = () => {
    onSave?.(budget, selectedPeriod);
    setIsEditing(false);
  };

  const budgetLevel = getBudgetLevel();
  const BudgetIcon = budgetLevel.icon;

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">{label}</h3>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <Edit size={16} />
            </button>
          ) : (
            <div className="flex gap-1">
              <button
                onClick={handleSave}
                className="p-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
              >
                <Save size={16} />
              </button>
              <button
                onClick={() => {
                  setBudget(initialBudget);
                  setIsEditing(false);
                }}
                className="p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Budget Display */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Current Budget</p>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-orange-500">
                {currency}
                {budget.toLocaleString()}
              </span>
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-full text-xs"
                style={{
                  backgroundColor: `${budgetLevel.color}20`,
                  color: budgetLevel.color,
                }}
              >
                <BudgetIcon size={12} />
                {budgetLevel.level}
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Per</p>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="text-sm font-medium bg-transparent border-none focus:outline-none"
              disabled={!isEditing}
            >
              {periodOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Budget Slider */}
        {isEditing ? (
          <div className="space-y-2">
            <input
              type="range"
              min={minBudget}
              max={maxBudget}
              step={100}
              value={budget}
              onChange={(e) => setBudget(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-[10px] text-gray-500">
              <span>
                {currency}
                {minBudget}
              </span>
              <span>
                {currency}
                {maxBudget / 4}
              </span>
              <span>
                {currency}
                {maxBudget / 2}
              </span>
              <span>
                {currency}
                {maxBudget}
              </span>
            </div>
          </div>
        ) : (
          <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(budget / maxBudget) * 100}%` }}
              className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
            />
          </div>
        )}

        {/* Quick Presets */}
        {isEditing && showPresets && (
          <div className="mt-4">
            <p className="text-xs font-medium mb-2">Quick Select</p>
            <div className="grid grid-cols-2 gap-2">
              {budgetPresets.map((preset) => {
                const Icon = preset.icon;
                const isSelected = budget === preset.amount;
                return (
                  <button
                    key={preset.id}
                    onClick={() => setBudget(preset.amount)}
                    className={`p-2 rounded-lg border-2 transition-all ${
                      isSelected
                        ? "border-orange-500 bg-orange-500/10"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon size={14} style={{ color: preset.color }} />
                      <span className="text-xs font-medium">
                        {preset.label}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500">{preset.desc}</p>
                    <p className="text-xs font-bold text-orange-500 mt-1">
                      {currency}
                      {preset.amount}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Daily Budget Breakdown */}
        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <h4 className="text-xs font-medium mb-2 flex items-center gap-1">
            <Target size={12} className="text-orange-500" />
            Daily Budget Breakdown
          </h4>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[10px] text-gray-500">Daily</p>
              <p className="text-sm font-bold">{(budget / 30).toFixed(0)}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-500">Weekly</p>
              <p className="text-sm font-bold">{(budget / 4).toFixed(0)}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-500">Per Item</p>
              <p className="text-sm font-bold">{(budget / 10).toFixed(0)}</p>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-3 flex items-start gap-2 text-xs text-blue-600 dark:text-blue-400">
          <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
          <p>
            {budget < 2000 &&
              "Start with essential items. Focus on versatile pieces."}
            {budget >= 2000 &&
              budget < 5000 &&
              "Great for building a capsule wardrobe."}
            {budget >= 5000 &&
              budget < 10000 &&
              "You can invest in quality basics and some trendy pieces."}
            {budget >= 10000 &&
              "Perfect for curating a premium wardrobe with designer touches."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BudgetInput;
