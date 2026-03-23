// src/pages/ai-stylist/components/core/FestivalSelector.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Flower2,
  Moon,
  Star,
  Sun,
  Gift,
  Palette,
  Heart,
  Award,
  Leaf,
  Flame,
  Sparkles,
  Calendar,
} from "lucide-react";

// Indian festivals with dates and details
const INDIAN_FESTIVALS = [
  {
    id: "diwali",
    name: "Diwali",
    icon: Flower2,
    color: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.1)",
    emoji: "🪔",
    date: "2025-10-20",
    description: "Festival of Lights",
    dressCode: "Traditional/Ethnic",
    colors: ["Gold", "Red", "Orange", "Maroon"],
    region: "All India",
    days: 5,
  },
  {
    id: "eid",
    name: "Eid",
    icon: Moon,
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    emoji: "🌙",
    date: "2025-04-10",
    description: "Eid al-Fitr",
    dressCode: "Traditional/Festive",
    colors: ["Green", "Gold", "White", "Beige"],
    region: "All India",
    days: 1,
  },
  {
    id: "navratri",
    name: "Navratri",
    icon: Star,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "💃",
    date: "2025-09-22",
    description: "Nine nights of dance",
    dressCode: "Traditional/Garba",
    colors: ["Bright", "Colorful", "Mirror work"],
    region: "Gujarat, Maharashtra",
    days: 9,
  },
  {
    id: "pongal",
    name: "Pongal",
    icon: Sun,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "🌾",
    date: "2025-01-15",
    description: "Harvest Festival",
    dressCode: "Traditional",
    colors: ["Yellow", "Orange", "Green"],
    region: "Tamil Nadu",
    days: 4,
  },
  {
    id: "holi",
    name: "Holi",
    icon: Palette,
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    emoji: "🌈",
    date: "2025-03-14",
    description: "Festival of Colors",
    dressCode: "Casual/White",
    colors: ["White", "Bright colors"],
    region: "All India",
    days: 1,
  },
  {
    id: "raksha",
    name: "Raksha Bandhan",
    icon: Heart,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "🎀",
    date: "2025-08-09",
    description: "Sibling bond",
    dressCode: "Traditional",
    colors: ["Red", "Gold", "Maroon"],
    region: "All India",
    days: 1,
  },
  {
    id: "ganesh",
    name: "Ganesh Chaturthi",
    icon: Star,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "🐘",
    date: "2025-08-27",
    description: "Lord Ganesha's birthday",
    dressCode: "Traditional",
    colors: ["Red", "Orange", "Yellow"],
    region: "Maharashtra, South India",
    days: 10,
  },
  {
    id: "dussehra",
    name: "Dussehra",
    icon: Award,
    color: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.1)",
    emoji: "🏹",
    date: "2025-10-02",
    description: "Victory of good over evil",
    dressCode: "Traditional",
    colors: ["Red", "Gold", "Maroon"],
    region: "All India",
    days: 1,
  },
  {
    id: "onam",
    name: "Onam",
    icon: Leaf,
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    emoji: "🌼",
    date: "2025-09-05",
    description: "Kerala harvest festival",
    dressCode: "Traditional/Kasavu",
    colors: ["White", "Gold", "Green"],
    region: "Kerala",
    days: 10,
  },
  {
    id: "bihu",
    name: "Bihu",
    icon: Leaf,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    emoji: "🌿",
    date: "2025-04-13",
    description: "Assamese festival",
    dressCode: "Traditional",
    colors: ["Red", "White", "Green"],
    region: "Assam",
    days: 3,
  },
  {
    id: "lohri",
    name: "Lohri",
    icon: Flame,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "🔥",
    date: "2025-01-13",
    description: "Punjabi harvest festival",
    dressCode: "Traditional",
    colors: ["Bright", "Colorful"],
    region: "Punjab",
    days: 1,
  },
  {
    id: "christmas",
    name: "Christmas",
    icon: Gift,
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    emoji: "🎄",
    date: "2025-12-25",
    description: "Merry Christmas",
    dressCode: "Festive/Party",
    colors: ["Red", "Green", "White", "Gold"],
    region: "All India",
    days: 1,
  },
];

