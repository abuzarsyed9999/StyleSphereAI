// src/pages/ai-stylist/components/size/SizeHistory.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Clock,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Check,
  X,
  Filter,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  TrendingDown,
  Minus,
  Star,
  Calendar,
  Eye,
  Trash2,
  Edit,
} from "lucide-react";

const SizeHistory = ({
  history = [],
  onViewDetails,
  onDelete,
  onEdit,
  onFilter,
}) => {
  const { isDark } = useTheme();
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

  const sampleHistory = [
    {
      id: 1,
      date: "2024-03-15",
      product: "Linen Cotton Shirt",
      brand: "H&M",
      category: "shirts",
      size: "M",
      fit: "perfect",
      confidence: 95,
      image:
        "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
      notes: "Fits perfectly, very comfortable",
    },
    {
      id: 2,
      date: "2024-03-10",
      product: "Slim Fit Jeans",
      brand: "Levi's",
      category: "jeans",
      size: "32",
      fit: "loose",
      confidence: 82,
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
      notes: "A bit loose at waist, might need size down",
    },
    {
      id: 3,
      date: "2024-03-05",
      product: "Running Shoes",
      brand: "Bata",
      category: "footwear",
      size: "8",
      fit: "tight",
      confidence: 78,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
      notes: "Too tight, need half size up",
    },
    {
      id: 4,
      date: "2024-02-28",
      product: "Formal Shirt",
      brand: "Arrow",
      category: "shirts",
      size: "L",
      fit: "perfect",
      confidence: 92,
      image:
        "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    },
  ];

  const items = history.length > 0 ? history : sampleHistory;

  const getFitIcon = (fit) => {
    switch (fit) {
      case "perfect":
        return <Check size={14} className="text-green-500" />;
      case "tight":
        return <TrendingDown size={14} className="text-red-500" />;
      case "loose":
        return <TrendingUp size={14} className="text-orange-500" />;
      default:
        return <Minus size={14} className="text-gray-500" />;
    }
  };

  const getFitColor = (fit) => {
    switch (fit) {
      case "perfect":
        return "bg-green-100 dark:bg-green-900/20 text-green-600";
      case "tight":
        return "bg-red-100 dark:bg-red-900/20 text-red-600";
      case "loose":
        return "bg-orange-100 dark:bg-orange-900/20 text-orange-600";
      default:
        return "bg-gray-100 dark:bg-gray-700 text-gray-600";
    }
  };

  const filteredItems =
    filter === "all" ? items : items.filter((item) => item.fit === filter);

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Size History</h3>
          </div>
          <span className="text-xs px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded-full">
            {items.length} items
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["all", "perfect", "tight", "loose"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-all ${
                filter === f
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* History List */}
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {filteredItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all"
          >
            <div className="flex gap-3">
              {/* Image */}
              <img
                src={item.image}
                alt={item.product}
                className="w-16 h-16 object-cover rounded"
              />

              {/* Details */}
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-medium">{item.product}</h4>
                    <p className="text-xs text-gray-500">{item.brand}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(item.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-medium">Size: {item.size}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 ${getFitColor(item.fit)}`}
                  >
                    {getFitIcon(item.fit)}
                    {item.fit}
                  </span>
                  {item.confidence && (
                    <span className="text-[10px] text-gray-500">
                      {item.confidence}% confidence
                    </span>
                  )}
                </div>

                {item.notes && (
                  <p className="text-[10px] text-gray-500 mt-1 italic">
                    "{item.notes}"
                  </p>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      setExpandedId(expandedId === item.id ? null : item.id)
                    }
                    className="text-[10px] text-gray-500 hover:text-orange-500"
                  >
                    {expandedId === item.id ? "Show less" : "Show more"}
                  </button>
                  <button
                    onClick={() => onEdit?.(item)}
                    className="text-[10px] text-gray-500 hover:text-orange-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete?.(item.id)}
                    className="text-[10px] text-gray-500 hover:text-red-500"
                  >
                    Delete
                  </button>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {expandedId === item.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <div className="grid grid-cols-2 gap-2 text-[10px]">
                          <div>
                            <span className="text-gray-500">Category:</span>
                            <span className="ml-1 capitalize">
                              {item.category}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">
                              AI Confidence:
                            </span>
                            <span className="ml-1">{item.confidence}%</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-gray-500">
                              What we learned:
                            </span>
                            <p className="mt-1">
                              {item.fit === "perfect" &&
                                "This size works well for you in this brand."}
                              {item.fit === "tight" &&
                                "Consider sizing up in this brand next time."}
                              {item.fit === "loose" &&
                                "Consider sizing down in this brand next time."}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
          <div>
            <p className="font-bold text-green-500">
              {items.filter((i) => i.fit === "perfect").length}
            </p>
            <p className="text-gray-500">Perfect</p>
          </div>
          <div>
            <p className="font-bold text-red-500">
              {items.filter((i) => i.fit === "tight").length}
            </p>
            <p className="text-gray-500">Tight</p>
          </div>
          <div>
            <p className="font-bold text-orange-500">
              {items.filter((i) => i.fit === "loose").length}
            </p>
            <p className="text-gray-500">Loose</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SizeHistory;
