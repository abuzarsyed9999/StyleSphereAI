// src/pages/ai-stylist/components/outfit/OutfitDisplay.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  Share2,
  ShoppingBag,
  Eye,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Award,
  TrendingUp,
  Clock,
  Star,
  Shield,
  Truck,
  RefreshCw,
} from "lucide-react";

const OutfitDisplay = ({
  outfit,
  onLike,
  onSave,
  onShare,
  onTryOn,
  onBuyNow,
  onAddToCart,
  onViewItem,
  isLiked = false,
  isSaved = false,
  showActions = true,
  size = "lg", // sm, md, lg
  variant = "default", // default, compact, detailed
}) => {
  const { isDark } = useTheme();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showZoom, setShowZoom] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  if (!outfit) return null;

  const {
    id,
    name,
    brand,
    price,
    originalPrice,
    discount,
    rating,
    reviews,
    images,
    items = [],
    matchScore,
    aiConfidence,
    trending,
    verified,
    freeShipping,
    inStock,
    sizes,
    colors,
    description,
  } = outfit;

  const discountPercentage =
    discount ||
    (originalPrice
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0);

  // Size classes
  const sizeClasses = {
    sm: {
      container: "p-3",
      image: "h-40",
      title: "text-sm",
      price: "text-base",
    },
    md: {
      container: "p-4",
      image: "h-56",
      title: "text-base",
      price: "text-lg",
    },
    lg: {
      container: "p-6",
      image: "h-72",
      title: "text-lg",
      price: "text-xl",
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative rounded-2xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl overflow-hidden group`}
    >
      {/* Trust Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {verified && (
          <div className="flex items-center gap-1 px-2 py-1 bg-blue-500 text-white text-[10px] rounded-full">
            <Shield size={10} />
            <span>Verified</span>
          </div>
        )}
        {trending && (
          <div className="flex items-center gap-1 px-2 py-1 bg-purple-500 text-white text-[10px] rounded-full">
            <TrendingUp size={10} />
            <span>Trending</span>
          </div>
        )}
        {freeShipping && (
          <div className="flex items-center gap-1 px-2 py-1 bg-green-500 text-white text-[10px] rounded-full">
            <Truck size={10} />
            <span>Free Shipping</span>
          </div>
        )}
      </div>

      {/* Discount Badge */}
      {discountPercentage > 0 && (
        <div className="absolute top-4 right-4 z-10 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-lg">
          {discountPercentage}% OFF
        </div>
      )}

      {/* Image Gallery */}
      <div className="relative">
        <div
          className={`relative ${sizeClasses[size].image} bg-gray-100 dark:bg-gray-700 overflow-hidden`}
        >
          <motion.img
            key={currentImageIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            src={images?.[currentImageIndex] || items[0]?.image}
            alt={name}
            className="w-full h-full object-cover cursor-zoom-in"
            onClick={() => setShowZoom(true)}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />

          {/* Image Navigation */}
          {images?.length > 1 && (
            <>
              <button
                onClick={() =>
                  setCurrentImageIndex((prev) =>
                    prev > 0 ? prev - 1 : images.length - 1,
                  )
                }
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() =>
                  setCurrentImageIndex((prev) =>
                    prev < images.length - 1 ? prev + 1 : 0,
                  )
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-800/80 flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}

          {/* Image Indicators */}
          {images?.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    idx === currentImageIndex
                      ? "w-4 bg-orange-500"
                      : "bg-gray-400"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Quick View Items */}
        {items.length > 0 && (
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-1 p-1 bg-white dark:bg-gray-800 rounded-full shadow-lg">
            {items.slice(0, 4).map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedItem(item)}
                className="w-8 h-8 rounded-full overflow-hidden border-2 border-white dark:border-gray-800 hover:scale-110 transition-transform"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
            {items.length > 4 && (
              <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-medium">
                +{items.length - 4}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={sizeClasses[size].container}>
        {/* Title & Brand */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3
              className={`${sizeClasses[size].title} font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {name}
            </h3>
            <p className="text-xs text-gray-500">{brand}</p>
          </div>

          {/* AI Match Score */}
          {matchScore && (
            <div className="flex items-center gap-1 px-2 py-1 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
              <Sparkles size={12} className="text-orange-500" />
              <span className="text-[10px] font-medium text-orange-600 dark:text-orange-400">
                {matchScore}% match
              </span>
            </div>
          )}
        </div>

        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={
                    i < Math.floor(rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({reviews} reviews)</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`${sizeClasses[size].price} font-bold text-orange-500`}
          >
            ₹{price?.toLocaleString("en-IN")}
          </span>
          {originalPrice && (
            <>
              <span className="text-xs text-gray-400 line-through">
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-xs px-1.5 py-0.5 bg-green-500 text-white rounded">
                {discountPercentage}% off
              </span>
            </>
          )}
        </div>

        {/* Sizes */}
        {sizes && sizes.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-medium mb-1">Available Sizes</p>
            <div className="flex flex-wrap gap-1">
              {sizes.map((size) => (
                <button
                  key={size}
                  className="px-2 py-1 text-[10px] border border-gray-200 dark:border-gray-700 rounded hover:border-orange-500 hover:text-orange-500 transition-all"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Colors */}
        {colors && colors.length > 0 && (
          <div className="mb-3">
            <p className="text-xs font-medium mb-1">Colors</p>
            <div className="flex gap-1">
              {colors.map((color) => (
                <button
                  key={color}
                  className="w-5 h-5 rounded-full border-2 border-white dark:border-gray-800 shadow-sm"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        {description && variant === "detailed" && (
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
            {description}
          </p>
        )}

        {/* Items Preview */}
        {items.length > 0 && variant === "detailed" && (
          <div className="mb-3">
            <p className="text-xs font-medium mb-1">Includes</p>
            <div className="space-y-1">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs">
                  <div
                    className="w-4 h-4 rounded bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <span className="flex-1">{item.name}</span>
                  <span className="font-medium">₹{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        {showActions && (
          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={onAddToCart}
              className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-xs font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-1"
            >
              <ShoppingBag size={14} />
              Add to Cart
            </button>
            <button
              onClick={onBuyNow}
              className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
            >
              Buy Now
            </button>
            <button
              onClick={onTryOn}
              className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              title="Virtual Try-On"
            >
              <Eye size={16} />
            </button>
          </div>
        )}

        {/* Social Actions */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <button
              onClick={onLike}
              className={`flex items-center gap-1 text-xs transition-all ${
                isLiked ? "text-red-500" : "text-gray-500 hover:text-red-500"
              }`}
            >
              <Heart size={14} className={isLiked ? "fill-red-500" : ""} />
              <span>Like</span>
            </button>
            <button
              onClick={onSave}
              className={`flex items-center gap-1 text-xs transition-all ${
                isSaved
                  ? "text-orange-500"
                  : "text-gray-500 hover:text-orange-500"
              }`}
            >
              <RefreshCw size={14} />
              <span>Save</span>
            </button>
            <button
              onClick={onShare}
              className="flex items-center gap-1 text-xs text-gray-500 hover:text-orange-500 transition-all"
            >
              <Share2 size={14} />
              <span>Share</span>
            </button>
          </div>

          {/* AI Confidence */}
          {aiConfidence && (
            <div className="flex items-center gap-1">
              <Award size={12} className="text-orange-500" />
              <span className="text-[10px] text-gray-500">
                {aiConfidence}% AI confidence
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {showZoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setShowZoom(false)}
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={images?.[currentImageIndex] || items[0]?.image}
              alt={name}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setShowZoom(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300"
            >
              <X size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default OutfitDisplay;
