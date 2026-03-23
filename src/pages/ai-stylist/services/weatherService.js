// src/pages/ai-stylist/services/weatherService.js
// Weather API integration and data fetching

// Weather API configuration
const WEATHER_API_CONFIG = {
  key: process.env.REACT_APP_WEATHER_API_KEY,
  baseUrl: "https://api.openweathermap.org/data/2.5",
  units: "metric", // Celsius
};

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

/**
 * Get current weather for city
 * @param {string} cityId - City identifier
 * @returns {Promise<Object>} - Weather data
 */
export const getCurrentWeather = async (cityId = "mumbai") => {
  try {
    // In production, use real API
    // const response = await fetch(
    //   `${WEATHER_API_CONFIG.baseUrl}/weather?lat=${INDIAN_CITIES[cityId].lat}&lon=${INDIAN_CITIES[cityId].lon}&appid=${WEATHER_API_CONFIG.key}&units=${WEATHER_API_CONFIG.units}`
    // );
    // return await response.json();

    // Mock data for development
    await new Promise((resolve) => setTimeout(resolve, 500));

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

    return {
      city: INDIAN_CITIES[cityId].name,
      condition: randomType,
      temperature: getRandomTemp(randomType),
      feelsLike: getRandomTemp(randomType) - 2,
      humidity: Math.floor(Math.random() * 30) + 40,
      windSpeed: Math.floor(Math.random() * 20) + 5,
      pressure: Math.floor(Math.random() * 20) + 1000,
      visibility: Math.floor(Math.random() * 5) + 8,
      uvIndex: Math.floor(Math.random() * 8) + 3,
      sunrise: "6:30 AM",
      sunset: "6:45 PM",
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("Weather API Error:", error);
    throw new Error("Failed to fetch weather data.");
  }
};

/**
 * Get weather forecast for city
 * @param {string} cityId - City identifier
 * @param {number} days - Number of days
 * @returns {Promise<Array>} - Forecast data
 */
export const getWeatherForecast = async (cityId = "mumbai", days = 5) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 700));

    const forecast = [];
    const weatherTypes = ["sunny", "cloudy", "rainy", "partlyCloudy", "windy"];

    for (let i = 1; i <= days; i++) {
      const type =
        weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
      forecast.push({
        day: i === 1 ? "Tomorrow" : `Day ${i}`,
        date: new Date(Date.now() + i * 86400000).toLocaleDateString("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short",
        }),
        condition: type,
        temperature: {
          min: Math.floor(Math.random() * 8) + 20,
          max: Math.floor(Math.random() * 8) + 28,
        },
        humidity: Math.floor(Math.random() * 30) + 40,
        windSpeed: Math.floor(Math.random() * 20) + 5,
        precipitation: Math.floor(Math.random() * 60),
      });
    }

    return forecast;
  } catch (error) {
    console.error("Forecast API Error:", error);
    throw new Error("Failed to fetch weather forecast.");
  }
};

/**
 * Get weather by coordinates
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} - Weather data
 */
export const getWeatherByCoordinates = async (lat, lon) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      location: "Current Location",
      condition: "sunny",
      temperature: 28,
      feelsLike: 26,
      humidity: 55,
      windSpeed: 8,
    };
  } catch (error) {
    console.error("Weather API Error:", error);
    throw new Error("Failed to fetch weather data.");
  }
};

/**
 * Get air quality data
 * @param {string} cityId - City identifier
 * @returns {Promise<Object>} - Air quality data
 */
export const getAirQuality = async (cityId = "mumbai") => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const aqi = Math.floor(Math.random() * 200) + 50;
    let level = "Moderate";
    let color = "#fbbf24";

    if (aqi <= 50) {
      level = "Good";
      color = "#10b981";
    } else if (aqi <= 100) {
      level = "Moderate";
      color = "#fbbf24";
    } else if (aqi <= 150) {
      level = "Unhealthy for Sensitive";
      color = "#f97316";
    } else if (aqi <= 200) {
      level = "Unhealthy";
      color = "#ef4444";
    } else {
      level = "Very Unhealthy";
      color = "#8b5cf6";
    }

    return {
      aqi,
      level,
      color,
      components: {
        pm25: Math.floor(Math.random() * 100),
        pm10: Math.floor(Math.random() * 150),
        o3: Math.floor(Math.random() * 50),
        no2: Math.floor(Math.random() * 40),
        so2: Math.floor(Math.random() * 20),
        co: Math.floor(Math.random() * 10),
      },
      dominant: "PM2.5",
      advice: getAirQualityAdvice(aqi),
    };
  } catch (error) {
    console.error("Air Quality API Error:", error);
    throw new Error("Failed to fetch air quality data.");
  }
};

