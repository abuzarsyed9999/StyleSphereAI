// src/pages/ai-stylist/services/recommendationEngine.js
// ML recommendation algorithms and personalization

/**
 * Get personalized recommendations for user
 * @param {string} userId - User ID
 * @param {Object} preferences - User preferences
 * @returns {Promise<Object>} - Recommendations
 */
export const getPersonalizedRecommendations = async (userId, preferences) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      forYou: generateForYouRecommendations(preferences),
      trending: generateTrendingRecommendations(),
      similarToYourStyle: generateSimilarStyleRecommendations(preferences),
      popularInYourCity: generatePopularInCity(preferences.city),
      basedOnHistory: generateBasedOnHistory(preferences.history),
    };
  } catch (error) {
    console.error("Recommendation Error:", error);
    throw new Error("Failed to generate recommendations.");
  }
};

/**
 * Generate 'For You' recommendations
 * @param {Object} preferences - User preferences
 * @returns {Array} - Recommendations
 */
const generateForYouRecommendations = (preferences) => {
  const recommendations = [];

  // Based on style preferences
  if (preferences.styles?.length) {
    recommendations.push({
      id: "foryou_1",
      type: "collection",
      title: `${preferences.styles[0]} Styles Just For You`,
      description: `Curated picks based on your ${preferences.styles[0]} preference`,
      items: generateMockItems(4),
      reason: "Matches your style profile",
    });
  }

  // Based on occasion
  if (preferences.occasion) {
    recommendations.push({
      id: "foryou_2",
      type: "outfit",
      title: `Perfect for ${preferences.occasion}`,
      description: `Complete outfits for your upcoming ${preferences.occasion}`,
      items: generateMockOutfits(2),
      reason: "Based on your calendar",
    });
  }

  // Based on weather
  if (preferences.weather) {
    recommendations.push({
      id: "foryou_3",
      type: "products",
      title: `${preferences.weather} Weather Essentials`,
      description: `Stay comfortable in ${preferences.weather} weather`,
      items: generateMockItems(3),
      reason: "Weather-appropriate suggestions",
    });
  }

  return recommendations;
};

/**
 * Generate trending recommendations
 * @returns {Array} - Trending items
 */
const generateTrendingRecommendations = () => {
  return [
    {
      id: "trend_1",
      name: "Sustainable Linen Shirt",
      brand: "H&M",
      price: 1999,
      originalPrice: 2999,
      discount: 33,
      image:
        "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
      trend: "Sustainable Fashion",
      popularity: 95,
      trendScore: 98,
    },
    {
      id: "trend_2",
      name: "Indo-Western Jacket",
      brand: "Manyavar",
      price: 4999,
      originalPrice: 6999,
      discount: 28,
      image:
        "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
      trend: "Indo-Western Fusion",
      popularity: 92,
      trendScore: 96,
    },
    {
      id: "trend_3",
      name: "Handloom Cotton Saree",
      brand: "FabIndia",
      price: 3999,
      originalPrice: 5499,
      discount: 27,
      image:
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
      trend: "Handloom Revival",
      popularity: 88,
      trendScore: 94,
    },
    {
      id: "trend_4",
      name: "Minimalist Watch",
      brand: "Titan",
      price: 2999,
      originalPrice: 3999,
      discount: 25,
      image:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
      trend: "Minimalist Luxury",
      popularity: 85,
      trendScore: 92,
    },
  ];
};

/**
 * Generate similar style recommendations
 * @param {Object} preferences - User preferences
 * @returns {Array} - Recommendations
 */
const generateSimilarStyleRecommendations = (preferences) => {
  const styles = preferences.styles || ["casual", "modern"];

  return [
    {
      id: "similar_1",
      name: `${styles[0]} Essential Tee`,
      brand: "H&M",
      price: 899,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      matchScore: 95,
    },
    {
      id: "similar_2",
      name: `${styles[1]} Style Jeans`,
      brand: "Levi's",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
      matchScore: 92,
    },
    {
      id: "similar_3",
      name: "Classic Sneakers",
      brand: "Nike",
      price: 5999,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
      matchScore: 88,
    },
  ];
};

