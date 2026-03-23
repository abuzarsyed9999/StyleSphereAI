// src/pages/ai-stylist/components/calendar/DailyOutfitCard.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Sun,
  Cloud,
  CloudRain,
  Thermometer,
  Calendar,
  Clock,
  MapPin,
  Heart,
  Share2,
  ShoppingBag,
  Eye,
  Sparkles,
  Award,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
} from "lucide-react";

const DailyOutfitCard = ({
  date = new Date(),
  outfit,
  weather,
  onViewDetails,
  onAddToCart,
  onSave,
  onShare,
  onPrevDay,
  onNextDay,
  isSaved = false,
  showNavigation = true,
  size = "md",
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState(false);

  const sizeClasses = {
    sm: {
      container: "p-3",
      image: "h-24",
      title: "text-sm",
      temp: "text-lg",
    },
    md: {
      container: "p-4",
      image: "h-32",
      title: "text-base",
      temp: "text-xl",
    },
    lg: {
      container: "p-5",
      image: "h-40",
      title: "text-lg",
      temp: "text-2xl",
    },
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "sunny":
        return <Sun className="text-yellow-500" size={24} />;
      case "cloudy":
        return <Cloud className="text-gray-500" size={24} />;
      case "rainy":
        return <CloudRain className="text-blue-500" size={24} />;
      default:
        return <Sun className="text-yellow-500" size={24} />;
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const dayName = date.toLocaleDateString("en-IN", { weekday: "long" });
  const monthDay = date.toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative rounded-xl overflow-hidden ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg hover:shadow-xl transition-all`}
    >
      {/* Header with Date and Weather */}
      <div className="p-3 bg-gradient-to-r from-orange-500/10 to-pink-500/10 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-orange-500" />
            <div>
              <h3 className="text-sm font-medium">{dayName}</h3>
              <p className="text-xs text-gray-500">{monthDay}</p>
            </div>
          </div>

          {weather && (
            <div className="flex items-center gap-2">
              {getWeatherIcon(weather.condition)}
              <div className="text-right">
                <p className={`text-sm font-bold ${sizeClasses[size].temp}`}>
                  {weather.temp}°C
                </p>
                <p className="text-[10px] text-gray-500">{weather.location}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Outfit Image */}
      <div
        className={`relative ${sizeClasses[size].image} bg-gray-100 dark:bg-gray-700`}
      >
        <img
          src={outfit?.image || outfit?.items?.[0]?.image}
          alt={outfit?.name}
          className="w-full h-full object-cover"
        />

        {/* AI Badge */}
        <div className="absolute top-2 left-2 px-2 py-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-[10px] rounded-full flex items-center gap-1">
          <Sparkles size={10} />
          <span>AI Recommended</span>
        </div>

        {/* Match Score */}
        {outfit?.matchScore && (
          <div className="absolute top-2 right-2 px-2 py-1 bg-green-500 text-white text-[10px] rounded-full flex items-center gap-1">
            <Award size={10} />
            <span>{outfit.matchScore}% match</span>
          </div>
        )}

        {/* Day Navigation */}
        {showNavigation && (
          <>
            <button
              onClick={onPrevDay}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/80 dark:bg-gray-800/80 flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={onNextDay}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/80 dark:bg-gray-800/80 flex items-center justify-center hover:bg-white dark:hover:bg-gray-700 transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={14} />
            </button>
          </>
        )}
      </div>

      {/* Outfit Details */}
      <div className="p-3">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h4 className={`text-sm font-semibold ${sizeClasses[size].title}`}>
              {outfit?.name || "Today's Outfit"}
            </h4>
            <p className="text-xs text-gray-500">
              {outfit?.items?.length} items • {outfit?.brand}
            </p>
          </div>
          <span className="text-lg font-bold text-orange-500">
            ₹{outfit?.totalPrice?.toLocaleString("en-IN")}
          </span>
        </div>

        {/* Items Preview */}
        <div className="flex gap-1 mb-2">
          {outfit?.items?.slice(0, 3).map((item, idx) => (
            <div
              key={idx}
              className="w-8 h-8 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-800"
              style={{ backgroundImage: `url(${item.image})` }}
              title={item.name}
            />
          ))}
          {outfit?.items?.length > 3 && (
            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-[10px] font-medium">
              +{outfit.items.length - 3}
            </div>
          )}
        </div>

        {/* Weather Note */}
        {weather && (
          <p className="text-xs text-gray-500 mb-2">
            Perfect for {weather.condition} weather
          </p>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={onViewDetails}
            className="flex-1 py-1.5 bg-orange-500 text-white rounded-lg text-xs font-medium hover:bg-orange-600 transition-all"
          >
            View Details
          </button>
          <button
            onClick={onAddToCart}
            className="flex-1 py-1.5 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-1"
          >
            <ShoppingBag size={12} />
            Add to Cart
          </button>
          <button
            onClick={onSave}
            className={`p-1.5 rounded-lg border transition-all ${
              isSaved
                ? "bg-orange-500 border-orange-500 text-white"
                : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <Heart size={14} className={isSaved ? "fill-white" : ""} />
          </button>
          <button
            onClick={onShare}
            className="p-1.5 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
          >
            <Share2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DailyOutfitCard;
