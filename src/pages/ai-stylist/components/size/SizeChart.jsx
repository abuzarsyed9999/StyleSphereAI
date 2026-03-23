// src/pages/ai-stylist/components/size/SizeChart.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Ruler,
  Shirt,
  Footprints,
  Watch,
  Gem,
  ChevronDown,
  ChevronUp,
  Info,
  Download,
  Printer,
  Maximize2,
} from "lucide-react";

const SizeChart = ({
  brand = "H&M",
  category = "shirts",
  sizeChart,
  onSizeSelect,
  showComparison = true,
}) => {
  const { isDark } = useTheme();
  const [selectedSize, setSelectedSize] = useState(null);
  const [expanded, setExpanded] = useState(false);

  const sizeCharts = {
    shirts: {
      brand: "H&M",
      sizes: [
        { size: "XS", chest: 88, waist: 76, hip: 92, shoulder: 42, sleeve: 60 },
        { size: "S", chest: 92, waist: 80, hip: 96, shoulder: 43, sleeve: 61 },
        { size: "M", chest: 96, waist: 84, hip: 100, shoulder: 44, sleeve: 62 },
        {
          size: "L",
          chest: 100,
          waist: 88,
          hip: 104,
          shoulder: 45,
          sleeve: 63,
        },
        {
          size: "XL",
          chest: 104,
          waist: 92,
          hip: 108,
          shoulder: 46,
          sleeve: 64,
        },
        {
          size: "XXL",
          chest: 108,
          waist: 96,
          hip: 112,
          shoulder: 47,
          sleeve: 65,
        },
      ],
    },
    jeans: {
      brand: "Levi's",
      sizes: [
        { size: "28", waist: 71, hip: 86, inseam: 76, thigh: 54 },
        { size: "30", waist: 76, hip: 91, inseam: 78, thigh: 56 },
        { size: "32", waist: 81, hip: 96, inseam: 80, thigh: 58 },
        { size: "34", waist: 86, hip: 101, inseam: 82, thigh: 60 },
        { size: "36", waist: 91, hip: 106, inseam: 84, thigh: 62 },
      ],
    },
    footwear: {
      brand: "Bata",
      sizes: [
        { size: "7", length: 25, width: 9.5 },
        { size: "8", length: 26, width: 9.8 },
        { size: "9", length: 27, width: 10.1 },
        { size: "10", length: 28, width: 10.4 },
        { size: "11", length: 29, width: 10.7 },
      ],
    },
  };

  const chart = sizeChart || sizeCharts[category] || sizeCharts.shirts;

  const measurements = Object.keys(chart.sizes[0]).filter(
    (key) => key !== "size",
  );

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
    onSizeSelect?.(size);
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ruler size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Size Chart</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{chart.brand}</span>
            <span className="text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded-full">
              {category}
            </span>
          </div>
        </div>
      </div>

      {/* Size Grid */}
      <div className="p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="py-2 text-left font-medium">Size</th>
              {measurements.map((measure) => (
                <th
                  key={measure}
                  className="py-2 text-left font-medium capitalize"
                >
                  {measure} (cm)
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chart.sizes.map((row, idx) => (
              <motion.tr
                key={row.size}
                whileHover={{ backgroundColor: isDark ? "#374151" : "#f3f4f6" }}
                onClick={() => handleSizeSelect(row.size)}
                className={`cursor-pointer transition-all ${
                  selectedSize === row.size
                    ? "bg-orange-50 dark:bg-orange-900/20"
                    : ""
                }`}
              >
                <td className="py-2 font-medium">{row.size}</td>
                {measurements.map((measure) => (
                  <td key={measure} className="py-2">
                    {row[measure]}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Size Recommendation */}
      {selectedSize && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg"
        >
          <p className="text-xs text-green-700 dark:text-green-300">
            ✓ You selected size {selectedSize}. This size fits chest{" "}
            {chart.sizes.find((s) => s.size === selectedSize)?.chest}cm.
          </p>
        </motion.div>
      )}

      {/* Brand Comparison Toggle */}
      {showComparison && (
        <div className="px-4 pb-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between text-xs text-gray-500 hover:text-orange-500"
          >
            <span>Compare with other brands</span>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-2 space-y-2"
            >
              <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <p className="text-xs font-medium mb-1">Zara</p>
                <p className="text-[10px] text-gray-500">
                  Size up - runs slightly small
                </p>
              </div>
              <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <p className="text-xs font-medium mb-1">Uniqlo</p>
                <p className="text-[10px] text-gray-500">
                  True to size - similar fit
                </p>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center justify-between">
          <button className="text-xs text-gray-500 hover:text-orange-500 flex items-center gap-1">
            <Download size={12} />
            Download
          </button>
          <button className="text-xs text-gray-500 hover:text-orange-500 flex items-center gap-1">
            <Printer size={12} />
            Print
          </button>
          <button className="text-xs text-gray-500 hover:text-orange-500 flex items-center gap-1">
            <Maximize2 size={12} />
            Full View
          </button>
        </div>
      </div>
    </div>
  );
};

export default SizeChart;
