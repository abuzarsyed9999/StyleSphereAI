/* ═══════════════════════════════════════════════════
   StyleSphere — productData.js
   ENHANCED: Massive, comprehensive data for Product Detail Page
═══════════════════════════════════════════════════ */

export const PRODUCT = {
  id: 2,
  brand: "Atelier Nord",
  name: "Structured Blazer in Ivory Wool",
  tagline: "The blazer that does everything — from boardroom to dinner.",
  price: 320,
  originalPrice: 399,
  discount: 20,
  badge: "AI Pick",
  badgeVariant: "ai",
  rating: 4.9,
  reviewCount: 876,
  sku: "AN-BLZ-IVY-001",
  upc: "8473920183746",
  inStock: true,
  stockCount: 7,
  lowStockThreshold: 10,
  soldToday: 23,
  totalSold: 1542,
  productionRun: "Limited Edition 2025",
  launchDate: "2025-01-15",

  description: `Cut from a double-faced Italian wool blend, this blazer is our answer to every occasion. The structured shoulders and softly darted waist create a silhouette that is at once powerful and feminine — neither trying too hard nor giving anything away. Fully lined in silk habotai.

This isn't just another blazer — it's the one you'll reach for year after year. The double-faced construction means it drapes beautifully while maintaining its shape, and the hand-stitched details are a testament to the artisans who crafted it. Whether you're closing deals, celebrating milestones, or simply elevating your weekend look, this blazer rises to the occasion.`,

  shortDescription:
    "Italian wool blazer with structured shoulders and silk lining — the ultimate wardrobe investment piece.",

  highlights: [
    "Double-faced Italian wool blend (80% wool, 20% cashmere)",
    "Fully lined in silk habotai for luxurious comfort",
    "Structured shoulders with natural padding for elegant silhouette",
    "Two-button front fastening with mother-of-pearl buttons",
    "Four-pocket design — two chest, two hip with flap closures",
    "Single back vent for ease of movement",
    "Hand-stitched details throughout",
    "Made in a family-owned factory in Porto, Portugal",
    "Certified by the Responsible Wool Standard",
    "Includes garment bag for storage",
  ],

  details: [
    "Double-faced Italian wool blend (80% wool, 20% cashmere) — lightweight yet warm",
    "Fully lined in silk habotai (100% mulberry silk)",
    "Structured shoulder with natural padding — no bulky synthetic materials",
    "Two-button front fastening with genuine mother-of-pearl buttons",
    "Four-pocket design — two chest welt pockets, two hip flap pockets",
    "Single back vent for ease of movement and clean lines",
    "Hand-stitched collar and lapels",
    "Dry clean only by specialist",
    "Model is 5'10\" (178cm) and wears size S",
    "Garment weight: 680g (size M)",
  ],

  specifications: {
    material: "80% Wool, 20% Cashmere (exterior) / 100% Silk (lining)",
    care: "Dry clean only. Do not bleach. Cool iron with cloth.",
    origin: "Portugal",
    fit: "Regular fit — true to size",
    neckline: "Notch lapel",
    sleeves: "Long sleeves with four-button cuff",
    closure: "Double-breasted button front",
    pockets: "Four pockets — two chest, two side",
    lining: "Full silk habotai lining",
    season: "Fall/Winter/Spring",
    warranty: "1 year manufacturer warranty",
  },

  dimensions: [
    {
      size: "XS",
      chest: '32–33"',
      waist: '24–25"',
      hip: '34–35"',
      sleeve: '23.5"',
    },
    {
      size: "S",
      chest: '34–35"',
      waist: '26–27"',
      hip: '36–37"',
      sleeve: '24"',
    },
    {
      size: "M",
      chest: '36–37"',
      waist: '28–29"',
      hip: '38–39"',
      sleeve: '24.5"',
    },
    {
      size: "L",
      chest: '38–40"',
      waist: '30–32"',
      hip: '40–42"',
      sleeve: '25"',
    },
    {
      size: "XL",
      chest: '42–44"',
      waist: '33–35"',
      hip: '43–45"',
      sleeve: '25.5"',
    },
  ],

  materials: [
    {
      component: "Shell",
      content: "80% Wool, 20% Cashmere",
      origin: "Italy",
      certifications: ["RWS Certified", "OEKO-TEX Standard 100"],
    },
    {
      component: "Lining",
      content: "100% Mulberry Silk",
      origin: "China",
      certifications: ["OEKO-TEX Standard 100"],
    },
    {
      component: "Buttons",
      content: "Mother of Pearl",
      origin: "Indonesia",
      certifications: ["Natural Sustainable Resource"],
    },
    {
      component: "Thread",
      content: "100% Polyester",
      origin: "Germany",
      certifications: ["OEKO-TEX Standard 100"],
    },
  ],

  sustainability: [
    "Certified by the Responsible Wool Standard (RWS) — ensuring wool comes from farms with progressive land management and respectful animal welfare",
    "Made in a family-owned factory in Porto, Portugal, operating on solar power",
    "Packaging is 100% recycled and recyclable — including the garment bag",
    "Carbon-neutral shipping through verified offsets",
    "Water conservation — 40% less water used than industry standard",
    "Natural mother-of-pearl buttons sourced from sustainable fisheries",
    "Deadstock silk lining — using surplus fabric from luxury houses",
    "Each purchase plants one tree through our partnership with One Tree Planted",
    "Living wage certified factory",
    "Biodegradable packaging within 5 years",
  ],

  sustainabilityScore: {
    overall: 94,
    materials: 92,
    production: 96,
    packaging: 98,
    shipping: 88,
  },

  awards: [
    "Sustainable Fashion Award 2024 — Gold Winner",
    "Vogue Best Blazers 2024",
    "Eco-Age Green Carpet Certified",
    "Good On You — 'Great' Rating (4.5/5)",
  ],

  // ✅ FIXED: images is now a simple array of strings, not objects
  images: [
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&auto=format",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format",
    "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=800&auto=format",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format",
    "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format",
  ],

  // ✅ FIXED: colors images are now simple strings
  colors: [
    {
      label: "Ivory",
      hex: "#f9f4ef",
      images: [
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format",
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&auto=format",
      ],
      inStock: true,
      stockCount: 7,
    },
    {
      label: "Midnight",
      hex: "#1a1a1a",
      images: [
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format",
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format",
        "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&auto=format",
      ],
      inStock: true,
      stockCount: 12,
    },
    {
      label: "Stone",
      hex: "#c8beb2",
      images: [
        "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&auto=format",
        "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800&auto=format",
        "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&auto=format",
      ],
      inStock: true,
      stockCount: 5,
    },
    {
      label: "Burgundy",
      hex: "#8b0000",
      images: [
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&auto=format",
        "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&auto=format",
        "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&auto=format",
      ],
      inStock: true,
      stockCount: 3,
    },
    {
      label: "Forest",
      hex: "#2d5016",
      images: [
        "https://images.unsplash.com/photo-1583846717397-7b3da7a96d52?w=800&auto=format",
        "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&auto=format",
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format",
      ],
      inStock: false,
      stockCount: 0,
    },
  ],

  sizes: ["XS", "S", "M", "L", "XL"],

  sizeGuide: [
    {
      size: "XS",
      chest: '32–33"',
      waist: '24–25"',
      hip: '34–35"',
      sleeve: '23.5"',
      shoulder: '14.5"',
      length: '28"',
    },
    {
      size: "S",
      chest: '34–35"',
      waist: '26–27"',
      hip: '36–37"',
      sleeve: '24"',
      shoulder: '15"',
      length: '28.5"',
    },
    {
      size: "M",
      chest: '36–37"',
      waist: '28–29"',
      hip: '38–39"',
      sleeve: '24.5"',
      shoulder: '15.5"',
      length: '29"',
    },
    {
      size: "L",
      chest: '38–40"',
      waist: '30–32"',
      hip: '40–42"',
      sleeve: '25"',
      shoulder: '16"',
      length: '29.5"',
    },
    {
      size: "XL",
      chest: '42–44"',
      waist: '33–35"',
      hip: '43–45"',
      sleeve: '25.5"',
      shoulder: '16.5"',
      length: '30"',
    },
  ],

  sizeFit: {
    fitType: "Regular fit — true to size",
    modelWears: "S",
    modelHeight: "5'10\" (178cm)",
    modelMeasurements: "34-26-36",
    sizeRecommendation: "If between sizes, size up for looser fit",
  },

  shipping: [
    {
      method: "Standard Delivery",
      time: "3–5 business days",
      price: "Free over $150",
      courier: "FedEx Ground",
      tracking: true,
      insurance: false,
    },
    {
      method: "Express Delivery",
      time: "1–2 business days",
      price: "$12.00",
      courier: "FedEx Priority",
      tracking: true,
      insurance: true,
    },
    {
      method: "Next Day Delivery",
      time: "Order before 2pm, next day",
      price: "$18.00",
      courier: "FedEx Overnight",
      tracking: true,
      insurance: true,
    },
    {
      method: "Click & Collect",
      time: "Ready in 2 hours",
      price: "Free",
      location: "Available at 14 stores near you",
    },
    {
      method: "International",
      time: "7–14 business days",
      price: "$35.00 flat rate",
      regions: ["EU", "UK", "Canada", "Australia", "Asia"],
    },
  ],

  returns: {
    policy: "30-day returns for full refund",
    conditions: "Unworn, unwashed, with tags attached",
    free: true,
    extendedHoliday: "Extended holiday returns until Jan 31",
    process: "Print label from account portal",
    exchanges: "Free size exchanges available",
  },

  paymentOptions: [
    "Visa",
    "Mastercard",
    "Amex",
    "PayPal",
    "Apple Pay",
    "Google Pay",
    "Klarna",
    "Afterpay",
    "Shop Pay",
  ],

  promotions: [
    {
      code: "WELCOME15",
      discount: "15% off",
      minPurchase: null,
      newCustomers: true,
    },
    {
      code: "BUNDLE20",
      discount: "20% off when buying 2+ items",
      minPurchase: 2,
      newCustomers: false,
    },
    {
      code: "FREESHIP",
      discount: "Free shipping",
      minPurchase: 150,
      newCustomers: false,
    },
  ],

  bundles: [
    {
      name: "Complete Office Look",
      items: [
        { id: 2, name: "This Blazer", price: 320 },
        { id: 13, name: "Belted Linen Trousers", price: 155 },
        { id: 5, name: "Merino Turtleneck", price: 98 },
      ],
      totalPrice: 573,
      bundlePrice: 485,
      savings: 88,
    },
    {
      name: "Weekend Edit",
      items: [
        { id: 2, name: "This Blazer", price: 320 },
        { id: 12, name: "Cashmere Cardigan", price: 295 },
        { id: 3, name: "Wide-Leg Trousers", price: 145 },
      ],
      totalPrice: 760,
      bundlePrice: 645,
      savings: 115,
    },
  ],

  questions: [
    {
      question: "Is this true to size?",
      answer:
        "Yes, most customers find this runs true to size. For a more relaxed fit, consider sizing up. See size guide for exact measurements.",
    },
    {
      question: "Can I wear this year-round?",
      answer:
        "The wool-cashmere blend is breathable enough for spring and fall, and warm enough for winter with layers. It's a true 3-season piece.",
    },
    {
      question: "How do I care for this blazer?",
      answer:
        "Dry clean only. We recommend specialist dry cleaning to maintain the structure and fabric quality. Between cleans, steam gently.",
    },
    {
      question: "Is the lining silk or polyester?",
      answer:
        "100% mulberry silk — no compromises. The silk habotai lining ensures breathability and a luxe feel against skin.",
    },
    {
      question: "Do you offer international shipping?",
      answer:
        "Yes, we ship worldwide. Duties and taxes are calculated at checkout and included in the total price — no surprises at delivery.",
    },
    {
      question: "Can I return if it doesn't fit?",
      answer:
        "Absolutely — 30-day returns for full refund. Free exchanges for size swaps. See our Returns Policy for details.",
    },
  ],

  aiMatch: {
    score: 97,
    reason:
      "Matches your preference for structured silhouettes and neutral tones. Pairs with 14 items already in your wardrobe.",
    outfits: 14,
    season: "Fall/Winter",
    occasions: ["Business", "Formal Events", "Weekend Chic"],
    similarProducts: [5, 12, 13, 3],
  },
};

