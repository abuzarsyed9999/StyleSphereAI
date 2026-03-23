// src/pages/ai-stylist/constants/apiEndpoints.js
// All API endpoint URLs for StyleSphere AI

// Base URLs based on environment
const ENV = process.env.NODE_ENV || "development";

const API_BASE_URLS = {
  development: "http://localhost:5000/api",
  staging: "https://staging-api.stylesphere.ai/v1",
  production: "https://api.stylesphere.ai/v1",
};

const AI_BASE_URLS = {
  development: "http://localhost:5001/ai",
  staging: "https://staging-ai.stylesphere.ai/v1",
  production: "https://ai.stylesphere.ai/v1",
};

const ML_BASE_URLS = {
  development: "http://localhost:5002/ml",
  staging: "https://staging-ml.stylesphere.ai/v1",
  production: "https://ml.stylesphere.ai/v1",
};

export const API_BASE_URL = API_BASE_URLS[ENV];
export const AI_BASE_URL = AI_BASE_URLS[ENV];
export const ML_BASE_URL = ML_BASE_URLS[ENV];

// ==================== AUTH ENDPOINTS ====================
export const AUTH_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/auth/login`,
  SIGNUP: `${API_BASE_URL}/auth/signup`,
  LOGOUT: `${API_BASE_URL}/auth/logout`,
  REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh`,
  FORGOT_PASSWORD: `${API_BASE_URL}/auth/forgot-password`,
  RESET_PASSWORD: `${API_BASE_URL}/auth/reset-password`,
  VERIFY_EMAIL: `${API_BASE_URL}/auth/verify-email`,
  CHANGE_PASSWORD: `${API_BASE_URL}/auth/change-password`,
  UPDATE_PROFILE: `${API_BASE_URL}/auth/profile`,
  DELETE_ACCOUNT: `${API_BASE_URL}/auth/delete-account`,
};

// ==================== USER ENDPOINTS ====================
export const USER_ENDPOINTS = {
  GET_PROFILE: `${API_BASE_URL}/user/profile`,
  UPDATE_PROFILE: `${API_BASE_URL}/user/profile`,
  GET_PREFERENCES: `${API_BASE_URL}/user/preferences`,
  UPDATE_PREFERENCES: `${API_BASE_URL}/user/preferences`,
  GET_HISTORY: `${API_BASE_URL}/user/history`,
  GET_SAVED: `${API_BASE_URL}/user/saved`,
  SAVE_ITEM: `${API_BASE_URL}/user/save`,
  UNSAVE_ITEM: `${API_BASE_URL}/user/unsave`,
  GET_WARDROBE: `${API_BASE_URL}/user/wardrobe`,
  ADD_TO_WARDROBE: `${API_BASE_URL}/user/wardrobe/add`,
  REMOVE_FROM_WARDROBE: `${API_BASE_URL}/user/wardrobe/remove`,
  UPDATE_WARDROBE_ITEM: `${API_BASE_URL}/user/wardrobe/update`,
  GET_MEASUREMENTS: `${API_BASE_URL}/user/measurements`,
  UPDATE_MEASUREMENTS: `${API_BASE_URL}/user/measurements`,
  GET_CREDITS: `${API_BASE_URL}/user/credits`,
  ADD_CREDITS: `${API_BASE_URL}/user/credits/add`,
};

// ==================== PRODUCT ENDPOINTS ====================
export const PRODUCT_ENDPOINTS = {
  GET_PRODUCTS: `${API_BASE_URL}/products`,
  GET_PRODUCT: (id) => `${API_BASE_URL}/products/${id}`,
  SEARCH_PRODUCTS: `${API_BASE_URL}/products/search`,
  GET_CATEGORIES: `${API_BASE_URL}/products/categories`,
  GET_BRANDS: `${API_BASE_URL}/products/brands`,
  GET_TRENDING: `${API_BASE_URL}/products/trending`,
  GET_RECOMMENDED: `${API_BASE_URL}/products/recommended`,
  GET_SIMILAR: (id) => `${API_BASE_URL}/products/${id}/similar`,
  GET_REVIEWS: (id) => `${API_BASE_URL}/products/${id}/reviews`,
  ADD_REVIEW: (id) => `${API_BASE_URL}/products/${id}/reviews`,
  GET_SIZES: `${API_BASE_URL}/products/sizes`,
  CHECK_AVAILABILITY: (id) => `${API_BASE_URL}/products/${id}/availability`,
};

