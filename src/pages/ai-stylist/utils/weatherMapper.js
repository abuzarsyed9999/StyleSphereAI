// src/pages/ai-stylist/utils/weatherMapper.js
// Map weather conditions to outfit recommendations

import { WEATHER_CONDITIONS } from "../data/weather";

/**
 * Get outfit recommendation based on weather
 * @param {Object} weather - Weather data
 * @returns {Object} - Outfit recommendations
 */
export const getOutfitFromWeather = (weather) => {
  if (!weather) return getDefaultRecommendation();

  const condition = weather.condition || "sunny";
  const temp = weather.temperature || 25;
  const weatherData =
    WEATHER_CONDITIONS.find((w) => w.id === condition) || WEATHER_CONDITIONS[0];

  return {
    condition: weatherData.name,
    temperature: temp,
    advice: weatherData.advice,
    outfitTips: weatherData.outfitTips || [],
    fabrics: weatherData.fabrics || [],
    colors: weatherData.colors || [],
    unsuitable: weatherData.unsuitable || [],
    uvIndex: weatherData.uvIndex,
    humidity: weatherData.humidity,
    wind: weatherData.wind,
  };
};

/**
 * Get default recommendation
 * @returns {Object} - Default outfit
 */
const getDefaultRecommendation = () => ({
  condition: "Sunny",
  temperature: 25,
  advice: "Light cotton fabrics, comfortable wear",
  outfitTips: ["Cotton shirt", "Jeans", "Sneakers"],
  fabrics: ["Cotton", "Linen"],
  colors: ["Light colors", "White"],
  unsuitable: ["Dark colors", "Heavy fabrics"],
  uvIndex: "Moderate",
});

/**
 * Get temperature-based outfit
 * @param {number} temp - Temperature in Celsius
 * @returns {Object} - Outfit suggestions
 */
export const getOutfitByTemperature = (temp) => {
  if (temp >= 35) {
    return {
      range: "Very Hot (35°C+)",
      advice: "Light cotton, linen, stay hydrated",
      items: ["Cotton kurta", "Linen shirt", "Shorts", "Sun hat"],
      fabrics: ["Cotton", "Linen", "Khadi"],
      colors: ["White", "Pastels", "Light colors"],
      avoid: ["Dark colors", "Synthetic", "Layering"],
    };
  } else if (temp >= 30) {
    return {
      range: "Hot (30-35°C)",
      advice: "Light fabrics, sunglasses, hat",
      items: ["Cotton t-shirt", "Linen pants", "Sandals", "Sunglasses"],
      fabrics: ["Cotton", "Linen", "Chambray"],
      colors: ["White", "Light blue", "Beige"],
      avoid: ["Dark colors", "Heavy fabrics"],
    };
  } else if (temp >= 25) {
    return {
      range: "Warm (25-30°C)",
      advice: "Comfortable cotton, light layers",
      items: ["T-shirt", "Jeans", "Sneakers", "Light jacket"],
      fabrics: ["Cotton", "Denim", "Light blends"],
      colors: ["Any"],
      avoid: ["Heavy wool", "Thermals"],
    };
  } else if (temp >= 20) {
    return {
      range: "Pleasant (20-25°C)",
      advice: "Light layers, comfortable",
      items: ["Long sleeve", "Jeans", "Jacket", "Closed shoes"],
      fabrics: ["Cotton", "Polyester", "Light wool"],
      colors: ["Any"],
      avoid: ["Heavy winter wear"],
    };
  } else if (temp >= 15) {
    return {
      range: "Cool (15-20°C)",
      advice: "Sweater or light jacket",
      items: ["Sweater", "Jeans", "Jacket", "Boots"],
      fabrics: ["Wool blend", "Fleece", "Cotton"],
      colors: ["Earthy tones", "Burgundy"],
      avoid: ["Summer fabrics"],
    };
  } else if (temp >= 10) {
    return {
      range: "Cold (10-15°C)",
      advice: "Warm layers, jacket",
      items: ["Warm sweater", "Jacket", "Jeans", "Boots", "Scarf"],
      fabrics: ["Wool", "Fleece", "Thermal"],
      colors: ["Dark", "Burgundy", "Navy"],
      avoid: ["Light cotton", "Linen"],
    };
  } else {
    return {
      range: "Very Cold (<10°C)",
      advice: "Heavy winter wear, multiple layers",
      items: [
        "Thermals",
        "Wool sweater",
        "Heavy jacket",
        "Winter boots",
        "Gloves",
        "Scarf",
      ],
      fabrics: ["Heavy wool", "Pashmina", "Fleece", "Thermal"],
      colors: ["Dark", "Black", "Navy", "Gray"],
      avoid: ["Summer fabrics", "Light layers"],
    };
  }
};

/**
 * Get outfit by weather condition
 * @param {string} condition - Weather condition (sunny, rainy, etc.)
 * @returns {Object} - Condition-specific outfit
 */