export const REVIEWS = [
  {
    id: 1,
    name: "Sophie A.",
    location: "London, UK",
    rating: 5,
    date: "2 weeks ago",
    title: "The perfect blazer — full stop.",
    body: "I have been searching for the perfect ivory blazer for three years. This is it. The fabric is incredibly luxurious and the structure is exactly right — not too rigid, not too slouchy. I've worn it to board meetings and Sunday lunches alike.",
    pros: "Fabric quality, fit, versatility",
    cons: "None — it's perfect",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format",
    helpful: 42,
    notHelpful: 2,
    verified: true,
    purchaseDate: "2025-02-01",
    size: "S",
    color: "Ivory",
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&auto=format",
    ],
  },
  {
    id: 2,
    name: "Marcus T.",
    location: "New York, USA",
    rating: 5,
    date: "1 month ago",
    title: "Worth every penny.",
    body: "The quality is exceptional. You can feel the craftsmanship in every detail. The lining is silky smooth and the wool has a beautiful weight to it. Fits true to size — I'm usually a medium and ordered a medium.",
    pros: "Craftsmanship, fabric, details",
    cons: "Slightly expensive, but worth it",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format",
    helpful: 38,
    notHelpful: 1,
    verified: true,
    purchaseDate: "2025-01-15",
    size: "M",
    color: "Midnight",
  },
  {
    id: 3,
    name: "Léa D.",
    location: "Paris, France",
    rating: 5,
    date: "3 weeks ago",
    title: "Looks and feels like twice the price.",
    body: "I work in fashion so I have high standards. This blazer punches well above its price point. The double-faced construction means it looks just as good from behind as the front. The ivory is a true warm white — not clinical.",
    pros: "Construction, color, versatility",
    cons: "None",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&auto=format",
    helpful: 31,
    notHelpful: 0,
    verified: true,
    purchaseDate: "2025-02-10",
    size: "XS",
    color: "Ivory",
    images: [
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&auto=format",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format",
    ],
  },
  {
    id: 4,
    name: "Anika R.",
    location: "Amsterdam, Netherlands",
    rating: 4,
    date: "5 weeks ago",
    title: "Beautiful but runs slightly slim.",
    body: "The blazer is stunning — the fabric quality is exceptional. I'd suggest sizing up if you're between sizes or prefer a more relaxed fit. I ordered my usual S and it's perfect when worn open but a touch snug buttoned. Otherwise flawless.",
    pros: "Quality, design, fabric",
    cons: "Slim fit, size up",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format",
    helpful: 19,
    notHelpful: 3,
    verified: true,
    purchaseDate: "2025-01-20",
    size: "S",
    color: "Stone",
  },
  {
    id: 5,
    name: "James W.",
    location: "Chicago, USA",
    rating: 5,
    date: "1 week ago",
    title: "Better than my Zegna",
    body: "I own blazers from Zegna, Canali, and Brioni. This one holds its own at a fraction of the price. The canvas construction is fully canvassed (rare at this price), and the horn buttons are a nice touch. Bravo.",
    pros: "Full canvas construction, horn buttons, fabric",
    cons: "None",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&auto=format",
    helpful: 27,
    notHelpful: 0,
    verified: true,
    purchaseDate: "2025-02-25",
    size: "L",
    color: "Burgundy",
  },
  {
    id: 6,
    name: "Priya K.",
    location: "Mumbai, India",
    rating: 5,
    date: "2 weeks ago",
    title: "International shipping was seamless",
    body: "I was worried about ordering from India but the experience was flawless. Duties were calculated at checkout, delivery took 5 days, and the blazer fits perfectly. The quality is exceptional — worth every rupee.",
    pros: "International shipping, fit, quality",
    cons: "None",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&auto=format",
    helpful: 15,
    notHelpful: 1,
    verified: true,
    purchaseDate: "2025-02-05",
    size: "M",
    color: "Ivory",
  },
  {
    id: 7,
    name: "Carlos M.",
    location: "Madrid, Spain",
    rating: 5,
    date: "3 weeks ago",
    title: "Perfect for tall guys",
    body: "I'm 6'3\" and often struggle with sleeve length. The XL fits perfectly — sleeves are actually long enough. The cut is modern but classic, shoulders are structured but not 80s power suit. Highly recommend.",
    pros: "Sleeve length, cut, shoulders",
    cons: "None",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format",
    helpful: 12,
    notHelpful: 0,
    verified: true,
    purchaseDate: "2025-02-12",
    size: "XL",
    color: "Midnight",
  },
  {
    id: 8,
    name: "Emma B.",
    location: "Sydney, Australia",
    rating: 5,
    date: "4 weeks ago",
    title: "Sustainable AND beautiful",
    body: "It's rare to find a piece that's both sustainably made and genuinely beautiful. The RWS certification means something to me, and the fact that it's made in Portugal with solar power makes me feel good wearing it. And it looks incredible.",
    pros: "Sustainability, ethics, beauty",
    cons: "None",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&auto=format",
    helpful: 21,
    notHelpful: 0,
    verified: true,
    purchaseDate: "2025-01-28",
    size: "S",
    color: "Stone",
  },
  {
    id: 9,
    name: "David L.",
    location: "Toronto, Canada",
    rating: 4,
    date: "6 weeks ago",
    title: "Great but needs steaming",
    body: "The blazer arrived slightly wrinkled due to shipping (expected). After a good steam, it looks fantastic. The fabric is high quality and the construction is solid. 4 stars only because of the wrinkles, but that's not really their fault.",
    pros: "Quality, construction, value",
    cons: "Arrived wrinkled",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&auto=format",
    helpful: 8,
    notHelpful: 2,
    verified: true,
    purchaseDate: "2025-01-10",
    size: "M",
    color: "Ivory",
  },
  {
    id: 10,
    name: "Yuki T.",
    location: "Tokyo, Japan",
    rating: 5,
    date: "5 days ago",
    title: "Japanese sizing note",
    body: "For those in Japan: this fits true to international sizing. I'm a Japanese size 11 and ordered S, which fits perfectly. The construction is impeccable — the hand-stitching on the lapel is visible if you look closely. Stunning piece.",
    pros: "International sizing, construction, details",
    cons: "None",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format",
    helpful: 6,
    notHelpful: 0,
    verified: true,
    purchaseDate: "2025-03-01",
    size: "S",
    color: "Ivory",
  },
  {
    id: 11,
    name: "Maria S.",
    location: "Rome, Italy",
    rating: 5,
    date: "2 weeks ago",
    title: "Italian quality competitor",
    body: "I'm Italian and picky about tailoring. This blazer could easily be mistaken for a €1000+ Italian brand. The silk lining alone is better than many luxury houses. At this price, it's a steal.",
    pros: "Quality, silk lining, value",
    cons: "None",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format",
    helpful: 18,
    notHelpful: 0,
    verified: true,
    purchaseDate: "2025-02-18",
    size: "M",
    color: "Burgundy",
  },
  {
    id: 12,
    name: "Alex K.",
    location: "Berlin, Germany",
    rating: 4,
    date: "1 week ago",
    title: "Great but pockets are shallow",
    body: "Almost perfect. The only minor issue is the pockets are a bit shallow — my phone keeps falling out if I sit down. Otherwise, the fit is spot-on and the fabric is divine. Would buy again in another color.",
    pros: "Fabric, fit, design",
    cons: "Shallow pockets",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format",
    helpful: 9,
    notHelpful: 3,
    verified: true,
    purchaseDate: "2025-02-22",
    size: "L",
    color: "Stone",
  },
];

