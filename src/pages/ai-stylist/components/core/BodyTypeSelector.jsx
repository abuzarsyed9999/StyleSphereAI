// src/pages/ai-stylist/components/core/BodyTypeSelector.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  User,
  Users,
  Dumbbell,
  Apple,
  Cherry,
  Flower2,
  Ruler,
  Scale,
  Heart,
} from "lucide-react";

// Body types with Indian context
const BODY_TYPES = [
  {
    id: "slim",
    label: "Slim",
    icon: User,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    emoji: "📏",
    description: "Lean build, narrow frame",
    characteristics: ["Lean", "Narrow shoulders", "Slender"],
    suitableFor: ["Slim fit", "Regular fit", "Layered looks"],
    avoid: ["Oversized", "Baggy clothes"],
  },
  {
    id: "athletic",
    label: "Athletic",
    icon: Dumbbell,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "💪",
    description: "Muscular, well-proportioned",
    characteristics: ["Broad shoulders", "Defined muscles", "Toned"],
    suitableFor: ["Fitted clothes", "Athleisure", "Structured wear"],
    avoid: ["Too tight", "Too loose"],
  },
  {
    id: "average",
    label: "Average",
    icon: User,
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    emoji: "👤",
    description: "Regular build, proportionate",
    characteristics: ["Balanced proportions", "Moderate frame"],
    suitableFor: ["Most styles", "Standard fits"],
    avoid: ["Extreme cuts"],
  },
  {
    id: "curvy",
    label: "Curvy",
    icon: Apple,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "🍎",
    description: "Fuller figure, defined waist",
    characteristics: ["Full bust", "Defined waist", "Curvy hips"],
    suitableFor: ["Wrap dresses", "A-line cuts", "Stretchy fabrics"],
    avoid: ["Boxy cuts", "Stiff fabrics"],
  },
  {
    id: "plus",
    label: "Plus Size",
    icon: Users,
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    emoji: "🫂",
    description: "Generous, fuller figure",
    characteristics: ["Fuller frame", "Generous proportions"],
    suitableFor: ["Empire waist", "Vertical patterns", "Flowing fabrics"],
    avoid: ["Tight fits", "Horizontal stripes"],
  },
  {
    id: "petite",
    label: "Petite",
    icon: Flower2,
    color: "#f43f5e",
    bgColor: "rgba(244, 63, 94, 0.1)",
    emoji: "🌸",
    description: "Short height, small frame",
    characteristics: ["Short stature", "Small frame"],
    suitableFor: ["Cropped styles", "Vertical lines", "Monochrome"],
    avoid: ["Long lengths", "Overwhelming prints"],
  },
  {
    id: "tall",
    label: "Tall",
    icon: Ruler,
    color: "#14b8a6",
    bgColor: "rgba(20, 184, 166, 0.1)",
    emoji: "🦒",
    description: "Above average height",
    characteristics: ["Long limbs", "Extended torso"],
    suitableFor: ["Long lines", "Maxi dresses", "Layered looks"],
    avoid: ["Cropped lengths", "Short hemlines"],
  },
  {
    id: "pear",
    label: "Pear Shape",
    icon: Scale,
    color: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.1)",
    emoji: "🍐",
    description: "Hips wider than shoulders",
    characteristics: ["Narrow shoulders", "Wider hips", "Defined waist"],
    suitableFor: ["A-line skirts", "Boat necks", "Dark bottoms"],
    avoid: ["Tight skirts", "Pockets on hips"],
  },
  {
    id: "hourglass",
    label: "Hourglass",
    icon: Heart,
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    emoji: "⏳",
    description: "Balanced bust and hips, defined waist",
    characteristics: ["Equal bust/hips", "Narrow waist", "Curvy"],
    suitableFor: ["Fitted styles", "Wrap dresses", "Belted looks"],
    avoid: ["Boxy cuts", "Shapeless styles"],
  },
];

const BodyTypeSelector = ({
  selectedBodyType,
  onBodyTypeSelect,
  showDetails = true,
  size = "md", // sm, md, lg
}) => {
  const { isDark } = useTheme();
  const [hoveredType, setHoveredType] = useState(null);

  const sizeClasses = {
    sm: "p-2 text-xs",
    md: "p-3 text-sm",
    lg: "p-4 text-base",
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {BODY_TYPES.map((type) => {
          const Icon = type.icon;
          const selected = selectedBodyType === type.id;
          const isHovered = hoveredType === type.id;

          return (
            <motion.button
              key={type.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onBodyTypeSelect(selected ? null : type.id)}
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
                  ? type.bgColor
                  : isDark
                    ? "transparent"
                    : "white",
              }}
              onMouseEnter={() => setHoveredType(type.id)}
              onMouseLeave={() => setHoveredType(null)}
            >
              {/* Content */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <Icon
                    size={size === "sm" ? 18 : size === "md" ? 20 : 24}
                    style={{
                      color: selected
                        ? type.color
                        : isDark
                          ? "#9ca3af"
                          : "#6b7280",
                    }}
                  />
                  <span className="absolute -top-1 -right-1 text-xs">
                    {type.emoji}
                  </span>
                </div>

                <span
                  className={`text-xs font-medium ${
                    selected
                      ? "text-orange-500"
                      : isDark
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  {type.label}
                </span>

                {showDetails && size !== "sm" && (
                  <span className="text-[8px] text-gray-500">
                    {type.description}
                  </span>
                )}
              </div>

              {/* Tooltip with details */}
              {isHovered && showDetails && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-2 bg-gray-900 text-white text-[10px] rounded w-48 z-10"
                >
                  <p className="font-medium mb-1">{type.label}</p>
                  <p className="text-gray-300 mb-1">{type.description}</p>
                  <p className="text-[8px] text-gray-400 mt-1">
                    ✓ {type.suitableFor.join(" • ")}
                  </p>
                  <p className="text-[8px] text-red-400 mt-1">
                    ✗ {type.avoid.join(" • ")}
                  </p>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected type details */}
      {selectedBodyType && showDetails && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg"
        >
          <h4 className="text-xs font-medium text-orange-700 dark:text-orange-300 mb-2">
            Style Tips for{" "}
            {BODY_TYPES.find((t) => t.id === selectedBodyType)?.label} Body Type
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] font-medium text-green-600 dark:text-green-400 mb-1">
                ✓ Recommended
              </p>
              <div className="flex flex-wrap gap-1">
                {BODY_TYPES.find(
                  (t) => t.id === selectedBodyType,
                )?.suitableFor.map((tip, idx) => (
                  <span
                    key={idx}
                    className="text-[8px] px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full"
                  >
                    {tip}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-medium text-red-600 dark:text-red-400 mb-1">
                ✗ Avoid
              </p>
              <div className="flex flex-wrap gap-1">
                {BODY_TYPES.find((t) => t.id === selectedBodyType)?.avoid.map(
                  (tip, idx) => (
                    <span
                      key={idx}
                      className="text-[8px] px-2 py-1 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full"
                    >
                      {tip}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default BodyTypeSelector;
