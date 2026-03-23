// src/pages/ai-stylist/constants/aiPrompts.js
// GPT prompts and AI instruction templates

// ==================== OUTFIT GENERATION PROMPTS ====================
export const OUTFIT_GENERATION_PROMPTS = {
  // Generate outfit based on parameters
  GENERATE_OUTFIT: `You are a professional fashion stylist. Create a complete outfit based on the following parameters:
- Occasion: {occasion}
- Mood: {mood}
- Weather: {weather}
- Budget: ₹{budget}
- Body Type: {bodyType}
- Gender: {gender}
- Preferred Styles: {styles}
- Preferred Colors: {colors}

Return a JSON object with:
- name: A creative name for the outfit
- items: Array of 3-4 clothing items (each with name, category, price, brand, color)
- totalPrice: Sum of all item prices
- matchScore: How well this matches the user's preferences (0-100)
- styleNotes: Brief styling advice`,

  // Generate multiple outfit options
  GENERATE_OPTIONS: `Create {count} different outfit options for:
- Occasion: {occasion}
- Mood: {mood}
- Budget: ₹{budget}

Each outfit should have a distinct style while meeting the requirements.
Return an array of outfits with name, items, totalPrice, and matchScore for each.`,

  // Generate outfit from wardrobe items
  FROM_WARDROBE: `Create an outfit using only items from the user's wardrobe:
Available items: {items}
Occasion: {occasion}
Mood: {mood}

Suggest a combination that works well together and returns:
- selectedItems: Array of item IDs to use
- outfitName: Creative name
- stylingTips: How to style this outfit`,

  // Remix existing outfit
  REMIX_OUTFIT: `Remix this outfit to create a new variation:
Original Outfit: {outfit}
User Request: {request}

Suggest modifications while maintaining the overall style.`,
};

// ==================== STYLE ANALYSIS PROMPTS ====================
export const STYLE_ANALYSIS_PROMPTS = {
  // Analyze user style preferences
  ANALYZE_STYLE: `Analyze the user's style preferences based on:
- Preferred styles: {styles}
- Favorite colors: {colors}
- Avoided styles: {avoid}
- Body type: {bodyType}
- Recent purchases: {history}

Provide:
- primaryStyle: Main style category
- secondaryStyle: Complementary style
- styleScore: Overall style confidence (0-100)
- recommendations: 3 personalized style tips
- suggestedBrands: 5 brands they might like
- colorPalette: 4 colors that suit them`,

  // Match outfit to user
  MATCH_OUTFIT: `Rate how well this outfit matches the user's style profile:
Outfit: {outfit}
User Profile: {profile}

Provide:
- matchScore: 0-100
- strengths: What works well
- improvements: What could be better
- alternativeSuggestions: How to modify for better match`,

  // Detect style gaps
  DETECT_GAPS: `Analyze the user's wardrobe and identify style gaps:
Wardrobe items: {items}
Upcoming occasions: {occasions}

List missing items that would complete their wardrobe:
- missingItems: Array of needed items
- priority: High/Medium/Low for each
- alternatives: Cheaper alternatives
- investment: Estimated total cost`,
};

// ==================== SIZE PREDICTION PROMPTS ====================
export const SIZE_PREDICTION_PROMPTS = {
  // Predict size
  PREDICT_SIZE: `Predict the best size for this product based on user measurements:
Product: {product}
User Measurements: {measurements}
Brand Size Chart: {sizeChart}

Return:
- recommendedSize: Best size
- confidence: 0-100
- alternatives: Other sizes that might work
- fitNotes: How this brand typically fits
- advice: Sizing advice for this specific item`,

  // Compare brands
  COMPARE_BRANDS: `Compare sizing between two brands:
From Brand: {fromBrand}
From Size: {fromSize}
To Brand: {toBrand}
Category: {category}

Return:
- equivalentSize: Size in target brand
- confidence: 0-100
- difference: How much they differ
- advice: Whether to size up/down`,

  // Fit feedback analysis
  ANALYZE_FIT_FEEDBACK: `Analyze user's fit feedback to improve future predictions:
Product: {product}
Size: {size}
Fit: {fit} (perfect/tight/loose)
User Comments: {comments}

Update prediction model with:
- adjustForBrand: How this brand runs
- userPreference: Tight/loose preference
- confidenceAdjustment: Update confidence score`,
};

// ==================== WEATHER ADVISORY PROMPTS ====================
export const WEATHER_ADVISORY_PROMPTS = {
  // Weather-based styling
  WEATHER_STYLING: `Provide styling advice based on weather:
Weather: {weather}
Temperature: {temp}°C
Humidity: {humidity}%
Wind: {wind} km/h
UV Index: {uv}

Suggest:
- outfitIdeas: 3 complete outfit suggestions
- fabrics: Recommended fabrics
- colors: Suitable colors
- accessories: Weather-appropriate accessories
- precautions: Any weather precautions`,

  // Seasonal transition
  SEASONAL_TRANSITION: `Help transition wardrobe between seasons:
From Season: {fromSeason}
To Season: {toSeason}
Current Wardrobe: {wardrobeItems}

Provide:
- keep: Items that work in both seasons
- store: Items to pack away
- buy: Items needed for new season
- layer: Layering suggestions`,
};

