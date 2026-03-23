// src/pages/ai-stylist/constants/subscriptionTiers.js
// Pricing tiers and subscription plans

// ==================== SUBSCRIPTION PLANS ====================
export const SUBSCRIPTION_PLANS = {
  free: {
    id: "free",
    name: "Free",
    price: 0,
    interval: "month",
    currency: "INR",
    popular: false,
    features: [
      "10 try-on credits per month",
      "Basic outfit generation",
      "Weather-based suggestions",
      "Size prediction (basic)",
      "Save up to 10 outfits",
      "Email support",
    ],
    limits: {
      outfitsPerDay: 5,
      savedItems: 10,
      wardrobeItems: 20,
      aiGenerations: 3,
      tryOnCredits: 10,
    },
    apiAccess: false,
    ads: true,
  },
  basic: {
    id: "basic",
    name: "Basic",
    price: 199,
    interval: "month",
    currency: "INR",
    popular: false,
    features: [
      "50 try-on credits per month",
      "Advanced outfit generation",
      "Weather + occasion styling",
      "Size prediction (advanced)",
      "Save up to 50 outfits",
      "Virtual wardrobe (100 items)",
      "Chat support",
      "No ads",
    ],
    limits: {
      outfitsPerDay: 20,
      savedItems: 50,
      wardrobeItems: 100,
      aiGenerations: 15,
      tryOnCredits: 50,
    },
    apiAccess: false,
    ads: false,
  },
  premium: {
    id: "premium",
    name: "Premium",
    price: 599,
    interval: "month",
    currency: "INR",
    popular: true,
    features: [
      "200 try-on credits per month",
      "Premium outfit generation",
      "Festival + occasion planner",
      "Size predictor pro",
      "Unlimited saved outfits",
      "Virtual wardrobe (500 items)",
      "Priority support",
      "Gift finder AI",
      "Couple sync feature",
      "No watermark",
      "Early access to new features",
    ],
    limits: {
      outfitsPerDay: 100,
      savedItems: -1, // unlimited
      wardrobeItems: 500,
      aiGenerations: 100,
      tryOnCredits: 200,
    },
    apiAccess: false,
    ads: false,
  },
  pro: {
    id: "pro",
    name: "Professional",
    price: 1299,
    interval: "month",
    currency: "INR",
    popular: false,
    features: [
      "500 try-on credits per month",
      "Professional outfit generation",
      "Complete style suite",
      "Size predictor API access",
      "Unlimited everything",
      "Virtual wardrobe (unlimited)",
      "24/7 priority support",
      "API access",
      "White label options",
      "Team features (up to 5 users)",
      "Analytics dashboard",
      "Custom integrations",
    ],
    limits: {
      outfitsPerDay: -1, // unlimited
      savedItems: -1, // unlimited
      wardrobeItems: -1, // unlimited
      aiGenerations: -1, // unlimited
      tryOnCredits: 500,
    },
    apiAccess: true,
    ads: false,
  },
};

// ==================== YEARLY PLANS (DISCOUNTED) ====================
export const YEARLY_PLANS = {
  basic: {
    id: "basic_yearly",
    name: "Basic Yearly",
    price: 1990, // ~₹199/month * 10 months (saves 2 months)
    interval: "year",
    currency: "INR",
    popular: false,
    savings: 16, // percentage
    equivalent: "basic",
  },
  premium: {
    id: "premium_yearly",
    name: "Premium Yearly",
    price: 5990, // ~₹599/month * 10 months (saves 2 months)
    interval: "year",
    currency: "INR",
    popular: true,
    savings: 16,
    equivalent: "premium",
  },
  pro: {
    id: "pro_yearly",
    name: "Pro Yearly",
    price: 12990, // ~₹1299/month * 10 months (saves 2 months)
    interval: "year",
    currency: "INR",
    popular: false,
    savings: 16,
    equivalent: "pro",
  },
};

// ==================== FEATURE COMPARISON ====================
export const FEATURE_COMPARISON = [
  {
    category: "Try-On",
    features: [
      {
        name: "Monthly Try-On Credits",
        free: "10",
        basic: "50",
        premium: "200",
        pro: "500",
      },
      {
        name: "HD Try-On",
        free: "❌",
        basic: "✅",
        premium: "✅",
        pro: "✅",
      },
      {
        name: "Batch Processing",
        free: "❌",
        basic: "❌",
        premium: "✅",
        pro: "✅",
      },
      {
        name: "Download Results",
        free: "❌",
        basic: "✅",
        premium: "✅",
        pro: "✅",
      },
      {
        name: "No Watermark",
        free: "❌",
        basic: "❌",
        premium: "✅",
        pro: "✅",
      },
    ],
  },
  {
    category: "Outfit Generation",
    features: [
      {
        name: "Daily Outfit Generations",
        free: "5",
        basic: "20",
        premium: "100",
        pro: "Unlimited",
      },
      {
        name: "Weather-Based Styling",
        free: "✅",
        basic: "✅",
        premium: "✅",
        pro: "✅",
      },
      {
        name: "Occasion Planner",
        free: "❌",
        basic: "✅",
        premium: "✅",
        pro: "✅",
      },
      {
        name: "Festival Mode",
        free: "❌",
        basic: "❌",
        premium: "✅",
        pro: "✅",
      },
      {
        name: "Couple Sync",
        free: "❌",
        basic: "❌",
        premium: "✅",
        pro: "✅",
      },
    ],
  },
  {
    category: "Wardrobe",
    features: [
      {
        name: "Virtual Wardrobe Size",
        free: "20 items",
        basic: "100 items",
        premium: "500 items",
        pro: "Unlimited",
      },
      {
        name: "Saved Outfits",
        free: "10",
        basic: "50",
        premium: "Unlimited",
        pro: "Unlimited",
      },
      {
        name: "Wardrobe Analysis",
        free: "❌",
        basic: "✅",
        premium: "✅",
        pro: "✅",
      },
      {
        name: "Style Gap Detection",
        free: "❌",
        basic: "❌",
        premium: "✅",
        pro: "✅",
      },
    ],
  },
  {
    category: "Size & Fit",
    features: [
      {
        name: "Size Prediction",
        free: "Basic",
        basic: "Advanced",
        premium: "Pro",
        pro: "API Access",
      },
      {
        name: "Brand Comparison",
        free: "❌",
        basic: "✅",
        premium: "✅",
        pro: "✅",
      },
      {
        name: "Fit History",
        free: "✅",
        basic: "✅",
        premium: "✅",
        pro: "✅",
      },
    ],
  },
  {
    category: "Support",
    features: [
      {
        name: "Support Type",
        free: "Email",
        basic: "Chat",
        premium: "Priority",
        pro: "24/7",
      },
      {
        name: "Response Time",
        free: "48h",
        basic: "24h",
        premium: "4h",
        pro: "1h",
      },
    ],
  },
];

