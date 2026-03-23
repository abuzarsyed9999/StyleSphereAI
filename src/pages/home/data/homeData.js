/* ═══════════════════════════════════════════════════
   StyleSphere — homeData.js
   Single source of truth for all home page content.
═══════════════════════════════════════════════════ */

export const IMAGES = {
  hero1:
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1800&q=85",
  hero2:
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1800&q=85",
  hero3:
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1800&q=85",
  catNew:
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700&q=80",
  catOuter:
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=80",
  catTrouser:
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700&q=80",
  catOccasion:
    "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=700&q=80",
  catKnit:
    "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=700&q=80",
  catSkirt:
    "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=700&q=80",
  p1: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
  p2: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
  p3: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80",
  p4: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=600&q=80",
  p5: "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80",
  p6: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&q=80",
  p7: "https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=600&q=80",
  p8: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&q=80",
  ai: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85",
  look1:
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
  look2:
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
  look3:
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
  look4:
    "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80",
  story1:
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=80",
  story2:
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=700&q=80",
  story3:
    "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=700&q=80",
  newsletter:
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=85",
  ig1: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=75",
  ig2: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=75",
  ig3: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=400&q=75",
  ig4: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400&q=75",
  ig5: "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=400&q=75",
  ig6: "https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=400&q=75",
  av1: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  av2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  av3: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
};

export const TICKER_ITEMS = [
  "✦ New SS25 Collection — Now Live",
  "✦ Free Shipping on orders over $150",
  "✦ AI Stylist: 2.1M+ Outfits Created",
  "✦ Exclusive Member Drops Every Thursday",
  "✦ Rated 4.8 / 5 by 120K+ Customers",
  "✦ Carbon-Neutral Packaging from 2025",
  "✦ Free Returns Within 30 Days",
];

export const HERO_SLIDES = [
  {
    image: IMAGES.hero1,
    eyebrow: "SS25 Collection",
    headline: ["Dress Like", "You Mean It"],
    sub: "Curated fashion intelligence powered by AI — discover pieces that feel like they were made for you, and only you.",
    cta1: { label: "Shop the Edit", href: "#featured" },
    cta2: { label: "Try AI Stylist", href: "#ai" },
  },
  {
    image: IMAGES.hero2,
    eyebrow: "New Arrivals",
    headline: ["Style Is a", "Language"],
    sub: "Over 2.1 million outfits created. Join the community that dresses with intention, confidence, and intelligence.",
    cta1: { label: "Explore New In", href: "#categories" },
    cta2: { label: "View Lookbook", href: "#lookbook" },
  },
  {
    image: IMAGES.hero3,
    eyebrow: "AI Personalisation",
    headline: ["Your Wardrobe,", "Reinvented"],
    sub: "Our AI learns your style, your body, your life. Every recommendation is uniquely yours — no two wardrobes alike.",
    cta1: { label: "Start Styling", href: "#ai" },
    cta2: { label: "How It Works", href: "#ai" },
  },
];

