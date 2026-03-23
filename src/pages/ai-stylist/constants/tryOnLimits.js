// src/pages/ai-stylist/constants/tryOnLimits.js
// Free and premium limits for virtual try-on

// ==================== FREE TIER LIMITS ====================
export const FREE_TIER = {
  name: "Free",
  creditsPerMonth: 10,
  creditsPerDay: 3,
  maxImageSize: 5, // MB
  maxResolution: 1080, // pixels
  storageDays: 7, // How long results are stored
  features: {
    basicTryOn: true,
    hdTryOn: false,
    saveResults: true,
    shareResults: true,
    downloadResults: false,
    batchProcessing: false,
    aiEnhancement: false,
    bodyDetection: true,
    sizePrediction: true,
    outfitRecommendations: true,
    historyAccess: true,
    priorityProcessing: false,
    noWatermark: false,
  },
  limits: {
    dailyUploads: 5,
    concurrentProcesses: 1,
    historyItems: 20,
    savedItems: 10,
    apiCallsPerMinute: 10,
  },
  watermark: true,
  ads: true,
  support: "email",
};

// ==================== BASIC TIER LIMITS ====================
export const BASIC_TIER = {
  name: "Basic",
  price: 199,
  creditsPerMonth: 50,
  creditsPerDay: 10,
  maxImageSize: 10, // MB
  maxResolution: 1920, // pixels
  storageDays: 30, // How long results are stored
  features: {
    basicTryOn: true,
    hdTryOn: true,
    saveResults: true,
    shareResults: true,
    downloadResults: true,
    batchProcessing: false,
    aiEnhancement: true,
    bodyDetection: true,
    sizePrediction: true,
    outfitRecommendations: true,
    historyAccess: true,
    priorityProcessing: false,
    noWatermark: false,
  },
  limits: {
    dailyUploads: 15,
    concurrentProcesses: 2,
    historyItems: 50,
    savedItems: 30,
    apiCallsPerMinute: 30,
  },
  watermark: false,
  ads: false,
  support: "email+chat",
};

// ==================== PREMIUM TIER LIMITS ====================
export const PREMIUM_TIER = {
  name: "Premium",
  price: 599,
  creditsPerMonth: 200,
  creditsPerDay: 30,
  maxImageSize: 20, // MB
  maxResolution: 3840, // pixels (4K)
  storageDays: 90, // How long results are stored
  features: {
    basicTryOn: true,
    hdTryOn: true,
    saveResults: true,
    shareResults: true,
    downloadResults: true,
    batchProcessing: true,
    aiEnhancement: true,
    bodyDetection: true,
    sizePrediction: true,
    outfitRecommendations: true,
    historyAccess: true,
    priorityProcessing: true,
    noWatermark: true,
  },
  limits: {
    dailyUploads: 50,
    concurrentProcesses: 5,
    historyItems: 200,
    savedItems: 100,
    apiCallsPerMinute: 100,
  },
  watermark: false,
  ads: false,
  support: "priority",
};

// ==================== PRO TIER LIMITS ====================
export const PRO_TIER = {
  name: "Professional",
  price: 1299,
  creditsPerMonth: 500,
  creditsPerDay: 100,
  maxImageSize: 50, // MB
  maxResolution: 7680, // pixels (8K)
  storageDays: 365, // How long results are stored
  features: {
    basicTryOn: true,
    hdTryOn: true,
    saveResults: true,
    shareResults: true,
    downloadResults: true,
    batchProcessing: true,
    aiEnhancement: true,
    bodyDetection: true,
    sizePrediction: true,
    outfitRecommendations: true,
    historyAccess: true,
    priorityProcessing: true,
    noWatermark: true,
    apiAccess: true,
    whiteLabel: true,
    teamFeatures: true,
  },
  limits: {
    dailyUploads: 200,
    concurrentProcesses: 10,
    historyItems: 1000,
    savedItems: 500,
    apiCallsPerMinute: 500,
  },
  watermark: false,
  ads: false,
  support: "24/7",
};

// ==================== TIER COMPARISON ====================
export const TIERS = {
  free: FREE_TIER,
  basic: BASIC_TIER,
  premium: PREMIUM_TIER,
  pro: PRO_TIER,
};

