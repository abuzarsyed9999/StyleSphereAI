// src/pages/ai-stylist/services/outfitGenerator.js
// Core outfit generation logic and algorithms

import { calculateOutfitTotal } from "../utils/outfitCalculations";
import { matchWeather } from "../utils/weatherMapper";
import { matchOccasion } from "../utils/styleMatcher";
import { STYLES } from "../data/styles";
import { COLORS } from "../data/colors";
import { FABRICS } from "../data/fabrics";

/**
 * Generate complete outfit based on parameters
 * @param {Object} params - Generation parameters
 * @returns {Object} - Generated outfit
 */
export const generateOutfit = (params) => {
  const {
    occasion = "casual",
    mood = "relaxed",
    weather = "sunny",
    budget = 5000,
    bodyType = "average",
    gender = "unisex",
    preferences = {},
  } = params;

  // Generate items based on parameters
  const items = generateItems({
    occasion,
    mood,
    weather,
    budget: budget / 3, // Per item budget
    bodyType,
    gender,
  });

  // Calculate outfit details
  const totals = calculateOutfitTotal(items);
  const matchScore = calculateMatchScore(items, params);
  const versatility = calculateVersatility(items);

  return {
    id: `outfit_${Date.now()}`,
    name: generateOutfitName(occasion, mood),
    items,
    totalPrice: totals.total,
    originalTotal: totals.originalTotal,
    savings: totals.savings,
    discountPercent: totals.discountPercent,
    matchScore,
    versatility,
    occasion,
    mood,
    weather,
    gender,
    tags: generateTags(items),
    colors: extractColors(items),
    fabrics: extractFabrics(items),
    image: items[0]?.image || "",
    createdAt: new Date().toISOString(),
  };
};

/**
 * Generate multiple outfit options
 * @param {Object} params - Generation parameters
 * @param {number} count - Number of outfits
 * @returns {Array} - Outfit options
 */
export const generateOutfitOptions = (params, count = 5) => {
  const outfits = [];

  for (let i = 0; i < count; i++) {
    const variation = {
      ...params,
      mood: params.mood || getRandomMood(),
      budget: params.budget * (0.8 + Math.random() * 0.4),
    };
    outfits.push(generateOutfit(variation));
  }

  // Sort by match score
  return outfits.sort((a, b) => b.matchScore - a.matchScore);
};

/**
 * Generate items for outfit
 * @param {Object} params - Item parameters
 * @returns {Array} - Generated items
 */
const generateItems = (params) => {
  const { occasion, mood, weather, budget, bodyType, gender } = params;

  const items = [];
  const categories = getCategoryPriorities(occasion, mood);

  categories.forEach((category, index) => {
    const itemBudget = budget * (1 - index * 0.1); // Decreasing budget for accessories
    const item = generateItem({
      category,
      occasion,
      mood,
      weather,
      budget: itemBudget,
      bodyType,
      gender,
    });
    if (item) items.push(item);
  });

  return items;
};

/**
 * Generate single item
 * @param {Object} params - Item parameters
 * @returns {Object} - Generated item
 */
const generateItem = (params) => {
  const { category, occasion, mood, weather, budget, bodyType, gender } =
    params;

  // Get appropriate styles for this category
  const styles = getStylesForCategory(category, occasion, mood);
  const colors = getColorsForMood(mood);
  const fabrics = getFabricsForWeather(weather);

  const price = Math.floor(budget * (0.9 + Math.random() * 0.2));
  const originalPrice = Math.floor(price * (1 + Math.random() * 0.3));

  return {
    id: `item_${Date.now()}_${category}`,
    name: generateItemName(category, styles[0]),
    category,
    type: category,
    price,
    originalPrice,
    brand: getRandomBrand(category),
    style: styles[0],
    color: colors[Math.floor(Math.random() * colors.length)],
    fabric: fabrics[Math.floor(Math.random() * fabrics.length)],
    image: `https://images.unsplash.com/photo-${1500000000 + Math.floor(Math.random() * 10)}?w=500`,
    size: getDefaultSize(bodyType, gender),
    matchScore: Math.floor(Math.random() * 20) + 80,
    tags: [occasion, mood, category],
  };
};

