// src/pages/ai-stylist/constants/affiliateConfig.js
// Affiliate partner configuration and settings

// ==================== AFFILIATE PARTNERS ====================
export const AFFILIATE_PARTNERS = {
  amazon: {
    id: "amazon",
    name: "Amazon",
    baseUrl: "https://www.amazon.in",
    affiliateId: process.env.REACT_APP_AMAZON_AFFILIATE_ID || "stylesphere-21",
    commission: {
      fashion: 0.05, // 5% on fashion
      beauty: 0.04, // 4% on beauty
      electronics: 0.03, // 3% on electronics
      default: 0.04,
    },
    cookieDays: 30,
    apiEnabled: false,
    productApi: "https://affiliate-api.amazon.in",
    logo: "/images/partners/amazon.svg",
    priority: 1,
    categories: ["fashion", "beauty", "electronics", "home"],
    paymentTerms: "Net 30",
    minPayout: 1000,
  },
  myntra: {
    id: "myntra",
    name: "Myntra",
    baseUrl: "https://www.myntra.com",
    affiliateId: process.env.REACT_APP_MYNTRA_AFFILIATE_ID || "stylesphere",
    commission: {
      fashion: 0.08, // 8% on fashion
      beauty: 0.07, // 7% on beauty
      default: 0.07,
    },
    cookieDays: 15,
    apiEnabled: true,
    productApi: "https://api.myntra.com/affiliate",
    logo: "/images/partners/myntra.svg",
    priority: 2,
    categories: ["fashion", "beauty", "accessories"],
    paymentTerms: "Net 45",
    minPayout: 500,
  },
  flipkart: {
    id: "flipkart",
    name: "Flipkart",
    baseUrl: "https://www.flipkart.com",
    affiliateId: process.env.REACT_APP_FLIPKART_AFFILIATE_ID || "stylesphere",
    commission: {
      fashion: 0.06, // 6% on fashion
      electronics: 0.04, // 4% on electronics
      home: 0.05, // 5% on home
      default: 0.05,
    },
    cookieDays: 15,
    apiEnabled: true,
    productApi: "https://affiliate.flipkart.com/api",
    logo: "/images/partners/flipkart.svg",
    priority: 3,
    categories: ["fashion", "electronics", "home"],
    paymentTerms: "Net 30",
    minPayout: 1000,
  },
  ajio: {
    id: "ajio",
    name: "Ajio",
    baseUrl: "https://www.ajio.com",
    affiliateId: process.env.REACT_APP_AJIO_AFFILIATE_ID || "stylesphere",
    commission: {
      fashion: 0.07, // 7% on fashion
      beauty: 0.06, // 6% on beauty
      default: 0.06,
    },
    cookieDays: 15,
    apiEnabled: false,
    productApi: null,
    logo: "/images/partners/ajio.svg",
    priority: 4,
    categories: ["fashion", "beauty"],
    paymentTerms: "Net 60",
    minPayout: 1000,
  },
  nykaa: {
    id: "nykaa",
    name: "Nykaa",
    baseUrl: "https://www.nykaa.com",
    affiliateId: process.env.REACT_APP_NYKAA_AFFILIATE_ID || "stylesphere",
    commission: {
      beauty: 0.1, // 10% on beauty
      fashion: 0.07, // 7% on fashion
      default: 0.08,
    },
    cookieDays: 30,
    apiEnabled: true,
    productApi: "https://api.nykaa.com/affiliate",
    logo: "/images/partners/nykaa.svg",
    priority: 5,
    categories: ["beauty", "fashion"],
    paymentTerms: "Net 30",
    minPayout: 500,
  },
  tatacliq: {
    id: "tatacliq",
    name: "Tata CLiQ",
    baseUrl: "https://www.tatacliq.com",
    affiliateId: process.env.REACT_APP_TATACLIQ_AFFILIATE_ID || "stylesphere",
    commission: {
      fashion: 0.07, // 7% on fashion
      electronics: 0.05, // 5% on electronics
      default: 0.06,
    },
    cookieDays: 15,
    apiEnabled: false,
    productApi: null,
    logo: "/images/partners/tatacliq.svg",
    priority: 6,
    categories: ["fashion", "electronics", "home"],
    paymentTerms: "Net 45",
    minPayout: 1000,
  },
  meesho: {
    id: "meesho",
    name: "Meesho",
    baseUrl: "https://www.meesho.com",
    affiliateId: process.env.REACT_APP_MEESHO_AFFILIATE_ID || "stylesphere",
    commission: {
      fashion: 0.06, // 6% on fashion
      home: 0.05, // 5% on home
      default: 0.05,
    },
    cookieDays: 7,
    apiEnabled: false,
    productApi: null,
    logo: "/images/partners/meesho.svg",
    priority: 7,
    categories: ["fashion", "home"],
    paymentTerms: "Net 30",
    minPayout: 500,
  },
  snapdeal: {
    id: "snapdeal",
    name: "Snapdeal",
    baseUrl: "https://www.snapdeal.com",
    affiliateId: process.env.REACT_APP_SNAPDEAL_AFFILIATE_ID || "stylesphere",
    commission: {
      fashion: 0.05,
      electronics: 0.04,
      default: 0.04,
    },
    cookieDays: 7,
    apiEnabled: false,
    productApi: null,
    logo: "/images/partners/snapdeal.svg",
    priority: 8,
    categories: ["fashion", "electronics"],
    paymentTerms: "Net 45",
    minPayout: 1000,
  },
};

