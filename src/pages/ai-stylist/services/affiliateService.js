// src/pages/ai-stylist/services/affiliateService.js
// Affiliate links and partner integrations

// Affiliate partner configuration
const AFFILIATE_PARTNERS = {
  amazon: {
    name: "Amazon",
    baseUrl: "https://www.amazon.in",
    affiliateId: process.env.REACT_APP_AMAZON_AFFILIATE_ID,
    commission: 0.05, // 5%
    enabled: true,
  },
  myntra: {
    name: "Myntra",
    baseUrl: "https://www.myntra.com",
    affiliateId: process.env.REACT_APP_MYNTRA_AFFILIATE_ID,
    commission: 0.08, // 8%
    enabled: true,
  },
  flipkart: {
    name: "Flipkart",
    baseUrl: "https://www.flipkart.com",
    affiliateId: process.env.REACT_APP_FLIPKART_AFFILIATE_ID,
    commission: 0.06, // 6%
    enabled: true,
  },
  ajio: {
    name: "Ajio",
    baseUrl: "https://www.ajio.com",
    affiliateId: process.env.REACT_APP_AJIO_AFFILIATE_ID,
    commission: 0.07, // 7%
    enabled: true,
  },
  nykaa: {
    name: "Nykaa",
    baseUrl: "https://www.nykaa.com",
    affiliateId: process.env.REACT_APP_NYKAA_AFFILIATE_ID,
    commission: 0.1, // 10%
    enabled: true,
  },
  tataCliq: {
    name: "Tata CLiQ",
    baseUrl: "https://www.tatacliq.com",
    affiliateId: process.env.REACT_APP_TATACLIQ_AFFILIATE_ID,
    commission: 0.07, // 7%
    enabled: true,
  },
};

/**
 * Generate affiliate link for product
 * @param {Object} product - Product details
 * @param {string} partner - Partner name
 * @returns {string} - Affiliate link
 */
export const generateAffiliateLink = (product, partner = "amazon") => {
  const partnerConfig = AFFILIATE_PARTNERS[partner];
  if (!partnerConfig || !partnerConfig.enabled) {
    return product.productUrl || "#";
  }

  const baseUrl = partnerConfig.baseUrl;
  const affiliateId = partnerConfig.affiliateId;
  const productId = product.id || product.sku;

  // Different URL structures for different partners
  switch (partner) {
    case "amazon":
      return `${baseUrl}/dp/${productId}?tag=${affiliateId}`;
    case "myntra":
      return `${baseUrl}/${product.brand}/${productId}/buy?tag=${affiliateId}`;
    case "flipkart":
      return `${baseUrl}/${product.brand}/${productId}/p/${affiliateId}`;
    default:
      return `${baseUrl}/product/${productId}?affid=${affiliateId}`;
  }
};

/**
 * Track affiliate click
 * @param {string} productId - Product ID
 * @param {string} partner - Partner name
 * @param {string} userId - User ID
 */
