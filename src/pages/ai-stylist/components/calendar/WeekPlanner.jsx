// src/pages/ai-stylist/components/calendar/WeekPlanner.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Sun,
  Cloud,
  CloudRain,
  Thermometer,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Sparkles,
  Heart,
  ShoppingBag,
  Eye,
  Check,
  X,
  AlertCircle,
} from "lucide-react";

const WeekPlanner = ({
  weekDays = [],
  onDaySelect,
  onGenerateOutfit,
  onAddToCart,
  onSaveOutfit,
  currentWeek = new Date(),
  onPrevWeek,
  onNextWeek,
}) => {
  const { isDark } = useTheme();
  const [selectedDay, setSelectedDay] = useState(null);

  const dayNames = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "sunny":
        return <Sun size={16} className="text-yellow-500" />;
      case "cloudy":
        return <Cloud size={16} className="text-gray-500" />;
      case "rainy":
        return <CloudRain size={16} className="text-blue-500" />;
      default:
        return <Sun size={16} className="text-yellow-500" />;
    }
  };

  const getWeekDates = () => {
    const start = new Date(currentWeek);
    start.setDate(start.getDate() - start.getDay() + 1); // Start from Monday
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const weekDates = getWeekDates();

  const formatDate = (date) => {
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Week Planner</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onPrevWeek}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-sm font-medium">
              {weekDates[0].toLocaleDateString("en-IN", { month: "long" })}{" "}
              {weekDates[0].getFullYear()}
            </span>
            <button
              onClick={onNextWeek}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-7 gap-2 p-4">
        {/* Day Headers */}
        {dayNames.map((day, idx) => (
          <div key={day} className="text-center">
            <p className="text-xs font-medium mb-1">{day.slice(0, 3)}</p>
            <p className="text-[10px] text-gray-500">
              {formatDate(weekDates[idx])}
            </p>
          </div>
        ))}

        {/* Day Cards */}
        {weekDates.map((date, idx) => {
          const dayData = weekDays[idx] || {};
          const isToday = date.toDateString() === new Date().toDateString();
          const isSelected = selectedDay === idx;

          return (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                setSelectedDay(idx);
                onDaySelect?.(date);
              }}
              className={`
                relative p-2 rounded-lg border-2 cursor-pointer transition-all
                ${
                  isSelected
                    ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                    : isToday
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                      : isDark
                        ? "border-gray-700 hover:border-gray-600"
                        : "border-gray-200 hover:border-gray-300"
                }
              `}
            >
              {/* Weather */}
              {dayData.weather && (
                <div className="flex items-center justify-center gap-1 mb-1">
                  {getWeatherIcon(dayData.weather.condition)}
                  <span className="text-[10px]">{dayData.weather.temp}°</span>
                </div>
              )}

              {/* Outfit Preview */}
              {dayData.outfit ? (
                <div className="relative group">
                  <img
                    src={dayData.outfit.image}
                    alt={dayData.outfit.name}
                    className="w-full h-16 object-cover rounded"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded flex items-center justify-center gap-1">
                    <button className="p-1 bg-white rounded-full hover:bg-orange-500 hover:text-white">
                      <Eye size={10} />
                    </button>
                    <button className="p-1 bg-white rounded-full hover:bg-orange-500 hover:text-white">
                      <ShoppingBag size={10} />
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    onGenerateOutfit?.(date);
                  }}
                  className="h-16 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded flex items-center justify-center cursor-pointer hover:border-orange-500 hover:bg-orange-500/5 transition-all"
                >
                  <Sparkles size={16} className="text-gray-400" />
                </div>
              )}

              {/* Event Indicator */}
              {dayData.event && (
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Selected Day Details */}
      <AnimatePresence>
        {selectedDay !== null && weekDays[selectedDay] && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <h4 className="text-sm font-medium mb-2">
                {dayNames[selectedDay]}, {formatDate(weekDates[selectedDay])}
              </h4>

              {weekDays[selectedDay].outfit ? (
                <div className="flex gap-3">
                  <img
                    src={weekDays[selectedDay].outfit.image}
                    alt={weekDays[selectedDay].outfit.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {weekDays[selectedDay].outfit.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {weekDays[selectedDay].outfit.items?.length} items
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-bold text-orange-500">
                        ₹{weekDays[selectedDay].outfit.totalPrice}
                      </span>
                      {weekDays[selectedDay].outfit.matchScore && (
                        <span className="text-xs px-1.5 py-0.5 bg-green-100 dark:bg-green-900/20 text-green-600 rounded-full">
                          {weekDays[selectedDay].outfit.matchScore}% match
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  No outfit planned for this day
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center justify-between text-xs">
          <span>Planned: {weekDays.filter((d) => d.outfit).length}/7 days</span>
          <span>
            Total value: ₹
            {weekDays
              .reduce((sum, d) => sum + (d.outfit?.totalPrice || 0), 0)
              .toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeekPlanner;
