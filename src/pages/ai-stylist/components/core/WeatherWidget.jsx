// src/pages/ai-stylist/components/core/WeatherWidget.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  Wind,
  Thermometer,
  Droplets,
  Eye,
  Compass,
  Sunrise,
  Sunset,
  MapPin,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

// Weather conditions with Indian context
const WEATHER_CONDITIONS = [
  {
    id: "sunny",
    name: "Sunny",
    icon: Sun,
    color: "#fbbf24",
    bgColor: "rgba(251, 191, 36, 0.1)",
    gradient: "from-yellow-400 to-orange-400",
    tempRange: "30-38°C",
    advice: "Light cotton fabrics, sunglasses, hat",
    uvIndex: "High",
    humidity: "40-50%",
    wind: "5-10 km/h",
    outfitTips: ["Cotton shirts", "Linen pants", "Sunglasses", "Hat"],
  },
  {
    id: "partly-cloudy",
    name: "Partly Cloudy",
    icon: Cloud,
    color: "#94a3b8",
    bgColor: "rgba(148, 163, 184, 0.1)",
    gradient: "from-gray-400 to-gray-500",
    tempRange: "28-35°C",
    advice: "Comfortable cotton, light jacket optional",
    uvIndex: "Moderate",
    humidity: "50-60%",
    wind: "8-15 km/h",
    outfitTips: ["T-shirts", "Jeans", "Light jacket", "Sneakers"],
  },
  {
    id: "cloudy",
    name: "Cloudy",
    icon: Cloud,
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    gradient: "from-gray-500 to-gray-600",
    tempRange: "25-32°C",
    advice: "Light layers, comfortable fabrics",
    uvIndex: "Low",
    humidity: "60-70%",
    wind: "10-20 km/h",
    outfitTips: ["Long sleeves", "Jeans", "Closed shoes"],
  },
  {
    id: "rainy",
    name: "Rainy",
    icon: CloudRain,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    gradient: "from-blue-500 to-blue-600",
    tempRange: "22-28°C",
    advice: "Waterproof jacket, umbrella, water-resistant shoes",
    uvIndex: "Low",
    humidity: "80-90%",
    wind: "15-25 km/h",
    outfitTips: [
      "Raincoat",
      "Umbrella",
      "Waterproof shoes",
      "Quick-dry fabrics",
    ],
  },
  {
    id: "heavy-rain",
    name: "Heavy Rain",
    icon: CloudLightning,
    color: "#2563eb",
    bgColor: "rgba(37, 99, 235, 0.1)",
    gradient: "from-blue-600 to-blue-700",
    tempRange: "20-25°C",
    advice: "Raincoat, gumboots, avoid heavy fabrics",
    uvIndex: "Very Low",
    humidity: "90-100%",
    wind: "20-35 km/h",
    outfitTips: ["Raincoat", "Gumboots", "Waterproof bag"],
  },
  {
    id: "thunderstorm",
    name: "Thunderstorm",
    icon: CloudLightning,
    color: "#4b5563",
    bgColor: "rgba(75, 85, 99, 0.1)",
    gradient: "from-gray-600 to-gray-700",
    tempRange: "18-24°C",
    advice: "Stay indoors if possible, waterproof gear",
    uvIndex: "Very Low",
    humidity: "85-95%",
    wind: "30-50 km/h",
    outfitTips: ["Stay indoors", "Waterproof layers"],
  },
  {
    id: "hazy",
    name: "Hazy",
    icon: Cloud,
    color: "#9ca3af",
    bgColor: "rgba(156, 163, 175, 0.1)",
    gradient: "from-gray-400 to-gray-500",
    tempRange: "26-33°C",
    advice: "Light mask, sunglasses, light fabrics",
    uvIndex: "Moderate",
    humidity: "55-65%",
    wind: "5-10 km/h",
    outfitTips: ["Mask", "Sunglasses", "Light cotton"],
  },
  {
    id: "foggy",
    name: "Foggy",
    icon: Cloud,
    color: "#6b7280",
    bgColor: "rgba(107, 114, 128, 0.1)",
    gradient: "from-gray-500 to-gray-600",
    tempRange: "15-22°C",
    advice: "Warm layers, reflective clothing, scarf",
    uvIndex: "Low",
    humidity: "85-95%",
    wind: "0-5 km/h",
    outfitTips: ["Warm layers", "Scarf", "Reflective clothing"],
  },
  {
    id: "cold",
    name: "Cold",
    icon: CloudSnow,
    color: "#a5f3fc",
    bgColor: "rgba(165, 243, 252, 0.1)",
    gradient: "from-cyan-300 to-cyan-400",
    tempRange: "8-15°C",
    advice: "Sweaters, jackets, warm layers, gloves",
    uvIndex: "Low",
    humidity: "40-50%",
    wind: "10-20 km/h",
    outfitTips: ["Sweater", "Jacket", "Gloves", "Warm socks"],
  },
  {
    id: "very-cold",
    name: "Very Cold",
    icon: CloudSnow,
    color: "#7dd3fc",
    bgColor: "rgba(125, 211, 252, 0.1)",
    gradient: "from-sky-300 to-sky-400",
    tempRange: "2-8°C",
    advice: "Heavy winter wear, woolens, thermals",
    uvIndex: "Very Low",
    humidity: "30-40%",
    wind: "15-25 km/h",
    outfitTips: ["Thermals", "Woolen sweater", "Heavy jacket", "Winter boots"],
  },
  {
    id: "hot",
    name: "Hot",
    icon: Sun,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    gradient: "from-orange-400 to-orange-500",
    tempRange: "35-42°C",
    advice: "Loose cotton, linen, avoid dark colors",
    uvIndex: "Very High",
    humidity: "30-40%",
    wind: "5-15 km/h",
    outfitTips: ["Cotton kurta", "Linen shirt", "Sun hat", "Sunglasses"],
  },
  {
    id: "very-hot",
    name: "Very Hot",
    icon: Sun,
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    gradient: "from-red-400 to-red-500",
    tempRange: "38-45°C",
    advice: "Light cotton, stay hydrated, avoid outdoor",
    uvIndex: "Extreme",
    humidity: "20-30%",
    wind: "5-10 km/h",
    outfitTips: ["Light cotton", "Sun protection", "Hat", "Sunglasses"],
  },
  {
    id: "windy",
    name: "Windy",
    icon: Wind,
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    gradient: "from-gray-500 to-gray-600",
    tempRange: "20-30°C",
    advice: "Secure clothing, avoid loose items",
    uvIndex: "Moderate",
    humidity: "40-50%",
    wind: "30-50 km/h",
    outfitTips: ["Secure fitting clothes", "Jacket", "Closed shoes"],
  },
];

