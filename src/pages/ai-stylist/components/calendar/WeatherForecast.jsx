// src/pages/ai-stylist/components/calendar/WeatherForecast.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Wind,
  Droplets,
  Eye,
  Compass,
  Sunrise,
  Sunset,
  MapPin,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Umbrella,
  Thermometer,
} from "lucide-react";

const WeatherForecast = ({
  location = "Mumbai",
  forecast = [],
  currentWeather,
  onRefresh,
  onLocationChange,
  showDetails = true,
  days = 7,
  size = "md",
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [showHourly, setShowHourly] = useState(false);

  const getWeatherIcon = (condition, size = 24) => {
    switch (condition) {
      case "sunny":
        return <Sun size={size} className="text-yellow-500" />;
      case "partly-cloudy":
        return <Cloud size={size} className="text-gray-500" />;
      case "cloudy":
        return <Cloud size={size} className="text-gray-500" />;
      case "rainy":
        return <CloudRain size={size} className="text-blue-500" />;
      case "stormy":
        return <CloudLightning size={size} className="text-purple-500" />;
      case "snowy":
        return <CloudSnow size={size} className="text-cyan-500" />;
      case "windy":
        return <Wind size={size} className="text-teal-500" />;
      default:
        return <Sun size={size} className="text-yellow-500" />;
    }
  };

  const getWeatherAdvice = (condition) => {
    switch (condition) {
      case "sunny":
        return "Light cotton clothes, sunglasses, hat";
      case "rainy":
        return "Carry umbrella, waterproof shoes";
      case "cloudy":
        return "Light jacket recommended";
      case "windy":
        return "Secure clothing, avoid loose items";
      default:
        return "Dress comfortably";
    }
  };

  const hourlyData = [
    { time: "6 AM", temp: 24, condition: "sunny" },
    { time: "9 AM", temp: 27, condition: "sunny" },
    { time: "12 PM", temp: 32, condition: "sunny" },
    { time: "3 PM", temp: 33, condition: "partly-cloudy" },
    { time: "6 PM", temp: 29, condition: "cloudy" },
    { time: "9 PM", temp: 26, condition: "clear" },
  ];

  const weeklyForecast =
    forecast.length > 0
      ? forecast
      : [
          {
            day: "Mon",
            date: "15",
            condition: "sunny",
            high: 32,
            low: 24,
            rain: 0,
          },
          {
            day: "Tue",
            date: "16",
            condition: "sunny",
            high: 33,
            low: 25,
            rain: 0,
          },
          {
            day: "Wed",
            date: "17",
            condition: "partly-cloudy",
            high: 31,
            low: 24,
            rain: 10,
          },
          {
            day: "Thu",
            date: "18",
            condition: "cloudy",
            high: 29,
            low: 23,
            rain: 20,
          },
          {
            day: "Fri",
            date: "19",
            condition: "rainy",
            high: 27,
            low: 22,
            rain: 60,
          },
          {
            day: "Sat",
            date: "20",
            condition: "rainy",
            high: 26,
            low: 21,
            rain: 80,
          },
          {
            day: "Sun",
            date: "21",
            condition: "partly-cloudy",
            high: 28,
            low: 22,
            rain: 30,
          },
        ].slice(0, days);

  const sizeClasses = {
    sm: {
      container: "p-3",
      temp: "text-lg",
      icon: 20,
    },
    md: {
      container: "p-4",
      temp: "text-xl",
      icon: 24,
    },
    lg: {
      container: "p-5",
      temp: "text-2xl",
      icon: 28,
    },
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-blue-500" />
            <select
              value={location}
              onChange={(e) => onLocationChange?.(e.target.value)}
              className="text-sm font-medium bg-transparent border-none focus:outline-none cursor-pointer"
            >
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Bangalore</option>
              <option>Chennai</option>
              <option>Kolkata</option>
            </select>
          </div>
          <button
            onClick={onRefresh}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Current Weather */}
      {currentWeather && (
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {getWeatherIcon(currentWeather.condition, sizeClasses[size].icon)}
              <div>
                <p className={`${sizeClasses[size].temp} font-bold`}>
                  {currentWeather.temp}°C
                </p>
                <p className="text-xs text-gray-500">
                  Feels like {currentWeather.feelsLike}°C
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium capitalize">
                {currentWeather.condition}
              </p>
              <p className="text-xs text-gray-500">
                Humidity: {currentWeather.humidity}%
              </p>
            </div>
          </div>

          {/* Weather Advice */}
          <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-xs text-blue-600 dark:text-blue-400">
              <Umbrella size={12} className="inline mr-1" />
              {getWeatherAdvice(currentWeather.condition)}
            </p>
          </div>
        </div>
      )}

      {/* Hourly Forecast Toggle */}
      <div className="px-4">
        <button
          onClick={() => setShowHourly(!showHourly)}
          className="w-full flex items-center justify-between text-xs text-gray-500 hover:text-orange-500 py-2"
        >
          <span>Hourly Forecast</span>
          {showHourly ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {/* Hourly Forecast */}
      {showHourly && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="overflow-hidden"
        >
          <div className="px-4 pb-4">
            <div className="flex gap-3 overflow-x-auto pb-2">
              {hourlyData.map((hour, idx) => (
                <div key={idx} className="flex-shrink-0 text-center">
                  <p className="text-[10px] text-gray-500 mb-1">{hour.time}</p>
                  {getWeatherIcon(hour.condition, 16)}
                  <p className="text-xs font-medium mt-1">{hour.temp}°</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Weekly Forecast */}
      <div className="p-4 pt-0">
        <h4 className="text-xs font-medium mb-2">{days}-Day Forecast</h4>
        <div className="space-y-2">
          {weeklyForecast.map((day, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700 last:border-0"
            >
              <div className="w-20">
                <p className="text-xs font-medium">{day.day}</p>
                <p className="text-[8px] text-gray-500">{day.date}</p>
              </div>
              <div className="flex items-center gap-2">
                {getWeatherIcon(day.condition, 16)}
                <span className="text-xs capitalize">{day.condition}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium">{day.high}°</span>
                <span className="text-xs text-gray-500">{day.low}°</span>
                {day.rain > 0 && (
                  <span className="text-[8px] px-1 py-0.5 bg-blue-100 dark:bg-blue-900/20 text-blue-600 rounded">
                    {day.rain}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weather Details */}
      {showDetails && currentWeather && (
        <div className="p-4 pt-0 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between text-xs text-gray-500 hover:text-orange-500 py-2"
          >
            <span>Weather Details</span>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {expanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-2 gap-3 mt-2"
            >
              <div className="flex items-center gap-2">
                <Droplets size={14} className="text-blue-500" />
                <div>
                  <p className="text-[10px] text-gray-500">Humidity</p>
                  <p className="text-xs font-medium">
                    {currentWeather.humidity}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Wind size={14} className="text-teal-500" />
                <div>
                  <p className="text-[10px] text-gray-500">Wind</p>
                  <p className="text-xs font-medium">
                    {currentWeather.wind} km/h
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Eye size={14} className="text-purple-500" />
                <div>
                  <p className="text-[10px] text-gray-500">Visibility</p>
                  <p className="text-xs font-medium">
                    {currentWeather.visibility} km
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Compass size={14} className="text-orange-500" />
                <div>
                  <p className="text-[10px] text-gray-500">Pressure</p>
                  <p className="text-xs font-medium">
                    {currentWeather.pressure} mb
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* Sunrise/Sunset */}
      {currentWeather && (
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <Sunrise size={12} className="text-orange-500" />
              <span>Sunrise {currentWeather.sunrise || "6:30 AM"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Sunset size={12} className="text-orange-500" />
              <span>Sunset {currentWeather.sunset || "6:45 PM"}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherForecast;