export const getOutfitByCondition = (condition) => {
  const conditionMap = {
    sunny: {
      advice: "Light cotton, sunglasses, hat",
      items: ["Cotton shirt", "Shorts", "Sunglasses", "Sun hat"],
      accessories: ["Sunglasses", "Hat", "Sun screen"],
    },
    rainy: {
      advice: "Waterproof jacket, umbrella, water-resistant shoes",
      items: ["Raincoat", "Waterproof shoes", "Quick-dry clothes"],
      accessories: ["Umbrella", "Rain cover for bag"],
    },
    cloudy: {
      advice: "Light jacket, comfortable layers",
      items: ["Long sleeve", "Light jacket", "Jeans"],
      accessories: ["Scarf optional"],
    },
    windy: {
      advice: "Secure clothing, avoid loose items",
      items: ["Fitted jacket", "Closed shoes", "Secure accessories"],
      accessories: ["Secure hat", "Scarf"],
    },
    cold: {
      advice: "Warm layers, sweater, jacket",
      items: ["Sweater", "Jacket", "Jeans", "Boots"],
      accessories: ["Scarf", "Gloves"],
    },
    hot: {
      advice: "Light, breathable fabrics, stay cool",
      items: ["Cotton t-shirt", "Shorts", "Sandals"],
      accessories: ["Sunglasses", "Cap"],
    },
  };

  return conditionMap[condition] || conditionMap.sunny;
};

/**
 * Get UV protection advice
 * @param {string} uvIndex - UV index level
 * @returns {Object} - UV protection tips
 */
export const getUVProtectionAdvice = (uvIndex) => {
  const uvMap = {
    Low: {
      advice: "No protection needed",
      items: ["Regular clothing"],
    },
    Moderate: {
      advice: "Some protection recommended",
      items: ["Hat", "Sunglasses"],
    },
    High: {
      advice: "Protection needed",
      items: ["Hat", "Sunglasses", "Sun screen"],
    },
    "Very High": {
      advice: "Extra protection required",
      items: ["Wide hat", "Sunglasses", "Sun screen", "Cover-up"],
    },
    Extreme: {
      advice: "Avoid sun exposure",
      items: ["Full coverage", "Sun hat", "Sunglasses", "SPF 50+"],
    },
  };

  return uvMap[uvIndex] || uvMap["Moderate"];
};

/**
 * Get season-based outfit
 * @param {string} season - Season (summer, winter, monsoon, spring)
 * @returns {Object} - Seasonal outfit recommendations
 */
export const getOutfitBySeason = (season) => {
  const seasonMap = {
    summer: {
      name: "Summer",
      advice: "Light, breathable fabrics, light colors",
      wardrobe: ["Cotton shirts", "Linen pants", "Shorts", "Sandals"],
      colors: ["White", "Pastels", "Light blue"],
      fabrics: ["Cotton", "Linen", "Chambray"],
    },
    winter: {
      name: "Winter",
      advice: "Warm layers, woolens, dark colors",
      wardrobe: ["Sweaters", "Jackets", "Jeans", "Boots", "Scarves"],
      colors: ["Dark", "Burgundy", "Navy", "Gray"],
      fabrics: ["Wool", "Pashmina", "Fleece", "Thermal"],
    },
    monsoon: {
      name: "Monsoon",
      advice: "Waterproof gear, quick-dry fabrics",
      wardrobe: ["Raincoat", "Waterproof shoes", "Quick-dry clothes"],
      colors: ["Dark colors", "Navy", "Green"],
      fabrics: ["Nylon", "Polyester", "Waterproof"],
    },
    spring: {
      name: "Spring",
      advice: "Light layers, floral prints",
      wardrobe: ["Light jackets", "Floral dresses", "Pastels"],
      colors: ["Pastels", "Florals", "Light green"],
      fabrics: ["Cotton", "Linen", "Light wool"],
    },
    autumn: {
      name: "Autumn",
      advice: "Earthy tones, cozy layers",
      wardrobe: ["Sweaters", "Jackets", "Boots", "Scarves"],
      colors: ["Orange", "Brown", "Mustard", "Olive"],
      fabrics: ["Wool blend", "Cotton", "Leather"],
    },
  };

  return seasonMap[season] || seasonMap.summer;
};

/**
 * Get weather-appropriate colors
 * @param {Object} weather - Weather data
 * @returns {Array} - Recommended colors
 */
export const getWeatherColors = (weather) => {
  const condition = weather?.condition || "sunny";

  const colorMap = {
    sunny: ["White", "Pastels", "Light blue", "Yellow"],
    hot: ["White", "Light gray", "Beige", "Light pink"],
    rainy: ["Navy", "Green", "Gray", "Dark colors"],
    cloudy: ["Any colors work"],
    cold: ["Burgundy", "Navy", "Gray", "Dark green"],
    windy: ["Any", "Avoid light colors that show dirt"],
  };

  return colorMap[condition] || colorMap.sunny;
};

/**
 * Get complete weather-based styling guide
 * @param {Object} weather - Weather data
 * @returns {Object} - Complete styling guide
 */
export const getWeatherStylingGuide = (weather) => {
  const tempOutfit = getOutfitByTemperature(weather?.temperature);
  const conditionOutfit = getOutfitByCondition(weather?.condition);
  const uvAdvice = getUVProtectionAdvice(weather?.uvIndex);
  const seasonOutfit = getOutfitBySeason(weather?.season);

  return {
    temperature: tempOutfit,
    condition: conditionOutfit,
    uv: uvAdvice,
    season: seasonOutfit,
    combined: {
      advice: `${tempOutfit.advice} ${conditionOutfit.advice}`.trim(),
      items: [...new Set([...tempOutfit.items, ...conditionOutfit.items])],
      colors: getWeatherColors(weather),
    },
  };
};

export default {
  getOutfitFromWeather,
  getOutfitByTemperature,
  getOutfitByCondition,
  getUVProtectionAdvice,
  getOutfitBySeason,
  getWeatherColors,
  getWeatherStylingGuide,
};
