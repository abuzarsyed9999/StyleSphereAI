// src/pages/ai-stylist/components/couple/CoupleOutfitDisplay.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Heart,
  HeartHandshake,
  Share2,
  ShoppingBag,
  Sparkles,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Users,
  Award,
  Star,
  Clock,
  Calendar,
  MapPin,
  MessageCircle,
} from "lucide-react";

const CoupleOutfitDisplay = ({
  outfit,
  onSave,
  onShare,
  onAddToCart,
  onMessage,
  onViewDetails,
  isSaved = false,
  showActions = true,
}) => {
  const { isDark } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!outfit) return null;

  const {
    id,
    name,
    occasion,
    couple,
    outfits,
    totalPrice,
    matchScore,
    votes,
    comments,
    image,
    date,
    location,
  } = outfit;

  const currentOutfit = outfits[currentIndex];

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartHandshake size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">{name}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 rounded-full flex items-center gap-1">
              <Users size={10} />
              {couple}
            </span>
            {matchScore && (
              <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-600 rounded-full">
                {matchScore}% match
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Outfit Display */}
      <div className="grid md:grid-cols-2 gap-4 p-4">
        {/* Partner 1 Outfit */}
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <img
              src={currentOutfit?.partner1?.avatar}
              alt={currentOutfit?.partner1?.name}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm font-medium">
              {currentOutfit?.partner1?.name}
            </span>
          </div>
          <div className="relative group">
            <img
              src={currentOutfit?.partner1?.image}
              alt={currentOutfit?.partner1?.name}
              className="w-full aspect-[3/4] object-cover rounded-lg"
            />
            <div className="absolute bottom-2 left-2 right-2">
              <div className="bg-black/50 backdrop-blur-sm rounded-lg p-2 text-white">
                <p className="text-xs font-medium">
                  {currentOutfit?.partner1?.outfitName}
                </p>
                <p className="text-[10px opacity-90">
                  {currentOutfit?.partner1?.items} items
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Partner 2 Outfit */}
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <img
              src={currentOutfit?.partner2?.avatar}
              alt={currentOutfit?.partner2?.name}
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm font-medium">
              {currentOutfit?.partner2?.name}
            </span>
          </div>
          <div className="relative group">
            <img
              src={currentOutfit?.partner2?.image}
              alt={currentOutfit?.partner2?.name}
              className="w-full aspect-[3/4] object-cover rounded-lg"
            />
            <div className="absolute bottom-2 left-2 right-2">
              <div className="bg-black/50 backdrop-blur-sm rounded-lg p-2 text-white">
                <p className="text-xs font-medium">
                  {currentOutfit?.partner2?.outfitName}
                </p>
                <p className="text-[10px] opacity-90">
                  {currentOutfit?.partner2?.items} items
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      {outfits.length > 1 && (
        <div className="flex justify-center gap-1 px-4">
          {outfits.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentIndex ? "w-6 bg-orange-500" : "w-1.5 bg-gray-300"
              }`}
            />
          ))}
        </div>
      )}

      {/* Details */}
      <div className="p-4 space-y-3">
        {/* Price and Stats */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Total Bundle</p>
            <p className="text-2xl font-bold text-orange-500">
              ₹{totalPrice?.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Heart size={14} className="text-red-500" />
              <span className="text-xs">{votes}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle size={14} className="text-blue-500" />
              <span className="text-xs">{comments}</span>
            </div>
          </div>
        </div>

        {/* Occasion Details */}
        <div className="flex flex-wrap gap-2">
          <span className="text-[10px] px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 rounded-full flex items-center gap-1">
            <Calendar size={10} />
            {occasion}
          </span>
          {location && (
            <span className="text-[10px] px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 rounded-full flex items-center gap-1">
              <MapPin size={10} />
              {location}
            </span>
          )}
          {date && (
            <span className="text-[10px] px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-600 rounded-full flex items-center gap-1">
              <Clock size={10} />
              {new Date(date).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* AI Match Explanation */}
        <div
          className={`p-2 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
        >
          <div className="flex items-start gap-2">
            <Sparkles size={12} className="text-orange-500 mt-0.5" />
            <p className="text-xs text-gray-600 dark:text-gray-400">
              These outfits complement each other perfectly -{" "}
              {currentOutfit?.partner1?.name}'s
              {currentOutfit?.partner1?.style} style pairs beautifully with{" "}
              {currentOutfit?.partner2?.name}'s
              {currentOutfit?.partner2?.style} preference.
            </p>
          </div>
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex gap-2 pt-2">
            <button
              onClick={onAddToCart}
              className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag size={16} />
              Buy Both
            </button>
            <button
              onClick={() => onSave?.(id)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                isSaved
                  ? "bg-orange-500 border-orange-500 text-white"
                  : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              <Heart size={16} className={isSaved ? "fill-white" : ""} />
            </button>
            <button
              onClick={onShare}
              className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              <Share2 size={16} />
            </button>
            <button
              onClick={onMessage}
              className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              <MessageCircle size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Trust Badge */}
      <div className="p-2 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 text-center">
        <p className="text-[8px] text-gray-500 flex items-center justify-center gap-1">
          <Award size={10} className="text-orange-500" />
          AI-curated couple outfits • 100% style match guarantee
        </p>
      </div>
    </div>
  );
};

export default CoupleOutfitDisplay;
