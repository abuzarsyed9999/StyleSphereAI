// src/pages/ai-stylist/data/budgets.js
// Budget ranges and categories - Indian context (₹)

export const budgets = [
  {
    id: "budget",
    label: "Budget",
    range: "Under ₹1,000",
    min: 0,
    max: 1000,
    emoji: "💰",
    color: "#10b981",
    icon: "Coins",
    description: "Affordable everyday wear",
    suitableFor: ["Basics", "T-shirts", "Accessories", "Casual wear"],
    brands: ["H&M Basics", "Zudio", "Max", "Ajio", "本地 brands"],
    quality: "Good for daily wear",
    tips: ["Look for sales", "Mix with premium pieces", "Focus on basics"],
  },
  {
    id: "economy",
    label: "Economy",
    range: "₹1,000 - ₹2,500",
    min: 1000,
    max: 2500,
    emoji: "💳",
    color: "#3b82f6",
    icon: "CreditCard",
    description: "Good quality at reasonable prices",
    suitableFor: ["Casual wear", "Footwear", "Accessories", "Kurtas"],
    brands: ["H&M", "Zara", "Levi's", "Bata", "Liberty"],
    quality: "Better quality, brand names",
    tips: ["Watch for seasonal sales", "Compare prices", "Check reviews"],
  },
  {
    id: "moderate",
    label: "Moderate",
    range: "₹2,500 - ₹5,000",
    min: 2500,
    max: 5000,
    emoji: "💎",
    color: "#8b5cf6",
    icon: "Gem",
    description: "Premium quality brands",
    suitableFor: ["Party wear", "Formal wear", "Denim", "Footwear", "Ethnic"],
    brands: ["Zara", "Levi's", "H&M Premium", "Biba", "Global Desi"],
    quality: "Good quality, trendy styles",
    tips: [
      "Invest in versatile pieces",
      "Look for quality fabrics",
      "Check return policy",
    ],
  },
  {
    id: "premium",
    label: "Premium",
    range: "₹5,000 - ₹10,000",
    min: 5000,
    max: 10000,
    emoji: "👑",
    color: "#ec4899",
    icon: "Crown",
    description: "Designer and luxury brands",
    suitableFor: [
      "Designer wear",
      "Wedding wear",
      "Premium denim",
      "Watches",
      "Handbags",
    ],
    brands: [
      "Mango",
      "Massimo Dutti",
      "Tommy Hilfiger",
      "Calvin Klein",
      "Manyavar",
    ],
    quality: "High quality, designer pieces",
    tips: [
      "Check fabric composition",
      "Look for timeless pieces",
      "Consider cost per wear",
    ],
  },
  {
    id: "luxury",
    label: "Luxury",
    range: "₹10,000+",
    min: 10000,
    max: 1000000,
    emoji: "💎",
    color: "#f59e0b",
    icon: "Sparkles",
    description: "High-end luxury fashion",
    suitableFor: [
      "Designer wear",
      "Bridal wear",
      "Luxury watches",
      "Premium jewelry",
      "Statement pieces",
    ],
    brands: [
      "Sabyasachi",
      "Manish Malhotra",
      "Tarun Tahiliani",
      "Rohit Bal",
      "International designers",
    ],
    quality: "Exceptional quality, craftsmanship",
    tips: [
      "Invest in heirloom pieces",
      "Custom tailoring",
      "Personal shopping",
    ],
  },
];