/**
 * Generate popular in city recommendations
 * @param {string} city - City name
 * @returns {Array} - Recommendations
 */
const generatePopularInCity = (city = "Mumbai") => {
  return [
    {
      id: "city_1",
      name: `Trending in ${city}`,
      items: generateMockItems(3),
      reason: `Most loved styles in ${city}`,
    },
    {
      id: "city_2",
      name: `${city} Style Icons`,
      items: generateMockItems(2),
      reason: `Inspired by local fashion`,
    },
  ];
};

/**
 * Generate recommendations based on history
 * @param {Array} history - User history
 * @returns {Array} - Recommendations
 */
const generateBasedOnHistory = (history = []) => {
  return [
    {
      id: "history_1",
      name: "You might also like",
      items: generateMockItems(3),
      reason: "Based on your recent views",
    },
    {
      id: "history_2",
      name: "Complete the look",
      items: generateMockItems(2),
      reason: "Items that go well with your past purchases",
    },
  ];
};

/**
 * Get outfit recommendations for occasion
 * @param {string} occasion - Occasion type
 * @returns {Promise<Array>} - Outfit recommendations
 */
export const getOccasionRecommendations = async (occasion) => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return generateMockOutfits(4).map((outfit) => ({
    ...outfit,
    occasion,
    matchScore: Math.floor(Math.random() * 20) + 80,
  }));
};

/**
 * Get budget-friendly recommendations
 * @param {number} budget - Max budget
 * @returns {Promise<Array>} - Budget recommendations
 */
export const getBudgetRecommendations = async (budget) => {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return generateMockItems(5).map((item) => ({
    ...item,
    price: Math.min(item.price, budget * 0.8),
    originalPrice: item.price,
    savings: item.price - Math.min(item.price, budget * 0.8),
  }));
};

/**
 * Get color-matched recommendations
 * @param {string} color - Base color
 * @returns {Promise<Array>} - Color recommendations
 */
export const getColorMatchedRecommendations = async (color) => {
  await new Promise((resolve) => setTimeout(resolve, 600));

  return generateMockItems(4).map((item) => ({
    ...item,
    color,
    matchScore: Math.floor(Math.random() * 15) + 85,
  }));
};

/**
 * Generate mock items for development
 * @param {number} count - Number of items
 * @returns {Array} - Mock items
 */
const generateMockItems = (count) => {
  const items = [];
  const categories = ["shirt", "pants", "shoes", "accessory"];
  const brands = ["H&M", "Zara", "Levi's", "Bata", "Nike", "Adidas"];

  for (let i = 0; i < count; i++) {
    items.push({
      id: `item_${Date.now()}_${i}`,
      name: `${categories[i % categories.length].charAt(0).toUpperCase() + categories[i % categories.length].slice(1)} ${i + 1}`,
      price: Math.floor(Math.random() * 1500) + 500,
      brand: brands[Math.floor(Math.random() * brands.length)],
      category: categories[i % categories.length],
      image: `https://images.unsplash.com/photo-${1500000000 + i}?w=500`,
    });
  }
  return items;
};

/**
 * Generate mock outfits for development
 * @param {number} count - Number of outfits
 * @returns {Array} - Mock outfits
 */
const generateMockOutfits = (count) => {
  const outfits = [];

  for (let i = 0; i < count; i++) {
    outfits.push({
      id: `outfit_${Date.now()}_${i}`,
      name: `Outfit ${i + 1}`,
      items: generateMockItems(3),
      totalPrice: Math.floor(Math.random() * 5000) + 2000,
      image:
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500",
    });
  }
  return outfits;
};

export default {
  getPersonalizedRecommendations,
  getOccasionRecommendations,
  getBudgetRecommendations,
  getColorMatchedRecommendations,
};
