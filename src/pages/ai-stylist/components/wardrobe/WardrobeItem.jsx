// src/pages/ai-stylist/components/wardrobe/WardrobeItem.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  Edit,
  Trash2,
  Copy,
  Share2,
  Tag,
  Calendar,
  Clock,
  ShoppingBag,
  Ruler,
  Palette,
  Sun,
  Cloud,
  Umbrella,
  Award,
  TrendingUp,
  Check,
  X,
  MoreVertical,
  Eye,
  EyeOff,
} from "lucide-react";

const WardrobeItem = ({
  item,
  onEdit,
  onDelete,
  onFavorite,
  onShare,
  onWear,
  onAddToOutfit,
  showActions = true,
  size = "md", // sm, md, lg
  variant = "default", // default, compact, detailed
}) => {
  const { isDark } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!item) return null;

  const {
    id,
    name,
    brand,
    price,
    category,
    subCategory,
    size: itemSize,
    color,
    material,
    season,
    occasions = [],
    tags = [],
    image,
    purchaseDate,
    lastWorn,
    wearCount = 0,
    favorite = false,
    notes,
  } = item;

  const sizeClasses = {
    sm: {
      container: "p-2",
      image: "h-20",
      title: "text-xs",
      price: "text-sm",
    },
    md: {
      container: "p-3",
      image: "h-24",
      title: "text-sm",
      price: "text-base",
    },
    lg: {
      container: "p-4",
      image: "h-32",
      title: "text-base",
      price: "text-lg",
    },
  };

  const getSeasonIcon = (season) => {
    switch (season) {
      case "summer":
        return <Sun size={12} className="text-yellow-500" />;
      case "winter":
        return <Cloud size={12} className="text-blue-500" />;
      case "monsoon":
        return <Umbrella size={12} className="text-indigo-500" />;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Never";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  if (variant === "compact") {
    return (
      <div
        className={`relative rounded-lg overflow-hidden ${isDark ? "bg-gray-800" : "bg-white"} shadow`}
      >
        <div
          className={`${sizeClasses[size].image} bg-gray-100 dark:bg-gray-700`}
        >
          <img
            src={imageError ? "/placeholder-image.jpg" : image}
            alt={name}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
          {favorite && (
            <Heart
              size={10}
              className="absolute top-1 right-1 fill-red-500 text-red-500"
            />
          )}
        </div>
        <div className="p-1.5">
          <p className="text-[10px] font-medium truncate">{name}</p>
          <p className="text-[8px] text-gray-500">₹{price}</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className={`relative rounded-xl overflow-hidden ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700`}
    >
      {/* Image Section */}
      <div className="relative">
        <div
          className={`${sizeClasses[size].image} bg-gray-100 dark:bg-gray-700 overflow-hidden`}
        >
          <img
            src={imageError ? "/placeholder-image.jpg" : image}
            alt={name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
          />

          {/* Favorite Badge */}
          <button
            onClick={() => onFavorite?.(id)}
            className="absolute top-2 left-2 p-1 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-red-500 hover:text-white transition-all"
          >
            <Heart
              size={14}
              className={favorite ? "fill-red-500 text-red-500" : ""}
            />
          </button>

          {/* Wear Count */}
          <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-black/50 text-white text-[8px] rounded-full backdrop-blur-sm flex items-center gap-1">
            <Clock size={8} />
            {wearCount} wears
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className={sizeClasses[size].container}>
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className={`${sizeClasses[size].title} font-semibold`}>
              {name}
            </h3>
            <p className="text-[10px] text-gray-500">{brand}</p>
          </div>
          <span className="text-xs font-bold text-orange-500">₹{price}</span>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-1 mb-2 text-[10px]">
          <div className="flex items-center gap-1">
            <Ruler size={8} className="text-gray-400" />
            <span>Size: {itemSize}</span>
          </div>
          <div className="flex items-center gap-1">
            <Palette size={8} className="text-gray-400" />
            <span>{color}</span>
          </div>
          <div className="flex items-center gap-1">
            <Tag size={8} className="text-gray-400" />
            <span>{category}</span>
          </div>
          <div className="flex items-center gap-1">
            {getSeasonIcon(season)}
            <span className="capitalize">{season}</span>
          </div>
        </div>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {tags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[6px] px-1 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Dates */}
        <div className="flex items-center justify-between text-[8px] text-gray-500 mb-2">
          <span>Added: {formatDate(purchaseDate)}</span>
          <span>Last worn: {formatDate(lastWorn)}</span>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex items-center gap-1 pt-2 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => onWear?.(id)}
              className="flex-1 py-1 bg-orange-500 text-white rounded text-[10px] font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-1"
            >
              <Clock size={10} />
              Wear
            </button>
            <button
              onClick={() => onAddToOutfit?.(item)}
              className="flex-1 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded text-[10px] font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-1"
            >
              <ShoppingBag size={10} />
              Add to Outfit
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              <MoreVertical size={12} />
            </button>
          </div>
        )}

        {/* Expanded Actions */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-2 pt-2 mt-2 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => onEdit?.(item)}
                  className="flex-1 py-1 text-[10px] text-gray-500 hover:text-orange-500 transition-all flex items-center justify-center gap-1"
                >
                  <Edit size={10} />
                  Edit
                </button>
                <button
                  onClick={() => onShare?.(item)}
                  className="flex-1 py-1 text-[10px] text-gray-500 hover:text-orange-500 transition-all flex items-center justify-center gap-1"
                >
                  <Share2 size={10} />
                  Share
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex-1 py-1 text-[10px] text-gray-500 hover:text-red-500 transition-all flex items-center justify-center gap-1"
                >
                  <Trash2 size={10} />
                  Delete
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/90 flex items-center justify-center p-4"
          >
            <div className="text-center">
              <p className="text-sm text-white mb-3">Delete this item?</p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onDelete?.(id);
                    setShowDeleteConfirm(false);
                  }}
                  className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600"
                >
                  Delete
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default WardrobeItem;
