// src/pages/ai-stylist/components/size/SizeComparison.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  GitCompare,
  Shirt,
  Footprints,
  Watch,
  Gem,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  AlertCircle,
  Info,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const SizeComparison = ({
  brand1 = "H&M",
  brand2 = "Zara",
  category = "shirts",
  measurement = "chest",
  userSize = "M",
  onSelect,
}) => {
  const { isDark } = useTheme();
  const [selectedBrand, setSelectedBrand] = useState(null);

  // ✅ FIXED: All brand keys with special characters are now quoted strings
  const sizeData = {
    shirts: {
      "H&M": { XS: 88, S: 92, M: 96, L: 100, XL: 104 },
      Zara: { XS: 86, S: 90, M: 94, L: 98, XL: 102 },
      "Levi's": { XS: 87, S: 91, M: 95, L: 99, XL: 103 },
      "Louis Philippe": { XS: 89, S: 93, M: 97, L: 101, XL: 105 },
    },
    jeans: {
      "Levi's": { 28: 71, 30: 76, 32: 81, 34: 86, 36: 91 },
      "H&M": { 28: 70, 30: 75, 32: 80, 34: 85, 36: 90 },
      Zara: { 28: 72, 30: 77, 32: 82, 34: 87, 36: 92 },
    },
  };

  const brands = [
    { id: "hm", name: "H&M", color: "#e11d48" },
    { id: "zara", name: "Zara", color: "#000000" },
    { id: "levis", name: "Levi's", color: "#2563eb" },
    { id: "lp", name: "Louis Philippe", color: "#7e22ce" },
    { id: "arrow", name: "Arrow", color: "#b45309" },
    { id: "united", name: "United Colors", color: "#059669" },
  ];

  const getComparison = (brand) => {
    const data = sizeData[category]?.[brand] || sizeData.shirts[brand];
    if (!data || !userSize) return { diff: 0, advice: "Unknown" };

    const userValue = data[userSize];
    const hmValue = data["H&M"]; // ✅ FIXED: quoted string
    const diff = userValue - hmValue;

    if (diff > 2) return { diff, advice: "Size down", color: "#f97316" };
    if (diff < -2) return { diff, advice: "Size up", color: "#3b82f6" };
    return { diff, advice: "True to size", color: "#10b981" };
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <GitCompare size={18} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Size Comparison</h3>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Compare sizes across brands
        </p>
      </div>

      {/* Your Size Display */}
      <div className="p-4 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Your Size in {brand1}</p>
            <p className="text-2xl font-bold text-orange-500">{userSize}</p>
          </div>
          <ArrowRight size={20} className="text-gray-400" />
          <div>
            <p className="text-xs text-gray-500">Equivalent in {brand2}</p>
            <p className="text-2xl font-bold text-blue-500">
              {sizeData[category]?.[brand2]
                ? Object.keys(sizeData[category][brand2]).find(
                    (key) =>
                      Math.abs(
                        sizeData[category][brand2][key] -
                          sizeData[category][brand1][userSize],
                      ) < 2,
                  )
                : "M"}
            </p>
          </div>
        </div>
      </div>

      {/* Brand Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {brands.map((brand) => {
            const comparison = getComparison(brand.name);
            const isSelected = selectedBrand === brand.id;

            return (
              <motion.button
                key={brand.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => {
                  setSelectedBrand(brand.id);
                  onSelect?.(brand);
                }}
                className={`p-3 rounded-lg border-2 transition-all ${
                  isSelected
                    ? "border-orange-500"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
              >
                <h4
                  className="text-sm font-medium mb-1"
                  style={{ color: brand.color }}
                >
                  {brand.name}
                </h4>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Size</span>
                  <span className="text-sm font-bold">
                    {sizeData[category]?.[brand.name]
                      ? Object.keys(sizeData[category][brand.name]).find(
                          (key) =>
                            Math.abs(
                              sizeData[category][brand.name][key] -
                                sizeData[category][brand1][userSize],
                            ) < 2,
                        )
                      : "M"}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: comparison.color }}
                  />
                  <span
                    className="text-[10px]"
                    style={{ color: comparison.color }}
                  >
                    {comparison.advice}
                  </span>
                  {comparison.diff !== 0 && (
                    <span className="text-[8px] text-gray-400 ml-auto">
                      {comparison.diff > 0 ? "+" : ""}
                      {comparison.diff}cm
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Size Guide Note */}
      <div className="px-4 pb-4">
        <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-start gap-2">
            <Info size={12} className="text-blue-500 mt-0.5" />
            <p className="text-[10px] text-blue-600 dark:text-blue-400">
              Sizing may vary by ±1-2cm between brands. When in doubt, size up
              for comfort.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <select className="w-full p-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg bg-transparent">
          <option>Shirts</option>
          <option>Jeans</option>
          <option>Footwear</option>
          <option>Jackets</option>
        </select>
      </div>
    </div>
  );
};

export default SizeComparison;