// Indian cities with coordinates
const INDIAN_CITIES = [
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    lat: 19.076,
    lon: 72.8777,
  },
  { id: "delhi", name: "Delhi", state: "Delhi", lat: 28.6139, lon: 77.209 },
  {
    id: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    lat: 12.9716,
    lon: 77.5946,
  },
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    lat: 13.0827,
    lon: 80.2707,
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    lat: 22.5726,
    lon: 88.3639,
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    lat: 17.385,
    lon: 78.4867,
  },
  {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    lat: 18.5204,
    lon: 73.8567,
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    lat: 23.0225,
    lon: 72.5714,
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    lat: 26.9124,
    lon: 75.7873,
  },
  {
    id: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    lat: 26.8467,
    lon: 80.9462,
  },
];

const WeatherWidget = ({
  city = "mumbai",
  onWeatherChange,
  showDetails = true,
  compact = false,
}) => {
  const { isDark } = useTheme();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCity, setSelectedCity] = useState(city);
  const [forecast, setForecast] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Simulate fetching weather data
  const fetchWeather = async (cityId) => {
    setLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      try {
        const cityData = INDIAN_CITIES.find((c) => c.id === cityId);
        const weatherTypes = Object.keys(WEATHER_CONDITIONS);
        const randomWeather =
          weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
        const weatherData = WEATHER_CONDITIONS.find(
          (w) => w.id === randomWeather,
        );

        // Generate random temperature based on weather
        let temp;
        switch (randomWeather) {
          case "sunny":
            temp = Math.floor(Math.random() * 8) + 30;
            break;
          case "hot":
            temp = Math.floor(Math.random() * 7) + 38;
            break;
          case "very-hot":
            temp = Math.floor(Math.random() * 7) + 40;
            break;
          case "cold":
            temp = Math.floor(Math.random() * 7) + 10;
            break;
          case "very-cold":
            temp = Math.floor(Math.random() * 6) + 2;
            break;
          case "rainy":
            temp = Math.floor(Math.random() * 6) + 22;
            break;
          default:
            temp = Math.floor(Math.random() * 10) + 25;
        }

        const currentWeather = {
          ...weatherData,
          city: cityData.name,
          temperature: temp,
          feelsLike: temp - 2,
          humidity: Math.floor(Math.random() * 30) + 40,
          windSpeed: Math.floor(Math.random() * 20) + 5,
          uvIndex: Math.floor(Math.random() * 8) + 3,
          visibility: Math.floor(Math.random() * 5) + 8,
          pressure: Math.floor(Math.random() * 20) + 1000,
          sunrise: "6:30 AM",
          sunset: "6:45 PM",
          airQuality: Math.floor(Math.random() * 100) + 50,
        };

        setWeather(currentWeather);
        onWeatherChange?.(currentWeather);

        // Generate 3-day forecast
        const forecastData = [];
        for (let i = 1; i <= 3; i++) {
          const dayWeather =
            weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
          const dayData = WEATHER_CONDITIONS.find((w) => w.id === dayWeather);
          forecastData.push({
            day: i === 1 ? "Tomorrow" : `Day ${i}`,
            date: new Date(
              Date.now() + i * 24 * 60 * 60 * 1000,
            ).toLocaleDateString("en-IN", { weekday: "short" }),
            ...dayData,
            temp: {
              min: Math.floor(Math.random() * 5) + 20,
              max: Math.floor(Math.random() * 8) + 28,
            },
          });
        }
        setForecast(forecastData);
      } catch (err) {
        setError("Failed to fetch weather data");
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  useEffect(() => {
    fetchWeather(selectedCity);
  }, [selectedCity]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchWeather(selectedCity);
    setTimeout(() => setRefreshing(false), 1000);
  };

  if (loading) {
    return (
      <div
        className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg animate-pulse`}
      >
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
      >
        <div className="flex items-center gap-2 text-red-500">
          <AlertCircle size={16} />
          <span className="text-xs">{error}</span>
        </div>
      </div>
    );
  }

  if (!weather) return null;

  const Icon = weather.icon;

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`p-3 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-lg bg-gradient-to-br ${weather.gradient}`}
            >
              <Icon size={20} className="text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500">{weather.city}</p>
              <p className="text-sm font-semibold">{weather.temperature}°C</p>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            className={`p-1.5 rounded-lg transition-all ${refreshing ? "animate-spin" : ""}`}
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
    >
      {/* City selector and refresh */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-gray-400" />
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className={`text-xs font-medium bg-transparent border-none focus:outline-none ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            {INDIAN_CITIES.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}, {city.state}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={handleRefresh}
          className={`p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all ${
            refreshing ? "animate-spin" : ""
          }`}
        >
          <RefreshCw size={14} />
        </button>
      </div>

      {/* Main weather info */}
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${weather.gradient}`}>
          <Icon size={32} className="text-white" />
        </div>
        <div>
          <p className="text-2xl font-bold">{weather.temperature}°C</p>
          <p className="text-xs text-gray-500">
            Feels like {weather.feelsLike}°C
          </p>
          <p className="text-xs font-medium mt-1">{weather.name}</p>
        </div>
      </div>

      {/* Weather advice */}
      <div
        className={`p-3 rounded-lg mb-4 ${isDark ? "bg-gray-700" : "bg-blue-50"}`}
      >
        <p className={`text-xs ${isDark ? "text-blue-300" : "text-blue-700"}`}>
          <Info size={12} className="inline mr-1" />
          {weather.advice}
        </p>
      </div>

      {/* Weather details */}
      {showDetails && (
        <>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="text-center">
              <Droplets size={14} className="mx-auto mb-1 text-blue-500" />
              <p className="text-xs font-medium">{weather.humidity}%</p>
              <p className="text-[10px] text-gray-500">Humidity</p>
            </div>
            <div className="text-center">
              <Wind size={14} className="mx-auto mb-1 text-cyan-500" />
              <p className="text-xs font-medium">{weather.windSpeed} km/h</p>
              <p className="text-[10px] text-gray-500">Wind</p>
            </div>
            <div className="text-center">
              <Sun size={14} className="mx-auto mb-1 text-yellow-500" />
              <p className="text-xs font-medium">{weather.uvIndex}</p>
              <p className="text-[10px] text-gray-500">UV Index</p>
            </div>
            <div className="text-center">
              <Eye size={14} className="mx-auto mb-1 text-purple-500" />
              <p className="text-xs font-medium">{weather.visibility} km</p>
              <p className="text-[10px] text-gray-500">Visibility</p>
            </div>
          </div>

          {/* Sunrise/Sunset */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <Sunrise size={14} className="text-orange-500" />
              <div>
                <p className="text-[10px] text-gray-500">Sunrise</p>
                <p className="text-xs font-medium">{weather.sunrise}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Sunset size={14} className="text-purple-500" />
              <div>
                <p className="text-[10px] text-gray-500">Sunset</p>
                <p className="text-xs font-medium">{weather.sunset}</p>
              </div>
            </div>
          </div>

          {/* 3-day forecast */}
          {forecast.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs font-medium mb-2">3-Day Forecast</p>
              <div className="grid grid-cols-3 gap-2">
                {forecast.map((day, idx) => {
                  const ForecastIcon = day.icon;
                  return (
                    <div key={idx} className="text-center">
                      <p className="text-[10px] text-gray-500">{day.date}</p>
                      <ForecastIcon
                        size={16}
                        className="mx-auto my-1"
                        style={{ color: day.color }}
                      />
                      <p className="text-[10px] font-medium">{day.temp.max}°</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* Outfit tips */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs font-medium mb-2">What to wear:</p>
        <div className="flex flex-wrap gap-1">
          {weather.outfitTips.map((tip, idx) => (
            <span
              key={idx}
              className="text-[8px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
            >
              {tip}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherWidget;
