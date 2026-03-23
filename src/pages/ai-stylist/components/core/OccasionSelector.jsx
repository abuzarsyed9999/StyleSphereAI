// src/pages/ai-stylist/components/core/OccasionSelector.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  HeartHandshake,
  Flower2,
  PartyPopper,
  Heart,
  Briefcase,
  Users,
  Coffee,
  Umbrella,
  MapPin,
  Trophy,
  Gift,
  Calendar,
} from "lucide-react";

// Occasion options with Indian context
const OCCASION_OPTIONS = [
  {
    id: "wedding",
    label: "Wedding",
    icon: HeartHandshake,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "💒",
    description: "Guest, family, wedding party",
    dressCode: "Traditional/Ethnic",
    advanceDays: 30,
    popular: true,
    indianContext: ["Sangeet", "Mehendi", "Reception"],
  },
  {
    id: "festival",
    label: "Festival",
    icon: Flower2,
    color: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.1)",
    emoji: "🎪",
    description: "Diwali, Eid, Holi, Pongal",
    dressCode: "Festive/Traditional",
    advanceDays: 15,
    popular: true,
    indianContext: ["Diwali", "Eid", "Holi", "Pongal", "Navratri"],
  },
  {
    id: "party",
    label: "Party",
    icon: PartyPopper,
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    emoji: "🎉",
    description: "Night out, celebrations, clubs",
    dressCode: "Party/Cocktail",
    advanceDays: 7,
    popular: true,
  },
  {
    id: "date",
    label: "Date Night",
    icon: Heart,
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    emoji: "💑",
    description: "Romantic evening, dinner",
    dressCode: "Smart Casual",
    advanceDays: 3,
    popular: true,
  },
  {
    id: "interview",
    label: "Interview",
    icon: Briefcase,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    emoji: "💼",
    description: "Job interview, first impression",
    dressCode: "Formal/Professional",
    advanceDays: 5,
    popular: true,
  },
  {
    id: "office",
    label: "Office Meeting",
    icon: Users,
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    emoji: "🤝",
    description: "Client meeting, presentation",
    dressCode: "Business Formal",
    advanceDays: 2,
  },
  {
    id: "dinner",
    label: "Dinner",
    icon: Coffee,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "🍽️",
    description: "Restaurant, fine dining",
    dressCode: "Smart Casual",
    advanceDays: 2,
  },
  {
    id: "beach",
    label: "Beach Day",
    icon: Umbrella,
    color: "#0ea5e9",
    bgColor: "rgba(14, 165, 233, 0.1)",
    emoji: "🏖️",
    description: "Vacation, swimwear, resort",
    dressCode: "Casual/Beachwear",
    advanceDays: 5,
  },
  {
    id: "travel",
    label: "Travel",
    icon: MapPin,
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    emoji: "✈️",
    description: "Journey, road trip, airport",
    dressCode: "Comfortable Travel",
    advanceDays: 3,
  },
  {
    id: "sports",
    label: "Sports Event",
    icon: Trophy,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "⚽",
    description: "Match, game, outdoor",
    dressCode: "Casual/Sporty",
    advanceDays: 2,
  },
  {
    id: "anniversary",
    label: "Anniversary",
    icon: Gift,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "🎎",
    description: "Celebration with partner",
    dressCode: "Romantic/Formal",
    advanceDays: 14,
  },
  {
    id: "puja",
    label: "Puja/Ceremony",
    icon: Flower2,
    color: "#d97706",
    bgColor: "rgba(217, 119, 6, 0.1)",
    emoji: "🛕",
    description: "Religious ceremony",
    dressCode: "Traditional",
    advanceDays: 3,
    indianContext: ["Temple visit", "Hawan", "Puja"],
  },
];

const OccasionSelector = ({
  selectedOccasion,
  onOccasionSelect,
  multiple = false,
}) => {
  const { isDark } = useTheme();
  const [hoveredOccasion, setHoveredOccasion] = useState(null);

  const isSelected = (occasionId) => {
    if (multiple && Array.isArray(selectedOccasion)) {
      return selectedOccasion.includes(occasionId);
    }
    return selectedOccasion === occasionId;
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {OCCASION_OPTIONS.map((occasion) => {
          const Icon = occasion.icon;
          const selected = isSelected(occasion.id);
          const isHovered = hoveredOccasion === occasion.id;

          return (
            <motion.button
              key={occasion.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (multiple) {
                  const newSelection = selected
                    ? selectedOccasion.filter((id) => id !== occasion.id)
                    : [...(selectedOccasion || []), occasion.id];
                  onOccasionSelect(newSelection);
                } else {
                  onOccasionSelect(selected ? null : occasion.id);
                }
              }}
              className={`
                relative p-3 rounded-xl border-2 transition-all duration-200
                ${
                  selected
                    ? "border-purple-500 shadow-lg"
                    : isDark
                      ? "border-gray-700 hover:border-gray-600"
                      : "border-gray-200 hover:border-gray-300"
                }
              `}
              style={{
                backgroundColor: selected
                  ? occasion.bgColor
                  : isDark
                    ? "transparent"
                    : "white",
              }}
              onMouseEnter={() => setHoveredOccasion(occasion.id)}
              onMouseLeave={() => setHoveredOccasion(null)}
            >
              {/* Popular badge */}
              {occasion.popular && (
                <div className="absolute -top-2 -right-2">
                  <div className="px-1.5 py-0.5 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-[8px] rounded-full">
                    Popular
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <Icon
                    size={24}
                    style={{
                      color: selected
                        ? occasion.color
                        : isDark
                          ? "#9ca3af"
                          : "#6b7280",
                    }}
                  />
                  <span className="absolute -top-1 -right-1 text-xs">
                    {occasion.emoji}
                  </span>
                </div>

                <span
                  className={`text-xs font-medium ${
                    selected
                      ? "text-purple-500"
                      : isDark
                        ? "text-gray-300"
                        : "text-gray-700"
                  }`}
                >
                  {occasion.label}
                </span>

                {/* Dress code indicator (hidden on mobile) */}
                <span className="hidden sm:block text-[8px] text-gray-500">
                  {occasion.dressCode}
                </span>
              </div>

              {/* Tooltip */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[10px] rounded whitespace-nowrap z-10"
                >
                  {occasion.description}
                  {occasion.indianContext && (
                    <span className="block text-[8px] text-gray-300 mt-1">
                      {occasion.indianContext.join(" • ")}
                    </span>
                  )}
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default OccasionSelector;
