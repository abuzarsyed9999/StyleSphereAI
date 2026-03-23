// src/pages/ai-stylist/components/outfit/OutfitCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  Share2,
  Sparkles,
  Star,
  ShoppingBag,
  Eye,
  Clock,
  TrendingUp,
  Award,
} from "lucide-react";

const OutfitCard = ({
  outfit,
  onSave,
  onLike,
  onShare,
  onClick,
  onQuickView,
  isSaved = false,
  isLiked = false,
  showMatchScore = true,
  size = "md", // sm, md, lg
}) => {
  const { isDark } = useTheme();

  if (!outfit) return null;

  const {
    id,
    name,
    items = [],
    totalPrice = 0,
    originalTotal,
    savings,
    matchScore = 95,
    aiConfidence = 90,
    likes = 0,
    saves = 0,
    views = 0,
    trending = false,
    verified = false,
    occasion,
    mood,
    weather,
    rating = 4.5,
    reviews = 0,
  } = outfit;

  const sizeClasses = {
    sm: {
      container: "p-2",
      image: "h-32",
      title: "text-xs",
      price: "text-sm",
    },
    md: {
      container: "p-3",
      image: "h-40",
      title: "text-sm",
      price: "text-base",
    },
    lg: {
      container: "p-4",
      image: "h-48",
      title: "text-base",
      price: "text-lg",
    },
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`relative rounded-xl overflow-hidden ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg hover:shadow-xl transition-all cursor-pointer border border-gray-200 dark:border-gray-700`}
      onClick={onClick}
    >
      {/* Image Collage */}
      <div
        className={`relative ${sizeClasses[size].image} bg-gray-100 dark:bg-gray-700`}
      >
        <div className="absolute inset-0 grid grid-cols-2 gap-0.5">
          {items?.slice(0, 4).map((item, idx) => (
            <div
              key={idx}
              className="bg-cover bg-center"
              style={{ backgroundImage: `url(${item?.image})` }}
            />
          ))}
        </div>

        {/* AI Badge */}
        {showMatchScore && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1">
            <Sparkles size={10} />
            <span>AI {matchScore}% Match</span>
          </div>
        )}

        {/* Trending Badge */}
        {trending && (
          <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1">
            <TrendingUp size={10} />
            <span>Trending</span>
          </div>
        )}

        {/* Verified Badge */}
        {verified && (
          <div className="absolute bottom-2 left-2 bg-blue-500 text-white px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1">
            <Award size={10} />
            <span>Verified</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="absolute bottom-2 right-2 flex gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSave?.(outfit);
            }}
            className="w-6 h-6 rounded-full bg-white/90 dark:bg-gray-800/90 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <Heart
              size={12}
              className={
                isSaved
                  ? "fill-red-500 text-red-500"
                  : "text-gray-600 dark:text-gray-400"
              }
            />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(outfit);
            }}
            className="w-6 h-6 rounded-full bg-white/90 dark:bg-gray-800/90 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <Eye size={12} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={sizeClasses[size].container}>
        {/* Title */}
        <h3 className={`${sizeClasses[size].title} font-semibold mb-1`}>
          {name}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-2">
          {occasion && (
            <span className="text-[8px] px-1.5 py-0.5 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-full">
              {occasion}
            </span>
          )}
          {mood && (
            <span className="text-[8px] px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full">
              {mood}
            </span>
          )}
          {weather && (
            <span className="text-[8px] px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full">
              {weather}
            </span>
          )}
        </div>

        {/* Items count */}
        <p className="text-[10px] text-gray-500 mb-2">
          {items?.length} items • Complete look
        </p>

        {/* Rating */}
        {rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={8}
                  className={
                    i < Math.floor(rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="text-[8px] text-gray-500">({reviews})</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <span
              className={`${sizeClasses[size].price} font-bold text-orange-500`}
            >
              ₹{totalPrice?.toLocaleString("en-IN")}
            </span>
            {savings > 0 && (
              <p className="text-[8px] text-green-500">
                Save ₹{savings.toLocaleString("en-IN")}
              </p>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-2 text-[8px] text-gray-500">
            {likes > 0 && (
              <div className="flex items-center gap-0.5">
                <Heart size={8} />
                <span>{likes}</span>
              </div>
            )}
            {views > 0 && (
              <div className="flex items-center gap-0.5">
                <Eye size={8} />
                <span>{views}</span>
              </div>
            )}
          </div>
        </div>

        {/* AI Confidence */}
        {aiConfidence && (
          <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between text-[8px]">
              <span className="text-gray-500">AI Confidence</span>
              <span className="font-medium text-green-500">
                {aiConfidence}%
              </span>
            </div>
            <div className="mt-1 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-pink-500"
                style={{ width: `${aiConfidence}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default OutfitCard;
