// src/pages/ai-stylist/components/gift/GiftFinder.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Gift,
  Sparkles,
  Heart,
  ShoppingBag,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Star,
  Award,
  Crown,
  TrendingUp,
  Clock,
  Calendar,
  Users,
  Tag,
  Filter,
  ChevronDown,
  ChevronUp,
  X,
  Plus,
  Minus,
  Share2,
  Save,
} from "lucide-react";

const GiftFinder = ({
  recommendations = [],
  onSelectGift,
  onSaveGift,
  onShare,
  onFilter,
  loading = false,
  categories = [],
  priceRange = { min: 0, max: 50000 },
}) => {
  const { isDark } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);
  const [priceFilter, setPriceFilter] = useState({ min: 0, max: 50000 });
  const [selectedGift, setSelectedGift] = useState(null);

  const sortOptions = [
    { id: "popular", label: "Most Popular", icon: TrendingUp },
    { id: "price-low", label: "Price: Low to High", icon: ArrowRight },
    { id: "price-high", label: "Price: High to Low", icon: ArrowLeft },
    { id: "rating", label: "Top Rated", icon: Star },
    { id: "newest", label: "Newest First", icon: Clock },
  ];

  const sampleRecommendations = [
    {
      id: 1,
      name: "Titan Raga Analog Watch",
      brand: "Titan",
      price: 3999,
      originalPrice: 5999,
      discount: 33,
      rating: 4.5,
      reviews: 1234,
      image:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
      category: "accessories",
      tags: ["elegant", "premium", "gift-worthy"],
      matchScore: 98,
      aiReason: "Matches her elegant style preference",
    },
    {
      id: 2,
      name: "Forest Essentials Gift Hamper",
      brand: "Forest Essentials",
      price: 2999,
      originalPrice: 3999,
      discount: 25,
      rating: 4.7,
      reviews: 890,
      image:
        "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
      category: "beauty",
      tags: ["luxury", "natural", "gift-set"],
      matchScore: 95,
      aiReason: "Perfect for self-care lovers",
    },
    {
      id: 3,
      name: "Samsung Galaxy Buds2 Pro",
      brand: "Samsung",
      price: 9999,
      originalPrice: 11999,
      discount: 16,
      rating: 4.6,
      reviews: 2345,
      image:
        "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
      category: "electronics",
      tags: ["tech", "wireless", "premium"],
      matchScore: 92,
      aiReason: "Tech enthusiasts will love this",
    },
    {
      id: 4,
      name: "Tanishq Gold Necklace",
      brand: "Tanishq",
      price: 24999,
      originalPrice: 29999,
      discount: 16,
      rating: 4.8,
      reviews: 567,
      image:
        "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
      category: "jewelry",
      tags: ["traditional", "premium", "heirloom"],
      matchScore: 96,
      aiReason: "Traditional jewelry for special occasions",
    },
    {
      id: 5,
      name: "Kindle Paperwhite",
      brand: "Amazon",
      price: 12999,
      originalPrice: 14999,
      discount: 13,
      rating: 4.7,
      reviews: 5678,
      image:
        "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=500",
      category: "electronics",
      tags: ["reading", "tech", "useful"],
      matchScore: 90,
      aiReason: "Perfect for book lovers",
    },
    {
      id: 6,
      name: "Levi's Denim Jacket",
      brand: "Levi's",
      price: 3999,
      originalPrice: 5999,
      discount: 33,
      rating: 4.5,
      reviews: 3456,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
      category: "fashion",
      tags: ["stylish", "denim", "casual"],
      matchScore: 88,
      aiReason: "Classic piece that never goes out of style",
    },
  ];

  const gifts =
    recommendations.length > 0 ? recommendations : sampleRecommendations;

  if (loading) {
    return (
      <div
        className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg p-8`}
      >
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-gray-500">
            AI is finding perfect gifts...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift size={20} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Gift Finder</h3>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-1 px-3 py-1.5 bg-white dark:bg-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
          >
            <Filter size={14} />
            Filter
            {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
              <div className="space-y-3">
                {/* Categories */}
                <div>
                  <label className="text-xs font-medium mb-2 block">
                    Category
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "all",
                      "fashion",
                      "accessories",
                      "jewelry",
                      "electronics",
                      "beauty",
                      "books",
                    ].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1 text-xs rounded-full transition-all ${
                          selectedCategory === cat
                            ? "bg-orange-500 text-white"
                            : "bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                        }`}
                      >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-xs font-medium mb-2 block">
                    Price Range
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={priceRange.min}
                      max={priceRange.max}
                      value={priceFilter.max}
                      onChange={(e) =>
                        setPriceFilter({
                          ...priceFilter,
                          max: parseInt(e.target.value),
                        })
                      }
                      className="flex-1"
                    />
                    <span className="text-xs font-medium">
                      ₹{priceFilter.max.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <label className="text-xs font-medium mb-2 block">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full p-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg bg-transparent"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gift Grid */}
      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gifts.map((gift) => (
            <motion.div
              key={gift.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedGift(gift)}
              className={`relative rounded-lg overflow-hidden cursor-pointer ${
                isDark ? "bg-gray-700" : "bg-gray-100"
              } hover:shadow-xl transition-all`}
            >
              {/* Image */}
              <div className="relative h-48">
                <img
                  src={gift.image}
                  alt={gift.name}
                  className="w-full h-full object-cover"
                />

                {/* Discount Badge */}
                {gift.discount > 0 && (
                  <div className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">
                    {gift.discount}% OFF
                  </div>
                )}

                {/* AI Match Score */}
                <div className="absolute top-2 left-2 px-2 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-[10px] rounded-full flex items-center gap-1">
                  <Sparkles size={10} />
                  {gift.matchScore}% match
                </div>
              </div>

              {/* Content */}
              <div className="p-3">
                <h4 className="text-sm font-semibold mb-1">{gift.name}</h4>
                <p className="text-xs text-gray-500 mb-2">{gift.brand}</p>

                {/* Price */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-bold text-orange-500">
                    ₹{gift.price.toLocaleString()}
                  </span>
                  {gift.originalPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      ₹{gift.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={
                          i < Math.floor(gift.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-500">
                    ({gift.reviews})
                  </span>
                </div>

                {/* AI Reason */}
                <p className="text-[10px] text-gray-500 italic mb-2">
                  "{gift.aiReason}"
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {gift.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[8px] px-2 py-0.5 bg-gray-200 dark:bg-gray-600 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectGift?.(gift);
                    }}
                    className="flex-1 py-1.5 bg-orange-500 text-white text-xs rounded hover:bg-orange-600 transition-all flex items-center justify-center gap-1"
                  >
                    <ShoppingBag size={12} />
                    Select
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSaveGift?.(gift.id);
                    }}
                    className="p-1.5 border border-gray-200 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
                  >
                    <Save size={12} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onShare?.(gift);
                    }}
                    className="p-1.5 border border-gray-200 dark:border-gray-600 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
                  >
                    <Share2 size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Gift Details Modal */}
      <AnimatePresence>
        {selectedGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedGift(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className={`max-w-2xl w-full rounded-2xl ${
                isDark ? "bg-gray-800" : "bg-white"
              } shadow-2xl overflow-hidden`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid md:grid-cols-2 gap-4">
                {/* Image */}
                <div className="h-64 md:h-full">
                  <img
                    src={selectedGift.image}
                    alt={selectedGift.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">
                    {selectedGift.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {selectedGift.brand}
                  </p>

                  <div className="space-y-4">
                    {/* Price */}
                    <div>
                      <p className="text-sm text-gray-500">Price</p>
                      <p className="text-3xl font-bold text-orange-500">
                        ₹{selectedGift.price.toLocaleString()}
                      </p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={
                              i < Math.floor(selectedGift.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}
                      </div>
                      <span className="text-sm">
                        {selectedGift.rating} ({selectedGift.reviews} reviews)
                      </span>
                    </div>

                    {/* AI Reason */}
                    <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <p className="text-sm text-orange-700 dark:text-orange-300">
                        <Sparkles size={14} className="inline mr-1" />
                        {selectedGift.aiReason}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {selectedGift.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-4">
                      <button
                        onClick={() => onSelectGift?.(selectedGift)}
                        className="flex-1 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-all"
                      >
                        Select Gift
                      </button>
                      <button
                        onClick={() => setSelectedGift(null)}
                        className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiftFinder;