// ==================== OUTFIT ENDPOINTS ====================
export const OUTFIT_ENDPOINTS = {
  GENERATE_OUTFIT: `${AI_BASE_URL}/outfit/generate`,
  GENERATE_MULTIPLE: `${AI_BASE_URL}/outfit/generate-multiple`,
  GET_OUTFIT: (id) => `${AI_BASE_URL}/outfit/${id}`,
  SAVE_OUTFIT: `${AI_BASE_URL}/outfit/save`,
  UNSAVE_OUTFIT: (id) => `${AI_BASE_URL}/outfit/${id}/unsave`,
  LIKE_OUTFIT: (id) => `${AI_BASE_URL}/outfit/${id}/like`,
  GET_TRENDING_OUTFITS: `${AI_BASE_URL}/outfit/trending`,
  GET_PERSONALIZED: `${AI_BASE_URL}/outfit/personalized`,
  GET_OCCASION_OUTFITS: (occasion) =>
    `${AI_BASE_URL}/outfit/occasion/${occasion}`,
  GET_WEATHER_OUTFITS: `${AI_BASE_URL}/outfit/weather`,
  GET_MOOD_OUTFITS: (mood) => `${AI_BASE_URL}/outfit/mood/${mood}`,
  REMIX_OUTFIT: (id) => `${AI_BASE_URL}/outfit/${id}/remix`,
};

// ==================== TRY-ON ENDPOINTS ====================
export const TRYON_ENDPOINTS = {
  PROCESS_IMAGE: `${ML_BASE_URL}/tryon/process`,
  DETECT_BODY: `${ML_BASE_URL}/tryon/detect-body`,
  APPLY_CLOTHING: `${ML_BASE_URL}/tryon/apply`,
  GET_HISTORY: `${ML_BASE_URL}/tryon/history`,
  SAVE_RESULT: `${ML_BASE_URL}/tryon/save`,
  DELETE_RESULT: (id) => `${ML_BASE_URL}/tryon/${id}`,
  GET_CREDITS: `${ML_BASE_URL}/tryon/credits`,
  PURCHASE_CREDITS: `${ML_BASE_URL}/tryon/credits/purchase`,
  EXTRACT_CLOTHING: `${ML_BASE_URL}/tryon/extract`,
  GENERATE_3D: `${ML_BASE_URL}/tryon/generate-3d`,
};

// ==================== WEATHER ENDPOINTS ====================
export const WEATHER_ENDPOINTS = {
  GET_CURRENT: `${API_BASE_URL}/weather/current`,
  GET_FORECAST: `${API_BASE_URL}/weather/forecast`,
  GET_BY_CITY: (city) => `${API_BASE_URL}/weather/city/${city}`,
  GET_BY_COORDINATES: `${API_BASE_URL}/weather/coordinates`,
  GET_AIR_QUALITY: `${API_BASE_URL}/weather/air-quality`,
  GET_UV_INDEX: `${API_BASE_URL}/weather/uv-index`,
  GET_ALERTS: `${API_BASE_URL}/weather/alerts`,
};

// ==================== FESTIVAL ENDPOINTS ====================
export const FESTIVAL_ENDPOINTS = {
  GET_ALL: `${API_BASE_URL}/festivals`,
  GET_BY_ID: (id) => `${API_BASE_URL}/festivals/${id}`,
  GET_CURRENT: `${API_BASE_URL}/festivals/current`,
  GET_UPCOMING: `${API_BASE_URL}/festivals/upcoming`,
  GET_BY_MONTH: (month) => `${API_BASE_URL}/festivals/month/${month}`,
  GET_BY_REGION: (region) => `${API_BASE_URL}/festivals/region/${region}`,
  GET_FESTIVAL_OUTFITS: (id) => `${API_BASE_URL}/festivals/${id}/outfits`,
};

// ==================== SIZE PREDICTOR ENDPOINTS ====================
export const SIZE_ENDPOINTS = {
  PREDICT_SIZE: `${ML_BASE_URL}/size/predict`,
  GET_SIZE_CHART: `${ML_BASE_URL}/size/chart`,
  COMPARE_BRANDS: `${ML_BASE_URL}/size/compare`,
  GET_MEASUREMENT_GUIDE: `${ML_BASE_URL}/size/measurement-guide`,
  SAVE_MEASUREMENTS: `${ML_BASE_URL}/size/measurements`,
  GET_HISTORY: `${ML_BASE_URL}/size/history`,
  RECORD_FIT: `${ML_BASE_URL}/size/record-fit`,
  GET_RECOMMENDATIONS: `${ML_BASE_URL}/size/recommendations`,
};

// ==================== RECOMMENDATION ENDPOINTS ====================
export const RECOMMENDATION_ENDPOINTS = {
  GET_PERSONALIZED: `${ML_BASE_URL}/recommend/personalized`,
  GET_SIMILAR: `${ML_BASE_URL}/recommend/similar`,
  GET_TRENDING: `${ML_BASE_URL}/recommend/trending`,
  GET_POPULAR: `${ML_BASE_URL}/recommend/popular`,
  GET_FOR_YOU: `${ML_BASE_URL}/recommend/for-you`,
  GET_BASED_ON_HISTORY: `${ML_BASE_URL}/recommend/history-based`,
  GET_COMPLETE_LOOK: (id) => `${ML_BASE_URL}/recommend/complete-look/${id}`,
  GET_STYLE_MATCHES: `${ML_BASE_URL}/recommend/style-matches`,
};

