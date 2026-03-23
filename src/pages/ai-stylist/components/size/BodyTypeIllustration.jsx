// src/pages/ai-stylist/components/size/BodyTypeIllustration.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  User,
  Heart,
  Apple,
  Cherry,
  Ruler,
  Scale,
  Dumbbell,
  Flower2,
  Info,
  Check,
  ChevronRight,
} from "lucide-react";

const BodyTypeIllustration = ({ selectedType, onSelect, showTips = true }) => {
  const { isDark } = useTheme();
  const [hoveredType, setHoveredType] = useState(null);

  const bodyTypes = [
    {
      id: "hourglass",
      name: "Hourglass",
      icon: Heart,
      color: "#ec4899",
      emoji: "⏳",
      description: "Balanced bust and hips with defined waist",
      characteristics: ["Defined waist", "Curvy", "Proportional"],
      styles: ["Fitted dresses", "Wrap tops", "Belted styles"],
      avoid: ["Boxy cuts", "Shapeless styles"],
    },
    {
      id: "pear",
      name: "Pear",
      icon: Apple,
      color: "#f97316",
      emoji: "🍐",
      description: "Hips wider than shoulders",
      characteristics: ["Narrow shoulders", "Wider hips", "Defined waist"],
      styles: ["A-line skirts", "Boat necks", "Dark bottoms"],
      avoid: ["Tight skirts", "Pockets on hips"],
    },
    {
      id: "apple",
      name: "Apple",
      icon: Apple,
      color: "#ef4444",
      emoji: "🍎",
      description: "Carries weight around midsection",
      characteristics: ["Fuller midsection", "Slender legs", "Rounder shape"],
      styles: ["Empire waist", "V-necks", "Flowing fabrics"],
      avoid: ["Tight waists", "Clingy fabrics"],
    },
    {
      id: "rectangle",
      name: "Rectangle",
      icon: Scale,
      color: "#3b82f6",
      emoji: "📏",
      description: "Balanced shoulders and hips, little waist definition",
      characteristics: ["Athletic", "Straight lines", "Balanced"],
      styles: ["Peplum tops", "Belted styles", "Layered looks"],
      avoid: ["Boxy cuts", "Straight silhouettes"],
    },
    {
      id: "inverted",
      name: "Inverted Triangle",
      icon: Dumbbell,
      color: "#8b5cf6",
      emoji: "🔻",
      description: "Shoulders wider than hips",
      characteristics: ["Broad shoulders", "Narrow hips", "Athletic build"],
      styles: ["A-line skirts", "Wide-leg pants", "V-necks"],
      avoid: ["Shoulder pads", "Tight tops"],
    },
    {
      id: "petite",
      name: "Petite",
      icon: Flower2,
      color: "#14b8a6",
      emoji: "🌸",
      description: "Short height, small frame",
      characteristics: ["Under 5'4\"", "Small frame", "Proportionate"],
      styles: ["Cropped styles", "Vertical lines", "Monochrome"],
      avoid: ["Long lengths", "Overwhelming prints"],
    },
  ];

  const getIllustration = (type) => {
    // Simple SVG illustrations for each body type
    const illustrations = {
      hourglass: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <ellipse
            cx="50"
            cy="40"
            rx="20"
            ry="25"
            fill="#f97316"
            opacity="0.8"
          />
          <rect
            x="40"
            y="40"
            width="20"
            height="40"
            fill="#f97316"
            opacity="0.8"
          />
          <ellipse
            cx="50"
            cy="80"
            rx="20"
            ry="25"
            fill="#f97316"
            opacity="0.8"
          />
        </svg>
      ),
      pear: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <ellipse
            cx="50"
            cy="30"
            rx="15"
            ry="20"
            fill="#f97316"
            opacity="0.8"
          />
          <ellipse
            cx="50"
            cy="70"
            rx="25"
            ry="35"
            fill="#f97316"
            opacity="0.8"
          />
        </svg>
      ),
      apple: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <ellipse
            cx="50"
            cy="30"
            rx="18"
            ry="20"
            fill="#f97316"
            opacity="0.8"
          />
          <ellipse
            cx="50"
            cy="60"
            rx="25"
            ry="30"
            fill="#f97316"
            opacity="0.8"
          />
          <rect
            x="45"
            y="70"
            width="10"
            height="20"
            fill="#f97316"
            opacity="0.8"
          />
        </svg>
      ),
      rectangle: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <rect
            x="30"
            y="20"
            width="40"
            height="80"
            rx="5"
            fill="#f97316"
            opacity="0.8"
          />
        </svg>
      ),
      inverted: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <ellipse
            cx="50"
            cy="30"
            rx="25"
            ry="20"
            fill="#f97316"
            opacity="0.8"
          />
          <rect
            x="40"
            y="40"
            width="20"
            height="50"
            fill="#f97316"
            opacity="0.8"
          />
        </svg>
      ),
      petite: (
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <ellipse
            cx="50"
            cy="30"
            rx="15"
            ry="18"
            fill="#f97316"
            opacity="0.8"
          />
          <rect
            x="45"
            y="40"
            width="10"
            height="40"
            fill="#f97316"
            opacity="0.8"
          />
          <ellipse
            cx="50"
            cy="85"
            rx="10"
            ry="15"
            fill="#f97316"
            opacity="0.8"
          />
        </svg>
      ),
    };
    return illustrations[type] || illustrations.hourglass;
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <User size={18} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Body Type Guide</h3>
        </div>
      </div>

      {/* Body Types Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {bodyTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedType === type.id;
            const isHovered = hoveredType === type.id;

            return (
              <motion.button
                key={type.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => onSelect?.(type.id)}
                onHoverStart={() => setHoveredType(type.id)}
                onHoverEnd={() => setHoveredType(null)}
                className={`relative p-3 rounded-lg border-2 transition-all ${
                  isSelected
                    ? "border-orange-500 bg-orange-500/10"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
              >
                {/* Illustration */}
                <div className="h-20 mb-2">{getIllustration(type.id)}</div>

                {/* Info */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Icon size={14} style={{ color: type.color }} />
                    <span className="text-sm font-medium">{type.name}</span>
                    <span className="text-lg">{type.emoji}</span>
                  </div>
                  <p className="text-[10px] text-gray-500">
                    {type.description}
                  </p>
                </div>

                {/* Hover Tooltip */}
                {isHovered && showTips && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-900 text-white text-[10px] rounded-lg z-10"
                  >
                    <p className="font-medium mb-1">Style Tips:</p>
                    <p className="text-gray-300">✓ {type.styles[0]}</p>
                    <p className="text-gray-300">✓ {type.styles[1]}</p>
                    <p className="text-red-400 mt-1">✗ {type.avoid[0]}</p>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Selected Type Details */}
        {selectedType && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg"
          >
            <h4 className="text-xs font-medium mb-2 flex items-center gap-1">
              <Check size={12} className="text-orange-500" />
              Style Recommendations
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              {bodyTypes.find((t) => t.id === selectedType)?.description}
            </p>
            <div className="space-y-1">
              <p className="text-[10px]">
                <span className="font-medium">Best styles:</span>{" "}
                {bodyTypes
                  .find((t) => t.id === selectedType)
                  ?.styles.join(" • ")}
              </p>
              <p className="text-[10px] text-red-500">
                <span className="font-medium">Avoid:</span>{" "}
                {bodyTypes
                  .find((t) => t.id === selectedType)
                  ?.avoid.join(" • ")}
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <button className="w-full text-xs text-orange-500 hover:underline flex items-center justify-center gap-1">
          View Detailed Body Type Guide
          <ChevronRight size={12} />
        </button>
      </div>
    </div>
  );
};

export default BodyTypeIllustration;