export const CATEGORY_BUDGETS = {
  shirts: {
    budget: { min: 500, max: 800, avg: 650 },
    economy: { min: 800, max: 1500, avg: 1150 },
    moderate: { min: 1500, max: 3000, avg: 2250 },
    premium: { min: 3000, max: 6000, avg: 4500 },
    luxury: { min: 6000, max: 20000, avg: 13000 },
  },
  tshirts: {
    budget: { min: 300, max: 600, avg: 450 },
    economy: { min: 600, max: 1000, avg: 800 },
    moderate: { min: 1000, max: 2000, avg: 1500 },
    premium: { min: 2000, max: 4000, avg: 3000 },
    luxury: { min: 4000, max: 10000, avg: 7000 },
  },
  jeans: {
    budget: { min: 800, max: 1200, avg: 1000 },
    economy: { min: 1200, max: 2000, avg: 1600 },
    moderate: { min: 2000, max: 3500, avg: 2750 },
    premium: { min: 3500, max: 6000, avg: 4750 },
    luxury: { min: 6000, max: 20000, avg: 13000 },
  },
  trousers: {
    budget: { min: 600, max: 1000, avg: 800 },
    economy: { min: 1000, max: 1800, avg: 1400 },
    moderate: { min: 1800, max: 3000, avg: 2400 },
    premium: { min: 3000, max: 5500, avg: 4250 },
    luxury: { min: 5500, max: 15000, avg: 10250 },
  },
  kurtas: {
    budget: { min: 500, max: 1000, avg: 750 },
    economy: { min: 1000, max: 2000, avg: 1500 },
    moderate: { min: 2000, max: 3500, avg: 2750 },
    premium: { min: 3500, max: 6000, avg: 4750 },
    luxury: { min: 6000, max: 25000, avg: 15500 },
  },
  sarees: {
    budget: { min: 1000, max: 2000, avg: 1500 },
    economy: { min: 2000, max: 4000, avg: 3000 },
    moderate: { min: 4000, max: 8000, avg: 6000 },
    premium: { min: 8000, max: 20000, avg: 14000 },
    luxury: { min: 20000, max: 200000, avg: 110000 },
  },
  lehengas: {
    budget: { min: 3000, max: 6000, avg: 4500 },
    economy: { min: 6000, max: 12000, avg: 9000 },
    moderate: { min: 12000, max: 25000, avg: 18500 },
    premium: { min: 25000, max: 50000, avg: 37500 },
    luxury: { min: 50000, max: 500000, avg: 275000 },
  },
  footwear: {
    budget: { min: 400, max: 800, avg: 600 },
    economy: { min: 800, max: 1500, avg: 1150 },
    moderate: { min: 1500, max: 3000, avg: 2250 },
    premium: { min: 3000, max: 6000, avg: 4500 },
    luxury: { min: 6000, max: 30000, avg: 18000 },
  },
  watches: {
    budget: { min: 800, max: 1500, avg: 1150 },
    economy: { min: 1500, max: 3000, avg: 2250 },
    moderate: { min: 3000, max: 6000, avg: 4500 },
    premium: { min: 6000, max: 15000, avg: 10500 },
    luxury: { min: 15000, max: 500000, avg: 257500 },
  },
  accessories: {
    budget: { min: 200, max: 500, avg: 350 },
    economy: { min: 500, max: 1000, avg: 750 },
    moderate: { min: 1000, max: 2000, avg: 1500 },
    premium: { min: 2000, max: 5000, avg: 3500 },
    luxury: { min: 5000, max: 50000, avg: 27500 },
  },
  bags: {
    budget: { min: 500, max: 1000, avg: 750 },
    economy: { min: 1000, max: 2000, avg: 1500 },
    moderate: { min: 2000, max: 4000, avg: 3000 },
    premium: { min: 4000, max: 8000, avg: 6000 },
    luxury: { min: 8000, max: 100000, avg: 54000 },
  },
  jewelry: {
    budget: { min: 300, max: 1000, avg: 650 },
    economy: { min: 1000, max: 3000, avg: 2000 },
    moderate: { min: 3000, max: 7000, avg: 5000 },
    premium: { min: 7000, max: 20000, avg: 13500 },
    luxury: { min: 20000, max: 500000, avg: 260000 },
  },
};

export const BUDGET_PREFERENCES = [
  {
    id: "value_seeker",
    label: "Value Seeker",
    description: "Look for best value, willing to wait for sales",
    primaryRanges: ["budget", "economy"],
    shoppingHabits: ["Sales shopper", "Compares prices", "Reads reviews"],
    priorities: ["Price", "Value", "Durability"],
  },
  {
    id: "balanced",
    label: "Balanced Shopper",
    description: "Good balance of quality and price",
    primaryRanges: ["economy", "moderate"],
    shoppingHabits: ["Regular shopper", "Brand conscious", "Quality focused"],
    priorities: ["Quality", "Style", "Price"],
  },
  {
    id: "quality_focused",
    label: "Quality Focused",
    description: "Prefers premium brands and quality",
    primaryRanges: ["moderate", "premium"],
    shoppingHabits: ["Brand loyal", "Quality first", "Less price sensitive"],
    priorities: ["Quality", "Brand", "Style"],
  },
  {
    id: "luxury_shopper",
    label: "Luxury Shopper",
    description: "Seeks luxury and designer pieces",
    primaryRanges: ["premium", "luxury"],
    shoppingHabits: [
      "Designer labels",
      "Exclusive pieces",
      "Personal shopping",
    ],
    priorities: ["Exclusivity", "Designer", "Quality"],
  },
];

// Helper functions
export const getBudgetRangeById = (id) => budgets.find((br) => br.id === id);

export const getBudgetForCategory = (category, budgetLevel) => {
  return CATEGORY_BUDGETS[category]?.[budgetLevel] || null;
};

export const getBudgetLevel = (amount) => {
  if (amount < 1000) return "budget";
  if (amount < 2500) return "economy";
  if (amount < 5000) return "moderate";
  if (amount < 10000) return "premium";
  return "luxury";
};

export const getBudgetDescription = (amount) => {
  const level = getBudgetLevel(amount);
  const range = budgets.find((br) => br.id === level);
  return range?.description || "";
};

export default budgets;
