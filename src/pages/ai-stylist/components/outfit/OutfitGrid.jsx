// src/pages/ai-stylist/components/outfit/OutfitGrid.jsx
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
} from "lucide-react";

const OutfitGrid = ({
  outfits = [],
  onOutfitClick,
  onLike,
  onSave,
  onQuickView,
  loading = false,
  columns = 3,
  viewMode = "grid", // grid, list, compact
  sortBy = "popular",
  onSortChange,
  showFilters = true,
  showStats = true,
}) => {
  const { isDark } = useTheme();
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedOutfits, setSelectedOutfits] = useState([]);
  const [showSortMenu, setShowSortMenu] = useState(false);

  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",
  };

  const sortOptions = [
    { id: "popular", label: "Most Popular", icon: Star },
    { id: "newest", label: "Newest First", icon: Sparkles },
    { id: "price-low", label: "Price: Low to High", icon: ShoppingBag },
    { id: "price-high", label: "Price: High to Low", icon: ShoppingBag },
    { id: "rating", label: "Top Rated", icon: Star },
    { id: "saved", label: "Most Saved", icon: Heart },
  ];

  if (loading) {
    return (
      <div className={`grid ${gridCols[columns]} gap-4`}>
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg p-4 animate-pulse`}
          >
            <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-3" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-2" />
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-3" />
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (outfits.length === 0) {
    return (
      <div
        className={`text-center py-12 ${isDark ? "bg-gray-800" : "bg-white"} rounded-xl`}
      >
        <div className="text-6xl mb-4">👕</div>
        <h3 className="text-lg font-semibold mb-2">No outfits found</h3>
        <p className="text-sm text-gray-500">Try adjusting your filters</p>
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
                {outfits.length} outfits found
              </span>
              <div className="h-4 w-px bg-gray-300 dark:bg-gray-700" />
              <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-orange-500">
                <Filter size={14} />
                Filter
              </button>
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

      {/* Outfit Grid */}
      <div className={gridCols[columns]}>
        {outfits.map((outfit) => {
          const isHovered = hoveredId === outfit.id;
          const discount = outfit.originalPrice
            ? Math.round(
                ((outfit.originalPrice - outfit.price) / outfit.originalPrice) *
                  100,
              )
            : 0;

          return (
            <motion.div
              key={outfit.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              whileHover={{ y: -4 }}
              onHoverStart={() => setHoveredId(outfit.id)}
              onHoverEnd={() => setHoveredId(null)}
              onClick={() => onOutfitClick?.(outfit)}
              className={`relative rounded-xl overflow-hidden cursor-pointer transition-all ${
                isDark ? "bg-gray-800" : "bg-white"
              } shadow-lg hover:shadow-xl`}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={outfit.image || outfit.items?.[0]?.image}
                  alt={outfit.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay on hover */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-black/50 flex items-center justify-center gap-2"
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView?.(outfit);
                        }}
                        className="p-2 bg-white rounded-full hover:bg-orange-500 hover:text-white transition-all"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onLike?.(outfit.id);
                        }}
                        className="p-2 bg-white rounded-full hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Heart size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSave?.(outfit.id);
                        }}
                        className="p-2 bg-white rounded-full hover:bg-orange-500 hover:text-white transition-all"
                      >
                        <ShoppingBag size={16} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {outfit.trending && (
                    <span className="px-1.5 py-0.5 bg-purple-500 text-white text-[8px] rounded">
                      🔥 Trending
                    </span>
                  )}
                  {outfit.verified && (
                    <span className="px-1.5 py-0.5 bg-blue-500 text-white text-[8px] rounded">
                      ✓ Verified
                    </span>
                  )}
                </div>

                {/* Discount */}
                {discount > 0 && (
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-red-500 text-white text-[8px] font-bold rounded">
                    {discount}% OFF
                  </div>
                )}

                {/* Items count */}
                {outfit.items?.length > 0 && (
                  <div className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-black/50 text-white text-[8px] rounded backdrop-blur-sm">
                    {outfit.items.length} items
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-3">
                <h4 className="text-xs font-semibold truncate mb-1">
                  {outfit.name}
                </h4>
                <p className="text-[10px] text-gray-500 mb-2">{outfit.brand}</p>

                {/* Price */}
                <div className="flex items-center gap-1 mb-2">
                  <span className="text-sm font-bold text-orange-500">
                    ₹{outfit.price?.toLocaleString("en-IN")}
                  </span>
                  {outfit.originalPrice && (
                    <span className="text-[8px] text-gray-400 line-through">
                      ₹{outfit.originalPrice.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                {/* Rating */}
                {outfit.rating && (
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={8}
                          className={
                            i < Math.floor(outfit.rating)
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-[8px] text-gray-500">
                      ({outfit.reviews})
                    </span>
                  </div>
                )}

                {/* Match Score */}
                {outfit.matchScore && (
                  <div className="flex items-center gap-1">
                    <Sparkles size={10} className="text-orange-500" />
                    <span className="text-[8px] text-gray-500">
                      {outfit.matchScore}% match
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Stats */}
      {showStats && outfits.length > 0 && (
        <div
          className={`p-3 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
        >
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">
              Showing {outfits.length} outfits
            </span>
            <div className="flex items-center gap-3">
              <span className="text-gray-500">
                Avg. price: ₹
                {(
                  outfits.reduce((acc, o) => acc + o.price, 0) / outfits.length
                ).toFixed(0)}
              </span>
              <span className="text-gray-500">
                Total savings: ₹
                {outfits
                  .reduce((acc, o) => acc + (o.originalPrice - o.price || 0), 0)
                  .toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OutfitGrid;