// ==================== AFFILIATE NETWORKS ====================
export const AFFILIATE_NETWORKS = {
  vcommission: {
    id: "vcommission",
    name: "VCommission",
    partners: ["snapdeal", "shopclues", "paytm"],
    commission: 0.04,
    apiKey: process.env.REACT_APP_VCOMMISSION_API_KEY,
  },
  optimise: {
    id: "optimise",
    name: "Optimise Media",
    partners: ["myntra", "ajio", "nykaa"],
    commission: 0.06,
    apiKey: process.env.REACT_APP_OPTIMISE_API_KEY,
  },
  impact: {
    id: "impact",
    name: "Impact Radius",
    partners: ["tatacliq", "croma"],
    commission: 0.05,
    apiKey: process.env.REACT_APP_IMPACT_API_KEY,
  },
};

// ==================== CATEGORY MAPPING ====================
export const CATEGORY_MAPPING = {
  shirts: {
    amazon: "apparel",
    myntra: "shirts",
    flipkart: "shirts",
    ajio: "topwear",
    nykaa: "clothing",
    tatacliq: "men-clothing",
  },
  jeans: {
    amazon: "apparel",
    myntra: "jeans",
    flipkart: "jeans",
    ajio: "bottomwear",
    tatacliq: "men-clothing",
  },
  sarees: {
    amazon: "ethnic",
    myntra: "sarees",
    flipkart: "sarees",
    ajio: "ethnic",
    nykaa: "ethnic",
    tatacliq: "women-ethnic",
  },
  footwear: {
    amazon: "shoes",
    myntra: "footwear",
    flipkart: "footwear",
    ajio: "footwear",
    nykaa: "footwear",
    tatacliq: "footwear",
  },
  watches: {
    amazon: "watches",
    myntra: "watches",
    flipkart: "watches",
    tatacliq: "accessories",
  },
  beauty: {
    amazon: "beauty",
    nykaa: "beauty",
    myntra: "beauty",
    flipkart: "beauty",
  },
};

// ==================== TRACKING PARAMETERS ====================
export const TRACKING_PARAMS = {
  utm_source: "stylesphere",
  utm_medium: "affiliate",
  utm_campaign: "{campaign}",
  utm_content: "{content}",
  utm_term: "{term}",
};

