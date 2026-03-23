// src/pages/ai-stylist/components/common/SortDropdown.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  TrendingUp,
  Clock,
  Star,
  DollarSign,
  Heart,
  Sparkles,
  Check,
} from "lucide-react";

const SortDropdown = ({
  options = [],
  value,
  onChange,
  label = "Sort by",
  align = "left",
  size = "md",
  showIcon = true,
  className = "",
}) => {
  const { isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const defaultOptions = [
    { id: "popular", label: "Most Popular", icon: TrendingUp },
    { id: "newest", label: "Newest First", icon: Clock },
    { id: "price-low", label: "Price: Low to High", icon: DollarSign },
    { id: "price-high", label: "Price: High to Low", icon: DollarSign },
    { id: "rating", label: "Top Rated", icon: Star },
    { id: "saved", label: "Most Saved", icon: Heart },
  ];

  const sortOptions = options.length > 0 ? options : defaultOptions;
  const selectedOption =
    sortOptions.find((opt) => opt.id === value) || sortOptions[0];

  const sizeClasses = {
    sm: {
      button: "px-2 py-1 text-xs",
      icon: 14,
      dropdown: "min-w-[140px]",
    },
    md: {
      button: "px-3 py-1.5 text-sm",
      icon: 16,
      dropdown: "min-w-[160px]",
    },
    lg: {
      button: "px-4 py-2 text-base",
      icon: 18,
      dropdown: "min-w-[180px]",
    },
  };

  const SelectedIcon = selectedOption.icon;

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 rounded-lg border transition-all ${
          isDark
            ? "border-gray-700 hover:bg-gray-700"
            : "border-gray-200 hover:bg-gray-100"
        } ${sizeClasses[size].button}`}
      >
        {showIcon && (
          <ArrowUpDown
            size={sizeClasses[size].icon}
            className="text-gray-500"
          />
        )}
        <span className="text-xs sm:text-sm">
          {label}: <span className="font-medium">{selectedOption.label}</span>
        </span>
        {isOpen ? (
          <ChevronUp size={sizeClasses[size].icon} className="text-gray-500" />
        ) : (
          <ChevronDown
            size={sizeClasses[size].icon}
            className="text-gray-500"
          />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute z-10 mt-1 ${align === "right" ? "right-0" : "left-0"} ${
              sizeClasses[size].dropdown
            } bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden`}
          >
            {sortOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = value === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => {
                    onChange(option.id);
                    setIsOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-xs flex items-center gap-2 transition-all ${
                    isSelected
                      ? "bg-orange-50 dark:bg-orange-900/20 text-orange-500"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Icon
                    size={14}
                    className={isSelected ? "text-orange-500" : "text-gray-500"}
                  />
                  <span className="flex-1">{option.label}</span>
                  {isSelected && (
                    <Check size={12} className="text-orange-500" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SortDropdown;