export const REVIEW_STATS = {
  averageRating: 4.9,
  totalReviews: 876,
  verifiedPurchases: 812,
  ratingBreakdown: {
    5: 712,
    4: 142,
    3: 18,
    2: 3,
    1: 1,
  },
  wouldRecommend: 97,
  fitFeedback: {
    trueToSize: 78,
    runsSmall: 15,
    runsLarge: 7,
  },
  bySize: {
    XS: { avg: 4.9, count: 142 },
    S: { avg: 4.9, count: 287 },
    M: { avg: 4.8, count: 243 },
    L: { avg: 4.9, count: 156 },
    XL: { avg: 5.0, count: 48 },
  },
  byColor: {
    Ivory: { avg: 4.9, count: 412 },
    Midnight: { avg: 4.8, count: 234 },
    Stone: { avg: 4.9, count: 156 },
    Burgundy: { avg: 5.0, count: 74 },
  },
  withPhotos: 234,
  withVideos: 12,
};

export const RELATED_PRODUCTS = [
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&auto=format",
    brand: "Studio Six",
    name: "Ribbed Merino Turtleneck",
    price: 98,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 3102,
    badge: "New",
    badgeVariant: "light",
    colors: ["#f9f4ef", "#c4a882", "#2c2c2c"],
    inStock: true,
  },
  {
    id: 13,
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&auto=format",
    brand: "Maison Côte",
    name: "Belted Linen Trousers",
    price: 155,
    originalPrice: 195,
    rating: 4.5,
    reviewCount: 291,
    badge: "New",
    badgeVariant: "light",
    colors: ["#f5e6d3", "#c8beb2", "#2c2c2c"],
    inStock: true,
  },
  {
    id: 12,
    image:
      "https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=600&auto=format",
    brand: "Forme Pure",
    name: "Cocoon Cashmere Cardigan",
    price: 295,
    originalPrice: 395,
    rating: 4.9,
    reviewCount: 678,
    badge: "AI Pick",
    badgeVariant: "ai",
    colors: ["#f9f4ef", "#c4a882", "#8b7355"],
    inStock: true,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format",
    brand: "Urban Flux",
    name: "Wide-Leg Tailored Trousers",
    price: 145,
    originalPrice: 195,
    rating: 4.5,
    reviewCount: 2341,
    badge: "Trending",
    badgeVariant: "dark",
    colors: ["#2c2c2c", "#6b6b6b", "#c4a882"],
    inStock: true,
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&auto=format",
    brand: "Sole",
    name: "Leather Ankle Boots",
    price: 320,
    originalPrice: 425,
    rating: 4.8,
    reviewCount: 1234,
    badge: "Sale",
    badgeVariant: "sale",
    colors: ["#000000", "#8b4513"],
    inStock: true,
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format",
    brand: "Carry",
    name: "Structured Shoulder Bag",
    price: 445,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 567,
    badge: "AI Pick",
    badgeVariant: "ai",
    colors: ["#1a1a1a", "#c4a882", "#8b0000"],
    inStock: true,
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&auto=format",
    brand: "Denim Co",
    name: "Premium Raw Denim Jeans",
    price: 189,
    originalPrice: 249,
    rating: 4.7,
    reviewCount: 892,
    badge: "Bestseller",
    badgeVariant: "dark",
    colors: ["#2d3748", "#1a202c", "#4a5568"],
    inStock: true,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1583846717397-7b3da7a96d52?w=600&auto=format",
    brand: "Softwear",
    name: "Cashmere Turtleneck",
    price: 225,
    originalPrice: null,
    rating: 4.7,
    reviewCount: 1156,
    badge: "Trending",
    badgeVariant: "trending",
    colors: ["#f5f5f5", "#d4c5b0", "#8b7355"],
    inStock: true,
  },
];