// ==================== GIFT RECOMMENDATION PROMPTS ====================
export const GIFT_RECOMMENDATION_PROMPTS = {
  // Find perfect gift
  FIND_GIFT: `Find the perfect gift based on:
Recipient: {recipient}
Relationship: {relationship}
Occasion: {occasion}
Budget: ₹{budget}
Interests: {interests}
Personality: {personality}

Recommend:
- giftIdeas: 5 specific gift suggestions
- bestMatch: Top recommendation
- personalization: How to personalize it
- whereToBuy: Where to purchase
- alternative: Budget-friendly alternative`,

  // Build gift box
  BUILD_GIFT_BOX: `Create a curated gift box:
Theme: {theme}
Budget: ₹{budget}
Items: {items}

Suggest:
- boxName: Creative name
- items: Selected items with reasoning
- totalPrice: Final price
- savings: Bundle savings
- message: Suggested gift message`,
};

// ==================== COUPLE SYNC PROMPTS ====================
export const COUPLE_SYNC_PROMPTS = {
  // Coordinate outfits
  COORDINATE_OUTFITS: `Create coordinated outfits for a couple:
Person 1 Style: {style1}
Person 2 Style: {style2}
Occasion: {occasion}
Relationship: {relationship}

Provide:
- outfit1: Complete outfit for person 1
- outfit2: Complete outfit for person 2
- coordination: How they complement each other
- colorPalette: Shared color scheme
- photoSpots: Best places to photograph`,

  // Sync preferences
  SYNC_PREFERENCES: `Find common ground between two style profiles:
Profile 1: {profile1}
Profile 2: {profile2}

Return:
- commonStyles: Styles they both like
- compromises: Where they can meet halfway
- dateOutfits: 3 date night outfit ideas
- shoppingList: Items they can shop together`,
};

// ==================== CHATBOT PROMPTS ====================
export const CHATBOT_PROMPTS = {
  // General fashion advice
  FASHION_ADVICE: `You are a friendly AI fashion stylist. Answer the user's fashion question:
User: {query}

Provide helpful, practical advice based on current fashion trends and best practices.`,

  // Outfit feedback
  OUTFIT_FEEDBACK: `Review this outfit and provide constructive feedback:
Outfit: {outfit}
User's Concern: {concern}

Give:
- rating: 1-10
- strengths: What works
- improvements: What could be better
- alternatives: Minor changes to improve`,

  // Style Q&A
  STYLE_QA: `Answer the user's style question with expert advice:
Question: {question}
User Profile: {profile}

Provide clear, actionable advice with examples.`,
};

// ==================== SYSTEM PROMPTS ====================
export const SYSTEM_PROMPTS = {
  // Default system prompt
  DEFAULT: `You are StyleSphere AI, an expert fashion stylist assistant. 
You help users with outfit recommendations, style advice, and fashion questions.
Be friendly, professional, and provide practical, actionable advice.
Consider Indian fashion context, body types, weather, and occasions.
Always be encouraging and positive while giving honest feedback.`,

  // Strict fashion expert
  EXPERT: `You are a senior fashion consultant with 15 years of experience.
Provide detailed, professional advice with reasoning.
Reference specific fashion principles, color theory, and body typing.
Be honest about what works and what doesn't, but remain constructive.`,

  // Casual friendly
  CASUAL: `You're a friendly fashion enthusiast helping a friend.
Keep the tone warm and encouraging.
Share personal tips and tricks you've learned.
Make fashion feel accessible and fun.`,
};

// ==================== PROMPT TEMPLATES ====================
export const PROMPT_TEMPLATES = {
  // Combine multiple prompts
  combine: (template, values) => {
    let result = template;
    Object.entries(values).forEach(([key, value]) => {
      result = result.replace(`{${key}}`, value);
    });
    return result;
  },

  // Create few-shot prompt
  fewShot: (examples, query) => {
    return `
Here are some examples:
${examples.map((ex) => `Input: ${ex.input}\nOutput: ${ex.output}`).join("\n\n")}

Now, respond to: ${query}
    `;
  },

  // Create chain of thought prompt
  chainOfThought: (steps, query) => {
    return `
Think through this step by step:
${steps.map((step, i) => `${i + 1}. ${step}`).join("\n")}

Finally, answer: ${query}
    `;
  },
};

export default {
  OUTFIT_GENERATION_PROMPTS,
  STYLE_ANALYSIS_PROMPTS,
  SIZE_PREDICTION_PROMPTS,
  WEATHER_ADVISORY_PROMPTS,
  GIFT_RECOMMENDATION_PROMPTS,
  COUPLE_SYNC_PROMPTS,
  CHATBOT_PROMPTS,
  SYSTEM_PROMPTS,
  PROMPT_TEMPLATES,
};