// ==================== SOCIAL ENDPOINTS ====================
export const SOCIAL_ENDPOINTS = {
  GET_FEED: `${API_BASE_URL}/social/feed`,
  CREATE_POST: `${API_BASE_URL}/social/post`,
  LIKE_POST: (id) => `${API_BASE_URL}/social/post/${id}/like`,
  COMMENT_ON_POST: (id) => `${API_BASE_URL}/social/post/${id}/comment`,
  SHARE_POST: (id) => `${API_BASE_URL}/social/post/${id}/share`,
  FOLLOW_USER: (id) => `${API_BASE_URL}/social/user/${id}/follow`,
  UNFOLLOW_USER: (id) => `${API_BASE_URL}/social/user/${id}/unfollow`,
  GET_USER_POSTS: (id) => `${API_BASE_URL}/social/user/${id}/posts`,
  GET_TRENDING_POSTS: `${API_BASE_URL}/social/trending`,
  GET_CHALLENGES: `${API_BASE_URL}/social/challenges`,
  JOIN_CHALLENGE: (id) => `${API_BASE_URL}/social/challenge/${id}/join`,
};

// ==================== AFFILIATE ENDPOINTS ====================
export const AFFILIATE_ENDPOINTS = {
  GENERATE_LINK: `${API_BASE_URL}/affiliate/generate`,
  TRACK_CLICK: `${API_BASE_URL}/affiliate/track`,
  GET_EARNINGS: `${API_BASE_URL}/affiliate/earnings`,
  GET_STATS: `${API_BASE_URL}/affiliate/stats`,
  GET_PARTNERS: `${API_BASE_URL}/affiliate/partners`,
  COMPARE_PRICES: `${API_BASE_URL}/affiliate/compare`,
};

// ==================== PAYMENT ENDPOINTS ====================
export const PAYMENT_ENDPOINTS = {
  CREATE_ORDER: `${API_BASE_URL}/payment/create-order`,
  VERIFY_PAYMENT: `${API_BASE_URL}/payment/verify`,
  GET_PLANS: `${API_BASE_URL}/payment/plans`,
  SUBSCRIBE: `${API_BASE_URL}/payment/subscribe`,
  CANCEL_SUBSCRIPTION: `${API_BASE_URL}/payment/cancel`,
  GET_INVOICES: `${API_BASE_URL}/payment/invoices`,
  GET_TRANSACTIONS: `${API_BASE_URL}/payment/transactions`,
};

// ==================== ADMIN ENDPOINTS ====================
export const ADMIN_ENDPOINTS = {
  DASHBOARD: `${API_BASE_URL}/admin/dashboard`,
  GET_USERS: `${API_BASE_URL}/admin/users`,
  GET_USER: (id) => `${API_BASE_URL}/admin/users/${id}`,
  UPDATE_USER: (id) => `${API_BASE_URL}/admin/users/${id}`,
  DELETE_USER: (id) => `${API_BASE_URL}/admin/users/${id}`,
  GET_PRODUCTS: `${API_BASE_URL}/admin/products`,
  ADD_PRODUCT: `${API_BASE_URL}/admin/products`,
  UPDATE_PRODUCT: (id) => `${API_BASE_URL}/admin/products/${id}`,
  DELETE_PRODUCT: (id) => `${API_BASE_URL}/admin/products/${id}`,
  GET_ANALYTICS: `${API_BASE_URL}/admin/analytics`,
  GET_REPORTS: `${API_BASE_URL}/admin/reports`,
};

// ==================== ANALYTICS ENDPOINTS ====================
export const ANALYTICS_ENDPOINTS = {
  TRACK_EVENT: `${API_BASE_URL}/analytics/track`,
  GET_INSIGHTS: `${API_BASE_URL}/analytics/insights`,
  GET_USER_INSIGHTS: (id) => `${API_BASE_URL}/analytics/user/${id}`,
  GET_PRODUCT_INSIGHTS: (id) => `${API_BASE_URL}/analytics/product/${id}`,
};

export default {
  API_BASE_URL,
  AI_BASE_URL,
  ML_BASE_URL,
  AUTH_ENDPOINTS,
  USER_ENDPOINTS,
  PRODUCT_ENDPOINTS,
  OUTFIT_ENDPOINTS,
  TRYON_ENDPOINTS,
  WEATHER_ENDPOINTS,
  FESTIVAL_ENDPOINTS,
  SIZE_ENDPOINTS,
  RECOMMENDATION_ENDPOINTS,
  SOCIAL_ENDPOINTS,
  AFFILIATE_ENDPOINTS,
  PAYMENT_ENDPOINTS,
  ADMIN_ENDPOINTS,
  ANALYTICS_ENDPOINTS,
};