export const FITS_WITH = [
  { id: 5, name: "Ribbed Merino Turtleneck" },
  { id: 4, name: "Cashmere Turtleneck" },
  { id: 13, name: "Belted Linen Trousers" },
  { id: 3, name: "Wide-Leg Trousers" },
  { id: 9, name: "Raw Denim Jeans" },
  { id: 8, name: "Leather Ankle Boots" },
];

export const COMPLETE_THE_LOOK = {
  outfit: [
    {
      id: 2,
      name: "Structured Blazer",
      image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&auto=format",
      price: 320,
      isMain: true,
    },
    {
      id: 5,
      name: "Merino Turtleneck",
      image:
        "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=300&auto=format",
      price: 98,
      isMain: false,
    },
    {
      id: 13,
      name: "Belted Linen Trousers",
      image:
        "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&auto=format",
      price: 155,
      isMain: false,
    },
    {
      id: 8,
      name: "Leather Ankle Boots",
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&auto=format",
      price: 320,
      isMain: false,
    },
  ],
  totalPrice: 893,
  bundleDiscount: 15,
  bundlePrice: 759,
  savings: 134,
  description:
    "Complete your look with our curated essentials — designed to work together seamlessly.",
};

// Helper exports for convenience
export const getProductById = (id) => {
  if (id === PRODUCT.id) return PRODUCT;
  return RELATED_PRODUCTS.find((p) => p.id === id) || null;
};