// ==================== ADD-ONS ====================
export const ADDONS = [
  {
    id: "extra_credits_10",
    name: "Extra 10 Credits",
    price: 99,
    credits: 10,
    description: "One-time purchase of 10 try-on credits",
  },
  {
    id: "extra_credits_30",
    name: "Extra 30 Credits",
    price: 249,
    credits: 30,
    description: "One-time purchase of 30 try-on credits",
  },
  {
    id: "extra_credits_100",
    name: "Extra 100 Credits",
    price: 699,
    credits: 100,
    description: "One-time purchase of 100 try-on credits",
  },
  {
    id: "wardrobe_upgrade",
    name: "Wardrobe Upgrade (+100 items)",
    price: 99,
    description: "Increase your virtual wardrobe capacity",
    appliesTo: ["basic", "premium"],
  },
  {
    id: "team_member",
    name: "Additional Team Member",
    price: 499,
    description: "Add another user to Pro plan",
    appliesTo: ["pro"],
  },
];

// ==================== DISCOUNT CODES ====================
export const DISCOUNT_CODES = {
  LAUNCH2025: {
    code: "LAUNCH2025",
    discount: 20, // percentage
    validUntil: "2025-12-31",
    maxUses: 1000,
    applicablePlans: ["basic", "premium", "pro"],
  },
  FESTIVE50: {
    code: "FESTIVE50",
    discount: 50, // percentage
    validUntil: "2025-11-30",
    maxUses: 500,
    applicablePlans: ["basic"],
  },
  PROEARLY: {
    code: "PROEARLY",
    discount: 30,
    validUntil: "2025-10-31",
    maxUses: 200,
    applicablePlans: ["pro"],
  },
};

// ==================== PAYMENT METHODS ====================
export const PAYMENT_METHODS = [
  {
    id: "razorpay",
    name: "Razorpay",
    supported: ["upi", "card", "netbanking", "wallet"],
    fees: 0, // included in price
  },
  {
    id: "stripe",
    name: "Stripe",
    supported: ["card"],
    fees: 0,
  },
  {
    id: "paytm",
    name: "Paytm",
    supported: ["wallet", "upi"],
    fees: 0,
  },
  {
    id: "googlepay",
    name: "Google Pay",
    supported: ["upi"],
    fees: 0,
  },
  {
    id: "phonepe",
    name: "PhonePe",
    supported: ["upi"],
    fees: 0,
  },
];

// ==================== HELPER FUNCTIONS ====================
export const getPlanById = (planId) => {
  return SUBSCRIPTION_PLANS[planId] || null;
};

export const getYearlyEquivalent = (planId) => {
  return YEARLY_PLANS[`${planId}_yearly`] || null;
};

export const calculateYearlySavings = (monthlyPrice, yearlyPrice) => {
  const monthlyYearlyTotal = monthlyPrice * 12;
  const savings = monthlyYearlyTotal - yearlyPrice;
  const savingsPercent = (savings / monthlyYearlyTotal) * 100;
  return {
    savings,
    savingsPercent: Math.round(savingsPercent),
  };
};

export const applyDiscount = (price, discountCode) => {
  const discount = DISCOUNT_CODES[discountCode];
  if (!discount) return price;

  const discountedPrice = price * (1 - discount.discount / 100);
  return Math.round(discountedPrice);
};

export const getRecommendedPlan = (usage) => {
  if (usage.tryOnCredits > 400 || usage.teamSize > 1) return "pro";
  if (usage.tryOnCredits > 150 || usage.wardrobeItems > 400) return "premium";
  if (usage.tryOnCredits > 40 || usage.wardrobeItems > 80) return "basic";
  return "free";
};

export default {
  SUBSCRIPTION_PLANS,
  YEARLY_PLANS,
  FEATURE_COMPARISON,
  ADDONS,
  DISCOUNT_CODES,
  PAYMENT_METHODS,
  getPlanById,
  getYearlyEquivalent,
  calculateYearlySavings,
  applyDiscount,
  getRecommendedPlan,
};