// ==================== LINK GENERATION RULES ====================
export const LINK_RULES = {
  amazon: {
    pattern: "/dp/{productId}/?tag={affiliateId}&{params}",
    searchPattern: "/s?k={query}&tag={affiliateId}",
  },
  myntra: {
    pattern: "/{brand}/{productId}/buy?utm_source={affiliateId}",
    searchPattern: "/search?q={query}&aff={affiliateId}",
  },
  flipkart: {
    pattern: "/{brand}/{productId}/p/{affiliateId}",
    searchPattern: "/search?q={query}&affid={affiliateId}",
  },
  nykaa: {
    pattern: "/product/{productId}?affiliate={affiliateId}",
    searchPattern: "/search?q={query}&aff={affiliateId}",
  },
};

// ==================== COMMISSION RATES ====================
export const COMMISSION_RATES = Object.entries(AFFILIATE_PARTNERS).reduce(
  (acc, [key, partner]) => {
    acc[key] = partner.commission;
    return acc;
  },
  {},
);

// ==================== PAYOUT THRESHOLDS ====================
export const PAYOUT_THRESHOLDS = {
  minPayout: 500, // Minimum ₹500 to request payout
  maxPayout: 50000, // Maximum ₹50,000 per payout
  payoutMethods: ["bank_transfer", "paypal", "amazon_pay"],
  payoutSchedule: "monthly", // Monthly payouts
  payoutDay: 10, // 10th of every month
  holdingPeriod: 30, // Hold earnings for 30 days
};

// ==================== COOKIE DURATIONS ====================
export const COOKIE_DURATIONS = {
  amazon: 30,
  myntra: 15,
  flipkart: 15,
  ajio: 15,
  nykaa: 30,
  tatacliq: 15,
  default: 7,
};

// ==================== HELPER FUNCTIONS ====================
export const getPartnerById = (id) => {
  return AFFILIATE_PARTNERS[id] || null;
};

export const getCommissionRate = (partnerId, category) => {
  const partner = AFFILIATE_PARTNERS[partnerId];
  if (!partner) return 0;

  return partner.commission[category] || partner.commission.default || 0.04;
};

export const getBestPartnerForCategory = (category) => {
  let bestPartner = null;
  let highestCommission = 0;

  Object.entries(AFFILIATE_PARTNERS).forEach(([id, partner]) => {
    if (partner.categories.includes(category)) {
      const rate = partner.commission[category] || partner.commission.default;
      if (rate > highestCommission) {
        highestCommission = rate;
        bestPartner = id;
      }
    }
  });

  return bestPartner;
};

export const generateAffiliateLink = (partnerId, productId, params = {}) => {
  const partner = AFFILIATE_PARTNERS[partnerId];
  if (!partner) return null;

  const rule = LINK_RULES[partnerId];
  if (!rule) return `${partner.baseUrl}/product/${productId}`;

  let link = rule.pattern
    .replace("{productId}", productId)
    .replace("{affiliateId}", partner.affiliateId);

  // Add tracking parameters
  const trackingParams = new URLSearchParams({
    ...TRACKING_PARAMS,
    ...params,
  }).toString();

  link = link.replace("{params}", trackingParams);

  return `${partner.baseUrl}${link}`;
};

export const calculateEarnings = (price, partnerId, category) => {
  const rate = getCommissionRate(partnerId, category);
  return Math.round(price * rate);
};

export default {
  AFFILIATE_PARTNERS,
  AFFILIATE_NETWORKS,
  CATEGORY_MAPPING,
  TRACKING_PARAMS,
  LINK_RULES,
  COMMISSION_RATES,
  PAYOUT_THRESHOLDS,
  COOKIE_DURATIONS,
  getPartnerById,
  getCommissionRate,
  getBestPartnerForCategory,
  generateAffiliateLink,
  calculateEarnings,
};