/**
 * Get air quality advice
 * @param {number} aqi - Air quality index
 * @returns {string} - Advice
 */
const getAirQualityAdvice = (aqi) => {
  if (aqi <= 50) return "Great day for outdoor activities!";
  if (aqi <= 100)
    return "Air quality is acceptable. Sensitive individuals should limit outdoor time.";
  if (aqi <= 150) return "Sensitive groups should reduce outdoor exertion.";
  if (aqi <= 200) return "Avoid prolonged outdoor activities.";
  return "Stay indoors and use air purifier if possible.";
};

/**
 * Get weather alerts for city
 * @param {string} cityId - City identifier
 * @returns {Promise<Array>} - Weather alerts
 */
export const getWeatherAlerts = async (cityId = "mumbai") => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const cityName = INDIAN_CITIES[cityId]?.name || "Mumbai";
    const alerts = [];

    // Randomly generate alerts
    if (Math.random() > 0.7) {
      alerts.push({
        type: "rain",
        severity: "moderate",
        title: "Heavy Rain Expected",
        description: `${cityName} may experience heavy rainfall in the next 24 hours.`,
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 86400000).toISOString(),
        instructions: "Carry umbrella, avoid waterlogged areas.",
      });
    }

    if (Math.random() > 0.8) {
      alerts.push({
        type: "heat",
        severity: "high",
        title: "Heat Wave Warning",
        description: `${cityName} is under heat wave conditions.`,
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 172800000).toISOString(),
        instructions: "Stay hydrated, avoid direct sun exposure.",
      });
    }

    return alerts;
  } catch (error) {
    console.error("Weather Alert Error:", error);
    throw new Error("Failed to fetch weather alerts.");
  }
};

/**
 * Get UV index data
 * @param {string} cityId - City identifier
 * @returns {Promise<Object>} - UV index data
 */
export const getUVIndex = async (cityId = "mumbai") => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 400));

    const uv = Math.floor(Math.random() * 11) + 1;
    let level = "Low";
    let advice = "No protection needed";

    if (uv <= 2) {
      level = "Low";
      advice = "No protection needed";
    } else if (uv <= 5) {
      level = "Moderate";
      advice = "Wear sunscreen, sunglasses";
    } else if (uv <= 7) {
      level = "High";
      advice = "Apply SPF 30+, wear hat and sunglasses";
    } else if (uv <= 10) {
      level = "Very High";
      advice = "SPF 50+, protective clothing, avoid midday sun";
    } else {
      level = "Extreme";
      advice = "Stay indoors, complete protection needed";
    }

    return {
      uv,
      level,
      advice,
      maxTime: "12:00 PM - 3:00 PM",
      protection: getUVProtection(uv),
    };
  } catch (error) {
    console.error("UV Index Error:", error);
    throw new Error("Failed to fetch UV index.");
  }
};

/**
 * Get UV protection recommendations
 * @param {number} uv - UV index
 * @returns {Object} - Protection recommendations
 */
const getUVProtection = (uv) => {
  if (uv <= 2)
    return { sunscreen: "Not needed", hat: false, sunglasses: false };
  if (uv <= 5) return { sunscreen: "SPF 15+", hat: false, sunglasses: true };
  if (uv <= 7) return { sunscreen: "SPF 30+", hat: true, sunglasses: true };
  return { sunscreen: "SPF 50+", hat: true, sunglasses: true, clothing: true };
};

/**
 * Get random temperature based on weather type
 * @param {string} type - Weather type
 * @returns {number} - Temperature
 */
const getRandomTemp = (type) => {
  switch (type) {
    case "hot":
      return Math.floor(Math.random() * 7) + 38;
    case "cold":
      return Math.floor(Math.random() * 8) + 10;
    case "sunny":
      return Math.floor(Math.random() * 8) + 28;
    case "rainy":
      return Math.floor(Math.random() * 6) + 22;
    default:
      return Math.floor(Math.random() * 10) + 25;
  }
};

export default {
  getCurrentWeather,
  getWeatherForecast,
  getWeatherByCoordinates,
  getAirQuality,
  getWeatherAlerts,
  getUVIndex,
  INDIAN_CITIES,
};
