// src/pages/ai-stylist/hooks/useWeather.js
import { useState, useEffect, useCallback } from "react";

// Indian cities with coordinates
const INDIAN_CITIES = {
  mumbai: { name: "Mumbai", lat: 19.076, lon: 72.8777 },
  delhi: { name: "Delhi", lat: 28.6139, lon: 77.209 },
  bangalore: { name: "Bangalore", lat: 12.9716, lon: 77.5946 },
  chennai: { name: "Chennai", lat: 13.0827, lon: 80.2707 },
  kolkata: { name: "Kolkata", lat: 22.5726, lon: 88.3639 },
  hyderabad: { name: "Hyderabad", lat: 17.385, lon: 78.4867 },
  pune: { name: "Pune", lat: 18.5204, lon: 73.8567 },
  ahmedabad: { name: "Ahmedabad", lat: 23.0225, lon: 72.5714 },
  jaipur: { name: "Jaipur", lat: 26.9124, lon: 75.7873 },
  lucknow: { name: "Lucknow", lat: 26.8467, lon: 80.9462 },
};

// Weather conditions mapping
const WEATHER_CONDITIONS = {
  sunny: {
    label: "Sunny",
    icon: "Sun",
    color: "#fbbf24",
    advice: "Light cotton clothes, sunglasses, hat",
    uvIndex: "High",
  },
  cloudy: {
    label: "Cloudy",
    icon: "Cloud",
    color: "#94a3b8",
    advice: "Light jacket recommended",
    uvIndex: "Moderate",
  },
  rainy: {
    label: "Rainy",
    icon: "CloudRain",
    color: "#3b82f6",
    advice: "Carry umbrella, waterproof shoes",
    uvIndex: "Low",
  },
  partlyCloudy: {
    label: "Partly Cloudy",
    icon: "CloudSun",
    color: "#64748b",
    advice: "Comfortable for most outfits",
    uvIndex: "Moderate",
  },
  windy: {
    label: "Windy",
    icon: "Wind",
    color: "#64748b",
    advice: "Secure clothing, avoid loose items",
    uvIndex: "Moderate",
  },
  hot: {
    label: "Hot",
    icon: "Flame",
    color: "#f97316",
    advice: "Loose cotton, linen, stay hydrated",
    uvIndex: "Very High",
  },
  cold: {
    label: "Cold",
    icon: "Snowflake",
    color: "#a5f3fc",
    advice: "Warm layers, jacket, scarf",
    uvIndex: "Low",
  },
};

export const useWeather = (initialCity = "mumbai") => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [city, setCity] = useState(initialCity);
  const [unit, setUnit] = useState("celsius"); // celsius or fahrenheit

  // Fetch weather data when city changes
  useEffect(() => {
    fetchWeather();
  }, [city]);

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);

    try {
      // In production, replace with actual API call
      // const response = await fetch(
      //   `https://api.openweathermap.org/data/2.5/weather?lat=${INDIAN_CITIES[city].lat}&lon=${INDIAN_CITIES[city].lon}&appid=YOUR_API_KEY&units=metric`
      // );
      // const data = await response.json();

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock weather data
      const weatherTypes = [
        "sunny",
        "cloudy",
        "rainy",
        "partlyCloudy",
        "windy",
        "hot",
        "cold",
      ];
      const randomType =
        weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
      const condition = WEATHER_CONDITIONS[randomType];

      // Generate temperature based on condition
      let temp;
      switch (randomType) {
        case "hot":
          temp = Math.floor(Math.random() * 7) + 35;
          break;
        case "cold":
          temp = Math.floor(Math.random() * 8) + 10;
          break;
        case "sunny":
          temp = Math.floor(Math.random() * 8) + 28;
          break;
        case "rainy":
          temp = Math.floor(Math.random() * 6) + 22;
          break;
        default:
          temp = Math.floor(Math.random() * 10) + 25;
      }

      const currentWeather = {
        city: INDIAN_CITIES[city].name,
        condition: randomType,
        label: condition.label,
        icon: condition.icon,
        color: condition.color,
        temperature: temp,
        feelsLike: temp - Math.floor(Math.random() * 3) - 1,
        humidity: Math.floor(Math.random() * 30) + 40,
        windSpeed: Math.floor(Math.random() * 20) + 5,
        uvIndex: condition.uvIndex,
        advice: condition.advice,
        sunrise: "6:30 AM",
        sunset: "6:45 PM",
        updatedAt: new Date().toISOString(),
      };

      setWeather(currentWeather);

      // Generate 5-day forecast
      const forecastData = [];
      for (let i = 1; i <= 5; i++) {
        const dayType =
          weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
        const dayCondition = WEATHER_CONDITIONS[dayType];

        forecastData.push({
          day:
            i === 1
              ? "Tomorrow"
              : new Date(Date.now() + i * 86400000).toLocaleDateString(
                  "en-IN",
                  { weekday: "short" },
                ),
          condition: dayType,
          label: dayCondition.label,
          icon: dayCondition.icon,
          color: dayCondition.color,
          temp: {
            min: Math.floor(Math.random() * 5) + 20,
            max: Math.floor(Math.random() * 8) + 25,
          },
        });
      }

      setForecast(forecastData);
    } catch (err) {
      setError("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  // Refresh weather data
  const refreshWeather = useCallback(() => {
    fetchWeather();
  }, [city]);

  // Convert temperature based on unit
  const convertTemp = useCallback(
    (celsius) => {
      if (unit === "fahrenheit") {
        return Math.round((celsius * 9) / 5 + 32);
      }
      return celsius;
    },
    [unit],
  );

  // Get weather advice for outfit
  const getOutfitAdvice = useCallback(() => {
    if (!weather) return "";

    const temp = weather.temperature;
    const condition = weather.condition;

    if (temp >= 35 || condition === "hot") {
      return "Light cotton, linen, avoid dark colors";
    } else if (temp <= 15 || condition === "cold") {
      return "Warm layers, jacket, scarf recommended";
    } else if (condition === "rainy") {
      return "Waterproof jacket, umbrella, water-resistant shoes";
    } else if (condition === "windy") {
      return "Secure fitting clothes, avoid loose items";
    } else {
      return "Comfortable casual wear works well";
    }
  }, [weather]);

  return {
    loading,
    error,
    weather,
    forecast,
    city,
    unit,
    setCity,
    setUnit,
    refreshWeather,
    convertTemp,
    getOutfitAdvice,
    cities: INDIAN_CITIES,
  };
};

export default useWeather;
