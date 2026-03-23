// src/pages/ai-stylist/components/wardrobe/WardrobeAnalyzer.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  PieChart,
  BarChart3,
  TrendingUp,
  Award,
  Star,
  Clock,
  Calendar,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Umbrella,
  Sun,
  Cloud,
  CloudRain,
  Sparkles,
  AlertCircle,
  CheckCircle,
  Target,
  Zap,
} from "lucide-react";

const WardrobeAnalyzer = ({
  items = [],
  onViewInsights,
  onGenerateReport,
  onShopRecommendations,
}) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState("overview"); // overview, categories, seasons, value

  // Calculate statistics
  const totalItems = items.length;
  const totalValue = items.reduce((sum, item) => sum + (item.price || 0), 0);
  const averagePrice = totalValue / totalItems || 0;
  const mostExpensive = items.reduce(
    (max, item) => (item.price > (max?.price || 0) ? item : max),
    null,
  );
  const mostWorn = items.reduce(
    (max, item) => (item.wearCount > (max?.wearCount || 0) ? item : max),
    null,
  );

  const categoryCount = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const seasonCount = items.reduce((acc, item) => {
    acc[item.season] = (acc[item.season] || 0) + 1;
    return acc;
  }, {});

  const colorCount = items.reduce((acc, item) => {
    acc[item.color] = (acc[item.color] || 0) + 1;
    return acc;
  }, {});

  const topColors = Object.entries(colorCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const tabs = [
    { id: "overview", label: "Overview", icon: PieChart },
    { id: "categories", label: "Categories", icon: BarChart3 },
    { id: "seasons", label: "Seasons", icon: Umbrella },
    { id: "value", label: "Value", icon: TrendingUp },
  ];

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-orange-500" />
            <h3 className="text-sm font-semibold">Wardrobe Analyzer</h3>
          </div>
          <button
            onClick={onGenerateReport}
            className="text-xs text-orange-500 hover:underline"
          >
            Generate Report
          </button>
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
                  : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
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
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className="text-xs text-gray-500 mb-1">Total Items</p>
                <p className="text-xl font-bold">{totalItems}</p>
              </div>
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className="text-xs text-gray-500 mb-1">Wardrobe Value</p>
                <p className="text-xl font-bold">
                  ₹{totalValue.toLocaleString("en-IN")}
                </p>
              </div>
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className="text-xs text-gray-500 mb-1">Avg. Price</p>
                <p className="text-xl font-bold">₹{averagePrice.toFixed(0)}</p>
              </div>
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className="text-xs text-gray-500 mb-1">Categories</p>
                <p className="text-xl font-bold">
                  {Object.keys(categoryCount).length}
                </p>
              </div>
            </div>

            {/* Most Worn */}
            {mostWorn && (
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className="text-xs text-gray-500 mb-2">Most Worn Item</p>
                <div className="flex items-center gap-3">
                  <img
                    src={mostWorn.image}
                    alt={mostWorn.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-medium">{mostWorn.name}</p>
                    <p className="text-[10px] text-gray-500">
                      {mostWorn.brand}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock size={10} className="text-orange-500" />
                      <span className="text-[8px]">
                        Worn {mostWorn.wearCount} times
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Most Expensive */}
            {mostExpensive && (
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className="text-xs text-gray-500 mb-2">
                  Most Expensive Item
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={mostExpensive.image}
                    alt={mostExpensive.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-medium">{mostExpensive.name}</p>
                    <p className="text-[10px] text-gray-500">
                      {mostExpensive.brand}
                    </p>
                    <p className="text-xs font-bold text-orange-500 mt-1">
                      ₹{mostExpensive.price}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Categories Tab */}
        {activeTab === "categories" && (
          <div className="space-y-3">
            {Object.entries(categoryCount).map(([category, count]) => {
              const percentage = (count / totalItems) * 100;
              return (
                <div key={category}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="capitalize">{category}</span>
                    <span>
                      {count} items ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Seasons Tab */}
        {activeTab === "seasons" && (
          <div className="space-y-3">
            {["summer", "winter", "monsoon", "festival"].map((season) => {
              const count = seasonCount[season] || 0;
              const percentage = (count / totalItems) * 100;
              return (
                <div key={season}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="capitalize flex items-center gap-1">
                      {season === "summer" && (
                        <Sun size={12} className="text-yellow-500" />
                      )}
                      {season === "winter" && (
                        <Cloud size={12} className="text-blue-500" />
                      )}
                      {season === "monsoon" && (
                        <CloudRain size={12} className="text-indigo-500" />
                      )}
                      {season === "festival" && (
                        <Sparkles size={12} className="text-orange-500" />
                      )}
                      {season}
                    </span>
                    <span>{count} items</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Value Tab */}
        {activeTab === "value" && (
          <div className="space-y-4">
            {/* Top Colors */}
            <div>
              <p className="text-xs font-medium mb-2">Top Colors</p>
              <div className="flex flex-wrap gap-2">
                {topColors.map(([color, count]) => (
                  <div
                    key={color}
                    className="flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[10px]">
                      {color} ({count})
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Investment Insights */}
            <div
              className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
            >
              <p className="text-xs font-medium mb-2">Investment Insights</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span>Cost per wear:</span>
                  <span className="font-medium">
                    ₹
                    {mostWorn
                      ? (mostWorn.price / mostWorn.wearCount).toFixed(0)
                      : 0}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>Average item age:</span>
                  <span className="font-medium">6 months</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span>ROI on clothing:</span>
                  <span className="font-medium text-green-500">Good</span>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <button
              onClick={onShopRecommendations}
              className="w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
            >
              <Target size={14} />
              Get Personalized Recommendations
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <button
          onClick={onViewInsights}
          className="w-full text-xs text-orange-500 hover:underline flex items-center justify-center gap-1"
        >
          <Zap size={12} />
          View Detailed Insights
        </button>
      </div>
    </div>
  );
};

export default WardrobeAnalyzer;