// ==================== CREDIT PACKAGES ====================
export const CREDIT_PACKAGES = [
  {
    id: "starter",
    name: "Starter Pack",
    credits: 10,
    price: 99,
    popular: false,
    savings: 0,
    description: "Perfect for trying out the service",
  },
  {
    id: "popular",
    name: "Popular Pack",
    credits: 30,
    price: 249,
    popular: true,
    savings: 17, // percentage
    description: "Most popular choice for regular users",
  },
  {
    id: "value",
    name: "Value Pack",
    credits: 100,
    price: 699,
    popular: false,
    savings: 30,
    description: "Best value for frequent users",
  },
  {
    id: "pro",
    name: "Pro Pack",
    credits: 250,
    price: 1499,
    popular: false,
    savings: 40,
    description: "For power users and professionals",
  },
];

// ==================== USAGE LIMITS ====================
export const USAGE_LIMITS = {
  maxFileSize: 50, // MB
  maxImageWidth: 7680,
  maxImageHeight: 7680,
  minImageWidth: 300,
  minImageHeight: 400,
  supportedFormats: ["image/jpeg", "image/png", "image/webp", "image/heic"],
  maxBatchSize: 10,
  processingTimeout: 30000, // ms
  cacheDuration: 3600, // seconds
  rateLimits: {
    anonymous: {
      requestsPerMinute: 5,
      requestsPerDay: 20,
    },
    free: {
      requestsPerMinute: 10,
      requestsPerDay: 50,
    },
    basic: {
      requestsPerMinute: 30,
      requestsPerDay: 200,
    },
    premium: {
      requestsPerMinute: 100,
      requestsPerDay: 1000,
    },
    pro: {
      requestsPerMinute: 500,
      requestsPerDay: 5000,
    },
  },
};

// ==================== FEATURE_FLAGS ====================
export const TRYON_FEATURES = {
  basic: {
    id: "basic_tryon",
    name: "Basic Try-On",
    description: "Standard virtual try-on with basic overlay",
    availableIn: ["free", "basic", "premium", "pro"],
  },
  hd: {
    id: "hd_tryon",
    name: "HD Try-On",
    description: "High-definition rendering with better accuracy",
    availableIn: ["basic", "premium", "pro"],
  },
  batch: {
    id: "batch_processing",
    name: "Batch Processing",
    description: "Try on multiple items at once",
    availableIn: ["premium", "pro"],
  },
  aiEnhance: {
    id: "ai_enhancement",
    name: "AI Enhancement",
    description: "AI-powered image enhancement and correction",
    availableIn: ["basic", "premium", "pro"],
  },
  bodyDetection: {
    id: "body_detection",
    name: "Body Detection",
    description: "Advanced body pose and keypoint detection",
    availableIn: ["free", "basic", "premium", "pro"],
  },
  sizePrediction: {
    id: "size_prediction",
    name: "Size Prediction",
    description: "AI-powered size recommendations",
    availableIn: ["free", "basic", "premium", "pro"],
  },
  download: {
    id: "download",
    name: "Download Results",
    description: "Download try-on results as images",
    availableIn: ["basic", "premium", "pro"],
  },
  watermark: {
    id: "no_watermark",
    name: "No Watermark",
    description: "Results without StyleSphere watermark",
    availableIn: ["premium", "pro"],
  },
  priority: {
    id: "priority",
    name: "Priority Processing",
    description: "Faster processing in queue",
    availableIn: ["premium", "pro"],
  },
  api: {
    id: "api_access",
    name: "API Access",
    description: "Programmatic access to try-on API",
    availableIn: ["pro"],
  },
  whiteLabel: {
    id: "white_label",
    name: "White Label",
    description: "Use your own branding",
    availableIn: ["pro"],
  },
};

// ==================== HELPER FUNCTIONS ====================
export const getTierLimits = (tier) => {
  return TIERS[tier] || FREE_TIER;
};

export const checkFeatureAccess = (tier, feature) => {
  const tierData = TIERS[tier] || FREE_TIER;
  return tierData.features[feature] || false;
};

export const getRemainingCredits = (used, tier) => {
  const tierData = TIERS[tier] || FREE_TIER;
  return Math.max(0, tierData.creditsPerMonth - used);
};

export const getUpgradeOptions = (currentTier) => {
  const tiers = ["free", "basic", "premium", "pro"];
  const currentIndex = tiers.indexOf(currentTier);

  return tiers.slice(currentIndex + 1).map((tier) => ({
    tier,
    ...TIERS[tier],
  }));
};

export default {
  FREE_TIER,
  BASIC_TIER,
  PREMIUM_TIER,
  PRO_TIER,
  TIERS,
  CREDIT_PACKAGES,
  USAGE_LIMITS,
  TRYON_FEATURES,
  getTierLimits,
  checkFeatureAccess,
  getRemainingCredits,
  getUpgradeOptions,
};