export const trackAffiliateClick = async (productId, partner, userId) => {
  try {
    // In production, send to analytics
    console.log("Affiliate Click:", {
      productId,
      partner,
      userId,
      timestamp: new Date(),
    });

    // Store in localStorage for demo
    const clicks = JSON.parse(localStorage.getItem("affiliate_clicks") || "[]");
    clicks.push({
      productId,
      partner,
      userId,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem("affiliate_clicks", JSON.stringify(clicks.slice(-50)));
  } catch (error) {
    console.error("Affiliate Tracking Error:", error);
  }
};

/**
 * Calculate potential earnings
 * @param {number} price - Product price
 * @param {string} partner - Partner name
 * @returns {Object} - Earnings calculation
 */
export const calculateEarnings = (price, partner) => {
  const partnerConfig = AFFILIATE_PARTNERS[partner];
  if (!partnerConfig) {
    return { estimatedEarnings: 0, commission: 0 };
  }

  const commission = partnerConfig.commission;
  const earnings = price * commission;

  return {
    estimatedEarnings: Math.round(earnings),
    commission: commission * 100,
    partner: partnerConfig.name,
  };
};

/**
 * Get best affiliate link across partners
 * @param {Object} product - Product details
 * @returns {Object} - Best affiliate option
 */
export const getBestAffiliateLink = (product) => {
  const options = [];

  for (const [partner, config] of Object.entries(AFFILIATE_PARTNERS)) {
    if (config.enabled && product.availableOn?.includes(partner)) {
      options.push({
        partner: config.name,
        link: generateAffiliateLink(product, partner),
        commission: config.commission * 100,
        price: product.prices?.[partner] || product.price,
        estimatedEarnings: product.prices?.[partner]
          ? Math.round(product.prices[partner] * config.commission)
          : Math.round(product.price * config.commission),
      });
    }
  }

  // Sort by best commission or lowest price
  options.sort((a, b) => b.estimatedEarnings - a.estimatedEarnings);

  return {
    bestOption: options[0] || null,
    allOptions: options,
  };
};

/**
 * Get affiliate statistics
 * @param {string} userId - User ID
 * @returns {Promise<Object>} - Affiliate stats
 */
export const getAffiliateStats = async (userId) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Mock data
    return {
      totalClicks: 156,
      totalEarnings: 1250,
      pendingEarnings: 450,
      paidEarnings: 800,
      clicksByPartner: {
        amazon: 78,
        myntra: 45,
        flipkart: 33,
      },
      earningsByPartner: {
        amazon: 624,
        myntra: 360,
        flipkart: 266,
      },
      recentClicks: [
        {
          product: "Linen Shirt",
          partner: "Amazon",
          amount: 899,
          timestamp: new Date().toISOString(),
        },
        {
          product: "Running Shoes",
          partner: "Myntra",
          amount: 1599,
          timestamp: new Date(Date.now() - 86400000).toISOString(),
        },
      ],
    };
  } catch (error) {
    console.error("Affiliate Stats Error:", error);
    throw new Error("Failed to get affiliate statistics.");
  }
};

/**
 * Get commission rates for all partners
 * @returns {Object} - Commission rates
 */
export const getCommissionRates = () => {
  const rates = {};

  for (const [partner, config] of Object.entries(AFFILIATE_PARTNERS)) {
    rates[partner] = {
      name: config.name,
      commission: config.commission * 100,
      enabled: config.enabled,
    };
  }

  return rates;
};

/**
 * Validate affiliate link
 * @param {string} link - Affiliate link
 * @returns {boolean} - Is valid
 */
export const validateAffiliateLink = (link) => {
  if (!link) return false;

  // Check if link contains any affiliate ID
  const hasAffiliateId = Object.values(AFFILIATE_PARTNERS).some(
    (config) => config.affiliateId && link.includes(config.affiliateId),
  );

  return hasAffiliateId;
};

/**
 * Generate product comparison across partners
 * @param {string} productId - Product ID
 * @param {Array} partners - Partner list
 * @returns {Promise<Object>} - Price comparison
 */
export const comparePartnerPrices = async (
  productId,
  partners = ["amazon", "myntra", "flipkart"],
) => {
  await new Promise((resolve) => setTimeout(resolve, 600));

  const comparison = [];

  for (const partner of partners) {
    const config = AFFILIATE_PARTNERS[partner];
    if (config?.enabled) {
      const price = Math.floor(Math.random() * 2000) + 1000; // Mock price
      comparison.push({
        partner: config.name,
        price,
        link: `#${partner}-${productId}`,
        delivery: Math.random() > 0.5 ? "Free" : "₹50",
        rating: (Math.random() * 2 + 3).toFixed(1),
        available: Math.random() > 0.2,
      });
    }
  }

  // Sort by price
  comparison.sort((a, b) => a.price - b.price);

  return {
    productId,
    bestPrice: comparison[0]?.price,
    bestPartner: comparison[0]?.partner,
    savings:
      comparison.length > 1 ? comparison[1]?.price - comparison[0]?.price : 0,
    options: comparison,
  };
};

export default {
  generateAffiliateLink,
  trackAffiliateClick,
  calculateEarnings,
  getBestAffiliateLink,
  getAffiliateStats,
  getCommissionRates,
  validateAffiliateLink,
  comparePartnerPrices,
  AFFILIATE_PARTNERS,
};
