// src/pages/ai-stylist/components/core/GenderSelector.jsx
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import { User, Users, Heart, Sparkles } from "lucide-react";

const GENDER_OPTIONS = [
  {
    id: "male",
    label: "Male",
    icon: User,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    emoji: "👨",
    description: "Men's fashion",
    categories: ["Shirts", "Trousers", "Suits", "Ethnic"],
  },
  {
    id: "female",
    label: "Female",
    icon: User,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "👩",
    description: "Women's fashion",
    categories: ["Dresses", "Sarees", "Kurtis", "Accessories"],
  },
  {
    id: "unisex",
    label: "Unisex",
    icon: Users,
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    emoji: "👥",
    description: "Gender-neutral fashion",
    categories: ["T-shirts", "Jeans", "Jackets", "Accessories"],
  },
  {
    id: "non-binary",
    label: "Non-Binary",
    icon: Heart,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "🌈",
    description: "Inclusive fashion",
    categories: ["All styles", "Custom fits"],
  },
];

const GenderSelector = ({
  selectedGender,
  onGenderSelect,
  showIcons = true,
  size = "md", // sm, md, lg
}) => {
  const { isDark } = useTheme();

  const sizeClasses = {
    sm: "p-2 text-xs",
    md: "p-3 text-sm",
    lg: "p-4 text-base",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {GENDER_OPTIONS.map((gender) => {
          const Icon = gender.icon;
          const selected = selectedGender === gender.id;

          return (
            <motion.button
              key={gender.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onGenderSelect(selected ? null : gender.id)}
              className={`
                relative rounded-xl border-2 transition-all duration-200
                ${sizeClasses[size]}
                ${
                  selected
                    ? "border-orange-500 shadow-lg"
                    : isDark
                      ? "border-gray-700 hover:border-gray-600"
                      : "border-gray-200 hover:border-gray-300"
                }
              `}
              style={{
                backgroundColor: selected
                  ? gender.bgColor
                  : isDark
                    ? "transparent"
                    : "white",
              }}
            >
              <div className="flex flex-col items-center gap-2">
                {showIcons && (
                  <div className="relative">
                    <Icon
                      size={iconSizes[size]}
                      style={{
                        color: selected
                          ? gender.color
                          : isDark
                            ? "#9ca3af"
                            : "#6b7280",
                      }}
                    />
                    <span className="absolute -top-1 -right-1 text-xs">
                      {gender.emoji}
                    </span>
                  </div>
                )}

                <span
                  className={`text-xs font-medium ${
                    selected
                      ? "text-orange-500"
                      : isDark
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  {gender.label}
                </span>

                {size !== "sm" && (
                  <span className="text-[8px] text-gray-500">
                    {gender.description}
                  </span>
                )}
              </div>

              {/* Selected indicator */}
              {selected && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected gender details */}
      {selectedGender && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg"
        >
          <p className="text-xs text-orange-700 dark:text-orange-300">
            Showing{" "}
            {GENDER_OPTIONS.find((g) => g.id === selectedGender)?.description}
          </p>
          <div className="flex flex-wrap gap-1 mt-2">
            {GENDER_OPTIONS.find(
              (g) => g.id === selectedGender,
            )?.categories.map((cat, idx) => (
              <span
                key={idx}
                className="text-[8px] px-2 py-1 bg-white dark:bg-gray-700 rounded-full"
              >
                {cat}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GenderSelector;
