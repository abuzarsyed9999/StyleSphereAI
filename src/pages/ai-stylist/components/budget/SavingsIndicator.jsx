// src/pages/ai-stylist/components/budget/SavingsIndicator.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  PiggyBank,
  TrendingUp,
  TrendingDown,
  Award,
  Target,
  Sparkles,
  Gift,
  Clock,
  Calendar,
  ChevronDown,
  ChevronUp,
  Check,
  X,
  AlertCircle,
  Star,
  Crown,
} from "lucide-react";

const SavingsIndicator = ({
  totalSaved = 2500,
  monthlyTarget = 5000,
  yearlyTarget = 60000,
  savingsRate = 15,
  streak = 7,
  milestones = [],
  onViewDetails,
  size = "md",
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState(false);

  const monthlyProgress = (totalSaved / monthlyTarget) * 100;
  const yearlyProgress = (totalSaved / yearlyTarget) * 100;

  const savingsMilestones =
    milestones.length > 0
      ? milestones
      : [
          {
            id: 1,
            amount: 1000,
            achieved: true,
            date: "2024-01-15",
            icon: "🎯",
          },
          {
            id: 2,
            amount: 2500,
            achieved: true,
            date: "2024-02-01",
            icon: "💰",
          },
          { id: 3, amount: 5000, achieved: false, remaining: 2500, icon: "💎" },
          {
            id: 4,
            amount: 10000,
            achieved: false,
            remaining: 7500,
            icon: "👑",
          },
        ];

  const getSavingsLevel = () => {
    if (totalSaved < 1000)
      return { level: "Starter", color: "#94a3b8", icon: PiggyBank };
    if (totalSaved < 5000)
      return { level: "Saver", color: "#3b82f6", icon: TrendingUp };
    if (totalSaved < 10000)
      return { level: "Pro Saver", color: "#8b5cf6", icon: Award };
    return { level: "Savings Master", color: "#ec4899", icon: Crown };
  };

  const level = getSavingsLevel();
  const LevelIcon = level.icon;

  const sizeClasses = {
    sm: {
      container: "p-3",
      title: "text-sm",
      amount: "text-lg",
    },
    md: {
      container: "p-4",
      title: "text-base",
      amount: "text-xl",
    },
    lg: {
      container: "p-5",
      title: "text-lg",
      amount: "text-2xl",
    },
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div
        className={`${sizeClasses[size].container} border-b border-gray-200 dark:border-gray-700`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PiggyBank size={18} className="text-orange-500" />
            <h3 className={`${sizeClasses[size].title} font-semibold`}>
              Your Savings
            </h3>
          </div>
          <div
            className="px-2 py-1 rounded-full text-xs flex items-center gap-1"
            style={{ backgroundColor: `${level.color}20`, color: level.color }}
          >
            <LevelIcon size={12} />
            {level.level}
          </div>
        </div>
      </div>

      {/* Main Stats */}
      <div className={`${sizeClasses[size].container}`}>
        <div className="text-center mb-4">
          <p className="text-xs text-gray-500 mb-1">Total Saved</p>
          <p
            className={`${sizeClasses[size].amount} font-bold text-orange-500`}
          >
            ₹{totalSaved.toLocaleString()}
          </p>
          <p className="text-xs text-green-500 mt-1">
            +{savingsRate}% vs last month
          </p>
        </div>

        {/* Progress Bars */}
        <div className="space-y-3 mb-4">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-gray-500">Monthly Goal</span>
              <span className="font-medium">
                ₹{totalSaved} / ₹{monthlyTarget}
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${monthlyProgress}%` }}
                className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-gray-500">Yearly Goal</span>
              <span className="font-medium">{Math.round(yearlyProgress)}%</span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${yearlyProgress}%` }}
                className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Streak & Rate */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div
            className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp size={14} className="text-green-500" />
              <span className="text-xs font-bold">{savingsRate}%</span>
            </div>
            <p className="text-[10px] text-gray-500">Savings Rate</p>
          </div>
          <div
            className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock size={14} className="text-orange-500" />
              <span className="text-xs font-bold">{streak} days</span>
            </div>
            <p className="text-[10px] text-gray-500">Streak</p>
          </div>
        </div>

        {/* Milestones */}
        <div className="space-y-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between text-xs text-gray-500 hover:text-orange-500"
          >
            <span>Savings Milestones</span>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="space-y-2"
            >
              {savingsMilestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className={`flex items-center gap-2 p-2 rounded-lg ${
                    milestone.achieved
                      ? "bg-green-50 dark:bg-green-900/20"
                      : "bg-gray-50 dark:bg-gray-700/50"
                  }`}
                >
                  <span className="text-lg">{milestone.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium">
                        ₹{milestone.amount.toLocaleString()}
                      </span>
                      {milestone.achieved ? (
                        <span className="text-[10px] text-green-500 flex items-center gap-1">
                          <Check size={10} />
                          Achieved
                        </span>
                      ) : (
                        <span className="text-[10px] text-gray-500">
                          ₹{milestone.remaining} to go
                        </span>
                      )}
                    </div>
                    {!milestone.achieved && (
                      <div className="mt-1 h-1 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-orange-500 rounded-full"
                          style={{
                            width: `${((totalSaved - (milestone.amount - milestone.remaining)) / milestone.amount) * 100}%`,
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-4 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-start gap-2">
            <Sparkles size={14} className="text-blue-500 mt-0.5" />
            <p className="text-[10px] text-blue-600 dark:text-blue-400">
              Great job! You're {monthlyProgress >= 50 ? "ahead" : "on track"}{" "}
              of your savings goal.
              {monthlyProgress >= 75 &&
                " Just a little more to reach your monthly target!"}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className={`${sizeClasses[size].container} border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50`}
      >
        <button
          onClick={onViewDetails}
          className="w-full text-xs text-orange-500 hover:underline flex items-center justify-center gap-1"
        >
          View Detailed Savings Report
          <TrendingUp size={12} />
        </button>
      </div>
    </div>
  );
};

export default SavingsIndicator;
