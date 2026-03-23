// src/pages/ai-stylist/utils/shareGenerator.js
// Generate share text and images for social media

/**
 * Generate share text for outfit
 * @param {Object} outfit - Outfit details
 * @param {string} platform - Social platform
 * @returns {string} - Share text
 */
export const generateOutfitShareText = (outfit, platform = "instagram") => {
  const texts = {
    instagram:
      `✨ Check out this ${outfit.name} outfit I created on StyleSphere!\n\n` +
      `👕 ${outfit.items?.length || 0} items • ₹${outfit.totalPrice}\n` +
      `🎯 ${outfit.matchScore}% AI match • Perfect for ${outfit.occasion}\n\n` +
      `#StyleSphere #AIOutfit #FashionAI #${outfit.occasion}Style`,

    facebook:
      `I just created this amazing ${outfit.name} outfit on StyleSphere AI! ` +
      `It features ${outfit.items?.length || 0} items for just ₹${outfit.totalPrice}. ` +
      `The AI says it's a ${outfit.matchScore}% match for my style. ` +
      `Perfect for ${outfit.occasion} occasions!`,

    twitter: `✨ New outfit alert! ${outfit.name} with ${outfit.items?.length} items at ₹${outfit.totalPrice}. ${outfit.matchScore}% AI match! #StyleSphere #FashionAI`,

    pinterest: `${outfit.name} - ${outfit.items?.length} piece outfit created with AI. Perfect for ${outfit.occasion}. Shop this look on StyleSphere!`,

    whatsapp:
      `*New Outfit Alert!* 🎉\n\n` +
      `*${outfit.name}*\n` +
      `👕 ${outfit.items?.length} items • ₹${outfit.totalPrice}\n` +
      `✨ ${outfit.matchScore}% AI match for ${outfit.occasion}\n\n` +
      `Created with StyleSphere AI!`,
  };

  return texts[platform] || texts.instagram;
};

/**
 * Generate hashtags for outfit
 * @param {Object} outfit - Outfit details
 * @returns {Array} - Hashtags
 */
export const generateHashtags = (outfit) => {
  const base = ["StyleSphere", "AIOutfit", "FashionAI", "OOTD", "StyleInspo"];

  const occasionTags = outfit.occasion
    ? [`${outfit.occasion}Style`, `${outfit.occasion}Outfit`]
    : [];
  const moodTags = outfit.mood ? [`${outfit.mood}Vibes`] : [];
  const brandTags =
    outfit.items
      ?.map((item) => item.brand?.replace(/\s+/g, ""))
      .filter(Boolean) || [];

  return [...base, ...occasionTags, ...moodTags, ...brandTags].slice(0, 15);
};

/**
 * Generate email subject for sharing
 * @param {Object} outfit - Outfit details
 * @returns {string} - Email subject
 */
export const generateEmailSubject = (outfit) => {
  return `Check out this ${outfit.name} outfit I found on StyleSphere!`;
};

/**
 * Generate email body for sharing
 * @param {Object} outfit - Outfit details
 * @param {string} recipientName - Recipient name
 * @returns {string} - Email body
 */
export const generateEmailBody = (outfit, recipientName = "") => {
  const greeting = recipientName ? `Hi ${recipientName},\n\n` : "Hi,\n\n";

  return (
    greeting +
    `I found this amazing outfit on StyleSphere and thought you'd love it!\n\n` +
    `✨ *${outfit.name}*\n` +
    `👕 ${outfit.items?.length || 0} items • ₹${outfit.totalPrice}\n` +
    `🎯 ${outfit.matchScore}% AI match\n` +
    `📅 Perfect for: ${outfit.occasion || "Any occasion"}\n\n` +
    `Check it out here: ${window.location.href}\n\n` +
    `Happy styling!\n` +
    `- StyleSphere AI`
  );
};

/**
 * Generate SMS text for sharing
 * @param {Object} outfit - Outfit details
 * @returns {string} - SMS text
 */
export const generateSMSText = (outfit) => {
  return `Check out this ${outfit.name} outfit on StyleSphere! ${outfit.items?.length} items for ₹${outfit.totalPrice}. ${window.location.href}`;
};