/**
 * Get category priorities based on occasion
 * @param {string} occasion - Occasion type
 * @param {string} mood - Mood type
 * @returns {Array} - Category priorities
 */
const getCategoryPriorities = (occasion, mood) => {
  const baseCategories = ["tops", "bottoms", "footwear", "accessories"];

  if (occasion === "wedding" || occasion === "festival") {
    return ["ethnic", "bottoms", "footwear", "accessories"];
  }

  if (occasion === "formal" || occasion === "interview") {
    return ["formal", "bottoms", "footwear", "watch"];
  }

  if (occasion === "party") {
    return ["party", "bottoms", "footwear", "accessories"];
  }

  return baseCategories;
};

/**
 * Get styles for category
 * @param {string} category - Item category
 * @param {string} occasion - Occasion type
 * @param {string} mood - Mood type
 * @returns {Array} - Suitable styles
 */
const getStylesForCategory = (category, occasion, mood) => {
  const styleMap = {
    tops: ["casual", "formal", "ethnic", "party"],
    bottoms: ["jeans", "chinos", "trousers", "shorts"],
    footwear: ["sneakers", "formal", "sandals", "boots"],
    accessories: ["watch", "bag", "jewelry", "belt"],
    ethnic: ["kurta", "sherwani", "lehenga", "saree"],
    formal: ["blazer", "suit", "dress", "shirt"],
    party: ["dress", "blazer", "heels", "jumpsuit"],
  };

  return styleMap[category] || styleMap.tops;
};

/**
 * Get colors for mood
 * @param {string} mood - Mood type
 * @returns {Array} - Color suggestions
 */
const getColorsForMood = (mood) => {
  const colorMap = {
    confident: ["Red", "Black", "Navy"],
    romantic: ["Pink", "Lavender", "Rose"],
    relaxed: ["Beige", "Sage", "Sky Blue"],
    energetic: ["Orange", "Yellow", "Hot Pink"],
    professional: ["Navy", "Gray", "White"],
    creative: ["Purple", "Teal", "Mustard"],
    mysterious: ["Black", "Charcoal", "Deep Purple"],
    playful: ["Bright", "Multicolor", "Patterns"],
  };

  return colorMap[mood] || ["Blue", "Black", "White"];
};

/**
 * Get fabrics for weather
 * @param {string} weather - Weather condition
 * @returns {Array} - Suitable fabrics
 */
const getFabricsForWeather = (weather) => {
  const fabricMap = {
    sunny: ["Cotton", "Linen", "Chambray"],
    hot: ["Cotton", "Linen", "Khadi"],
    rainy: ["Nylon", "Polyester", "Waterproof"],
    cloudy: ["Cotton", "Denim", "Light wool"],
    cold: ["Wool", "Fleece", "Thermal"],
    windy: ["Denim", "Polyester", "Fitted"],
  };

  return fabricMap[weather] || ["Cotton", "Polyester"];
};

/**
 * Generate outfit name
 * @param {string} occasion - Occasion type
 * @param {string} mood - Mood type
 * @returns {string} - Outfit name
 */
const generateOutfitName = (occasion, mood) => {
  const names = [
    `${mood} ${occasion}`,
    `${occasion} Elegance`,
    `${mood} Vibes`,
    `Perfect ${occasion}`,
    `${mood} Look`,
  ];
  return names[Math.floor(Math.random() * names.length)];
};

/**
 * Generate item name
 * @param {string} category - Item category
 * @param {string} style - Style type
 * @returns {string} - Item name
 */