export const CATEGORIES = [
  {
    label: "New Arrivals",
    sub: "Fresh this week",
    image: IMAGES.catNew,
    count: "142 pieces",
    href: "#",
  },
  {
    label: "Outerwear",
    sub: "Layer up in style",
    image: IMAGES.catOuter,
    count: "89 pieces",
    href: "#",
  },
  {
    label: "Trousers",
    sub: "The perfect cut",
    image: IMAGES.catTrouser,
    count: "67 pieces",
    href: "#",
  },
  {
    label: "Occasion Wear",
    sub: "Dressed to impress",
    image: IMAGES.catOccasion,
    count: "211 pieces",
    href: "#",
  },
  {
    label: "Knitwear",
    sub: "Soft season staples",
    image: IMAGES.catKnit,
    count: "54 pieces",
    href: "#",
  },
  {
    label: "Skirts & More",
    sub: "Every length, sorted",
    image: IMAGES.catSkirt,
    count: "78 pieces",
    href: "#",
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: 1,
    image: IMAGES.p1,
    brand: "Maison Côte",
    name: "Asymmetric Linen Wrap Dress",
    price: 189,
    originalPrice: 265,
    badge: "Sale",
    badgeVariant: "sale",
    colors: ["#f5e6d3", "#2c2c2c", "#8b6f5e", "#c4a882"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.7,
    reviewCount: 1284,
  },
  {
    id: 2,
    image: IMAGES.p2,
    brand: "Atelier Nord",
    name: "Structured Blazer in Ivory Wool",
    price: 320,
    badge: "AI Pick",
    badgeVariant: "ai",
    colors: ["#f9f4ef", "#1a1a1a", "#c8beb2"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.9,
    reviewCount: 876,
  },
  {
    id: 3,
    image: IMAGES.p3,
    brand: "Urban Flux",
    name: "Wide-Leg Tailored Trousers",
    price: 145,
    originalPrice: 195,
    badge: "Trending",
    badgeVariant: "dark",
    colors: ["#2c2c2c", "#6b6b6b", "#c4a882", "#8b7355"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    rating: 4.5,
    reviewCount: 2341,
  },
  {
    id: 4,
    image: IMAGES.p4,
    brand: "Beau Monde",
    name: "Satin Slip Midi Skirt",
    price: 210,
    originalPrice: 280,
    colors: ["#d4a5a5", "#f5e6d3", "#2c2c2c"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.6,
    reviewCount: 654,
  },
  {
    id: 5,
    image: IMAGES.p5,
    brand: "Studio Six",
    name: "Ribbed Merino Turtleneck",
    price: 98,
    badge: "New",
    badgeVariant: "light",
    colors: ["#f9f4ef", "#c4a882", "#8b6f5e", "#2c2c2c"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 3102,
  },
  {
    id: 6,
    image: IMAGES.p6,
    brand: "Forme Pure",
    name: "Oversized Cotton Trench Coat",
    price: 445,
    badge: "AI Pick",
    badgeVariant: "ai",
    colors: ["#c8beb2", "#2c2c2c", "#8b7355"],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 421,
  },
  {
    id: 7,
    image: IMAGES.p7,
    brand: "Maison Côte",
    name: "Pleated Silk Blouse",
    price: 165,
    originalPrice: 220,
    badge: "Sale",
    badgeVariant: "sale",
    colors: ["#f9f4ef", "#d4a5a5", "#c4a882"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.4,
    reviewCount: 887,
  },
  {
    id: 8,
    image: IMAGES.p8,
    brand: "Studio Six",
    name: "Cropped Leather Jacket",
    price: 560,
    badge: "New",
    badgeVariant: "dark",
    colors: ["#2c2c2c", "#8b6f5e"],
    sizes: ["XS", "S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 1123,
  },
];

export const AI_FEATURES = [
  {
    icon: "🎨",
    label: "Colour Analysis",
    desc: "AI-matched palettes for your exact undertone and season",
  },
  {
    icon: "👗",
    label: "Outfit Building",
    desc: "Complete looks from your wardrobe plus curated new picks",
  },
  {
    icon: "📐",
    label: "Fit Intelligence",
    desc: "Size and proportion recommendations for your body type",
  },
  {
    icon: "🔄",
    label: "Style Evolution",
    desc: "Learns your taste and adapts with every single interaction",
  },
];

export const LOOKBOOK = [
  {
    image: IMAGES.look1,
    title: "The Minimalist",
    sub: "Clean lines, quiet luxury",
    tag: "8 pieces",
  },
  {
    image: IMAGES.look2,
    title: "Power Dressing",
    sub: "Structured confidence",
    tag: "6 pieces",
  },
  {
    image: IMAGES.look3,
    title: "After Dark",
    sub: "Evening with an edge",
    tag: "7 pieces",
  },
  {
    image: IMAGES.look4,
    title: "Weekend Edit",
    sub: "Effortless off-duty",
    tag: "9 pieces",
  },
];

export const STATS = [
  { num: "850K+", label: "Monthly Customers", sub: "Across 42 countries" },
  { num: "2.1M+", label: "Outfits Created", sub: "By our AI stylist" },
  { num: "4.8/5", label: "Customer Rating", sub: "120K verified reviews" },
  { num: "97%", label: "Satisfaction Rate", sub: "30-day hassle-free returns" },
];

export const BRAND_VALUES = [
  "Sustainable Brands",
  "Size-Inclusive",
  "Expert Curation",
  "AI-Personalised",
  "Ethical Sourcing",
  "Carbon-Neutral Shipping",
];

export const TESTIMONIALS = [
  {
    name: "Sophie A.",
    location: "London, UK",
    avatar: IMAGES.av1,
    rating: 5,
    text: "StyleSphere completely transformed how I shop. The AI outfit suggestions are scarily accurate — it knew my style better than I did after just two sessions.",
  },
  {
    name: "Marcus T.",
    location: "New York, USA",
    avatar: IMAGES.av2,
    rating: 5,
    text: "The curation is unreal. Every piece I've bought has become a wardrobe staple. Customer service is exceptional — they really go the extra mile.",
  },
  {
    name: "Léa D.",
    location: "Paris, France",
    avatar: IMAGES.av3,
    rating: 5,
    text: "As someone who works in fashion, I'm incredibly particular. StyleSphere is the only platform that actually gets editorial dressing right.",
  },
];

export const INSTAGRAM_POSTS = [
  { image: IMAGES.ig1, likes: "2.4K", handle: "@sophie.wears" },
  { image: IMAGES.ig2, likes: "1.8K", handle: "@nordstyle" },
  { image: IMAGES.ig3, likes: "3.1K", handle: "@bellemode" },
  { image: IMAGES.ig4, likes: "987", handle: "@coat.diary" },
  { image: IMAGES.ig5, likes: "2.2K", handle: "@knit.co" },
  { image: IMAGES.ig6, likes: "1.5K", handle: "@the.edit_" },
];