/**
 * Generate share data for web share API
 * @param {Object} outfit - Outfit details
 * @returns {Object} - Share data
 */
export const generateWebShareData = (outfit) => {
  return {
    title: `${outfit.name} on StyleSphere`,
    text: `Check out this ${outfit.name} outfit with ${outfit.items?.length} items for ₹${outfit.totalPrice}!`,
    url: window.location.href,
  };
};

/**
 * Generate Instagram story text
 * @param {Object} outfit - Outfit details
 * @returns {string} - Story text
 */
export const generateInstagramStory = (outfit) => {
  return {
    text: `${outfit.name}`,
    sticker: {
      items: `${outfit.items?.length} items`,
      price: `₹${outfit.totalPrice}`,
      match: `${outfit.matchScore}% match`,
    },
    hashtags: generateHashtags(outfit).slice(0, 5).join(" "),
  };
};

/**
 * Generate Pinterest pin description
 * @param {Object} outfit - Outfit details
 * @returns {string} - Pin description
 */
export const generatePinterestPin = (outfit) => {
  return {
    title: outfit.name,
    description: `Discover this ${outfit.name} outfit created with AI. Features ${outfit.items?.length} pieces perfect for ${outfit.occasion || "any occasion"}. Shop this look on StyleSphere.`,
    board: "AI Fashion",
    hashtags: generateHashtags(outfit).join(" "),
  };
};

/**
 * Generate LinkedIn post
 * @param {Object} outfit - Outfit details
 * @returns {string} - LinkedIn post
 */
export const generateLinkedInPost = (outfit) => {
  return `I've been exploring AI-powered fashion with StyleSphere, and it created this amazing ${outfit.name} outfit! The AI matched ${outfit.items?.length} items perfectly for a ${outfit.matchScore}% style match. Truly impressed by how technology is transforming fashion! #FashionTech #AI #StyleSphere`;
};

/**
 * Generate TikTok caption
 * @param {Object} outfit - Outfit details
 * @returns {string} - TikTok caption
 */
export const generateTikTokCaption = (outfit) => {
  return `✨ OOTD created by AI! ${outfit.name} with ${outfit.items?.length} items for ₹${outfit.totalPrice}. ${outfit.matchScore}% match! #StyleSphere #AIFashion #OOTD`;
};

/**
 * Generate shareable image overlay text
 * @param {Object} outfit - Outfit details
 * @returns {Object} - Overlay text positions
 */
export const generateImageOverlay = (outfit) => {
  return {
    main: outfit.name,
    price: `₹${outfit.totalPrice}`,
    items: `${outfit.items?.length} items`,
    match: `${outfit.matchScore}% AI match`,
    brand: "StyleSphere",
  };
};

/**
 * Generate QR code data
 * @param {Object} outfit - Outfit details
 * @returns {string} - QR code data
 */
export const generateQRData = (outfit) => {
  return JSON.stringify({
    id: outfit.id,
    name: outfit.name,
    price: outfit.totalPrice,
    url: window.location.href,
  });
};

/**
 * Generate share preview data
 * @param {Object} outfit - Outfit details
 * @returns {Object} - Preview data for all platforms
 */
export const generateSharePreview = (outfit) => {
  return {
    instagram: generateOutfitShareText(outfit, "instagram"),
    facebook: generateOutfitShareText(outfit, "facebook"),
    twitter: generateOutfitShareText(outfit, "twitter"),
    pinterest: generateOutfitShareText(outfit, "pinterest"),
    whatsapp: generateOutfitShareText(outfit, "whatsapp"),
    email: {
      subject: generateEmailSubject(outfit),
      body: generateEmailBody(outfit),
    },
    sms: generateSMSText(outfit),
    hashtags: generateHashtags(outfit),
    webShare: generateWebShareData(outfit),
    overlay: generateImageOverlay(outfit),
  };
};

export default {
  generateOutfitShareText,
  generateHashtags,
  generateEmailSubject,
  generateEmailBody,
  generateSMSText,
  generateWebShareData,
  generateInstagramStory,
  generatePinterestPin,
  generateLinkedInPost,
  generateTikTokCaption,
  generateImageOverlay,
  generateQRData,
  generateSharePreview,
};
