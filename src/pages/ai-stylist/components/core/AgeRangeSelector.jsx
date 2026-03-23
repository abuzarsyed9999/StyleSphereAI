// src/pages/ai-stylist/components/core/AgeRangeSelector.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import { Baby, User, Users, Heart, Award, Crown, Sparkles } from "lucide-react";

const AGE_RANGES = [
  {
    id: "0-12",
    label: "Kids (0-12)",
    icon: Baby,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    emoji: "👶",
    description: "Children's fashion",
    styles: ["Casual", "School wear", "Party wear"],
    priceRange: "Budget friendly",
  },
  {
    id: "13-17",
    label: "Teens (13-17)",
    icon: User,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "🧑",
    description: "Teenage fashion",
    styles: ["Trendy", "Casual", "Streetwear"],
    priceRange: "Affordable",
  },
  {
    id: "18-25",
    label: "Young Adults (18-25)",
    icon: Users,
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    emoji: "🧑‍🎓",
    description: "College & young professionals",
    styles: ["Trendy", "Casual", "Party wear", "Formal"],
    priceRange: "Budget to Moderate",
  },
  {
    id: "26-35",
    label: "Adults (26-35)",
    icon: Heart,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "👨‍💼",
    description: "Working professionals",
    styles: ["Formal", "Smart casual", "Party wear"],
    priceRange: "Moderate to Premium",
  },
  {
    id: "36-50",
    label: "Middle Age (36-50)",
    icon: Award,
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    emoji: "👔",
    description: "Established professionals",
    styles: ["Formal", "Classic", "Ethnic", "Premium"],
    priceRange: "Premium",
  },
  {
    id: "51-65",
    label: "Senior (51-65)",
    icon: Crown,
    color: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.1)",
    emoji: "👴",
    description: "Experienced & elegant",
    styles: ["Classic", "Comfortable", "Ethnic"],
    priceRange: "Premium",
  },
  {
    id: "65+",
    label: "Elder (65+)",
    icon: Sparkles,
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    emoji: "👵",
    description: "Graceful aging",
    styles: ["Comfortable", "Easy wear", "Classic"],
    priceRange: "All ranges",
  },
];

const AgeRangeSelector = ({
  selectedAge,
  onAgeSelect,
  showIcons = true,
  size = "md",
}) => {
  const { isDark } = useTheme();
  const [hoveredAge, setHoveredAge] = useState(null);

  const sizeClasses = {
    sm: "p-2",
    md: "p-3",
    lg: "p-4",
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
        {AGE_RANGES.map((age) => {
          const Icon = age.icon;
          const selected = selectedAge === age.id;
          const isHovered = hoveredAge === age.id;

          return (
            <motion.button
              key={age.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onAgeSelect(selected ? null : age.id)}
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
                  ? age.bgColor
                  : isDark
                    ? "transparent"
                    : "white",
              }}
              onMouseEnter={() => setHoveredAge(age.id)}
              onMouseLeave={() => setHoveredAge(null)}
            >
              <div className="flex flex-col items-center gap-1">
                {showIcons && (
                  <div className="relative">
                    <Icon
                      size={iconSizes[size]}
                      style={{
                        color: selected
                          ? age.color
                          : isDark
                            ? "#9ca3af"
                            : "#6b7280",
                      }}
                    />
                    <span className="absolute -top-1 -right-1 text-xs">
                      {age.emoji}
                    </span>
                  </div>
                )}

                <span
                  className={`text-[10px] font-medium ${
                    selected
                      ? "text-orange-500"
                      : isDark
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  {age.label}
                </span>

                {size !== "sm" && (
                  <span className="text-[8px] text-gray-500">
                    {age.description}
                  </span>
                )}
              </div>

              {/* Tooltip */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-2 bg-gray-900 text-white text-[8px] rounded w-40 z-10"
                >
                  <p className="font-medium mb-1">{age.label}</p>
                  <p className="text-gray-300 mb-1">{age.description}</p>
                  <p className="text-gray-400">
                    Styles: {age.styles.join(", ")}
                  </p>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected age details */}
      {selectedAge && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg"
        >
          <p className="text-xs text-orange-700 dark:text-orange-300">
            {AGE_RANGES.find((a) => a.id === selectedAge)?.description}
          </p>
          <div className="flex flex-wrap gap-1 mt-2">
            {AGE_RANGES.find((a) => a.id === selectedAge)?.styles.map(
              (style, idx) => (
                <span
                  key={idx}
                  className="text-[8px] px-2 py-1 bg-white dark:bg-gray-700 rounded-full"
                >
                  {style}
                </span>
              ),
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AgeRangeSelector;
