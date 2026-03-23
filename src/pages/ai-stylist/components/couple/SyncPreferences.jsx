// src/pages/ai-stylist/components/couple/SyncPreferences.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  HeartHandshake,
  Sparkles,
  Shirt,
  Palette,
  Ruler,
  Calendar,
  Sun,
  Cloud,
  CloudRain,
  Check,
  X,
  ArrowRight,
  Users,
  Target,
  Award,
  Zap,
} from "lucide-react";

const SyncPreferences = ({
  preferences = {},
  onSync,
  onUpdate,
  matchScore = 85,
  onViewMatches,
}) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState("styles"); // styles, colors, sizes, occasions
  const [syncing, setSyncing] = useState(false);

  const styleOptions = [
    { id: "ethnic", label: "Ethnic", emoji: "👘" },
    { id: "western", label: "Western", emoji: "👔" },
    { id: "casual", label: "Casual", emoji: "👕" },
    { id: "formal", label: "Formal", emoji: "👔" },
    { id: "party", label: "Party", emoji: "🎉" },
    { id: "minimalist", label: "Minimalist", emoji: "⚪" },
  ];

  const colorOptions = [
    { id: "red", name: "Red", code: "#ef4444" },
    { id: "blue", name: "Blue", code: "#3b82f6" },
    { id: "green", name: "Green", code: "#10b981" },
    { id: "black", name: "Black", code: "#000000" },
    { id: "white", name: "White", code: "#ffffff" },
    { id: "purple", name: "Purple", code: "#8b5cf6" },
  ];

  const sizeOptions = [
    { id: "xs", label: "XS" },
    { id: "s", label: "S" },
    { id: "m", label: "M" },
    { id: "l", label: "L" },
    { id: "xl", label: "XL" },
    { id: "xxl", label: "XXL" },
  ];

  const occasionOptions = [
    { id: "wedding", label: "Wedding", emoji: "💒" },
    { id: "date", label: "Date Night", emoji: "💑" },
    { id: "party", label: "Party", emoji: "🎉" },
    { id: "festival", label: "Festival", emoji: "🎪" },
    { id: "casual", label: "Casual", emoji: "☕" },
    { id: "formal", label: "Formal", emoji: "👔" },
  ];

  const tabs = [
    { id: "styles", label: "Styles", icon: Shirt },
    { id: "colors", label: "Colors", icon: Palette },
    { id: "sizes", label: "Sizes", icon: Ruler },
    { id: "occasions", label: "Occasions", icon: Calendar },
  ];

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      onSync?.();
    }, 2000);
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartHandshake size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Sync Preferences</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-xs text-gray-500">Match Score</p>
              <p className="text-lg font-bold text-green-500">{matchScore}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 text-xs font-medium transition-all flex items-center justify-center gap-1 ${
                activeTab === tab.id
                  ? "text-orange-500 border-b-2 border-orange-500"
                  : "text-gray-500 hover:text-orange-500"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Styles Tab */}
        {activeTab === "styles" && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Select styles you both prefer
            </p>
            <div className="grid grid-cols-2 gap-2">
              {styleOptions.map((style) => {
                const isSelected = preferences.styles?.includes(style.id);
                return (
                  <button
                    key={style.id}
                    onClick={() => onUpdate?.("styles", style.id)}
                    className={`p-3 rounded-lg border-2 transition-all flex items-center gap-2 ${
                      isSelected
                        ? "border-orange-500 bg-orange-500/10"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <span className="text-lg">{style.emoji}</span>
                    <span className="text-sm flex-1 text-left">
                      {style.label}
                    </span>
                    {isSelected && (
                      <Check size={14} className="text-orange-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Colors Tab */}
        {activeTab === "colors" && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Choose colors you both love
            </p>
            <div className="grid grid-cols-2 gap-2">
              {colorOptions.map((color) => {
                const isSelected = preferences.colors?.includes(color.id);
                return (
                  <button
                    key={color.id}
                    onClick={() => onUpdate?.("colors", color.id)}
                    className={`p-3 rounded-lg border-2 transition-all flex items-center gap-2 ${
                      isSelected
                        ? "border-orange-500"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className="w-6 h-6 rounded-full"
                      style={{ backgroundColor: color.code }}
                    />
                    <span className="text-sm flex-1 text-left">
                      {color.name}
                    </span>
                    {isSelected && (
                      <Check size={14} className="text-orange-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sizes Tab */}
        {activeTab === "sizes" && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Set size preferences
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Partner 1 Size
                </label>
                <select className="w-full p-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg">
                  {sizeOptions.map((opt) => (
                    <option key={opt.id}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Partner 2 Size
                </label>
                <select className="w-full p-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg">
                  {sizeOptions.map((opt) => (
                    <option key={opt.id}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Occasions Tab */}
        {activeTab === "occasions" && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Select occasions you attend together
            </p>
            <div className="grid grid-cols-2 gap-2">
              {occasionOptions.map((occasion) => {
                const isSelected = preferences.occasions?.includes(occasion.id);
                return (
                  <button
                    key={occasion.id}
                    onClick={() => onUpdate?.("occasions", occasion.id)}
                    className={`p-3 rounded-lg border-2 transition-all flex items-center gap-2 ${
                      isSelected
                        ? "border-orange-500 bg-orange-500/10"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <span className="text-lg">{occasion.emoji}</span>
                    <span className="text-sm flex-1 text-left">
                      {occasion.label}
                    </span>
                    {isSelected && (
                      <Check size={14} className="text-orange-500" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Sync Button */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleSync}
          disabled={syncing}
          className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {syncing ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Syncing...
            </>
          ) : (
            <>
              <HeartHandshake size={18} />
              Sync Preferences
            </>
          )}
        </button>
      </div>

      {/* Match Suggestions */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <button
          onClick={onViewMatches}
          className="w-full text-xs text-orange-500 hover:underline flex items-center justify-center gap-1"
        >
          <Target size={12} />
          View matching outfit suggestions
          <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
};

export default SyncPreferences;
