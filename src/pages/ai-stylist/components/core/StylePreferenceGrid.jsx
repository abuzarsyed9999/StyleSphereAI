// src/pages/ai-stylist/components/core/StylePreferenceGrid.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Flower2,
  Shirt,
  Layers,
  Award,
  Sparkles,
  Feather,
  Minus,
  Zap,
  Briefcase,
  Coffee,
  PartyPopper,
  Crown,
  Heart,
  Palette,
  Clock,
  Moon,
  Sun,
  Cloud,
  Leaf,
} from "lucide-react";

// Style categories with Indian context
const STYLE_CATEGORIES = [
  {
    id: "ethnic",
    name: "Ethnic",
    icon: Flower2,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "👘",
    description: "Kurta, Saree, Lehenga",
    keywords: ["Traditional", "Indian", "Festive"],
    occasions: ["Festival", "Wedding", "Puja"],
  },
  {
    id: "western",
    name: "Western",
    icon: Shirt,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    emoji: "👔",
    description: "Shirts, Jeans, Dresses",
    keywords: ["Modern", "Casual", "Office"],
    occasions: ["Casual", "Office", "Party"],
  },
  {
    id: "indo-western",
    name: "Indo-Western",
    icon: Layers,
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    emoji: "🤵",
    description: "Fusion wear",
    keywords: ["Fusion", "Contemporary", "Unique"],
    occasions: ["Cocktail", "Party", "Wedding"],
  },
  {
    id: "traditional",
    name: "Traditional",
    icon: Award,
    color: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.1)",
    emoji: "🎎",
    description: "Classic Indian",
    keywords: ["Classic", "Heritage", "Timeless"],
    occasions: ["Wedding", "Festival", "Ceremony"],
  },
  {
    id: "modern",
    name: "Modern",
    icon: Sparkles,
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    emoji: "🆕",
    description: "Contemporary",
    keywords: ["Trendy", "Current", "Fresh"],
    occasions: ["Casual", "Party", "Date"],
  },
  {
    id: "bohemian",
    name: "Bohemian",
    icon: Feather,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "🌺",
    description: "Free-spirited",
    keywords: ["Boho", "Artistic", "Relaxed"],
    occasions: ["Vacation", "Festival", "Casual"],
  },
  {
    id: "minimalist",
    name: "Minimalist",
    icon: Minus,
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    emoji: "⚪",
    description: "Simple, clean",
    keywords: ["Clean", "Simple", "Elegant"],
    occasions: ["Office", "Casual", "Formal"],
  },
  {
    id: "streetwear",
    name: "Streetwear",
    icon: Zap,
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    emoji: "🛹",
    description: "Urban, cool",
    keywords: ["Urban", "Cool", "Edgy"],
    occasions: ["Casual", "Party", "Weekend"],
  },
  {
    id: "formal",
    name: "Formal",
    icon: Briefcase,
    color: "#475569",
    bgColor: "rgba(71, 85, 105, 0.1)",
    emoji: "👔",
    description: "Business, office",
    keywords: ["Professional", "Sharp", "Elegant"],
    occasions: ["Office", "Meeting", "Interview"],
  },
  {
    id: "casual",
    name: "Casual",
    icon: Coffee,
    color: "#14b8a6",
    bgColor: "rgba(20, 184, 166, 0.1)",
    emoji: "👕",
    description: "Everyday",
    keywords: ["Comfortable", "Easy", "Relaxed"],
    occasions: ["Everyday", "Weekend", "Travel"],
  },
  {
    id: "party",
    name: "Party",
    icon: PartyPopper,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "🎉",
    description: "Night out",
    keywords: ["Glamorous", "Fun", "Bold"],
    occasions: ["Party", "Club", "Celebration"],
  },
  {
    id: "bridal",
    name: "Bridal",
    icon: Crown,
    color: "#f43f5e",
    bgColor: "rgba(244, 63, 94, 0.1)",
    emoji: "👰",
    description: "Wedding",
    keywords: ["Royal", "Elegant", "Luxurious"],
    occasions: ["Wedding", "Engagement", "Reception"],
  },
  {
    id: "romantic",
    name: "Romantic",
    icon: Heart,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "💕",
    description: "Soft, dreamy",
    keywords: ["Soft", "Dreamy", "Feminine"],
    occasions: ["Date", "Anniversary", "Valentine"],
  },
  {
    id: "creative",
    name: "Creative",
    icon: Palette,
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    emoji: "🎨",
    description: "Artistic, unique",
    keywords: ["Artistic", "Unique", "Expressive"],
    occasions: ["Art event", "Casual", "Party"],
  },
  {
    id: "vintage",
    name: "Vintage",
    icon: Clock,
    color: "#b45309",
    bgColor: "rgba(180, 83, 9, 0.1)",
    emoji: "📻",
    description: "Retro, classic",
    keywords: ["Retro", "Classic", "Old school"],
    occasions: ["Theme party", "Casual", "Date"],
  },
  {
    id: "sportswear",
    name: "Sportswear",
    icon: Sun,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "⚽",
    description: "Activewear",
    keywords: ["Active", "Comfortable", "Functional"],
    occasions: ["Gym", "Sports", "Outdoor"],
  },
];