const FestivalSelector = ({
  selectedFestival,
  onFestivalSelect,
  multiple = false,
  showDates = true,
  compact = false,
}) => {
  const { isDark } = useTheme();
  const [hoveredFestival, setHoveredFestival] = useState(null);

  const isSelected = (festivalId) => {
    if (multiple && Array.isArray(selectedFestival)) {
      return selectedFestival.includes(festivalId);
    }
    return selectedFestival === festivalId;
  };

  // Get upcoming festivals
  const getUpcomingFestivals = () => {
    const today = new Date();
    return INDIAN_FESTIVALS.filter((f) => new Date(f.date) > today)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 3);
  };

  const upcoming = getUpcomingFestivals();

  if (compact) {
    return (
      <div className="space-y-2">
        {upcoming.map((festival) => {
          const Icon = festival.icon;
          return (
            <button
              key={festival.id}
              onClick={() => onFestivalSelect(festival.id)}
              className={`w-full p-2 rounded-lg border-2 transition-all flex items-center gap-3 ${
                selectedFestival === festival.id
                  ? "border-orange-500 bg-orange-500/10"
                  : isDark
                    ? "border-gray-700 hover:border-gray-600"
                    : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div
                className={`p-1.5 rounded-lg`}
                style={{ backgroundColor: festival.bgColor }}
              >
                <Icon size={14} style={{ color: festival.color }} />
              </div>
              <div className="flex-1 text-left">
                <p className="text-xs font-medium">{festival.name}</p>
                <p className="text-[8px] text-gray-500">
                  {new Date(festival.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {INDIAN_FESTIVALS.map((festival) => {
          const Icon = festival.icon;
          const selected = isSelected(festival.id);
          const isHovered = hoveredFestival === festival.id;

          return (
            <motion.button
              key={festival.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (multiple) {
                  const newSelection = selected
                    ? selectedFestival.filter((id) => id !== festival.id)
                    : [...(selectedFestival || []), festival.id];
                  onFestivalSelect(newSelection);
                } else {
                  onFestivalSelect(selected ? null : festival.id);
                }
              }}
              className={`
                relative p-3 rounded-xl border-2 transition-all duration-200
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
                  ? festival.bgColor
                  : isDark
                    ? "transparent"
                    : "white",
              }}
              onMouseEnter={() => setHoveredFestival(festival.id)}
              onMouseLeave={() => setHoveredFestival(null)}
            >
              {/* Content */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <Icon
                    size={24}
                    style={{
                      color: selected
                        ? festival.color
                        : isDark
                          ? "#9ca3af"
                          : "#6b7280",
                    }}
                  />
                  <span className="absolute -top-1 -right-1 text-xs">
                    {festival.emoji}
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
                  {festival.name}
                </span>

                {showDates && (
                  <span className="text-[8px] text-gray-500">
                    {new Date(festival.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </span>
                )}
              </div>

              {/* Tooltip */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[10px] rounded whitespace-nowrap z-10"
                >
                  <p>{festival.description}</p>
                  <p className="text-[8px] text-gray-300 mt-1">
                    {festival.region} • {festival.days} days
                  </p>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected festival details */}
      {!multiple && selectedFestival && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg"
        >
          <p className="text-xs text-orange-700 dark:text-orange-300">
            {
              INDIAN_FESTIVALS.find((f) => f.id === selectedFestival)
                ?.description
            }
          </p>
          <div className="flex flex-wrap gap-1 mt-2">
            {INDIAN_FESTIVALS.find(
              (f) => f.id === selectedFestival,
            )?.colors.map((color, idx) => (
              <span
                key={idx}
                className="text-[8px] px-2 py-0.5 bg-white dark:bg-gray-700 rounded-full"
              >
                {color}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default FestivalSelector;
