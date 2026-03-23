// src/pages/ai-stylist/components/couple/RelationshipSelector.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  HeartHandshake,
  Users,
  PartyPopper,
  Briefcase,
  Home,
  Star,
  Sparkles,
  Calendar,
  Check,
  ChevronRight,
  Award,
  Crown,
  Gem,
} from "lucide-react";

const RelationshipSelector = ({
  selectedType,
  onSelect,
  onNext,
  showDetails = true,
}) => {
  const { isDark } = useTheme();
  const [selected, setSelected] = useState(selectedType);
  const [anniversary, setAnniversary] = useState("");
  const [stage, setStage] = useState("");

  const relationshipTypes = [
    {
      id: "dating",
      label: "Dating",
      icon: Heart,
      color: "#ef4444",
      bgColor: "rgba(239, 68, 68, 0.1)",
      emoji: "💕",
      description: "In a romantic relationship",
      suggestions: ["Date nights", "Anniversary", "Weekend getaways"],
    },
    {
      id: "engaged",
      label: "Engaged",
      icon: Gem,
      color: "#f59e0b",
      bgColor: "rgba(245, 158, 11, 0.1)",
      emoji: "💍",
      description: "Planning to get married",
      suggestions: [
        "Engagement party",
        "Wedding planning",
        "Pre-wedding shoot",
      ],
    },
    {
      id: "married",
      label: "Married",
      icon: HeartHandshake,
      color: "#8b5cf6",
      bgColor: "rgba(139, 92, 246, 0.1)",
      emoji: "💒",
      description: "Happily married",
      suggestions: ["Anniversary", "Date nights", "Family events"],
    },
    {
      id: "friends",
      label: "Friends",
      icon: Users,
      color: "#3b82f6",
      bgColor: "rgba(59, 130, 246, 0.1)",
      emoji: "👥",
      description: "Close friends",
      suggestions: ["Hangouts", "Trips", "Parties"],
    },
    {
      id: "family",
      label: "Family",
      icon: Home,
      color: "#10b981",
      bgColor: "rgba(16, 185, 129, 0.1)",
      emoji: "👪",
      description: "Family members",
      suggestions: ["Family gatherings", "Festivals", "Weddings"],
    },
    {
      id: "colleagues",
      label: "Colleagues",
      icon: Briefcase,
      color: "#64748b",
      bgColor: "rgba(100, 116, 139, 0.1)",
      emoji: "💼",
      description: "Work together",
      suggestions: ["Office parties", "Team events", "Conferences"],
    },
  ];

  const stages = {
    dating: ["Just started", "Few months", "Serious", "Living together"],
    engaged: ["Recently engaged", "Planning wedding", "Getting married soon"],
    married: ["Newlyweds", "Few years", "Long-term", "Celebrating milestone"],
  };

  const handleSelect = (type) => {
    setSelected(type);
    onSelect?.(type);
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <h3 className="text-lg font-semibold">Select Relationship</h3>
        <p className="text-sm text-gray-500">Choose your relationship type</p>
      </div>

      {/* Relationship Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {relationshipTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selected === type.id;

            return (
              <motion.button
                key={type.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(type.id)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  isSelected
                    ? "border-orange-500"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
                style={{
                  backgroundColor: isSelected ? type.bgColor : "transparent",
                }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-2">
                    <Icon size={24} style={{ color: type.color }} />
                    <span className="absolute -top-1 -right-1 text-sm">
                      {type.emoji}
                    </span>
                  </div>
                  <h4 className="text-sm font-medium mb-1">{type.label}</h4>
                  <p className="text-[10px] text-gray-500">
                    {type.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Additional Details */}
        {showDetails && selected && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 space-y-4"
          >
            {/* Anniversary Date */}
            <div>
              <label className="text-xs font-medium mb-1 block">
                {selected === "married"
                  ? "Wedding Anniversary"
                  : selected === "engaged"
                    ? "Engagement Date"
                    : selected === "dating"
                      ? "Anniversary"
                      : "Since when?"}
              </label>
              <input
                type="date"
                value={anniversary}
                onChange={(e) => setAnniversary(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
              />
            </div>

            {/* Relationship Stage */}
            {stages[selected] && (
              <div>
                <label className="text-xs font-medium mb-2 block">
                  Relationship Stage
                </label>
                <div className="flex flex-wrap gap-2">
                  {stages[selected].map((s) => (
                    <button
                      key={s}
                      onClick={() => setStage(s)}
                      className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                        stage === s
                          ? "border-orange-500 bg-orange-500 text-white"
                          : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions */}
            <div
              className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
            >
              <h4 className="text-xs font-medium mb-2 flex items-center gap-1">
                <Sparkles size={12} className="text-orange-500" />
                Perfect for
              </h4>
              <div className="flex flex-wrap gap-1">
                {relationshipTypes
                  .find((t) => t.id === selected)
                  ?.suggestions.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-1 bg-white dark:bg-gray-600 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Action Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <button
          onClick={onNext}
          disabled={!selected}
          className="w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          Continue
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default RelationshipSelector;
