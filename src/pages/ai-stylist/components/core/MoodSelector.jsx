// src/pages/ai-stylist/components/core/MoodSelector.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  Zap,
  Coffee,
  Flame,
  Briefcase,
  Palette,
  Moon,
  PartyPopper,
  Feather,
  Minus,
  Clock,
  Sparkles,
} from "lucide-react";

// Mood options with Indian context
const MOOD_OPTIONS = [
  {
    id: "romantic",
    label: "Romantic",
    icon: Heart,
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    emoji: "🌹",
    description: "Soft, dreamy, affectionate",
    suitableFor: ["date", "anniversary", "wedding"],
  },
  {
    id: "confident",
    label: "Confident",
    icon: Zap,
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    emoji: "🦁",
    description: "Bold, powerful, in charge",
    suitableFor: ["interview", "meeting", "party"],
  },
  {
    id: "relaxed",
    label: "Relaxed",
    icon: Coffee,
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    emoji: "😌",
    description: "Comfortable, casual, chill",
    suitableFor: ["weekend", "vacation", "casual"],
  },
  {
    id: "energetic",
    label: "Energetic",
    icon: Flame,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "⚡",
    description: "Active, vibrant, dynamic",
    suitableFor: ["sports", "workout", "party"],
  },
  {
    id: "professional",
    label: "Professional",
    icon: Briefcase,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    emoji: "👔",
    description: "Polished, competent, trustworthy",
    suitableFor: ["office", "interview", "meeting"],
  },
  {
    id: "creative",
    label: "Creative",
    icon: Palette,
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    emoji: "🎨",
    description: "Artistic, unique, expressive",
    suitableFor: ["art event", "casual", "party"],
  },
  {
    id: "mysterious",
    label: "Mysterious",
    icon: Moon,
    color: "#6366f1",
    bgColor: "rgba(99, 102, 241, 0.1)",
    emoji: "🌙",
    description: "Enigmatic, intriguing, dark",
    suitableFor: ["night out", "date", "party"],
  },
  {
    id: "playful",
    label: "Playful",
    icon: PartyPopper,
    color: "#f43f5e",
    bgColor: "rgba(244, 63, 94, 0.1)",
    emoji: "🎭",
    description: "Fun, quirky, lighthearted",
    suitableFor: ["festival", "party", "casual"],
  },
  {
    id: "bohemian",
    label: "Bohemian",
    icon: Feather,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    emoji: "🌺",
    description: "Free-spirited, artistic",
    suitableFor: ["festival", "vacation", "casual"],
  },
  {
    id: "minimalist",
    label: "Minimalist",
    icon: Minus,
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    emoji: "⚪",
    description: "Simple, clean, elegant",
    suitableFor: ["office", "formal", "casual"],
  },
  {
    id: "vintage",
    label: "Vintage",
    icon: Clock,
    color: "#b45309",
    bgColor: "rgba(180, 83, 9, 0.1)",
    emoji: "📻",
    description: "Classic, retro, timeless",
    suitableFor: ["theme party", "wedding", "casual"],
  },
  {
    id: "futuristic",
    label: "Futuristic",
    icon: Sparkles,
    color: "#a855f7",
    bgColor: "rgba(168, 85, 247, 0.1)",
    emoji: "🤖",
    description: "Modern, edgy, avant-garde",
    suitableFor: ["party", "event", "night out"],
  },
];

const MoodSelector = ({
  selectedMood,
  onMoodSelect,
  multiple = false,
  showLabels = true,
}) => {
  const { isDark } = useTheme();
  const [hoveredMood, setHoveredMood] = useState(null);

  const isSelected = (moodId) => {
    if (multiple && Array.isArray(selectedMood)) {
      return selectedMood.includes(moodId);
    }
    return selectedMood === moodId;
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {MOOD_OPTIONS.map((mood) => {
          const Icon = mood.icon;
          const selected = isSelected(mood.id);
          const isHovered = hoveredMood === mood.id;

          return (
            <motion.button
              key={mood.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (multiple) {
                  const newSelection = selected
                    ? selectedMood.filter((id) => id !== mood.id)
                    : [...(selectedMood || []), mood.id];
                  onMoodSelect(newSelection);
                } else {
                  onMoodSelect(selected ? null : mood.id);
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
                ${isHovered ? "transform scale-[1.02]" : ""}
              `}
              style={{
                backgroundColor: selected
                  ? mood.bgColor
                  : isDark
                    ? "transparent"
                    : "white",
              }}
              onMouseEnter={() => setHoveredMood(mood.id)}
              onMouseLeave={() => setHoveredMood(null)}
            >
              {/* Selected indicator */}
              {selected && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              )}

              {/* Icon and Emoji */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <Icon
                    size={24}
                    style={{
                      color: selected
                        ? mood.color
                        : isDark
                          ? "#9ca3af"
                          : "#6b7280",
                    }}
                    className="transition-colors duration-200"
                  />
                  <span className="absolute -top-1 -right-1 text-xs">
                    {mood.emoji}
                  </span>
                </div>

                {/* Label */}
                {showLabels && (
                  <span
                    className={`text-xs font-medium ${
                      selected
                        ? "text-orange-500"
                        : isDark
                          ? "text-gray-300"
                          : "text-gray-700"
                    }`}
                  >
                    {mood.label}
                  </span>
                )}
              </div>

              {/* Tooltip on hover */}
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[10px] rounded whitespace-nowrap z-10"
                >
                  {mood.description}
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected mood description */}
      {!multiple && selectedMood && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg"
        >
          <p className="text-xs text-orange-700 dark:text-orange-300">
            {MOOD_OPTIONS.find((m) => m.id === selectedMood)?.description}
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default MoodSelector;