const generateItemName = (category, style) => {
  const names = {
    tops: ["Classic Shirt", "Casual Tee", "Formal Blouse"],
    bottoms: ["Slim Jeans", "Chino Pants", "Formal Trousers"],
    footwear: ["Running Shoes", "Formal Shoes", "Casual Sneakers"],
    accessories: ["Analog Watch", "Leather Belt", "Sunglasses"],
    ethnic: ["Silk Kurta", "Designer Saree", "Sherwani"],
    formal: ["Business Suit", "Formal Shirt", "Blazer"],
    party: ["Cocktail Dress", "Party Blazer", "Evening Gown"],
  };

  return (
    names[category]?.[Math.floor(Math.random() * names[category]?.length)] ||
    "Fashion Item"
  );
};

/**
 * Get random brand for category
 * @param {string} category - Item category
 * @returns {string} - Brand name
 */
const getRandomBrand = (category) => {
  const brands = {
    tops: ["H&M", "Zara", "Levi's", "Uniqlo"],
    bottoms: ["Levi's", "H&M", "Zara", "Spykar"],
    footwear: ["Bata", "Nike", "Adidas", "Puma"],
    accessories: ["Titan", "Fastrack", "Casio"],
    ethnic: ["Manyavar", "Biba", "FabIndia", "Global Desi"],
    formal: ["Arrow", "Louis Philippe", "Van Heusen"],
    party: ["Zara", "H&M", "Forever New"],
  };

  const categoryBrands = brands[category] || brands.tops;
  return categoryBrands[Math.floor(Math.random() * categoryBrands.length)];
};

/**
 * Calculate match score for outfit
 * @param {Array} items - Outfit items
 * @param {Object} params - User parameters
 * @returns {number} - Match score
 */
const calculateMatchScore = (items, params) => {
  let score = 85; // Base score

  // Add points for each matching parameter
  if (params.occasion) score += 5;
  if (params.mood) score += 5;
  if (params.weather) score += 5;

  // Deduct for missing items
  if (items.length < 3) score -= 10;

  return Math.min(score, 100);
};

/**
 * Calculate versatility score
 * @param {Array} items - Outfit items
 * @returns {number} - Versatility score
 */
const calculateVersatility = (items) => {
  if (!items.length) return 0;

  const categories = new Set(items.map((i) => i.category));
  const colors = new Set(items.map((i) => i.color).filter(Boolean));

  return Math.min(categories.size * 20 + colors.size * 10, 100);
};

/**
 * Generate tags from items
 * @param {Array} items - Outfit items
 * @returns {Array} - Tags
 */
const generateTags = (items) => {
  const tags = new Set();
  items.forEach((item) => {
    if (item.category) tags.add(item.category);
    if (item.brand) tags.add(item.brand);
    if (item.tags) item.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags);
};

/**
 * Extract colors from items
 * @param {Array} items - Outfit items
 * @returns {Array} - Colors
 */
const extractColors = (items) => {
  return items.map((item) => item.color).filter(Boolean);
};

/**
 * Extract fabrics from items
 * @param {Array} items - Outfit items
 * @returns {Array} - Fabrics
 */
const extractFabrics = (items) => {
  return items.map((item) => item.fabric).filter(Boolean);
};

/**
 * Get random mood
 * @returns {string} - Random mood
 */
const getRandomMood = () => {
  const moods = [
    "confident",
    "relaxed",
    "professional",
    "creative",
    "energetic",
  ];
  return moods[Math.floor(Math.random() * moods.length)];
};

/**
 * Get default size based on body type
 * @param {string} bodyType - Body type
 * @param {string} gender - Gender
 * @returns {string} - Default size
 */
const getDefaultSize = (bodyType, gender) => {
  if (gender === "male") {
    return bodyType === "slim" ? "M" : "L";
  }
  return bodyType === "petite" ? "S" : "M";
};

export default {
  generateOutfit,
  generateOutfitOptions,
};