export const getReviewsByProductId = (productId) => {
  if (productId === PRODUCT.id) return REVIEWS;
  return [];
};

export const getReviewStatsByProductId = (productId) => {
  if (productId === PRODUCT.id) return REVIEW_STATS;
  return null;
};

export const calculateDiscount = (price, originalPrice) => {
  if (!originalPrice) return 0;
  return Math.round((1 - price / originalPrice) * 100);
};

export const isLowStock = (product) => {
  return product.inStock && product.stockCount <= product.lowStockThreshold;
};

export const getAvailabilityStatus = (product) => {
  if (!product.inStock)
    return { status: "out-of-stock", label: "Out of Stock", color: "red" };
  if (product.stockCount <= product.lowStockThreshold) {
    return {
      status: "low-stock",
      label: `Only ${product.stockCount} left`,
      color: "orange",
    };
  }
  return { status: "in-stock", label: "In Stock", color: "green" };
};

export const formatPrice = (price, currency = "USD") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const getBadgeStyles = (variant) => {
  const styles = {
    ai: "bg-gradient-to-r from-indigo-500 to-purple-600 text-white",
    new: "bg-emerald-500 text-white",
    sale: "bg-red-500 text-white",
    trending: "bg-amber-500 text-white",
    bestseller: "bg-blue-500 text-white",
    light: "bg-gray-100 text-gray-800",
    dark: "bg-gray-800 text-white",
  };
  return styles[variant] || styles.light;
};