const StylePreferenceGrid = ({
  selectedStyles,
  onStyleSelect,
  multiple = true,
  showLabels = true,
  size = "md",
  maxSelections = null,
}) => {
  const { isDark } = useTheme();
  const [hoveredStyle, setHoveredStyle] = useState(null);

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

  const isSelected = (styleId) => {
    if (multiple && Array.isArray(selectedStyles)) {
      return selectedStyles.includes(styleId);
    }
    return selectedStyles === styleId;
  };

  const handleSelect = (styleId) => {
    if (multiple) {
      const current = selectedStyles || [];
      if (current.includes(styleId)) {
        onStyleSelect(current.filter((id) => id !== styleId));
      } else {
        if (maxSelections && current.length >= maxSelections) {
          // Show warning or just ignore
          return;
        }
        onStyleSelect([...current, styleId]);
      }
    } else {
      onStyleSelect(isSelected(styleId) ? null : styleId);
    }
  };

  return (
    <div className="w-full">
      {/* Selection count indicator */}
      {multiple && maxSelections && (
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Selected: {selectedStyles?.length || 0}/{maxSelections}
          </span>
          <div className="h-1 flex-1 mx-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-orange-500 transition-all"
              style={{
                width: `${((selectedStyles?.length || 0) / maxSelections) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {STYLE_CATEGORIES.map((style) => {
          const Icon = style.icon;
          const selected = isSelected(style.id);
          const isHovered = hoveredStyle === style.id;

          return (
            <motion.button
              key={style.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(style.id)}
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
                ${
                  maxSelections &&
                  selectedStyles?.length >= maxSelections &&
                  !selected
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }
              `}
              style={{
                backgroundColor: selected
                  ? style.bgColor
                  : isDark
                    ? "transparent"
                    : "white",
              }}
              disabled={
                maxSelections &&
                selectedStyles?.length >= maxSelections &&
                !selected
              }
              onMouseEnter={() => setHoveredStyle(style.id)}
              onMouseLeave={() => setHoveredStyle(null)}
            >
              <div className="flex flex-col items-center gap-1">
                <div className="relative">
                  <Icon
                    size={iconSizes[size]}
                    style={{
                      color: selected
                        ? style.color
                        : isDark
                          ? "#9ca3af"
                          : "#6b7280",
                    }}
                  />
                  <span className="absolute -top-1 -right-1 text-xs">
                    {style.emoji}
                  </span>
                </div>

                {showLabels && (
                  <span
                    className={`text-[10px] font-medium ${
                      selected
                        ? "text-orange-500"
                        : isDark
                          ? "text-gray-300"
                          : "text-gray-700"
                    }`}
                  >
                    {style.name}
                  </span>
                )}

                {size !== "sm" && (
                  <span className="text-[8px] text-gray-500">
                    {style.description}
                  </span>
                )}
              </div>

              {/* Selected indicator */}
              {selected && (
                <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              )}

              {/* Tooltip */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-2 bg-gray-900 text-white text-[8px] rounded w-40 z-10"
                >
                  <p className="font-medium mb-1">{style.name}</p>
                  <p className="text-gray-300 mb-1">{style.description}</p>
                  <p className="text-gray-400">
                    Keywords: {style.keywords.join(", ")}
                  </p>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected styles summary */}
      {multiple && selectedStyles?.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg"
        >
          <p className="text-xs font-medium text-orange-700 dark:text-orange-300 mb-2">
            Your Style Profile
          </p>
          <div className="flex flex-wrap gap-1">
            {selectedStyles.map((styleId) => {
              const style = STYLE_CATEGORIES.find((s) => s.id === styleId);
              return (
                <span
                  key={styleId}
                  className="text-[8px] px-2 py-1 bg-white dark:bg-gray-700 rounded-full flex items-center gap-1"
                >
                  <span>{style?.emoji}</span>
                  {style?.name}
                </span>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default StylePreferenceGrid;
