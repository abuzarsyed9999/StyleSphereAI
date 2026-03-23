// src/pages/ai-stylist/components/wardrobe/WardrobeGrid.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Grid,
  List,
  LayoutGrid,
  Filter,
  ChevronDown,
  Sparkles,
  Heart,
  Eye,
  Star,
  ShoppingBag,
  Clock,
  Tag,
  MoreVertical,
  Edit,
  Trash2,
  Copy,
  Share2,
} from "lucide-react";

const WardrobeGrid = ({
  items = [],
  onItemClick,
  onItemEdit,
  onItemDelete,
  onItemFavorite,
  onShare,
  loading = false,
  viewMode = "grid", // grid, list, compact
  sortBy = "recent",
  onSortChange,
  showFilters = true,
  selectable = false,
  selectedItems = [],
  onSelectItem,
}) => {
  const { isDark } = useTheme();
  const [hoveredId, setHoveredId] = useState(null);
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSeason, setSelectedSeason] = useState("all");

  const gridCols = {
    grid: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
    list: "grid-cols-1",
    compact:
      "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7",
  };

  const sortOptions = [
    { id: "recent", label: "Recently Added", icon: Clock },
    { id: "name", label: "Name", icon: Tag },
    { id: "popular", label: "Most Worn", icon: Star },
    { id: "price-high", label: "Price: High to Low", icon: ShoppingBag },
    { id: "price-low", label: "Price: Low to High", icon: ShoppingBag },
  ];

  const categories = [
    { id: "all", label: "All Items", count: items.length },
    {
      id: "tops",
      label: "Tops",
      count: items.filter((i) => i.category === "tops").length,
    },
    {
      id: "bottoms",
      label: "Bottoms",
      count: items.filter((i) => i.category === "bottoms").length,
    },
    {
      id: "ethnic",
      label: "Ethnic",
      count: items.filter((i) => i.category === "ethnic").length,
    },
    {
      id: "footwear",
      label: "Footwear",
      count: items.filter((i) => i.category === "footwear").length,
    },
    {
      id: "accessories",
      label: "Accessories",
      count: items.filter((i) => i.category === "accessories").length,
    },
  ];

  const seasons = [
    { id: "all", label: "All Seasons" },
    { id: "summer", label: "Summer" },
    { id: "winter", label: "Winter" },
    { id: "monsoon", label: "Monsoon" },
    { id: "festival", label: "Festival" },
  ];

  if (loading) {
    return (
      <div className={`grid ${gridCols[viewMode]} gap-4`}>
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg p-3 animate-pulse`}
          >
            <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg mb-2" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-1" />
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div
        className={`text-center py-12 ${isDark ? "bg-gray-800" : "bg-white"} rounded-xl`}
      >
        <div className="text-6xl mb-4">👕</div>
        <h3 className="text-lg font-semibold mb-2">Your wardrobe is empty</h3>
        <p className="text-sm text-gray-500 mb-4">
          Start adding your clothes to build your digital wardrobe
        </p>
        <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all">
          Add Your First Item
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      {showFilters && (
        <div
          className={`p-3 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">
                {items.length} items in wardrobe
              </span>

              {/* Category Filter */}
              <div className="relative">
                <button
                  onClick={() => setShowFilterMenu(!showFilterMenu)}
                  className="flex items-center gap-1 px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <Filter size={12} />
                  {categories.find((c) => c.id === selectedCategory)?.label}
                  <ChevronDown size={10} />
                </button>

                <AnimatePresence>
                  {showFilterMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-10 py-1"
                    >
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setSelectedCategory(cat.id);
                            setShowFilterMenu(false);
                          }}
                          className={`w-full px-4 py-2 text-left text-xs flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 ${
                            selectedCategory === cat.id ? "text-orange-500" : ""
                          }`}
                        >
                          <span>{cat.label}</span>
                          <span className="text-gray-500">({cat.count})</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Season Filter */}
              <select
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
                className="px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded-lg bg-transparent"
              >
                {seasons.map((season) => (
                  <option key={season.id} value={season.id}>
                    {season.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3">
              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowSortMenu(!showSortMenu)}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-orange-500"
                >
                  Sort: {sortOptions.find((o) => o.id === sortBy)?.label}
                  <ChevronDown size={14} />
                </button>

                <AnimatePresence>
                  {showSortMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-10 py-1"
                    >
                      {sortOptions.map((option) => {
                        const Icon = option.icon;
                        return (
                          <button
                            key={option.id}
                            onClick={() => {
                              onSortChange?.(option.id);
                              setShowSortMenu(false);
                            }}
                            className={`w-full px-4 py-2 text-left text-xs flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${
                              sortBy === option.id ? "text-orange-500" : ""
                            }`}
                          >
                            <Icon size={12} />
                            {option.label}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-1 border-l border-gray-200 dark:border-gray-700 pl-3">
                <button
                  onClick={() => onSortChange?.("view", "grid")}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === "grid"
                      ? "bg-orange-500 text-white"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => onSortChange?.("view", "list")}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === "list"
                      ? "bg-orange-500 text-white"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <List size={16} />
                </button>
                <button
                  onClick={() => onSortChange?.("view", "compact")}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === "compact"
                      ? "bg-orange-500 text-white"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <LayoutGrid size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Items Grid */}
      <div className={gridCols[viewMode]}>
        {items.map((item) => {
          const isHovered = hoveredId === item.id;
          const isSelected = selectedItems.includes(item.id);

          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileHover={{ y: -4 }}
              onHoverStart={() => setHoveredId(item.id)}
              onHoverEnd={() => setHoveredId(null)}
              onClick={() => !selectable && onItemClick?.(item)}
              className={`relative rounded-xl overflow-hidden cursor-pointer transition-all ${
                isDark ? "bg-gray-800" : "bg-white"
              } shadow-lg hover:shadow-xl border-2 ${
                isSelected ? "border-orange-500" : "border-transparent"
              }`}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Favorite Badge */}
                {item.favorite && (
                  <div className="absolute top-2 left-2">
                    <Heart size={14} className="fill-red-500 text-red-500" />
                  </div>
                )}

                {/* Wear Count Badge */}
                {item.wearCount > 0 && (
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/50 text-white text-[8px] rounded-full backdrop-blur-sm">
                    {item.wearCount} wears
                  </div>
                )}

                {/* Selection Checkbox */}
                {selectable && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectItem?.(item.id);
                    }}
                    className={`absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity ${
                      isSelected ? "opacity-100" : "opacity-0 hover:opacity-100"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full border-2 ${
                        isSelected
                          ? "bg-orange-500 border-orange-500"
                          : "border-white"
                      }`}
                    >
                      {isSelected && (
                        <Check size={14} className="text-white m-auto" />
                      )}
                    </div>
                  </div>
                )}

                {/* Hover Actions */}
                <AnimatePresence>
                  {isHovered && !selectable && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/50 flex items-center justify-center gap-2"
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onItemEdit?.(item);
                        }}
                        className="p-1.5 bg-white rounded-full hover:bg-orange-500 hover:text-white transition-all"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onItemDelete?.(item.id);
                        }}
                        className="p-1.5 bg-white rounded-full hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 size={14} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onShare?.(item);
                        }}
                        className="p-1.5 bg-white rounded-full hover:bg-orange-500 hover:text-white transition-all"
                      >
                        <Share2 size={14} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Content */}
              <div className="p-3">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="text-xs font-semibold truncate">
                    {item.name}
                  </h4>
                  <span className="text-[10px] text-gray-500">
                    {item.brand}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-orange-500">
                    ₹{item.price?.toLocaleString("en-IN")}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-[8px] px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>

                {viewMode === "list" && (
                  <div className="mt-2 text-[10px] text-gray-500">
                    <p>
                      Size: {item.size} • Color: {item.color}
                    </p>
                    <p>Last worn: {item.lastWorn || "Never"}</p>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Stats */}
      <div
        className={`p-3 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
      >
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">
            Total value: ₹
            {items.reduce((sum, i) => sum + i.price, 0).toLocaleString("en-IN")}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-gray-500">
              Most worn:{" "}
              {items.sort((a, b) => b.wearCount - a.wearCount)[0]?.name}
            </span>
            <span className="text-gray-500">Items: {items.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WardrobeGrid;
