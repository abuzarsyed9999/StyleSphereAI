// // src/pages/ai-stylist/AIOutfitBuilder.jsx
// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useMemo,
//   useRef,
// } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons
//   Sparkles,
//   Heart,
//   Share2,
//   Save,
//   ShoppingBag,
//   Camera,
//   Upload,
//   RefreshCw,
//   CheckCircle,
//   AlertCircle,
//   Info,
//   ArrowRight,
//   ArrowLeft,
//   Sun,
//   Cloud,
//   CloudRain,
//   Wind,
//   Thermometer,
//   Calendar,
//   MapPin,
//   Users,
//   Gift,
//   Zap,
//   Award,
//   Clock,
//   Star,
//   TrendingUp,
//   Download,
//   Copy,
//   MessageCircle,
//   ThumbsUp,
//   Palette,
//   Shirt,
//   Footprints,
//   Watch,
//   Gem,
//   Umbrella,
//   Coffee,
//   Moon,
//   Sunset,
//   Briefcase,
//   HeartHandshake,
//   PartyPopper,
//   Flower2,
//   Leaf,
//   Snowflake,
//   Flame,
//   Droplets,
//   Filter,
//   Sliders,
//   ChevronDown,
//   ChevronUp,
//   X,
//   Plus,
//   Minus,
//   ShoppingCart,
//   CreditCard,
//   Truck,
//   Shield,
//   Star as StarIcon,
//   Users as UsersIcon,
//   Gift as GiftIcon,
// } from "lucide-react";

// // Components
// import Navbar from "../../components/common/Navbar";
// import Footer from "../../components/common/Footer";
// import Button from "../../components/common/Button";

// // Animation variants
// const animations = {
//   fadeIn: {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       y: -20,
//       transition: { duration: 0.3 },
//     },
//   },
//   scaleIn: {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       scale: 0.95,
//       transition: { duration: 0.2 },
//     },
//   },
//   slideIn: {
//     hidden: { opacity: 0, x: -20 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       x: 20,
//       transition: { duration: 0.2 },
//     },
//   },
//   stagger: {
//     visible: {
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   },
// };

// // Mood options (Amazon/Flipkart inspired cards)
// const MOODS = [
//   {
//     id: "confident",
//     label: "Confident",
//     icon: Zap,
//     color: "#ef4444",
//     bgColor: "rgba(239, 68, 68, 0.1)",
//     emoji: "🦁",
//     description: "Bold, powerful, in charge",
//     popular: true,
//     gradient: "from-red-500 to-orange-500",
//   },
//   {
//     id: "romantic",
//     label: "Romantic",
//     icon: Heart,
//     color: "#ec4899",
//     bgColor: "rgba(236, 72, 153, 0.1)",
//     emoji: "🌹",
//     description: "Soft, dreamy, affectionate",
//     gradient: "from-pink-500 to-rose-500",
//   },
//   {
//     id: "relaxed",
//     label: "Relaxed",
//     icon: Coffee,
//     color: "#10b981",
//     bgColor: "rgba(16, 185, 129, 0.1)",
//     emoji: "😌",
//     description: "Comfortable, casual, chill",
//     gradient: "from-emerald-500 to-teal-500",
//   },
//   {
//     id: "energetic",
//     label: "Energetic",
//     icon: Flame,
//     color: "#f97316",
//     bgColor: "rgba(249, 115, 22, 0.1)",
//     emoji: "⚡",
//     description: "Active, vibrant, dynamic",
//     gradient: "from-orange-500 to-yellow-500",
//   },
//   {
//     id: "professional",
//     label: "Professional",
//     icon: Briefcase,
//     color: "#3b82f6",
//     bgColor: "rgba(59, 130, 246, 0.1)",
//     emoji: "👔",
//     description: "Polished, competent, trustworthy",
//     gradient: "from-blue-500 to-indigo-500",
//   },
//   {
//     id: "creative",
//     label: "Creative",
//     icon: Palette,
//     color: "#8b5cf6",
//     bgColor: "rgba(139, 92, 246, 0.1)",
//     emoji: "🎨",
//     description: "Artistic, unique, expressive",
//     gradient: "from-purple-500 to-pink-500",
//   },
//   {
//     id: "mysterious",
//     label: "Mysterious",
//     icon: Moon,
//     color: "#6366f1",
//     bgColor: "rgba(99, 102, 241, 0.1)",
//     emoji: "🌙",
//     description: "Enigmatic, intriguing, dark",
//     gradient: "from-indigo-500 to-purple-500",
//   },
//   {
//     id: "playful",
//     label: "Playful",
//     icon: PartyPopper,
//     color: "#f43f5e",
//     bgColor: "rgba(244, 63, 94, 0.1)",
//     emoji: "🎭",
//     description: "Fun, quirky, lighthearted",
//     gradient: "from-pink-500 to-red-500",
//   },
// ];

// // Occasions (Indian context)
// const OCCASIONS = [
//   {
//     id: "casual",
//     label: "Casual",
//     icon: Coffee,
//     emoji: "☕",
//     description: "Everyday wear, hangouts",
//     popular: true,
//   },
//   {
//     id: "formal",
//     label: "Formal",
//     icon: Briefcase,
//     emoji: "👔",
//     description: "Office, meetings, interviews",
//     popular: true,
//   },
//   {
//     id: "party",
//     label: "Party",
//     icon: PartyPopper,
//     emoji: "🎉",
//     description: "Night out, celebrations, clubs",
//     popular: true,
//   },
//   {
//     id: "wedding",
//     label: "Wedding",
//     icon: HeartHandshake,
//     emoji: "💒",
//     description: "Guest, family, wedding party",
//     popular: true,
//   },
//   {
//     id: "date",
//     label: "Date Night",
//     icon: Heart,
//     emoji: "💑",
//     description: "Romantic evening, dinner",
//   },
//   {
//     id: "sports",
//     label: "Sports",
//     icon: Flame,
//     emoji: "⚽",
//     description: "Gym, workout, outdoor activities",
//   },
//   {
//     id: "festival",
//     label: "Festival",
//     icon: Flower2,
//     emoji: "🎪",
//     description: "Diwali, Eid, Holi, Pongal",
//     popular: true,
//   },
//   {
//     id: "beach",
//     label: "Beach",
//     icon: Umbrella,
//     emoji: "🏖️",
//     description: "Vacation, swimwear, resort",
//   },
//   {
//     id: "travel",
//     label: "Travel",
//     icon: MapPin,
//     emoji: "✈️",
//     description: "Journey, road trip, airport",
//   },
//   {
//     id: "interview",
//     label: "Interview",
//     icon: Briefcase,
//     emoji: "💼",
//     description: "Job interview, first impression",
//   },
//   {
//     id: "dinner",
//     label: "Dinner",
//     icon: Coffee,
//     emoji: "🍽️",
//     description: "Restaurant, fine dining",
//   },
//   {
//     id: "puja",
//     label: "Puja",
//     icon: Flower2,
//     emoji: "🛕",
//     description: "Religious ceremonies",
//   },
// ];

// // Weather conditions (India-specific)
// const WEATHER = [
//   {
//     id: "sunny",
//     label: "Sunny",
//     icon: Sun,
//     color: "#fbbf24",
//     temp: "30-38°C",
//     emoji: "☀️",
//     bgColor: "rgba(251, 191, 36, 0.1)",
//   },
//   {
//     id: "cloudy",
//     label: "Cloudy",
//     icon: Cloud,
//     color: "#94a3b8",
//     temp: "25-32°C",
//     emoji: "☁️",
//     bgColor: "rgba(148, 163, 184, 0.1)",
//   },
//   {
//     id: "rainy",
//     label: "Rainy",
//     icon: CloudRain,
//     color: "#3b82f6",
//     temp: "22-28°C",
//     emoji: "🌧️",
//     bgColor: "rgba(59, 130, 246, 0.1)",
//   },
//   {
//     id: "windy",
//     label: "Windy",
//     icon: Wind,
//     color: "#64748b",
//     temp: "20-25°C",
//     emoji: "💨",
//     bgColor: "rgba(100, 116, 139, 0.1)",
//   },
//   {
//     id: "cold",
//     label: "Cold",
//     icon: Snowflake,
//     color: "#a5f3fc",
//     temp: "10-18°C",
//     emoji: "❄️",
//     bgColor: "rgba(165, 243, 252, 0.1)",
//   },
//   {
//     id: "hot",
//     label: "Hot",
//     icon: Flame,
//     color: "#f97316",
//     temp: "35-42°C",
//     emoji: "🔥",
//     bgColor: "rgba(249, 115, 22, 0.1)",
//   },
// ];

// // Festivals (India-specific)
// const FESTIVALS = [
//   {
//     id: "diwali",
//     name: "Diwali",
//     icon: Flower2,
//     date: "Nov",
//     color: "#f59e0b",
//     emoji: "🪔",
//     description: "Festival of Lights",
//   },
//   {
//     id: "eid",
//     name: "Eid",
//     icon: Moon,
//     date: "Apr",
//     color: "#10b981",
//     emoji: "🌙",
//     description: "Eid al-Fitr",
//   },
//   {
//     id: "navratri",
//     name: "Navratri",
//     icon: Star,
//     date: "Oct",
//     color: "#ec4899",
//     emoji: "💃",
//     description: "Nine nights",
//   },
//   {
//     id: "pongal",
//     name: "Pongal",
//     icon: Sun,
//     date: "Jan",
//     color: "#f97316",
//     emoji: "🌾",
//     description: "Harvest Festival",
//   },
//   {
//     id: "christmas",
//     name: "Christmas",
//     icon: Gift,
//     date: "Dec",
//     color: "#ef4444",
//     emoji: "🎄",
//     description: "Merry Christmas",
//   },
//   {
//     id: "holi",
//     name: "Holi",
//     icon: Palette,
//     date: "Mar",
//     color: "#8b5cf6",
//     emoji: "🌈",
//     description: "Festival of Colors",
//   },
//   {
//     id: "raksha",
//     name: "Raksha Bandhan",
//     icon: Heart,
//     date: "Aug",
//     color: "#ec4899",
//     emoji: "🎀",
//     description: "Sibling bond",
//   },
//   {
//     id: "ganesh",
//     name: "Ganesh Chaturthi",
//     icon: Star,
//     date: "Sep",
//     color: "#f97316",
//     emoji: "🐘",
//     description: "Lord Ganesha",
//   },
//   {
//     id: "dussehra",
//     name: "Dussehra",
//     icon: Award,
//     date: "Oct",
//     color: "#f59e0b",
//     emoji: "🏹",
//     description: "Victory of good",
//   },
//   {
//     id: "onam",
//     name: "Onam",
//     icon: Flower2,
//     date: "Sep",
//     color: "#10b981",
//     emoji: "🌼",
//     description: "Harvest in Kerala",
//   },
//   {
//     id: "bihu",
//     name: "Bihu",
//     icon: Leaf,
//     date: "Apr",
//     color: "#3b82f6",
//     emoji: "🌿",
//     description: "Assamese festival",
//   },
//   {
//     id: "lohri",
//     name: "Lohri",
//     icon: Flame,
//     date: "Jan",
//     color: "#f97316",
//     emoji: "🔥",
//     description: "Punjabi festival",
//   },
// ];

// // Body types (Indian context)
// const BODY_TYPES = [
//   { id: "slim", label: "Slim", emoji: "📏", description: "Lean build" },
//   {
//     id: "athletic",
//     label: "Athletic",
//     emoji: "💪",
//     description: "Muscular, fit",
//   },
//   {
//     id: "average",
//     label: "Average",
//     emoji: "👤",
//     description: "Regular build",
//   },
//   { id: "curvy", label: "Curvy", emoji: "🍎", description: "Fuller figure" },
//   { id: "plus", label: "Plus Size", emoji: "🫂", description: "Generous fit" },
//   { id: "petite", label: "Petite", emoji: "🌸", description: "Short height" },
//   {
//     id: "tall",
//     label: "Tall",
//     emoji: "🦒",
//     description: "Above average height",
//   },
// ];

// // Budget ranges (India-specific)
// const BUDGETS = [
//   {
//     id: "budget",
//     label: "Budget",
//     range: "Under ₹1,000",
//     emoji: "💰",
//     color: "#10b981",
//     max: 1000,
//   },
//   {
//     id: "economy",
//     label: "Economy",
//     range: "₹1,000 - ₹2,500",
//     emoji: "💳",
//     color: "#3b82f6",
//     min: 1000,
//     max: 2500,
//   },
//   {
//     id: "moderate",
//     label: "Moderate",
//     range: "₹2,500 - ₹5,000",
//     emoji: "💎",
//     color: "#8b5cf6",
//     min: 2500,
//     max: 5000,
//   },
//   {
//     id: "premium",
//     label: "Premium",
//     range: "₹5,000 - ₹10,000",
//     emoji: "👑",
//     color: "#ec4899",
//     min: 5000,
//     max: 10000,
//   },
//   {
//     id: "luxury",
//     label: "Luxury",
//     range: "₹10,000+",
//     emoji: "💎",
//     color: "#f59e0b",
//     min: 10000,
//   },
// ];

// // Colors (Indian context)
// const COLORS = [
//   { id: "red", name: "Red", code: "#ef4444", emoji: "🔴" },
//   { id: "blue", name: "Blue", code: "#3b82f6", emoji: "🔵" },
//   { id: "green", name: "Green", code: "#10b981", emoji: "🟢" },
//   { id: "yellow", name: "Yellow", code: "#fbbf24", emoji: "🟡" },
//   { id: "purple", name: "Purple", code: "#8b5cf6", emoji: "🟣" },
//   { id: "pink", name: "Pink", code: "#ec4899", emoji: "🌸" },
//   { id: "orange", name: "Orange", code: "#f97316", emoji: "🟠" },
//   { id: "brown", name: "Brown", code: "#92400e", emoji: "🟤" },
//   { id: "black", name: "Black", code: "#000000", emoji: "⚫" },
//   { id: "white", name: "White", code: "#ffffff", emoji: "⚪" },
//   { id: "navy", name: "Navy", code: "#1e3a8a", emoji: "🔷" },
//   { id: "maroon", name: "Maroon", code: "#b91c1c", emoji: "🟥" },
//   { id: "teal", name: "Teal", code: "#14b8a6", emoji: "💙" },
//   { id: "gold", name: "Gold", code: "#fbbf24", emoji: "🥇" },
//   { id: "silver", name: "Silver", code: "#94a3b8", emoji: "🥈" },
// ];

// // Fabrics (Indian context)
// const FABRICS = [
//   {
//     id: "cotton",
//     name: "Cotton",
//     emoji: "🌿",
//     description: "Breathable, summer",
//   },
//   { id: "silk", name: "Silk", emoji: "✨", description: "Luxury, traditional" },
//   { id: "linen", name: "Linen", emoji: "🍃", description: "Light, casual" },
//   { id: "wool", name: "Wool", emoji: "🐑", description: "Warm, winter" },
//   {
//     id: "polyester",
//     name: "Polyester",
//     emoji: "🧵",
//     description: "Durable, affordable",
//   },
//   { id: "denim", name: "Denim", emoji: "👖", description: "Casual, rugged" },
//   {
//     id: "chiffon",
//     name: "Chiffon",
//     emoji: "🎀",
//     description: "Flowly, evening",
//   },
//   {
//     id: "georgette",
//     name: "Georgette",
//     emoji: "💃",
//     description: "Sarees, dresses",
//   },
//   {
//     id: "khadi",
//     name: "Khadi",
//     emoji: "🇮🇳",
//     description: "Handwoven, eco-friendly",
//   },
//   {
//     id: "jute",
//     name: "Jute",
//     emoji: "👜",
//     description: "Eco-friendly, rustic",
//   },
// ];

// // Styles (Indian + Western fusion)
// const STYLES = [
//   {
//     id: "ethnic",
//     name: "Ethnic",
//     emoji: "👘",
//     description: "Kurta, Saree, Lehenga",
//   },
//   {
//     id: "western",
//     name: "Western",
//     emoji: "👔",
//     description: "Shirts, Jeans, Dresses",
//   },
//   {
//     id: "indo-western",
//     name: "Indo-Western",
//     emoji: "🤵",
//     description: "Fusion wear",
//   },
//   {
//     id: "traditional",
//     name: "Traditional",
//     emoji: "🎎",
//     description: "Classic Indian",
//   },
//   { id: "modern", name: "Modern", emoji: "🆕", description: "Contemporary" },
//   {
//     id: "bohemian",
//     name: "Bohemian",
//     emoji: "🌺",
//     description: "Free-spirited",
//   },
//   {
//     id: "minimalist",
//     name: "Minimalist",
//     emoji: "⚪",
//     description: "Simple, clean",
//   },
//   {
//     id: "streetwear",
//     name: "Streetwear",
//     emoji: "🛹",
//     description: "Urban, cool",
//   },
//   {
//     id: "formal",
//     name: "Formal",
//     emoji: "👔",
//     description: "Business, office",
//   },
//   { id: "casual", name: "Casual", emoji: "👕", description: "Everyday" },
//   { id: "party", name: "Party", emoji: "🎉", description: "Night out" },
//   { id: "bridal", name: "Bridal", emoji: "👰", description: "Wedding" },
//   {
//     id: "sportswear",
//     name: "Sportswear",
//     emoji: "⚽",
//     description: "Activewear",
//   },
// ];

// // Sample outfit data (would come from API)
// const SAMPLE_OUTFITS = [
//   {
//     id: 1,
//     name: "Summer Breeze",
//     occasion: "casual",
//     mood: "relaxed",
//     weather: "sunny",
//     budget: "moderate",
//     style: "casual",
//     gender: "male",
//     likes: 1234,
//     saves: 567,
//     views: 8901,
//     matchScore: 98,
//     aiConfidence: 95,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 101,
//         type: "shirt",
//         name: "Linen Cotton Shirt",
//         price: 899,
//         originalPrice: 1299,
//         discount: 31,
//         brand: "H&M",
//         rating: 4.5,
//         reviews: 234,
//         image:
//           "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         colors: ["white", "blue", "beige"],
//         sizes: ["S", "M", "L", "XL"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//       {
//         id: 102,
//         type: "pants",
//         name: "Chino Trousers",
//         price: 1299,
//         originalPrice: 1799,
//         discount: 28,
//         brand: "Zara",
//         rating: 4.3,
//         reviews: 189,
//         image:
//           "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//         colors: ["beige", "navy", "olive"],
//         sizes: ["30", "32", "34", "36"],
//         inStock: true,
//         affiliate: "myntra",
//       },
//       {
//         id: 103,
//         type: "shoes",
//         name: "Canvas Sneakers",
//         price: 599,
//         originalPrice: 999,
//         discount: 40,
//         brand: "Bata",
//         rating: 4.2,
//         reviews: 567,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["white", "black", "navy"],
//         sizes: ["7", "8", "9", "10"],
//         inStock: true,
//         affiliate: "flipkart",
//       },
//       {
//         id: 104,
//         type: "accessory",
//         name: "Aviator Sunglasses",
//         price: 399,
//         originalPrice: 799,
//         discount: 50,
//         brand: "Fastrack",
//         rating: 4.4,
//         reviews: 123,
//         image:
//           "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
//         colors: ["black", "brown"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//     ],
//     totalPrice: 3196,
//     originalTotal: 4896,
//     savings: 1700,
//   },
//   {
//     id: 2,
//     name: "Office Ready",
//     occasion: "formal",
//     mood: "professional",
//     weather: "cloudy",
//     budget: "premium",
//     style: "formal",
//     gender: "male",
//     likes: 2345,
//     saves: 890,
//     views: 12034,
//     matchScore: 95,
//     aiConfidence: 92,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 201,
//         type: "shirt",
//         name: "Premium Formal Shirt",
//         price: 1499,
//         originalPrice: 2499,
//         discount: 40,
//         brand: "Arrow",
//         rating: 4.6,
//         reviews: 456,
//         image:
//           "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         colors: ["white", "blue", "gray"],
//         sizes: ["S", "M", "L", "XL", "XXL"],
//         inStock: true,
//         affiliate: "myntra",
//       },
//       {
//         id: 202,
//         type: "pants",
//         name: "Slim Fit Trousers",
//         price: 1899,
//         originalPrice: 2799,
//         discount: 32,
//         brand: "Louis Philippe",
//         rating: 4.5,
//         reviews: 345,
//         image:
//           "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//         colors: ["black", "navy", "gray"],
//         sizes: ["30", "32", "34", "36", "38"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//       {
//         id: 203,
//         type: "shoes",
//         name: "Leather Formal Shoes",
//         price: 2499,
//         originalPrice: 3999,
//         discount: 37,
//         brand: "Red Tape",
//         rating: 4.4,
//         reviews: 678,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["black", "brown"],
//         sizes: ["7", "8", "9", "10", "11"],
//         inStock: true,
//         affiliate: "flipkart",
//       },
//       {
//         id: 204,
//         type: "watch",
//         name: "Analog Watch",
//         price: 2999,
//         originalPrice: 4999,
//         discount: 40,
//         brand: "Titan",
//         rating: 4.7,
//         reviews: 890,
//         image:
//           "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
//         colors: ["black", "brown", "silver"],
//         inStock: true,
//         affiliate: "titan",
//       },
//     ],
//     totalPrice: 8896,
//     originalTotal: 14296,
//     savings: 5400,
//   },
//   {
//     id: 3,
//     name: "Festival Glow",
//     occasion: "festival",
//     mood: "confident",
//     weather: "hot",
//     budget: "moderate",
//     style: "ethnic",
//     gender: "male",
//     likes: 3456,
//     saves: 1234,
//     views: 15678,
//     matchScore: 96,
//     aiConfidence: 94,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 301,
//         type: "ethnic",
//         name: "Kurta Pajama Set",
//         price: 1999,
//         originalPrice: 3499,
//         discount: 43,
//         brand: "Manyavar",
//         rating: 4.8,
//         reviews: 789,
//         image:
//           "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         colors: ["maroon", "navy", "gold"],
//         sizes: ["S", "M", "L", "XL", "XXL"],
//         inStock: true,
//         affiliate: "manyavar",
//       },
//       {
//         id: 302,
//         type: "shoes",
//         name: "Mojari",
//         price: 899,
//         originalPrice: 1499,
//         discount: 40,
//         brand: "Khadi",
//         rating: 4.3,
//         reviews: 234,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["brown", "black", "maroon"],
//         sizes: ["7", "8", "9", "10"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//       {
//         id: 303,
//         type: "accessory",
//         name: "Necklace Set",
//         price: 599,
//         originalPrice: 1299,
//         discount: 54,
//         brand: "Tribal",
//         rating: 4.2,
//         reviews: 123,
//         image:
//           "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//         colors: ["gold", "silver"],
//         inStock: true,
//         affiliate: "myntra",
//       },
//     ],
//     totalPrice: 3497,
//     originalTotal: 6297,
//     savings: 2800,
//   },
//   {
//     id: 4,
//     name: "Date Night",
//     occasion: "date",
//     mood: "romantic",
//     weather: "cool",
//     budget: "premium",
//     style: "modern",
//     gender: "female",
//     likes: 4567,
//     saves: 2345,
//     views: 18901,
//     matchScore: 97,
//     aiConfidence: 96,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 401,
//         type: "dress",
//         name: "Floral Midi Dress",
//         price: 2499,
//         originalPrice: 3999,
//         discount: 37,
//         brand: "Zara",
//         rating: 4.7,
//         reviews: 567,
//         image:
//           "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//         colors: ["pink", "blue", "green"],
//         sizes: ["XS", "S", "M", "L"],
//         inStock: true,
//         affiliate: "zara",
//       },
//       {
//         id: 402,
//         type: "shoes",
//         name: "Heeled Sandals",
//         price: 1299,
//         originalPrice: 2299,
//         discount: 43,
//         brand: "Bata",
//         rating: 4.4,
//         reviews: 345,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["black", "nude", "gold"],
//         sizes: ["5", "6", "7", "8"],
//         inStock: true,
//         affiliate: "bata",
//       },
//       {
//         id: 403,
//         type: "bag",
//         name: "Clutch Purse",
//         price: 899,
//         originalPrice: 1599,
//         discount: 44,
//         brand: "Lavie",
//         rating: 4.3,
//         reviews: 234,
//         image:
//           "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
//         colors: ["black", "gold", "silver"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//     ],
//     totalPrice: 4697,
//     originalTotal: 7897,
//     savings: 3200,
//   },
//   {
//     id: 5,
//     name: "Wedding Guest",
//     occasion: "wedding",
//     mood: "confident",
//     weather: "hot",
//     budget: "premium",
//     style: "ethnic",
//     gender: "female",
//     likes: 5678,
//     saves: 3456,
//     views: 21234,
//     matchScore: 99,
//     aiConfidence: 98,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 501,
//         type: "ethnic",
//         name: "Lehenga Choli",
//         price: 5999,
//         originalPrice: 9999,
//         discount: 40,
//         brand: "Manyavar",
//         rating: 4.9,
//         reviews: 890,
//         image:
//           "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//         colors: ["red", "maroon", "gold"],
//         sizes: ["XS", "S", "M", "L", "XL"],
//         inStock: true,
//         affiliate: "manyavar",
//       },
//       {
//         id: 502,
//         type: "jewelry",
//         name: "Gold Necklace Set",
//         price: 2999,
//         originalPrice: 5999,
//         discount: 50,
//         brand: "Tanishq",
//         rating: 4.8,
//         reviews: 456,
//         image:
//           "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//         colors: ["gold"],
//         inStock: true,
//         affiliate: "tanishq",
//       },
//       {
//         id: 503,
//         type: "shoes",
//         name: "Embellished Heels",
//         price: 1899,
//         originalPrice: 3299,
//         discount: 42,
//         brand: "Khussa",
//         rating: 4.5,
//         reviews: 234,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["gold", "red", "beige"],
//         sizes: ["5", "6", "7", "8"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//     ],
//     totalPrice: 10897,
//     originalTotal: 19297,
//     savings: 8400,
//   },
// ];

// const AIOutfitBuilder = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // Refs
//   const formRef = useRef(null);
//   const resultsRef = useRef(null);

//   // State
//   const [step, setStep] = useState(1); // 1: preferences, 2: results, 3: details
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedOutfit, setSelectedOutfit] = useState(null);
//   const [outfits, setOutfits] = useState([]);
//   const [savedOutfits, setSavedOutfits] = useState([]);
//   const [likedOutfits, setLikedOutfits] = useState([]);
//   const [aiThinking, setAiThinking] = useState(false);
//   const [aiMessages, setAiMessages] = useState([]);

//   // Preferences state
//   const [preferences, setPreferences] = useState({
//     mood: "",
//     occasion: "",
//     weather: "",
//     festival: "",
//     budget: "",
//     bodyType: "",
//     gender: "male",
//     style: [],
//     colors: [],
//     fabrics: [],
//     excludeItems: [],
//     includeAccessories: true,
//     includeFootwear: true,
//     maxItems: 5,
//     city: "Mumbai",
//     age: 25,
//   });

//   // AI thinking messages
//   const thinkingMessages = [
//     "🧠 Analyzing your mood...",
//     "🎨 Matching colors to your style...",
//     "🌡️ Checking weather compatibility...",
//     "📅 Considering occasion requirements...",
//     "💰 Optimizing for your budget...",
//     "👔 Selecting perfect fit items...",
//     "✨ Creating stunning combinations...",
//     "🎯 Personalizing recommendations...",
//     "🇮🇳 Adding festival touch...",
//     "⭐ Calculating confidence score...",
//   ];

//   // Simulate AI thinking
//   useEffect(() => {
//     if (aiThinking) {
//       const interval = setInterval(() => {
//         setAiMessages((prev) => {
//           const newMsg =
//             thinkingMessages[
//               Math.floor(Math.random() * thinkingMessages.length)
//             ];
//           if (!prev.includes(newMsg)) {
//             return [...prev, newMsg];
//           }
//           return prev;
//         });
//       }, 2000);

//       return () => clearInterval(interval);
//     } else {
//       setAiMessages([]);
//     }
//   }, [aiThinking]);

//   // Scroll to results when step changes
//   useEffect(() => {
//     if (step === 2 && resultsRef.current) {
//       resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//   }, [step]);

//   // Generate outfit based on preferences
//   const generateOutfit = useCallback(async () => {
//     // Validate required fields
//     if (!preferences.mood || !preferences.occasion) {
//       setError("Please select at least mood and occasion");
//       return;
//     }

//     setLoading(true);
//     setAiThinking(true);
//     setError("");

//     // Simulate AI processing delay
//     setTimeout(() => {
//       // Filter outfits based on preferences
//       let filtered = SAMPLE_OUTFITS.filter((outfit) => {
//         let matchScore = 0;
//         let totalWeight = 0;

//         // Mood match (30% weight)
//         if (preferences.mood && outfit.mood === preferences.mood) {
//           matchScore += 30;
//         }
//         totalWeight += 30;

//         // Occasion match (30% weight)
//         if (preferences.occasion && outfit.occasion === preferences.occasion) {
//           matchScore += 30;
//         }
//         totalWeight += 30;

//         // Weather match (15% weight)
//         if (preferences.weather && outfit.weather === preferences.weather) {
//           matchScore += 15;
//         }
//         totalWeight += 15;

//         // Budget match (15% weight)
//         if (preferences.budget && outfit.budget === preferences.budget) {
//           matchScore += 15;
//         }
//         totalWeight += 15;

//         // Gender match (10% weight)
//         if (preferences.gender && outfit.gender === preferences.gender) {
//           matchScore += 10;
//         }
//         totalWeight += 10;

//         // Calculate percentage
//         const matchPercentage = (matchScore / totalWeight) * 100;

//         // Add match score to outfit
//         outfit.matchScore = Math.round(matchPercentage);

//         return matchPercentage > 50; // Only show outfits with >50% match
//       });

//       // If no matches, show all outfits with lower threshold
//       if (filtered.length === 0) {
//         filtered = SAMPLE_OUTFITS.map((outfit) => {
//           outfit.matchScore = Math.floor(Math.random() * 30) + 60; // Random 60-90%
//           return outfit;
//         });
//       }

//       // Sort by match score
//       filtered.sort((a, b) => b.matchScore - a.matchScore);

//       setOutfits(filtered);
//       setSelectedOutfit(filtered[0]);
//       setStep(2);
//       setLoading(false);
//       setAiThinking(false);
//       setSuccess(`✨ AI generated ${filtered.length} perfect outfits for you!`);

//       setTimeout(() => setSuccess(""), 3000);
//     }, 4000);
//   }, [preferences]);

//   // Handle preference change
//   const handlePreferenceChange = (key, value) => {
//     setPreferences((prev) => ({ ...prev, [key]: value }));
//   };

//   // Handle multi-select (arrays)
//   const handleMultiSelect = (key, value) => {
//     setPreferences((prev) => {
//       const current = prev[key] || [];
//       if (current.includes(value)) {
//         return { ...prev, [key]: current.filter((item) => item !== value) };
//       } else {
//         return { ...prev, [key]: [...current, value] };
//       }
//     });
//   };

//   // Save outfit
//   const saveOutfit = (outfit) => {
//     if (!user) {
//       setError("Please login to save outfits");
//       return;
//     }

//     if (savedOutfits.includes(outfit.id)) {
//       setSavedOutfits((prev) => prev.filter((id) => id !== outfit.id));
//       setSuccess("❌ Outfit removed from saved");
//     } else {
//       setSavedOutfits((prev) => [...prev, outfit.id]);
//       setSuccess("✅ Outfit saved to your wardrobe!");
//     }

//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Like outfit
//   const likeOutfit = (outfitId) => {
//     if (likedOutfits.includes(outfitId)) {
//       setLikedOutfits((prev) => prev.filter((id) => id !== outfitId));
//     } else {
//       setLikedOutfits((prev) => [...prev, outfitId]);
//     }
//   };

//   // Share outfit
//   const shareOutfit = (outfit) => {
//     if (navigator.share) {
//       navigator.share({
//         title: `StyleSphere AI - ${outfit.name}`,
//         text: `Check out this ${outfit.name} outfit created just for you!`,
//         url: window.location.href,
//       });
//     } else {
//       navigator.clipboard.writeText(window.location.href);
//       setSuccess("🔗 Link copied to clipboard!");
//       setTimeout(() => setSuccess(""), 2000);
//     }
//   };

//   // Get weather emoji
//   const getWeatherEmoji = (weatherId) => {
//     const weather = WEATHER.find((w) => w.id === weatherId);
//     return weather ? weather.emoji : "☀️";
//   };

//   // Get occasion emoji
//   const getOccasionEmoji = (occasionId) => {
//     const occasion = OCCASIONS.find((o) => o.id === occasionId);
//     return occasion ? occasion.emoji : "👔";
//   };

//   // Get mood emoji
//   const getMoodEmoji = (moodId) => {
//     const mood = MOODS.find((m) => m.id === moodId);
//     return mood ? mood.emoji : "😊";
//   };

//   // Reset all filters
//   const resetFilters = () => {
//     setPreferences({
//       mood: "",
//       occasion: "",
//       weather: "",
//       festival: "",
//       budget: "",
//       bodyType: "",
//       gender: "male",
//       style: [],
//       colors: [],
//       fabrics: [],
//       excludeItems: [],
//       includeAccessories: true,
//       includeFootwear: true,
//       maxItems: 5,
//       city: "Mumbai",
//       age: 25,
//     });
//   };

//   // Get current date for festival detection
//   const currentMonth = new Date().getMonth();
//   const currentFestival = FESTIVALS.find((f) => {
//     const monthMap = {
//       Jan: 0,
//       Feb: 1,
//       Mar: 2,
//       Apr: 3,
//       May: 4,
//       Jun: 5,
//       Jul: 6,
//       Aug: 7,
//       Sep: 8,
//       Oct: 9,
//       Nov: 10,
//       Dec: 11,
//     };
//     return monthMap[f.date] === currentMonth;
//   });

//   return (
//     <div
//       className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
//     >
//       <Navbar />

//       <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
//         {/* Header Section */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-6 sm:mb-8 lg:mb-12"
//         >
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <Sparkles size={14} className="sm:w-4 sm:h-4" />
//             <span>AI-POWERED STYLIST</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
//               Your Personal AI Stylist
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Tell us your mood, occasion, and budget. Our AI creates complete
//             outfits that match your style perfectly.
//           </p>

//           {/* Festival Banner (if applicable) */}
//           {currentFestival && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               className="mt-4 sm:mt-6 inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full border border-orange-500/20"
//             >
//               <Flower2 className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
//               <span className="text-xs sm:text-sm font-medium">
//                 {currentFestival.name} is coming! Get festive outfit ideas 🎉
//               </span>
//             </motion.div>
//           )}
//         </motion.div>

//         {/* Progress Steps - Mobile Optimized */}
//         <div className="flex items-center justify-center mb-6 sm:mb-8 lg:mb-10 px-2">
//           {[1, 2, 3].map((s) => (
//             <div key={s} className="flex items-center">
//               <div
//                 className={`w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm lg:text-base font-medium transition-all
//                   ${
//                     step >= s
//                       ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/30"
//                       : isDark
//                         ? "bg-gray-800 text-gray-400"
//                         : "bg-gray-200 text-gray-600"
//                   }`}
//               >
//                 {step > s ? (
//                   <CheckCircle
//                     size={14}
//                     className="sm:w-4 sm:h-4 lg:w-5 lg:h-5"
//                   />
//                 ) : (
//                   s
//                 )}
//               </div>
//               {s < 3 && (
//                 <div
//                   className={`w-8 sm:w-12 lg:w-16 h-0.5 sm:h-1 mx-1 sm:mx-2 rounded-full transition-all
//                     ${
//                       step > s
//                         ? "bg-gradient-to-r from-orange-500 to-pink-500"
//                         : isDark
//                           ? "bg-gray-800"
//                           : "bg-gray-200"
//                     }`}
//                 />
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Progress Labels - Hidden on mobile */}
//         <div className="hidden sm:flex items-center justify-center gap-8 lg:gap-16 mb-8 text-xs lg:text-sm font-medium">
//           <span className={step >= 1 ? "text-orange-500" : "text-gray-400"}>
//             Your Style
//           </span>
//           <span className={step >= 2 ? "text-orange-500" : "text-gray-400"}>
//             AI Outfits
//           </span>
//           <span className={step >= 3 ? "text-orange-500" : "text-gray-400"}>
//             Perfect Match
//           </span>
//         </div>

//         {/* Toast Messages */}
//         <AnimatePresence>
//           {success && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="fixed top-20 right-4 z-50 max-w-sm"
//             >
//               <div className="bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
//                 <CheckCircle
//                   size={16}
//                   className="text-green-500 flex-shrink-0"
//                 />
//                 <span className="text-xs sm:text-sm text-green-700 dark:text-green-300">
//                   {success}
//                 </span>
//               </div>
//             </motion.div>
//           )}

//           {error && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="fixed top-20 right-4 z-50 max-w-sm"
//             >
//               <div className="bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
//                 <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
//                 <span className="text-xs sm:text-sm text-red-700 dark:text-red-300">
//                   {error}
//                 </span>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* AI Thinking Animation */}
//         <AnimatePresence>
//           {aiThinking && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="mb-6 sm:mb-8 p-4 sm:p-6 bg-gradient-to-r from-orange-500/5 to-pink-500/5 rounded-xl border border-orange-500/20"
//             >
//               <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
//                 <div className="relative">
//                   <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
//                     <Sparkles
//                       size={12}
//                       className="sm:w-4 sm:h-4 text-white animate-pulse"
//                     />
//                   </div>
//                   <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-ping" />
//                 </div>
//                 <span className="text-sm sm:text-base lg:text-lg font-semibold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
//                   AI Stylist is creating your perfect outfit...
//                 </span>
//               </div>

//               <div className="space-y-1.5 sm:space-y-2">
//                 {aiMessages.map((msg, idx) => (
//                   <motion.div
//                     key={idx}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: idx * 0.1 }}
//                     className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400"
//                   >
//                     <div className="w-1 h-1 rounded-full bg-orange-500" />
//                     {msg}
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         <AnimatePresence mode="wait">
//           {/* Step 1: Style Preferences */}
//           {step === 1 && (
//             <motion.div
//               key="preferences"
//               variants={animations.fadeIn}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               ref={formRef}
//               className="max-w-4xl mx-auto"
//             >
//               <div
//                 className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 {/* Mood Selection - Horizontal scroll on mobile */}
//                 <div className="mb-6 sm:mb-8">
//                   <div className="flex items-center justify-between mb-3 sm:mb-4">
//                     <label className="text-sm sm:text-base lg:text-lg font-semibold">
//                       How are you feeling today?{" "}
//                       <span className="text-red-500">*</span>
//                     </label>
//                     <span className="text-xs text-gray-500">Select one</span>
//                   </div>

//                   <div className="flex overflow-x-auto pb-2 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 scrollbar-hide">
//                     {MOODS.map((mood) => {
//                       const Icon = mood.icon;
//                       const isSelected = preferences.mood === mood.id;

//                       return (
//                         <motion.button
//                           key={mood.id}
//                           whileTap={{ scale: 0.98 }}
//                           onClick={() =>
//                             handlePreferenceChange("mood", mood.id)
//                           }
//                           className={`
//                             flex-shrink-0 w-32 sm:w-auto p-3 sm:p-4 rounded-xl border-2 transition-all duration-200
//                             ${
//                               isSelected
//                                 ? "border-orange-500 bg-gradient-to-br " +
//                                   mood.gradient +
//                                   " bg-opacity-10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600 bg-gray-800"
//                                   : "border-gray-200 hover:border-gray-300 bg-white"
//                             }
//                           `}
//                           style={{
//                             background: isSelected ? mood.bgColor : undefined,
//                           }}
//                         >
//                           <div className="flex flex-col items-center text-center">
//                             <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">
//                               {mood.emoji}
//                             </div>
//                             <Icon
//                               size={16}
//                               className="sm:w-5 sm:h-5 mb-1"
//                               style={{ color: mood.color }}
//                             />
//                             <span className="text-xs sm:text-sm font-medium">
//                               {mood.label}
//                             </span>
//                             <span className="text-[10px] sm:text-xs text-gray-500 mt-0.5 hidden sm:block">
//                               {mood.description}
//                             </span>
//                             {mood.popular && (
//                               <span className="text-[8px] sm:text-[10px] px-1.5 py-0.5 bg-orange-500 text-white rounded-full mt-1">
//                                 Popular
//                               </span>
//                             )}
//                           </div>
//                         </motion.button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Occasion Selection */}
//                 <div className="mb-6 sm:mb-8">
//                   <div className="flex items-center justify-between mb-3 sm:mb-4">
//                     <label className="text-sm sm:text-base lg:text-lg font-semibold">
//                       What's the occasion?{" "}
//                       <span className="text-red-500">*</span>
//                     </label>
//                     <span className="text-xs text-gray-500">Select one</span>
//                   </div>

//                   <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
//                     {OCCASIONS.map((occasion) => {
//                       const isSelected = preferences.occasion === occasion.id;

//                       return (
//                         <motion.button
//                           key={occasion.id}
//                           whileTap={{ scale: 0.98 }}
//                           onClick={() =>
//                             handlePreferenceChange("occasion", occasion.id)
//                           }
//                           className={`
//                             p-2 sm:p-3 rounded-xl border-2 transition-all duration-200 text-center
//                             ${
//                               isSelected
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600 bg-gray-800"
//                                   : "border-gray-200 hover:border-gray-300 bg-white"
//                             }
//                           `}
//                         >
//                           <div className="text-xl sm:text-2xl mb-1">
//                             {occasion.emoji}
//                           </div>
//                           <span className="text-xs sm:text-sm font-medium block">
//                             {occasion.label}
//                           </span>
//                           <span className="text-[10px] sm:text-xs text-gray-500 mt-0.5 hidden sm:block">
//                             {occasion.description}
//                           </span>
//                           {occasion.popular && (
//                             <span className="text-[8px] sm:text-[10px] px-1 py-0.5 bg-orange-500 text-white rounded-full mt-1 inline-block">
//                               Popular
//                             </span>
//                           )}
//                         </motion.button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Weather & Festival Row */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
//                   {/* Weather */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Weather in your city
//                     </label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {WEATHER.map((weather) => {
//                         const Icon = weather.icon;
//                         const isSelected = preferences.weather === weather.id;

//                         return (
//                           <button
//                             key={weather.id}
//                             onClick={() =>
//                               handlePreferenceChange("weather", weather.id)
//                             }
//                             className={`
//                               p-2 rounded-lg border-2 transition-all text-center
//                               ${
//                                 isSelected
//                                   ? "border-orange-500 bg-orange-500/10"
//                                   : isDark
//                                     ? "border-gray-700 hover:border-gray-600"
//                                     : "border-gray-200 hover:border-gray-300"
//                               }
//                             `}
//                           >
//                             <Icon
//                               size={16}
//                               className="mx-auto mb-1"
//                               style={{ color: weather.color }}
//                             />
//                             <span className="text-[10px] sm:text-xs block">
//                               {weather.label}
//                             </span>
//                             <span className="text-[8px] text-gray-500">
//                               {weather.temp}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Festival */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Upcoming Festival (Optional)
//                     </label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {FESTIVALS.slice(0, 6).map((festival) => (
//                         <button
//                           key={festival.id}
//                           onClick={() =>
//                             handlePreferenceChange("festival", festival.id)
//                           }
//                           className={`
//                             p-2 rounded-lg border-2 transition-all text-center
//                             ${
//                               preferences.festival === festival.id
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600"
//                                   : "border-gray-200 hover:border-gray-300"
//                             }
//                           `}
//                         >
//                           <span className="text-lg block">
//                             {festival.emoji}
//                           </span>
//                           <span className="text-[10px] sm:text-xs block">
//                             {festival.name}
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Budget & Body Type Row */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
//                   {/* Budget */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Your Budget
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {BUDGETS.map((budget) => (
//                         <button
//                           key={budget.id}
//                           onClick={() =>
//                             handlePreferenceChange("budget", budget.id)
//                           }
//                           className={`
//                             p-2 rounded-lg border-2 transition-all text-center
//                             ${
//                               preferences.budget === budget.id
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600"
//                                   : "border-gray-200 hover:border-gray-300"
//                             }
//                           `}
//                         >
//                           <span className="text-lg block">{budget.emoji}</span>
//                           <span className="text-[10px] sm:text-xs font-medium">
//                             {budget.label}
//                           </span>
//                           <span className="text-[8px] text-gray-500">
//                             {budget.range}
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Body Type */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Body Type
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {BODY_TYPES.map((type) => (
//                         <button
//                           key={type.id}
//                           onClick={() =>
//                             handlePreferenceChange("bodyType", type.id)
//                           }
//                           className={`
//                             p-2 rounded-lg border-2 transition-all text-center
//                             ${
//                               preferences.bodyType === type.id
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600"
//                                   : "border-gray-200 hover:border-gray-300"
//                             }
//                           `}
//                         >
//                           <span className="text-lg block">{type.emoji}</span>
//                           <span className="text-[10px] sm:text-xs block">
//                             {type.label}
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Gender & City Row */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
//                   {/* Gender */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Gender
//                     </label>
//                     <div className="flex gap-3">
//                       {["male", "female", "unisex"].map((gender) => (
//                         <button
//                           key={gender}
//                           onClick={() =>
//                             handlePreferenceChange("gender", gender)
//                           }
//                           className={`
//                             flex-1 p-2 rounded-lg border-2 transition-all text-center capitalize
//                             ${
//                               preferences.gender === gender
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600"
//                                   : "border-gray-200 hover:border-gray-300"
//                             }
//                           `}
//                         >
//                           {gender}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* City */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Your City
//                     </label>
//                     <div className="relative">
//                       <MapPin
//                         size={14}
//                         className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                       />
//                       <input
//                         type="text"
//                         value={preferences.city}
//                         onChange={(e) =>
//                           handlePreferenceChange("city", e.target.value)
//                         }
//                         placeholder="Enter your city"
//                         className={`w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-lg border-2 ${
//                           isDark
//                             ? "bg-gray-700 border-gray-600 text-white"
//                             : "bg-white border-gray-200"
//                         } focus:border-orange-500 focus:outline-none`}
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Style Tags */}
//                 <div className="mb-6">
//                   <label className="block text-xs sm:text-sm font-medium mb-2">
//                     Style Preferences (Select multiple)
//                   </label>
//                   <div className="flex flex-wrap gap-2">
//                     {STYLES.slice(0, 8).map((style) => (
//                       <button
//                         key={style.id}
//                         onClick={() => handleMultiSelect("style", style.id)}
//                         className={`
//                           px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm border-2 transition-all
//                           ${
//                             preferences.style.includes(style.id)
//                               ? "border-orange-500 bg-orange-500/10 text-orange-500"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600 text-gray-300"
//                                 : "border-gray-200 hover:border-gray-300 text-gray-600"
//                           }
//                         `}
//                       >
//                         {style.emoji} {style.name}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Color Preferences */}
//                 <div className="mb-6">
//                   <label className="block text-xs sm:text-sm font-medium mb-2">
//                     Favorite Colors (Select multiple)
//                   </label>
//                   <div className="flex flex-wrap gap-2">
//                     {COLORS.slice(0, 10).map((color) => (
//                       <button
//                         key={color.id}
//                         onClick={() => handleMultiSelect("colors", color.id)}
//                         className={`
//                           w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 transition-all
//                           ${
//                             preferences.colors.includes(color.id)
//                               ? "border-orange-500 scale-110"
//                               : "border-transparent"
//                           }
//                         `}
//                         style={{ backgroundColor: color.code }}
//                         title={color.name}
//                       />
//                     ))}
//                   </div>
//                 </div>

//                 {/* Additional Options */}
//                 <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6">
//                   <label className="flex items-center gap-2">
//                     <input
//                       type="checkbox"
//                       checked={preferences.includeAccessories}
//                       onChange={(e) =>
//                         handlePreferenceChange(
//                           "includeAccessories",
//                           e.target.checked,
//                         )
//                       }
//                       className="w-3 h-3 sm:w-4 sm:h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
//                     />
//                     <span className="text-xs sm:text-sm">
//                       Include Accessories
//                     </span>
//                   </label>

//                   <label className="flex items-center gap-2">
//                     <input
//                       type="checkbox"
//                       checked={preferences.includeFootwear}
//                       onChange={(e) =>
//                         handlePreferenceChange(
//                           "includeFootwear",
//                           e.target.checked,
//                         )
//                       }
//                       className="w-3 h-3 sm:w-4 sm:h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
//                     />
//                     <span className="text-xs sm:text-sm">Include Footwear</span>
//                   </label>
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
//                   <button
//                     onClick={generateOutfit}
//                     disabled={
//                       loading || !preferences.mood || !preferences.occasion
//                     }
//                     className="flex-1 py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
//                   >
//                     {loading ? (
//                       <>
//                         <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                         <span>Creating...</span>
//                       </>
//                     ) : (
//                       <>
//                         <Sparkles size={14} className="sm:w-4 sm:h-4" />
//                         <span>Generate AI Outfits</span>
//                       </>
//                     )}
//                   </button>

//                   <button
//                     onClick={resetFilters}
//                     className="py-2.5 sm:py-3 px-4 sm:px-6 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
//                   >
//                     Reset
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {/* Step 2: AI Generated Outfits */}
//           {step === 2 && (
//             <motion.div
//               key="results"
//               variants={animations.fadeIn}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               ref={resultsRef}
//             >
//               {/* Results Header */}
//               <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
//                 <div>
//                   <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">
//                     Your AI Generated Outfits
//                   </h2>
//                   <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
//                     Based on your {preferences.mood} mood for{" "}
//                     {preferences.occasion} occasion
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-2 sm:gap-3">
//                   <button
//                     onClick={() => setShowFilters(!showFilters)}
//                     className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
//                   >
//                     <Filter size={14} className="sm:w-4 sm:h-4" />
//                     <span className="hidden sm:inline">Filter</span>
//                     {showFilters ? (
//                       <ChevronUp size={14} />
//                     ) : (
//                       <ChevronDown size={14} />
//                     )}
//                   </button>

//                   <button
//                     onClick={() => setStep(1)}
//                     className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
//                   >
//                     <RefreshCw size={14} className="sm:w-4 sm:h-4" />
//                     <span>New Search</span>
//                   </button>
//                 </div>
//               </div>

//               {/* Filter Panel */}
//               <AnimatePresence>
//                 {showFilters && (
//                   <motion.div
//                     initial={{ opacity: 0, height: 0 }}
//                     animate={{ opacity: 1, height: "auto" }}
//                     exit={{ opacity: 0, height: 0 }}
//                     className="overflow-hidden mb-4 sm:mb-6"
//                   >
//                     <div
//                       className={`p-3 sm:p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-100"}`}
//                     >
//                       <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
//                         <select
//                           className={`px-2 py-1.5 text-xs sm:text-sm rounded border ${
//                             isDark
//                               ? "bg-gray-700 border-gray-600 text-white"
//                               : "bg-white border-gray-200"
//                           }`}
//                         >
//                           <option>Sort by: Match</option>
//                           <option>Price: Low to High</option>
//                           <option>Price: High to Low</option>
//                           <option>Popularity</option>
//                         </select>

//                         <select
//                           className={`px-2 py-1.5 text-xs sm:text-sm rounded border ${
//                             isDark
//                               ? "bg-gray-700 border-gray-600 text-white"
//                               : "bg-white border-gray-200"
//                           }`}
//                         >
//                           <option>Budget: All</option>
//                           <option>Under ₹1,000</option>
//                           <option>₹1,000-3,000</option>
//                           <option>₹3,000-7,000</option>
//                           <option>₹7,000+</option>
//                         </select>

//                         <select
//                           className={`px-2 py-1.5 text-xs sm:text-sm rounded border ${
//                             isDark
//                               ? "bg-gray-700 border-gray-600 text-white"
//                               : "bg-white border-gray-200"
//                           }`}
//                         >
//                           <option>Brand: All</option>
//                           <option>H&M</option>
//                           <option>Zara</option>
//                           <option>Manyavar</option>
//                           <option>Bata</option>
//                         </select>

//                         <select
//                           className={`px-2 py-1.5 text-xs sm:text-sm rounded border ${
//                             isDark
//                               ? "bg-gray-700 border-gray-600 text-white"
//                               : "bg-white border-gray-200"
//                           }`}
//                         >
//                           <option>Size: All</option>
//                           <option>S</option>
//                           <option>M</option>
//                           <option>L</option>
//                           <option>XL</option>
//                         </select>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* Outfits Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
//                 {outfits.map((outfit) => (
//                   <motion.div
//                     key={outfit.id}
//                     layout
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.9 }}
//                     whileHover={{ y: -4 }}
//                     className={`rounded-xl sm:rounded-2xl overflow-hidden ${
//                       isDark ? "bg-gray-800" : "bg-white"
//                     } shadow-lg hover:shadow-xl transition-all cursor-pointer`}
//                     onClick={() => {
//                       setSelectedOutfit(outfit);
//                       setStep(3);
//                     }}
//                   >
//                     {/* Outfit Image Collage */}
//                     <div className="relative h-40 sm:h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600">
//                       <div className="absolute inset-0 grid grid-cols-2 gap-0.5">
//                         {outfit.items.slice(0, 4).map((item, idx) => (
//                           <div
//                             key={idx}
//                             className="bg-cover bg-center"
//                             style={{ backgroundImage: `url(${item.image})` }}
//                           />
//                         ))}
//                       </div>

//                       {/* AI Badge */}
//                       <div className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1">
//                         <Sparkles size={10} />
//                         <span>AI {outfit.matchScore}% Match</span>
//                       </div>

//                       {/* Trending Badge */}
//                       {outfit.trending && (
//                         <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1">
//                           <TrendingUp size={10} />
//                           <span>Trending</span>
//                         </div>
//                       )}

//                       {/* Save Button */}
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           saveOutfit(outfit);
//                         }}
//                         className="absolute bottom-2 right-2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/90 dark:bg-gray-800/90 flex items-center justify-center hover:scale-110 transition-transform"
//                       >
//                         <Heart
//                           size={14}
//                           className={
//                             savedOutfits.includes(outfit.id)
//                               ? "fill-red-500 text-red-500"
//                               : ""
//                           }
//                         />
//                       </button>
//                     </div>

//                     {/* Outfit Details */}
//                     <div className="p-3 sm:p-4">
//                       <div className="flex items-start justify-between mb-2">
//                         <div>
//                           <h3 className="text-sm sm:text-base font-semibold">
//                             {outfit.name}
//                           </h3>
//                           <p className="text-xs text-gray-500">
//                             {outfit.items.length} items •{" "}
//                             {outfit.items[0].brand} + more
//                           </p>
//                         </div>
//                         <div className="text-right">
//                           <p className="text-sm sm:text-base font-bold text-orange-500">
//                             ₹{outfit.totalPrice.toLocaleString()}
//                           </p>
//                           {outfit.savings > 0 && (
//                             <p className="text-[10px] text-green-500">
//                               Save ₹{outfit.savings.toLocaleString()}
//                             </p>
//                           )}
//                         </div>
//                       </div>

//                       {/* Mood & Occasion Tags */}
//                       <div className="flex flex-wrap gap-1 mb-2">
//                         <span className="text-[10px] px-1.5 py-0.5 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded">
//                           {getMoodEmoji(outfit.mood)} {outfit.mood}
//                         </span>
//                         <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded">
//                           {getOccasionEmoji(outfit.occasion)} {outfit.occasion}
//                         </span>
//                         <span className="text-[10px] px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded">
//                           {getWeatherEmoji(outfit.weather)} {outfit.weather}
//                         </span>
//                       </div>

//                       {/* Ratings & Actions */}
//                       <div className="flex items-center justify-between text-xs text-gray-500">
//                         <div className="flex items-center gap-2">
//                           <div className="flex items-center gap-0.5">
//                             <Star
//                               size={10}
//                               className="fill-yellow-400 text-yellow-400"
//                             />
//                             <span>{outfit.items[0].rating}</span>
//                           </div>
//                           <span>•</span>
//                           <div className="flex items-center gap-1">
//                             <Heart size={10} />
//                             <span>{outfit.likes}</span>
//                           </div>
//                         </div>
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             shareOutfit(outfit);
//                           }}
//                           className="hover:text-orange-500"
//                         >
//                           <Share2 size={12} />
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           )}

//           {/* Step 3: Outfit Details */}
//           {step === 3 && selectedOutfit && (
//             <motion.div
//               key="details"
//               variants={animations.scaleIn}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//             >
//               {/* Back Button */}
//               <button
//                 onClick={() => setStep(2)}
//                 className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-orange-500 mb-4 sm:mb-6 transition-colors"
//               >
//                 <ArrowLeft size={14} className="sm:w-4 sm:h-4" />
//                 Back to all outfits
//               </button>

//               <div
//                 className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 {/* Header */}
//                 <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-6 sm:mb-8">
//                   <div>
//                     <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
//                       {selectedOutfit.name}
//                     </h2>
//                     <p className="text-xs sm:text-sm text-gray-500 mt-1">
//                       Complete outfit curated by AI •{" "}
//                       {selectedOutfit.items.length} items
//                     </p>
//                   </div>

//                   <div className="flex items-center gap-2 sm:gap-3">
//                     <button
//                       onClick={() => saveOutfit(selectedOutfit)}
//                       className="p-2 sm:p-2.5 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                     >
//                       <Heart
//                         size={16}
//                         className={
//                           savedOutfits.includes(selectedOutfit.id)
//                             ? "fill-red-500 text-red-500"
//                             : ""
//                         }
//                       />
//                     </button>
//                     <button
//                       onClick={() => shareOutfit(selectedOutfit)}
//                       className="p-2 sm:p-2.5 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                     >
//                       <Share2 size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Items Grid */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
//                   {selectedOutfit.items.map((item) => (
//                     <div
//                       key={item.id}
//                       className={`p-3 sm:p-4 rounded-xl border-2 ${
//                         isDark ? "border-gray-700" : "border-gray-200"
//                       } hover:border-orange-500 transition-all`}
//                     >
//                       <div
//                         className="h-24 sm:h-32 bg-cover bg-center rounded-lg mb-2 sm:mb-3"
//                         style={{ backgroundImage: `url(${item.image})` }}
//                       />

//                       <div className="mb-2">
//                         <h4 className="text-xs sm:text-sm font-semibold">
//                           {item.name}
//                         </h4>
//                         <p className="text-[10px] sm:text-xs text-gray-500">
//                           {item.brand}
//                         </p>
//                       </div>

//                       <div className="flex items-center justify-between mb-2">
//                         <div>
//                           <span className="text-sm sm:text-base font-bold">
//                             ₹{item.price}
//                           </span>
//                           {item.originalPrice > item.price && (
//                             <>
//                               <span className="text-[10px] sm:text-xs text-gray-400 line-through ml-1">
//                                 ₹{item.originalPrice}
//                               </span>
//                               <span className="text-[10px] text-green-500 ml-1">
//                                 {item.discount}% off
//                               </span>
//                             </>
//                           )}
//                         </div>
//                         <div className="flex items-center gap-0.5">
//                           <Star
//                             size={10}
//                             className="fill-yellow-400 text-yellow-400"
//                           />
//                           <span className="text-[10px]">{item.rating}</span>
//                         </div>
//                       </div>

//                       {/* Size Selector */}
//                       <select
//                         className={`w-full p-1 text-[10px] sm:text-xs rounded border ${
//                           isDark
//                             ? "bg-gray-700 border-gray-600"
//                             : "bg-gray-50 border-gray-200"
//                         }`}
//                       >
//                         {item.sizes.map((size) => (
//                           <option key={size}>{size}</option>
//                         ))}
//                       </select>

//                       <button className="w-full mt-2 py-1.5 text-[10px] sm:text-xs bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors">
//                         Add to Cart
//                       </button>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Price Summary */}
//                 <div
//                   className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-700" : "bg-gray-100"} mb-6`}
//                 >
//                   <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//                     <div>
//                       <p className="text-xs sm:text-sm text-gray-500 mb-1">
//                         Total Price
//                       </p>
//                       <p className="text-xl sm:text-2xl lg:text-3xl font-bold">
//                         ₹{selectedOutfit.totalPrice.toLocaleString()}
//                       </p>
//                       {selectedOutfit.savings > 0 && (
//                         <p className="text-xs sm:text-sm text-green-500 mt-1">
//                           You save ₹{selectedOutfit.savings.toLocaleString()}{" "}
//                           (Smart Bundle)
//                         </p>
//                       )}
//                     </div>

//                     <div className="flex gap-3 w-full sm:w-auto">
//                       <button className="flex-1 sm:flex-none py-2 sm:py-3 px-4 sm:px-8 border-2 border-orange-500 text-orange-500 rounded-lg text-xs sm:text-sm font-medium hover:bg-orange-500 hover:text-white transition-all">
//                         Try On
//                       </button>
//                       <button className="flex-1 sm:flex-none py-2 sm:py-3 px-4 sm:px-8 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all">
//                         Buy Complete Look
//                       </button>
//                     </div>
//                   </div>
//                 </div>

//                 {/* AI Confidence */}
//                 <div
//                   className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-700" : "bg-blue-50"} flex items-start gap-3`}
//                 >
//                   <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
//                     <Sparkles size={12} className="sm:w-4 sm:h-4 text-white" />
//                   </div>
//                   <div>
//                     <p className="text-xs sm:text-sm font-medium mb-1">
//                       Why AI chose this for you
//                     </p>
//                     <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">
//                       This {selectedOutfit.name} matches your {preferences.mood}{" "}
//                       mood perfectly. The {selectedOutfit.items[0].name} pairs
//                       well with {selectedOutfit.items[1].name} for a{" "}
//                       {selectedOutfit.occasion} occasion.
//                       {selectedOutfit.savings > 0 &&
//                         ` Save ₹${selectedOutfit.savings} with this complete look.`}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default AIOutfitBuilder;

// // src/pages/ai-stylist/AIOutfitBuilder.jsx
// import React, {
//   useState,
//   useEffect,
//   useCallback,
//   useMemo,
//   useRef,
// } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons
//   Sparkles,
//   Heart,
//   Share2,
//   Save,
//   ShoppingBag,
//   Camera,
//   Upload,
//   RefreshCw,
//   CheckCircle,
//   AlertCircle,
//   Info,
//   ArrowRight,
//   ArrowLeft,
//   Sun,
//   Cloud,
//   CloudRain,
//   Wind,
//   Thermometer,
//   Calendar,
//   MapPin,
//   Users,
//   Gift,
//   Zap,
//   Award,
//   Clock,
//   Star,
//   TrendingUp,
//   Download,
//   Copy,
//   MessageCircle,
//   ThumbsUp,
//   Palette,
//   Shirt,
//   Footprints,
//   Watch,
//   Gem,
//   Umbrella,
//   Coffee,
//   Moon,
//   Sunset,
//   Briefcase,
//   HeartHandshake,
//   PartyPopper,
//   Flower2,
//   Leaf,
//   Snowflake,
//   Flame,
//   Droplets,
//   Filter,
//   Sliders,
//   ChevronDown,
//   ChevronUp,
//   X,
//   Plus,
//   Minus,
//   ShoppingCart,
//   CreditCard,
//   Truck,
//   Shield,
//   Star as StarIcon,
//   Users as UsersIcon,
//   Gift as GiftIcon,
// } from "lucide-react";

// // Components
// import Navbar from "../../components/common/Navbar";
// import Footer from "../../components/common/Footer";
// import Button from "../../components/common/Button";

// // Animation variants
// const animations = {
//   fadeIn: {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       y: -20,
//       transition: { duration: 0.3 },
//     },
//   },
//   scaleIn: {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       scale: 0.95,
//       transition: { duration: 0.2 },
//     },
//   },
//   slideIn: {
//     hidden: { opacity: 0, x: -20 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       x: 20,
//       transition: { duration: 0.2 },
//     },
//   },
//   stagger: {
//     visible: {
//       transition: {
//         staggerChildren: 0.1,
//       },
//     },
//   },
// };

// // Mood options (Amazon/Flipkart inspired cards)
// const MOODS = [
//   {
//     id: "confident",
//     label: "Confident",
//     icon: Zap,
//     color: "#ef4444",
//     bgColor: "rgba(239, 68, 68, 0.1)",
//     emoji: "🦁",
//     description: "Bold, powerful, in charge",
//     popular: true,
//     gradient: "from-red-500 to-orange-500",
//   },
//   {
//     id: "romantic",
//     label: "Romantic",
//     icon: Heart,
//     color: "#ec4899",
//     bgColor: "rgba(236, 72, 153, 0.1)",
//     emoji: "🌹",
//     description: "Soft, dreamy, affectionate",
//     gradient: "from-pink-500 to-rose-500",
//   },
//   {
//     id: "relaxed",
//     label: "Relaxed",
//     icon: Coffee,
//     color: "#10b981",
//     bgColor: "rgba(16, 185, 129, 0.1)",
//     emoji: "😌",
//     description: "Comfortable, casual, chill",
//     gradient: "from-emerald-500 to-teal-500",
//   },
//   {
//     id: "energetic",
//     label: "Energetic",
//     icon: Flame,
//     color: "#f97316",
//     bgColor: "rgba(249, 115, 22, 0.1)",
//     emoji: "⚡",
//     description: "Active, vibrant, dynamic",
//     gradient: "from-orange-500 to-yellow-500",
//   },
//   {
//     id: "professional",
//     label: "Professional",
//     icon: Briefcase,
//     color: "#3b82f6",
//     bgColor: "rgba(59, 130, 246, 0.1)",
//     emoji: "👔",
//     description: "Polished, competent, trustworthy",
//     gradient: "from-blue-500 to-indigo-500",
//   },
//   {
//     id: "creative",
//     label: "Creative",
//     icon: Palette,
//     color: "#8b5cf6",
//     bgColor: "rgba(139, 92, 246, 0.1)",
//     emoji: "🎨",
//     description: "Artistic, unique, expressive",
//     gradient: "from-purple-500 to-pink-500",
//   },
//   {
//     id: "mysterious",
//     label: "Mysterious",
//     icon: Moon,
//     color: "#6366f1",
//     bgColor: "rgba(99, 102, 241, 0.1)",
//     emoji: "🌙",
//     description: "Enigmatic, intriguing, dark",
//     gradient: "from-indigo-500 to-purple-500",
//   },
//   {
//     id: "playful",
//     label: "Playful",
//     icon: PartyPopper,
//     color: "#f43f5e",
//     bgColor: "rgba(244, 63, 94, 0.1)",
//     emoji: "🎭",
//     description: "Fun, quirky, lighthearted",
//     gradient: "from-pink-500 to-red-500",
//   },
// ];

// // Occasions (Indian context)
// const OCCASIONS = [
//   {
//     id: "casual",
//     label: "Casual",
//     icon: Coffee,
//     emoji: "☕",
//     description: "Everyday wear, hangouts",
//     popular: true,
//   },
//   {
//     id: "formal",
//     label: "Formal",
//     icon: Briefcase,
//     emoji: "👔",
//     description: "Office, meetings, interviews",
//     popular: true,
//   },
//   {
//     id: "party",
//     label: "Party",
//     icon: PartyPopper,
//     emoji: "🎉",
//     description: "Night out, celebrations, clubs",
//     popular: true,
//   },
//   {
//     id: "wedding",
//     label: "Wedding",
//     icon: HeartHandshake,
//     emoji: "💒",
//     description: "Guest, family, wedding party",
//     popular: true,
//   },
//   {
//     id: "date",
//     label: "Date Night",
//     icon: Heart,
//     emoji: "💑",
//     description: "Romantic evening, dinner",
//   },
//   {
//     id: "sports",
//     label: "Sports",
//     icon: Flame,
//     emoji: "⚽",
//     description: "Gym, workout, outdoor activities",
//   },
//   {
//     id: "festival",
//     label: "Festival",
//     icon: Flower2,
//     emoji: "🎪",
//     description: "Diwali, Eid, Holi, Pongal",
//     popular: true,
//   },
//   {
//     id: "beach",
//     label: "Beach",
//     icon: Umbrella,
//     emoji: "🏖️",
//     description: "Vacation, swimwear, resort",
//   },
//   {
//     id: "travel",
//     label: "Travel",
//     icon: MapPin,
//     emoji: "✈️",
//     description: "Journey, road trip, airport",
//   },
//   {
//     id: "interview",
//     label: "Interview",
//     icon: Briefcase,
//     emoji: "💼",
//     description: "Job interview, first impression",
//   },
//   {
//     id: "dinner",
//     label: "Dinner",
//     icon: Coffee,
//     emoji: "🍽️",
//     description: "Restaurant, fine dining",
//   },
//   {
//     id: "puja",
//     label: "Puja",
//     icon: Flower2,
//     emoji: "🛕",
//     description: "Religious ceremonies",
//   },
// ];

// // Weather conditions (India-specific)
// const WEATHER = [
//   {
//     id: "sunny",
//     label: "Sunny",
//     icon: Sun,
//     color: "#fbbf24",
//     temp: "30-38°C",
//     emoji: "☀️",
//     bgColor: "rgba(251, 191, 36, 0.1)",
//   },
//   {
//     id: "cloudy",
//     label: "Cloudy",
//     icon: Cloud,
//     color: "#94a3b8",
//     temp: "25-32°C",
//     emoji: "☁️",
//     bgColor: "rgba(148, 163, 184, 0.1)",
//   },
//   {
//     id: "rainy",
//     label: "Rainy",
//     icon: CloudRain,
//     color: "#3b82f6",
//     temp: "22-28°C",
//     emoji: "🌧️",
//     bgColor: "rgba(59, 130, 246, 0.1)",
//   },
//   {
//     id: "windy",
//     label: "Windy",
//     icon: Wind,
//     color: "#64748b",
//     temp: "20-25°C",
//     emoji: "💨",
//     bgColor: "rgba(100, 116, 139, 0.1)",
//   },
//   {
//     id: "cold",
//     label: "Cold",
//     icon: Snowflake,
//     color: "#a5f3fc",
//     temp: "10-18°C",
//     emoji: "❄️",
//     bgColor: "rgba(165, 243, 252, 0.1)",
//   },
//   {
//     id: "hot",
//     label: "Hot",
//     icon: Flame,
//     color: "#f97316",
//     temp: "35-42°C",
//     emoji: "🔥",
//     bgColor: "rgba(249, 115, 22, 0.1)",
//   },
// ];

// // Festivals (India-specific)
// const FESTIVALS = [
//   {
//     id: "diwali",
//     name: "Diwali",
//     icon: Flower2,
//     date: "Nov",
//     color: "#f59e0b",
//     emoji: "🪔",
//     description: "Festival of Lights",
//   },
//   {
//     id: "eid",
//     name: "Eid",
//     icon: Moon,
//     date: "Apr",
//     color: "#10b981",
//     emoji: "🌙",
//     description: "Eid al-Fitr",
//   },
//   {
//     id: "navratri",
//     name: "Navratri",
//     icon: Star,
//     date: "Oct",
//     color: "#ec4899",
//     emoji: "💃",
//     description: "Nine nights",
//   },
//   {
//     id: "pongal",
//     name: "Pongal",
//     icon: Sun,
//     date: "Jan",
//     color: "#f97316",
//     emoji: "🌾",
//     description: "Harvest Festival",
//   },
//   {
//     id: "christmas",
//     name: "Christmas",
//     icon: Gift,
//     date: "Dec",
//     color: "#ef4444",
//     emoji: "🎄",
//     description: "Merry Christmas",
//   },
//   {
//     id: "holi",
//     name: "Holi",
//     icon: Palette,
//     date: "Mar",
//     color: "#8b5cf6",
//     emoji: "🌈",
//     description: "Festival of Colors",
//   },
//   {
//     id: "raksha",
//     name: "Raksha Bandhan",
//     icon: Heart,
//     date: "Aug",
//     color: "#ec4899",
//     emoji: "🎀",
//     description: "Sibling bond",
//   },
//   {
//     id: "ganesh",
//     name: "Ganesh Chaturthi",
//     icon: Star,
//     date: "Sep",
//     color: "#f97316",
//     emoji: "🐘",
//     description: "Lord Ganesha",
//   },
//   {
//     id: "dussehra",
//     name: "Dussehra",
//     icon: Award,
//     date: "Oct",
//     color: "#f59e0b",
//     emoji: "🏹",
//     description: "Victory of good",
//   },
//   {
//     id: "onam",
//     name: "Onam",
//     icon: Flower2,
//     date: "Sep",
//     color: "#10b981",
//     emoji: "🌼",
//     description: "Harvest in Kerala",
//   },
//   {
//     id: "bihu",
//     name: "Bihu",
//     icon: Leaf,
//     date: "Apr",
//     color: "#3b82f6",
//     emoji: "🌿",
//     description: "Assamese festival",
//   },
//   {
//     id: "lohri",
//     name: "Lohri",
//     icon: Flame,
//     date: "Jan",
//     color: "#f97316",
//     emoji: "🔥",
//     description: "Punjabi festival",
//   },
// ];

// // Body types (Indian context)
// const BODY_TYPES = [
//   { id: "slim", label: "Slim", emoji: "📏", description: "Lean build" },
//   {
//     id: "athletic",
//     label: "Athletic",
//     emoji: "💪",
//     description: "Muscular, fit",
//   },
//   {
//     id: "average",
//     label: "Average",
//     emoji: "👤",
//     description: "Regular build",
//   },
//   { id: "curvy", label: "Curvy", emoji: "🍎", description: "Fuller figure" },
//   { id: "plus", label: "Plus Size", emoji: "🫂", description: "Generous fit" },
//   { id: "petite", label: "Petite", emoji: "🌸", description: "Short height" },
//   {
//     id: "tall",
//     label: "Tall",
//     emoji: "🦒",
//     description: "Above average height",
//   },
// ];

// // Budget ranges (India-specific)
// const BUDGETS = [
//   {
//     id: "budget",
//     label: "Budget",
//     range: "Under ₹1,000",
//     emoji: "💰",
//     color: "#10b981",
//     max: 1000,
//   },
//   {
//     id: "economy",
//     label: "Economy",
//     range: "₹1,000 - ₹2,500",
//     emoji: "💳",
//     color: "#3b82f6",
//     min: 1000,
//     max: 2500,
//   },
//   {
//     id: "moderate",
//     label: "Moderate",
//     range: "₹2,500 - ₹5,000",
//     emoji: "💎",
//     color: "#8b5cf6",
//     min: 2500,
//     max: 5000,
//   },
//   {
//     id: "premium",
//     label: "Premium",
//     range: "₹5,000 - ₹10,000",
//     emoji: "👑",
//     color: "#ec4899",
//     min: 5000,
//     max: 10000,
//   },
//   {
//     id: "luxury",
//     label: "Luxury",
//     range: "₹10,000+",
//     emoji: "💎",
//     color: "#f59e0b",
//     min: 10000,
//   },
// ];

// // Colors (Indian context)
// const COLORS = [
//   { id: "red", name: "Red", code: "#ef4444", emoji: "🔴" },
//   { id: "blue", name: "Blue", code: "#3b82f6", emoji: "🔵" },
//   { id: "green", name: "Green", code: "#10b981", emoji: "🟢" },
//   { id: "yellow", name: "Yellow", code: "#fbbf24", emoji: "🟡" },
//   { id: "purple", name: "Purple", code: "#8b5cf6", emoji: "🟣" },
//   { id: "pink", name: "Pink", code: "#ec4899", emoji: "🌸" },
//   { id: "orange", name: "Orange", code: "#f97316", emoji: "🟠" },
//   { id: "brown", name: "Brown", code: "#92400e", emoji: "🟤" },
//   { id: "black", name: "Black", code: "#000000", emoji: "⚫" },
//   { id: "white", name: "White", code: "#ffffff", emoji: "⚪" },
//   { id: "navy", name: "Navy", code: "#1e3a8a", emoji: "🔷" },
//   { id: "maroon", name: "Maroon", code: "#b91c1c", emoji: "🟥" },
//   { id: "teal", name: "Teal", code: "#14b8a6", emoji: "💙" },
//   { id: "gold", name: "Gold", code: "#fbbf24", emoji: "🥇" },
//   { id: "silver", name: "Silver", code: "#94a3b8", emoji: "🥈" },
// ];

// // Fabrics (Indian context)
// const FABRICS = [
//   {
//     id: "cotton",
//     name: "Cotton",
//     emoji: "🌿",
//     description: "Breathable, summer",
//   },
//   { id: "silk", name: "Silk", emoji: "✨", description: "Luxury, traditional" },
//   { id: "linen", name: "Linen", emoji: "🍃", description: "Light, casual" },
//   { id: "wool", name: "Wool", emoji: "🐑", description: "Warm, winter" },
//   {
//     id: "polyester",
//     name: "Polyester",
//     emoji: "🧵",
//     description: "Durable, affordable",
//   },
//   { id: "denim", name: "Denim", emoji: "👖", description: "Casual, rugged" },
//   {
//     id: "chiffon",
//     name: "Chiffon",
//     emoji: "🎀",
//     description: "Flowly, evening",
//   },
//   {
//     id: "georgette",
//     name: "Georgette",
//     emoji: "💃",
//     description: "Sarees, dresses",
//   },
//   {
//     id: "khadi",
//     name: "Khadi",
//     emoji: "🇮🇳",
//     description: "Handwoven, eco-friendly",
//   },
//   {
//     id: "jute",
//     name: "Jute",
//     emoji: "👜",
//     description: "Eco-friendly, rustic",
//   },
// ];

// // Styles (Indian + Western fusion)
// const STYLES = [
//   {
//     id: "ethnic",
//     name: "Ethnic",
//     emoji: "👘",
//     description: "Kurta, Saree, Lehenga",
//   },
//   {
//     id: "western",
//     name: "Western",
//     emoji: "👔",
//     description: "Shirts, Jeans, Dresses",
//   },
//   {
//     id: "indo-western",
//     name: "Indo-Western",
//     emoji: "🤵",
//     description: "Fusion wear",
//   },
//   {
//     id: "traditional",
//     name: "Traditional",
//     emoji: "🎎",
//     description: "Classic Indian",
//   },
//   { id: "modern", name: "Modern", emoji: "🆕", description: "Contemporary" },
//   {
//     id: "bohemian",
//     name: "Bohemian",
//     emoji: "🌺",
//     description: "Free-spirited",
//   },
//   {
//     id: "minimalist",
//     name: "Minimalist",
//     emoji: "⚪",
//     description: "Simple, clean",
//   },
//   {
//     id: "streetwear",
//     name: "Streetwear",
//     emoji: "🛹",
//     description: "Urban, cool",
//   },
//   {
//     id: "formal",
//     name: "Formal",
//     emoji: "👔",
//     description: "Business, office",
//   },
//   { id: "casual", name: "Casual", emoji: "👕", description: "Everyday" },
//   { id: "party", name: "Party", emoji: "🎉", description: "Night out" },
//   { id: "bridal", name: "Bridal", emoji: "👰", description: "Wedding" },
//   {
//     id: "sportswear",
//     name: "Sportswear",
//     emoji: "⚽",
//     description: "Activewear",
//   },
// ];

// // Sample outfit data (would come from API)
// const SAMPLE_OUTFITS = [
//   {
//     id: 1,
//     name: "Summer Breeze",
//     occasion: "casual",
//     mood: "relaxed",
//     weather: "sunny",
//     budget: "moderate",
//     style: "casual",
//     gender: "male",
//     likes: 1234,
//     saves: 567,
//     views: 8901,
//     matchScore: 98,
//     aiConfidence: 95,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 101,
//         type: "shirt",
//         name: "Linen Cotton Shirt",
//         price: 899,
//         originalPrice: 1299,
//         discount: 31,
//         brand: "H&M",
//         rating: 4.5,
//         reviews: 234,
//         image:
//           "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         colors: ["white", "blue", "beige"],
//         sizes: ["S", "M", "L", "XL"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//       {
//         id: 102,
//         type: "pants",
//         name: "Chino Trousers",
//         price: 1299,
//         originalPrice: 1799,
//         discount: 28,
//         brand: "Zara",
//         rating: 4.3,
//         reviews: 189,
//         image:
//           "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//         colors: ["beige", "navy", "olive"],
//         sizes: ["30", "32", "34", "36"],
//         inStock: true,
//         affiliate: "myntra",
//       },
//       {
//         id: 103,
//         type: "shoes",
//         name: "Canvas Sneakers",
//         price: 599,
//         originalPrice: 999,
//         discount: 40,
//         brand: "Bata",
//         rating: 4.2,
//         reviews: 567,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["white", "black", "navy"],
//         sizes: ["7", "8", "9", "10"],
//         inStock: true,
//         affiliate: "flipkart",
//       },
//       {
//         id: 104,
//         type: "accessory",
//         name: "Aviator Sunglasses",
//         price: 399,
//         originalPrice: 799,
//         discount: 50,
//         brand: "Fastrack",
//         rating: 4.4,
//         reviews: 123,
//         image:
//           "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
//         colors: ["black", "brown"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//     ],
//     totalPrice: 3196,
//     originalTotal: 4896,
//     savings: 1700,
//   },
//   {
//     id: 2,
//     name: "Office Ready",
//     occasion: "formal",
//     mood: "professional",
//     weather: "cloudy",
//     budget: "premium",
//     style: "formal",
//     gender: "male",
//     likes: 2345,
//     saves: 890,
//     views: 12034,
//     matchScore: 95,
//     aiConfidence: 92,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 201,
//         type: "shirt",
//         name: "Premium Formal Shirt",
//         price: 1499,
//         originalPrice: 2499,
//         discount: 40,
//         brand: "Arrow",
//         rating: 4.6,
//         reviews: 456,
//         image:
//           "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         colors: ["white", "blue", "gray"],
//         sizes: ["S", "M", "L", "XL", "XXL"],
//         inStock: true,
//         affiliate: "myntra",
//       },
//       {
//         id: 202,
//         type: "pants",
//         name: "Slim Fit Trousers",
//         price: 1899,
//         originalPrice: 2799,
//         discount: 32,
//         brand: "Louis Philippe",
//         rating: 4.5,
//         reviews: 345,
//         image:
//           "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//         colors: ["black", "navy", "gray"],
//         sizes: ["30", "32", "34", "36", "38"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//       {
//         id: 203,
//         type: "shoes",
//         name: "Leather Formal Shoes",
//         price: 2499,
//         originalPrice: 3999,
//         discount: 37,
//         brand: "Red Tape",
//         rating: 4.4,
//         reviews: 678,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["black", "brown"],
//         sizes: ["7", "8", "9", "10", "11"],
//         inStock: true,
//         affiliate: "flipkart",
//       },
//       {
//         id: 204,
//         type: "watch",
//         name: "Analog Watch",
//         price: 2999,
//         originalPrice: 4999,
//         discount: 40,
//         brand: "Titan",
//         rating: 4.7,
//         reviews: 890,
//         image:
//           "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
//         colors: ["black", "brown", "silver"],
//         inStock: true,
//         affiliate: "titan",
//       },
//     ],
//     totalPrice: 8896,
//     originalTotal: 14296,
//     savings: 5400,
//   },
//   {
//     id: 3,
//     name: "Festival Glow",
//     occasion: "festival",
//     mood: "confident",
//     weather: "hot",
//     budget: "moderate",
//     style: "ethnic",
//     gender: "male",
//     likes: 3456,
//     saves: 1234,
//     views: 15678,
//     matchScore: 96,
//     aiConfidence: 94,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 301,
//         type: "ethnic",
//         name: "Kurta Pajama Set",
//         price: 1999,
//         originalPrice: 3499,
//         discount: 43,
//         brand: "Manyavar",
//         rating: 4.8,
//         reviews: 789,
//         image:
//           "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         colors: ["maroon", "navy", "gold"],
//         sizes: ["S", "M", "L", "XL", "XXL"],
//         inStock: true,
//         affiliate: "manyavar",
//       },
//       {
//         id: 302,
//         type: "shoes",
//         name: "Mojari",
//         price: 899,
//         originalPrice: 1499,
//         discount: 40,
//         brand: "Khadi",
//         rating: 4.3,
//         reviews: 234,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["brown", "black", "maroon"],
//         sizes: ["7", "8", "9", "10"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//       {
//         id: 303,
//         type: "accessory",
//         name: "Necklace Set",
//         price: 599,
//         originalPrice: 1299,
//         discount: 54,
//         brand: "Tribal",
//         rating: 4.2,
//         reviews: 123,
//         image:
//           "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//         colors: ["gold", "silver"],
//         inStock: true,
//         affiliate: "myntra",
//       },
//     ],
//     totalPrice: 3497,
//     originalTotal: 6297,
//     savings: 2800,
//   },
//   {
//     id: 4,
//     name: "Date Night",
//     occasion: "date",
//     mood: "romantic",
//     weather: "cool",
//     budget: "premium",
//     style: "modern",
//     gender: "female",
//     likes: 4567,
//     saves: 2345,
//     views: 18901,
//     matchScore: 97,
//     aiConfidence: 96,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 401,
//         type: "dress",
//         name: "Floral Midi Dress",
//         price: 2499,
//         originalPrice: 3999,
//         discount: 37,
//         brand: "Zara",
//         rating: 4.7,
//         reviews: 567,
//         image:
//           "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//         colors: ["pink", "blue", "green"],
//         sizes: ["XS", "S", "M", "L"],
//         inStock: true,
//         affiliate: "zara",
//       },
//       {
//         id: 402,
//         type: "shoes",
//         name: "Heeled Sandals",
//         price: 1299,
//         originalPrice: 2299,
//         discount: 43,
//         brand: "Bata",
//         rating: 4.4,
//         reviews: 345,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["black", "nude", "gold"],
//         sizes: ["5", "6", "7", "8"],
//         inStock: true,
//         affiliate: "bata",
//       },
//       {
//         id: 403,
//         type: "bag",
//         name: "Clutch Purse",
//         price: 899,
//         originalPrice: 1599,
//         discount: 44,
//         brand: "Lavie",
//         rating: 4.3,
//         reviews: 234,
//         image:
//           "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
//         colors: ["black", "gold", "silver"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//     ],
//     totalPrice: 4697,
//     originalTotal: 7897,
//     savings: 3200,
//   },
//   {
//     id: 5,
//     name: "Wedding Guest",
//     occasion: "wedding",
//     mood: "confident",
//     weather: "hot",
//     budget: "premium",
//     style: "ethnic",
//     gender: "female",
//     likes: 5678,
//     saves: 3456,
//     views: 21234,
//     matchScore: 99,
//     aiConfidence: 98,
//     trending: true,
//     verified: true,
//     items: [
//       {
//         id: 501,
//         type: "ethnic",
//         name: "Lehenga Choli",
//         price: 5999,
//         originalPrice: 9999,
//         discount: 40,
//         brand: "Manyavar",
//         rating: 4.9,
//         reviews: 890,
//         image:
//           "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//         colors: ["red", "maroon", "gold"],
//         sizes: ["XS", "S", "M", "L", "XL"],
//         inStock: true,
//         affiliate: "manyavar",
//       },
//       {
//         id: 502,
//         type: "jewelry",
//         name: "Gold Necklace Set",
//         price: 2999,
//         originalPrice: 5999,
//         discount: 50,
//         brand: "Tanishq",
//         rating: 4.8,
//         reviews: 456,
//         image:
//           "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//         colors: ["gold"],
//         inStock: true,
//         affiliate: "tanishq",
//       },
//       {
//         id: 503,
//         type: "shoes",
//         name: "Embellished Heels",
//         price: 1899,
//         originalPrice: 3299,
//         discount: 42,
//         brand: "Khussa",
//         rating: 4.5,
//         reviews: 234,
//         image:
//           "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         colors: ["gold", "red", "beige"],
//         sizes: ["5", "6", "7", "8"],
//         inStock: true,
//         affiliate: "amazon",
//       },
//     ],
//     totalPrice: 10897,
//     originalTotal: 19297,
//     savings: 8400,
//   },
// ];

// const AIOutfitBuilder = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // Refs
//   const formRef = useRef(null);
//   const resultsRef = useRef(null);

//   // State
//   const [step, setStep] = useState(1); // 1: preferences, 2: results, 3: details
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedOutfit, setSelectedOutfit] = useState(null);
//   const [outfits, setOutfits] = useState([]);
//   const [savedOutfits, setSavedOutfits] = useState([]);
//   const [likedOutfits, setLikedOutfits] = useState([]);
//   const [aiThinking, setAiThinking] = useState(false);
//   const [aiMessages, setAiMessages] = useState([]);

//   // Preferences state
//   const [preferences, setPreferences] = useState({
//     mood: "",
//     occasion: "",
//     weather: "",
//     festival: "",
//     budget: "",
//     bodyType: "",
//     gender: "male",
//     style: [],
//     colors: [],
//     fabrics: [],
//     excludeItems: [],
//     includeAccessories: true,
//     includeFootwear: true,
//     maxItems: 5,
//     city: "Mumbai",
//     age: 25,
//   });

//   // AI thinking messages
//   const thinkingMessages = [
//     "🧠 Analyzing your mood...",
//     "🎨 Matching colors to your style...",
//     "🌡️ Checking weather compatibility...",
//     "📅 Considering occasion requirements...",
//     "💰 Optimizing for your budget...",
//     "👔 Selecting perfect fit items...",
//     "✨ Creating stunning combinations...",
//     "🎯 Personalizing recommendations...",
//     "🇮🇳 Adding festival touch...",
//     "⭐ Calculating confidence score...",
//   ];

//   // Simulate AI thinking
//   useEffect(() => {
//     if (aiThinking) {
//       const interval = setInterval(() => {
//         setAiMessages((prev) => {
//           const newMsg =
//             thinkingMessages[
//               Math.floor(Math.random() * thinkingMessages.length)
//             ];
//           if (!prev.includes(newMsg)) {
//             return [...prev, newMsg];
//           }
//           return prev;
//         });
//       }, 2000);

//       return () => clearInterval(interval);
//     } else {
//       setAiMessages([]);
//     }
//   }, [aiThinking]);

//   // Scroll to results when step changes
//   useEffect(() => {
//     if (step === 2 && resultsRef.current) {
//       resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//   }, [step]);

//   // Generate outfit based on preferences
//   const generateOutfit = useCallback(async () => {
//     // Validate required fields
//     if (!preferences.mood || !preferences.occasion) {
//       setError("Please select at least mood and occasion");
//       return;
//     }

//     setLoading(true);
//     setAiThinking(true);
//     setError("");

//     // Simulate AI processing delay
//     setTimeout(() => {
//       // Filter outfits based on preferences
//       let filtered = SAMPLE_OUTFITS.filter((outfit) => {
//         let matchScore = 0;
//         let totalWeight = 0;

//         // Mood match (30% weight)
//         if (preferences.mood && outfit.mood === preferences.mood) {
//           matchScore += 30;
//         }
//         totalWeight += 30;

//         // Occasion match (30% weight)
//         if (preferences.occasion && outfit.occasion === preferences.occasion) {
//           matchScore += 30;
//         }
//         totalWeight += 30;

//         // Weather match (15% weight)
//         if (preferences.weather && outfit.weather === preferences.weather) {
//           matchScore += 15;
//         }
//         totalWeight += 15;

//         // Budget match (15% weight)
//         if (preferences.budget && outfit.budget === preferences.budget) {
//           matchScore += 15;
//         }
//         totalWeight += 15;

//         // Gender match (10% weight)
//         if (preferences.gender && outfit.gender === preferences.gender) {
//           matchScore += 10;
//         }
//         totalWeight += 10;

//         // Calculate percentage
//         const matchPercentage = (matchScore / totalWeight) * 100;

//         // Add match score to outfit
//         outfit.matchScore = Math.round(matchPercentage);

//         return matchPercentage > 50; // Only show outfits with >50% match
//       });

//       // If no matches, show all outfits with lower threshold
//       if (filtered.length === 0) {
//         filtered = SAMPLE_OUTFITS.map((outfit) => {
//           outfit.matchScore = Math.floor(Math.random() * 30) + 60; // Random 60-90%
//           return outfit;
//         });
//       }

//       // Sort by match score
//       filtered.sort((a, b) => b.matchScore - a.matchScore);

//       setOutfits(filtered);
//       setSelectedOutfit(filtered[0]);
//       setStep(2);
//       setLoading(false);
//       setAiThinking(false);
//       setSuccess(`✨ AI generated ${filtered.length} perfect outfits for you!`);

//       setTimeout(() => setSuccess(""), 3000);
//     }, 4000);
//   }, [preferences]);

//   // Handle preference change
//   const handlePreferenceChange = (key, value) => {
//     setPreferences((prev) => ({ ...prev, [key]: value }));
//   };

//   // Handle multi-select (arrays)
//   const handleMultiSelect = (key, value) => {
//     setPreferences((prev) => {
//       const current = prev[key] || [];
//       if (current.includes(value)) {
//         return { ...prev, [key]: current.filter((item) => item !== value) };
//       } else {
//         return { ...prev, [key]: [...current, value] };
//       }
//     });
//   };

//   // Save outfit
//   const saveOutfit = (outfit) => {
//     if (!user) {
//       setError("Please login to save outfits");
//       return;
//     }

//     if (savedOutfits.includes(outfit.id)) {
//       setSavedOutfits((prev) => prev.filter((id) => id !== outfit.id));
//       setSuccess("❌ Outfit removed from saved");
//     } else {
//       setSavedOutfits((prev) => [...prev, outfit.id]);
//       setSuccess("✅ Outfit saved to your wardrobe!");
//     }

//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Like outfit
//   const likeOutfit = (outfitId) => {
//     if (likedOutfits.includes(outfitId)) {
//       setLikedOutfits((prev) => prev.filter((id) => id !== outfitId));
//     } else {
//       setLikedOutfits((prev) => [...prev, outfitId]);
//     }
//   };

//   // Share outfit
//   const shareOutfit = (outfit) => {
//     if (navigator.share) {
//       navigator.share({
//         title: `StyleSphere AI - ${outfit.name}`,
//         text: `Check out this ${outfit.name} outfit created just for you!`,
//         url: window.location.href,
//       });
//     } else {
//       navigator.clipboard.writeText(window.location.href);
//       setSuccess("🔗 Link copied to clipboard!");
//       setTimeout(() => setSuccess(""), 2000);
//     }
//   };

//   // Get weather emoji
//   const getWeatherEmoji = (weatherId) => {
//     const weather = WEATHER.find((w) => w.id === weatherId);
//     return weather ? weather.emoji : "☀️";
//   };

//   // Get occasion emoji
//   const getOccasionEmoji = (occasionId) => {
//     const occasion = OCCASIONS.find((o) => o.id === occasionId);
//     return occasion ? occasion.emoji : "👔";
//   };

//   // Get mood emoji
//   const getMoodEmoji = (moodId) => {
//     const mood = MOODS.find((m) => m.id === moodId);
//     return mood ? mood.emoji : "😊";
//   };

//   // Reset all filters
//   const resetFilters = () => {
//     setPreferences({
//       mood: "",
//       occasion: "",
//       weather: "",
//       festival: "",
//       budget: "",
//       bodyType: "",
//       gender: "male",
//       style: [],
//       colors: [],
//       fabrics: [],
//       excludeItems: [],
//       includeAccessories: true,
//       includeFootwear: true,
//       maxItems: 5,
//       city: "Mumbai",
//       age: 25,
//     });
//   };

//   // Get current date for festival detection
//   const currentMonth = new Date().getMonth();
//   const currentFestival = FESTIVALS.find((f) => {
//     const monthMap = {
//       Jan: 0,
//       Feb: 1,
//       Mar: 2,
//       Apr: 3,
//       May: 4,
//       Jun: 5,
//       Jul: 6,
//       Aug: 7,
//       Sep: 8,
//       Oct: 9,
//       Nov: 10,
//       Dec: 11,
//     };
//     return monthMap[f.date] === currentMonth;
//   });

//   return (
//     <div
//       className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
//     >
//       <Navbar />

//       <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
//         {/* Header Section */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-6 sm:mb-8 lg:mb-12"
//         >
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <Sparkles size={14} className="sm:w-4 sm:h-4" />
//             <span>AI-POWERED STYLIST</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
//               Your Personal AI Stylist
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Tell us your mood, occasion, and budget. Our AI creates complete
//             outfits that match your style perfectly.
//           </p>

//           {/* Festival Banner (if applicable) */}
//           {currentFestival && (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               className="mt-4 sm:mt-6 inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full border border-orange-500/20"
//             >
//               <Flower2 className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
//               <span className="text-xs sm:text-sm font-medium">
//                 {currentFestival.name} is coming! Get festive outfit ideas 🎉
//               </span>
//             </motion.div>
//           )}
//         </motion.div>

//         {/* Progress Steps - Mobile Optimized */}
//         <div className="flex items-center justify-center mb-6 sm:mb-8 lg:mb-10 px-2">
//           {[1, 2, 3].map((s) => (
//             <div key={s} className="flex items-center">
//               <div
//                 className={`w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm lg:text-base font-medium transition-all
//                   ${
//                     step >= s
//                       ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/30"
//                       : isDark
//                         ? "bg-gray-800 text-gray-400"
//                         : "bg-gray-200 text-gray-600"
//                   }`}
//               >
//                 {step > s ? (
//                   <CheckCircle
//                     size={14}
//                     className="sm:w-4 sm:h-4 lg:w-5 lg:h-5"
//                   />
//                 ) : (
//                   s
//                 )}
//               </div>
//               {s < 3 && (
//                 <div
//                   className={`w-8 sm:w-12 lg:w-16 h-0.5 sm:h-1 mx-1 sm:mx-2 rounded-full transition-all
//                     ${
//                       step > s
//                         ? "bg-gradient-to-r from-orange-500 to-pink-500"
//                         : isDark
//                           ? "bg-gray-800"
//                           : "bg-gray-200"
//                     }`}
//                 />
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Progress Labels - Hidden on mobile */}
//         <div className="hidden sm:flex items-center justify-center gap-8 lg:gap-16 mb-8 text-xs lg:text-sm font-medium">
//           <span className={step >= 1 ? "text-orange-500" : "text-gray-400"}>
//             Your Style
//           </span>
//           <span className={step >= 2 ? "text-orange-500" : "text-gray-400"}>
//             AI Outfits
//           </span>
//           <span className={step >= 3 ? "text-orange-500" : "text-gray-400"}>
//             Perfect Match
//           </span>
//         </div>

//         {/* Toast Messages */}
//         <AnimatePresence>
//           {success && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="fixed top-20 right-4 z-50 max-w-sm"
//             >
//               <div className="bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
//                 <CheckCircle
//                   size={16}
//                   className="text-green-500 flex-shrink-0"
//                 />
//                 <span className="text-xs sm:text-sm text-green-700 dark:text-green-300">
//                   {success}
//                 </span>
//               </div>
//             </motion.div>
//           )}

//           {error && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="fixed top-20 right-4 z-50 max-w-sm"
//             >
//               <div className="bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
//                 <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
//                 <span className="text-xs sm:text-sm text-red-700 dark:text-red-300">
//                   {error}
//                 </span>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* AI Thinking Animation */}
//         <AnimatePresence>
//           {aiThinking && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="mb-6 sm:mb-8 p-4 sm:p-6 bg-gradient-to-r from-orange-500/5 to-pink-500/5 rounded-xl border border-orange-500/20"
//             >
//               <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
//                 <div className="relative">
//                   <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
//                     <Sparkles
//                       size={12}
//                       className="sm:w-4 sm:h-4 text-white animate-pulse"
//                     />
//                   </div>
//                   <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-ping" />
//                 </div>
//                 <span className="text-sm sm:text-base lg:text-lg font-semibold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
//                   AI Stylist is creating your perfect outfit...
//                 </span>
//               </div>

//               <div className="space-y-1.5 sm:space-y-2">
//                 {aiMessages.map((msg, idx) => (
//                   <motion.div
//                     key={idx}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: idx * 0.1 }}
//                     className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400"
//                   >
//                     <div className="w-1 h-1 rounded-full bg-orange-500" />
//                     {msg}
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         <AnimatePresence mode="wait">
//           {/* Step 1: Style Preferences */}
//           {step === 1 && (
//             <motion.div
//               key="preferences"
//               variants={animations.fadeIn}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               ref={formRef}
//               className="max-w-4xl mx-auto"
//             >
//               <div
//                 className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 {/* Mood Selection - Horizontal scroll on mobile */}
//                 <div className="mb-6 sm:mb-8">
//                   <div className="flex items-center justify-between mb-3 sm:mb-4">
//                     <label className="text-sm sm:text-base lg:text-lg font-semibold">
//                       How are you feeling today?{" "}
//                       <span className="text-red-500">*</span>
//                     </label>
//                     <span className="text-xs text-gray-500">Select one</span>
//                   </div>

//                   <div className="flex overflow-x-auto pb-2 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 scrollbar-hide">
//                     {MOODS.map((mood) => {
//                       const Icon = mood.icon;
//                       const isSelected = preferences.mood === mood.id;

//                       return (
//                         <motion.button
//                           key={mood.id}
//                           whileTap={{ scale: 0.98 }}
//                           onClick={() =>
//                             handlePreferenceChange("mood", mood.id)
//                           }
//                           className={`
//                             flex-shrink-0 w-32 sm:w-auto p-3 sm:p-4 rounded-xl border-2 transition-all duration-200
//                             ${
//                               isSelected
//                                 ? "border-orange-500 bg-gradient-to-br " +
//                                   mood.gradient +
//                                   " bg-opacity-10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600 bg-gray-800"
//                                   : "border-gray-200 hover:border-gray-300 bg-white"
//                             }
//                           `}
//                           style={{
//                             background: isSelected ? mood.bgColor : undefined,
//                           }}
//                         >
//                           <div className="flex flex-col items-center text-center">
//                             <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">
//                               {mood.emoji}
//                             </div>
//                             <Icon
//                               size={16}
//                               className="sm:w-5 sm:h-5 mb-1"
//                               style={{ color: mood.color }}
//                             />
//                             <span className="text-xs sm:text-sm font-medium">
//                               {mood.label}
//                             </span>
//                             <span className="text-[10px] sm:text-xs text-gray-500 mt-0.5 hidden sm:block">
//                               {mood.description}
//                             </span>
//                             {mood.popular && (
//                               <span className="text-[8px] sm:text-[10px] px-1.5 py-0.5 bg-orange-500 text-white rounded-full mt-1">
//                                 Popular
//                               </span>
//                             )}
//                           </div>
//                         </motion.button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Occasion Selection */}
//                 <div className="mb-6 sm:mb-8">
//                   <div className="flex items-center justify-between mb-3 sm:mb-4">
//                     <label className="text-sm sm:text-base lg:text-lg font-semibold">
//                       What's the occasion?{" "}
//                       <span className="text-red-500">*</span>
//                     </label>
//                     <span className="text-xs text-gray-500">Select one</span>
//                   </div>

//                   <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
//                     {OCCASIONS.map((occasion) => {
//                       const isSelected = preferences.occasion === occasion.id;

//                       return (
//                         <motion.button
//                           key={occasion.id}
//                           whileTap={{ scale: 0.98 }}
//                           onClick={() =>
//                             handlePreferenceChange("occasion", occasion.id)
//                           }
//                           className={`
//                             p-2 sm:p-3 rounded-xl border-2 transition-all duration-200 text-center
//                             ${
//                               isSelected
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600 bg-gray-800"
//                                   : "border-gray-200 hover:border-gray-300 bg-white"
//                             }
//                           `}
//                         >
//                           <div className="text-xl sm:text-2xl mb-1">
//                             {occasion.emoji}
//                           </div>
//                           <span className="text-xs sm:text-sm font-medium block">
//                             {occasion.label}
//                           </span>
//                           <span className="text-[10px] sm:text-xs text-gray-500 mt-0.5 hidden sm:block">
//                             {occasion.description}
//                           </span>
//                           {occasion.popular && (
//                             <span className="text-[8px] sm:text-[10px] px-1 py-0.5 bg-orange-500 text-white rounded-full mt-1 inline-block">
//                               Popular
//                             </span>
//                           )}
//                         </motion.button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Weather & Festival Row */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
//                   {/* Weather */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Weather in your city
//                     </label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {WEATHER.map((weather) => {
//                         const Icon = weather.icon;
//                         const isSelected = preferences.weather === weather.id;

//                         return (
//                           <button
//                             key={weather.id}
//                             onClick={() =>
//                               handlePreferenceChange("weather", weather.id)
//                             }
//                             className={`
//                               p-2 rounded-lg border-2 transition-all text-center
//                               ${
//                                 isSelected
//                                   ? "border-orange-500 bg-orange-500/10"
//                                   : isDark
//                                     ? "border-gray-700 hover:border-gray-600"
//                                     : "border-gray-200 hover:border-gray-300"
//                               }
//                             `}
//                           >
//                             <Icon
//                               size={16}
//                               className="mx-auto mb-1"
//                               style={{ color: weather.color }}
//                             />
//                             <span className="text-[10px] sm:text-xs block">
//                               {weather.label}
//                             </span>
//                             <span className="text-[8px] text-gray-500">
//                               {weather.temp}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>

//                   {/* Festival */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Upcoming Festival (Optional)
//                     </label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {FESTIVALS.slice(0, 6).map((festival) => (
//                         <button
//                           key={festival.id}
//                           onClick={() =>
//                             handlePreferenceChange("festival", festival.id)
//                           }
//                           className={`
//                             p-2 rounded-lg border-2 transition-all text-center
//                             ${
//                               preferences.festival === festival.id
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600"
//                                   : "border-gray-200 hover:border-gray-300"
//                             }
//                           `}
//                         >
//                           <span className="text-lg block">
//                             {festival.emoji}
//                           </span>
//                           <span className="text-[10px] sm:text-xs block">
//                             {festival.name}
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Budget & Body Type Row */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
//                   {/* Budget */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Your Budget
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {BUDGETS.map((budget) => (
//                         <button
//                           key={budget.id}
//                           onClick={() =>
//                             handlePreferenceChange("budget", budget.id)
//                           }
//                           className={`
//                             p-2 rounded-lg border-2 transition-all text-center
//                             ${
//                               preferences.budget === budget.id
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600"
//                                   : "border-gray-200 hover:border-gray-300"
//                             }
//                           `}
//                         >
//                           <span className="text-lg block">{budget.emoji}</span>
//                           <span className="text-[10px] sm:text-xs font-medium">
//                             {budget.label}
//                           </span>
//                           <span className="text-[8px] text-gray-500">
//                             {budget.range}
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Body Type */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Body Type
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {BODY_TYPES.map((type) => (
//                         <button
//                           key={type.id}
//                           onClick={() =>
//                             handlePreferenceChange("bodyType", type.id)
//                           }
//                           className={`
//                             p-2 rounded-lg border-2 transition-all text-center
//                             ${
//                               preferences.bodyType === type.id
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600"
//                                   : "border-gray-200 hover:border-gray-300"
//                             }
//                           `}
//                         >
//                           <span className="text-lg block">{type.emoji}</span>
//                           <span className="text-[10px] sm:text-xs block">
//                             {type.label}
//                           </span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Gender & City Row */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
//                   {/* Gender */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Gender
//                     </label>
//                     <div className="flex gap-3">
//                       {["male", "female", "unisex"].map((gender) => (
//                         <button
//                           key={gender}
//                           onClick={() =>
//                             handlePreferenceChange("gender", gender)
//                           }
//                           className={`
//                             flex-1 p-2 rounded-lg border-2 transition-all text-center capitalize
//                             ${
//                               preferences.gender === gender
//                                 ? "border-orange-500 bg-orange-500/10"
//                                 : isDark
//                                   ? "border-gray-700 hover:border-gray-600"
//                                   : "border-gray-200 hover:border-gray-300"
//                             }
//                           `}
//                         >
//                           {gender}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* City */}
//                   <div>
//                     <label className="block text-xs sm:text-sm font-medium mb-2">
//                       Your City
//                     </label>
//                     <div className="relative">
//                       <MapPin
//                         size={14}
//                         className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                       />
//                       <input
//                         type="text"
//                         value={preferences.city}
//                         onChange={(e) =>
//                           handlePreferenceChange("city", e.target.value)
//                         }
//                         placeholder="Enter your city"
//                         className={`w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-lg border-2 ${
//                           isDark
//                             ? "bg-gray-700 border-gray-600 text-white"
//                             : "bg-white border-gray-200"
//                         } focus:border-orange-500 focus:outline-none`}
//                       />
//                     </div>
//                   </div>
//                 </div>

//                 {/* Style Tags */}
//                 <div className="mb-6">
//                   <label className="block text-xs sm:text-sm font-medium mb-2">
//                     Style Preferences (Select multiple)
//                   </label>
//                   <div className="flex flex-wrap gap-2">
//                     {STYLES.slice(0, 8).map((style) => (
//                       <button
//                         key={style.id}
//                         onClick={() => handleMultiSelect("style", style.id)}
//                         className={`
//                           px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm border-2 transition-all
//                           ${
//                             preferences.style.includes(style.id)
//                               ? "border-orange-500 bg-orange-500/10 text-orange-500"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600 text-gray-300"
//                                 : "border-gray-200 hover:border-gray-300 text-gray-600"
//                           }
//                         `}
//                       >
//                         {style.emoji} {style.name}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Color Preferences */}
//                 <div className="mb-6">
//                   <label className="block text-xs sm:text-sm font-medium mb-2">
//                     Favorite Colors (Select multiple)
//                   </label>
//                   <div className="flex flex-wrap gap-2">
//                     {COLORS.slice(0, 10).map((color) => (
//                       <button
//                         key={color.id}
//                         onClick={() => handleMultiSelect("colors", color.id)}
//                         className={`
//                           w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 transition-all
//                           ${
//                             preferences.colors.includes(color.id)
//                               ? "border-orange-500 scale-110"
//                               : "border-transparent"
//                           }
//                         `}
//                         style={{ backgroundColor: color.code }}
//                         title={color.name}
//                       />
//                     ))}
//                   </div>
//                 </div>

//                 {/* Additional Options */}
//                 <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-6">
//                   <label className="flex items-center gap-2">
//                     <input
//                       type="checkbox"
//                       checked={preferences.includeAccessories}
//                       onChange={(e) =>
//                         handlePreferenceChange(
//                           "includeAccessories",
//                           e.target.checked,
//                         )
//                       }
//                       className="w-3 h-3 sm:w-4 sm:h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
//                     />
//                     <span className="text-xs sm:text-sm">
//                       Include Accessories
//                     </span>
//                   </label>

//                   <label className="flex items-center gap-2">
//                     <input
//                       type="checkbox"
//                       checked={preferences.includeFootwear}
//                       onChange={(e) =>
//                         handlePreferenceChange(
//                           "includeFootwear",
//                           e.target.checked,
//                         )
//                       }
//                       className="w-3 h-3 sm:w-4 sm:h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
//                     />
//                     <span className="text-xs sm:text-sm">Include Footwear</span>
//                   </label>
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
//                   <button
//                     onClick={generateOutfit}
//                     disabled={
//                       loading || !preferences.mood || !preferences.occasion
//                     }
//                     className="flex-1 py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
//                   >
//                     {loading ? (
//                       <>
//                         <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                         <span>Creating...</span>
//                       </>
//                     ) : (
//                       <>
//                         <Sparkles size={14} className="sm:w-4 sm:h-4" />
//                         <span>Generate AI Outfits</span>
//                       </>
//                     )}
//                   </button>

//                   <button
//                     onClick={resetFilters}
//                     className="py-2.5 sm:py-3 px-4 sm:px-6 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
//                   >
//                     Reset
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {/* Step 2: AI Generated Outfits */}
//           {step === 2 && (
//             <motion.div
//               key="results"
//               variants={animations.fadeIn}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//               ref={resultsRef}
//             >
//               {/* Results Header */}
//               <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
//                 <div>
//                   <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">
//                     Your AI Generated Outfits
//                   </h2>
//                   <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
//                     Based on your {preferences.mood} mood for{" "}
//                     {preferences.occasion} occasion
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-2 sm:gap-3">
//                   <button
//                     onClick={() => setShowFilters(!showFilters)}
//                     className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
//                   >
//                     <Filter size={14} className="sm:w-4 sm:h-4" />
//                     <span className="hidden sm:inline">Filter</span>
//                     {showFilters ? (
//                       <ChevronUp size={14} />
//                     ) : (
//                       <ChevronDown size={14} />
//                     )}
//                   </button>

//                   <button
//                     onClick={() => setStep(1)}
//                     className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
//                   >
//                     <RefreshCw size={14} className="sm:w-4 sm:h-4" />
//                     <span>New Search</span>
//                   </button>
//                 </div>
//               </div>

//               {/* Filter Panel */}
//               <AnimatePresence>
//                 {showFilters && (
//                   <motion.div
//                     initial={{ opacity: 0, height: 0 }}
//                     animate={{ opacity: 1, height: "auto" }}
//                     exit={{ opacity: 0, height: 0 }}
//                     className="overflow-hidden mb-4 sm:mb-6"
//                   >
//                     <div
//                       className={`p-3 sm:p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-gray-100"}`}
//                     >
//                       <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
//                         <select
//                           className={`px-2 py-1.5 text-xs sm:text-sm rounded border ${
//                             isDark
//                               ? "bg-gray-700 border-gray-600 text-white"
//                               : "bg-white border-gray-200"
//                           }`}
//                         >
//                           <option>Sort by: Match</option>
//                           <option>Price: Low to High</option>
//                           <option>Price: High to Low</option>
//                           <option>Popularity</option>
//                         </select>

//                         <select
//                           className={`px-2 py-1.5 text-xs sm:text-sm rounded border ${
//                             isDark
//                               ? "bg-gray-700 border-gray-600 text-white"
//                               : "bg-white border-gray-200"
//                           }`}
//                         >
//                           <option>Budget: All</option>
//                           <option>Under ₹1,000</option>
//                           <option>₹1,000-3,000</option>
//                           <option>₹3,000-7,000</option>
//                           <option>₹7,000+</option>
//                         </select>

//                         <select
//                           className={`px-2 py-1.5 text-xs sm:text-sm rounded border ${
//                             isDark
//                               ? "bg-gray-700 border-gray-600 text-white"
//                               : "bg-white border-gray-200"
//                           }`}
//                         >
//                           <option>Brand: All</option>
//                           <option>H&M</option>
//                           <option>Zara</option>
//                           <option>Manyavar</option>
//                           <option>Bata</option>
//                         </select>

//                         <select
//                           className={`px-2 py-1.5 text-xs sm:text-sm rounded border ${
//                             isDark
//                               ? "bg-gray-700 border-gray-600 text-white"
//                               : "bg-white border-gray-200"
//                           }`}
//                         >
//                           <option>Size: All</option>
//                           <option>S</option>
//                           <option>M</option>
//                           <option>L</option>
//                           <option>XL</option>
//                         </select>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* Outfits Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
//                 {outfits.map((outfit) => (
//                   <motion.div
//                     key={outfit.id}
//                     layout
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.9 }}
//                     whileHover={{ y: -4 }}
//                     className={`rounded-xl sm:rounded-2xl overflow-hidden ${
//                       isDark ? "bg-gray-800" : "bg-white"
//                     } shadow-lg hover:shadow-xl transition-all cursor-pointer`}
//                     onClick={() => {
//                       setSelectedOutfit(outfit);
//                       setStep(3);
//                     }}
//                   >
//                     {/* Outfit Image Collage */}
//                     <div className="relative h-40 sm:h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600">
//                       <div className="absolute inset-0 grid grid-cols-2 gap-0.5">
//                         {outfit.items.slice(0, 4).map((item, idx) => (
//                           <div
//                             key={idx}
//                             className="bg-cover bg-center"
//                             style={{ backgroundImage: `url(${item.image})` }}
//                           />
//                         ))}
//                       </div>

//                       {/* AI Badge */}
//                       <div className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1">
//                         <Sparkles size={10} />
//                         <span>AI {outfit.matchScore}% Match</span>
//                       </div>

//                       {/* Trending Badge */}
//                       {outfit.trending && (
//                         <div className="absolute top-2 right-2 bg-purple-500 text-white px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1">
//                           <TrendingUp size={10} />
//                           <span>Trending</span>
//                         </div>
//                       )}

//                       {/* Save Button */}
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           saveOutfit(outfit);
//                         }}
//                         className="absolute bottom-2 right-2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/90 dark:bg-gray-800/90 flex items-center justify-center hover:scale-110 transition-transform"
//                       >
//                         <Heart
//                           size={14}
//                           className={
//                             savedOutfits.includes(outfit.id)
//                               ? "fill-red-500 text-red-500"
//                               : ""
//                           }
//                         />
//                       </button>
//                     </div>

//                     {/* Outfit Details */}
//                     <div className="p-3 sm:p-4">
//                       <div className="flex items-start justify-between mb-2">
//                         <div>
//                           <h3 className="text-sm sm:text-base font-semibold">
//                             {outfit.name}
//                           </h3>
//                           <p className="text-xs text-gray-500">
//                             {outfit.items.length} items •{" "}
//                             {outfit.items[0].brand} + more
//                           </p>
//                         </div>
//                         <div className="text-right">
//                           <p className="text-sm sm:text-base font-bold text-orange-500">
//                             ₹{outfit.totalPrice.toLocaleString()}
//                           </p>
//                           {outfit.savings > 0 && (
//                             <p className="text-[10px] text-green-500">
//                               Save ₹{outfit.savings.toLocaleString()}
//                             </p>
//                           )}
//                         </div>
//                       </div>

//                       {/* Mood & Occasion Tags */}
//                       <div className="flex flex-wrap gap-1 mb-2">
//                         <span className="text-[10px] px-1.5 py-0.5 bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded">
//                           {getMoodEmoji(outfit.mood)} {outfit.mood}
//                         </span>
//                         <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded">
//                           {getOccasionEmoji(outfit.occasion)} {outfit.occasion}
//                         </span>
//                         <span className="text-[10px] px-1.5 py-0.5 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded">
//                           {getWeatherEmoji(outfit.weather)} {outfit.weather}
//                         </span>
//                       </div>

//                       {/* Ratings & Actions */}
//                       <div className="flex items-center justify-between text-xs text-gray-500">
//                         <div className="flex items-center gap-2">
//                           <div className="flex items-center gap-0.5">
//                             <Star
//                               size={10}
//                               className="fill-yellow-400 text-yellow-400"
//                             />
//                             <span>{outfit.items[0].rating}</span>
//                           </div>
//                           <span>•</span>
//                           <div className="flex items-center gap-1">
//                             <Heart size={10} />
//                             <span>{outfit.likes}</span>
//                           </div>
//                         </div>
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             shareOutfit(outfit);
//                           }}
//                           className="hover:text-orange-500"
//                         >
//                           <Share2 size={12} />
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           )}

//           {/* Step 3: Outfit Details */}
//           {step === 3 && selectedOutfit && (
//             <motion.div
//               key="details"
//               variants={animations.scaleIn}
//               initial="hidden"
//               animate="visible"
//               exit="exit"
//             >
//               {/* Back Button */}
//               <button
//                 onClick={() => setStep(2)}
//                 className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-orange-500 mb-4 sm:mb-6 transition-colors"
//               >
//                 <ArrowLeft size={14} className="sm:w-4 sm:h-4" />
//                 Back to all outfits
//               </button>

//               <div
//                 className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 {/* Header */}
//                 <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-6 sm:mb-8">
//                   <div>
//                     <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
//                       {selectedOutfit.name}
//                     </h2>
//                     <p className="text-xs sm:text-sm text-gray-500 mt-1">
//                       Complete outfit curated by AI •{" "}
//                       {selectedOutfit.items.length} items
//                     </p>
//                   </div>

//                   <div className="flex items-center gap-2 sm:gap-3">
//                     <button
//                       onClick={() => saveOutfit(selectedOutfit)}
//                       className="p-2 sm:p-2.5 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                     >
//                       <Heart
//                         size={16}
//                         className={
//                           savedOutfits.includes(selectedOutfit.id)
//                             ? "fill-red-500 text-red-500"
//                             : ""
//                         }
//                       />
//                     </button>
//                     <button
//                       onClick={() => shareOutfit(selectedOutfit)}
//                       className="p-2 sm:p-2.5 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                     >
//                       <Share2 size={16} />
//                     </button>
//                   </div>
//                 </div>

//                 {/* Items Grid */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
//                   {selectedOutfit.items.map((item) => (
//                     <div
//                       key={item.id}
//                       className={`p-3 sm:p-4 rounded-xl border-2 ${
//                         isDark ? "border-gray-700" : "border-gray-200"
//                       } hover:border-orange-500 transition-all`}
//                     >
//                       <div
//                         className="h-24 sm:h-32 bg-cover bg-center rounded-lg mb-2 sm:mb-3"
//                         style={{ backgroundImage: `url(${item.image})` }}
//                       />

//                       <div className="mb-2">
//                         <h4 className="text-xs sm:text-sm font-semibold">
//                           {item.name}
//                         </h4>
//                         <p className="text-[10px] sm:text-xs text-gray-500">
//                           {item.brand}
//                         </p>
//                       </div>

//                       <div className="flex items-center justify-between mb-2">
//                         <div>
//                           <span className="text-sm sm:text-base font-bold">
//                             ₹{item.price}
//                           </span>
//                           {item.originalPrice > item.price && (
//                             <>
//                               <span className="text-[10px] sm:text-xs text-gray-400 line-through ml-1">
//                                 ₹{item.originalPrice}
//                               </span>
//                               <span className="text-[10px] text-green-500 ml-1">
//                                 {item.discount}% off
//                               </span>
//                             </>
//                           )}
//                         </div>
//                         <div className="flex items-center gap-0.5">
//                           <Star
//                             size={10}
//                             className="fill-yellow-400 text-yellow-400"
//                           />
//                           <span className="text-[10px]">{item.rating}</span>
//                         </div>
//                       </div>

//                       {/* Size Selector */}
//                       <select
//                         className={`w-full p-1 text-[10px] sm:text-xs rounded border ${
//                           isDark
//                             ? "bg-gray-700 border-gray-600"
//                             : "bg-gray-50 border-gray-200"
//                         }`}
//                       >
//                         {item.sizes.map((size) => (
//                           <option key={size}>{size}</option>
//                         ))}
//                       </select>

//                       <button className="w-full mt-2 py-1.5 text-[10px] sm:text-xs bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors">
//                         Add to Cart
//                       </button>
//                     </div>
//                   ))}
//                 </div>

//                 {/* Price Summary */}
//                 <div
//                   className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-700" : "bg-gray-100"} mb-6`}
//                 >
//                   <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//                     <div>
//                       <p className="text-xs sm:text-sm text-gray-500 mb-1">
//                         Total Price
//                       </p>
//                       <p className="text-xl sm:text-2xl lg:text-3xl font-bold">
//                         ₹{selectedOutfit.totalPrice.toLocaleString()}
//                       </p>
//                       {selectedOutfit.savings > 0 && (
//                         <p className="text-xs sm:text-sm text-green-500 mt-1">
//                           You save ₹{selectedOutfit.savings.toLocaleString()}{" "}
//                           (Smart Bundle)
//                         </p>
//                       )}
//                     </div>

//                     <div className="flex gap-3 w-full sm:w-auto">
//                       <button className="flex-1 sm:flex-none py-2 sm:py-3 px-4 sm:px-8 border-2 border-orange-500 text-orange-500 rounded-lg text-xs sm:text-sm font-medium hover:bg-orange-500 hover:text-white transition-all">
//                         Try On
//                       </button>
//                       <button className="flex-1 sm:flex-none py-2 sm:py-3 px-4 sm:px-8 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all">
//                         Buy Complete Look
//                       </button>
//                     </div>
//                   </div>
//                 </div>

//                 {/* AI Confidence */}
//                 <div
//                   className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-700" : "bg-blue-50"} flex items-start gap-3`}
//                 >
//                   <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
//                     <Sparkles size={12} className="sm:w-4 sm:h-4 text-white" />
//                   </div>
//                   <div>
//                     <p className="text-xs sm:text-sm font-medium mb-1">
//                       Why AI chose this for you
//                     </p>
//                     <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">
//                       This {selectedOutfit.name} matches your {preferences.mood}{" "}
//                       mood perfectly. The {selectedOutfit.items[0].name} pairs
//                       well with {selectedOutfit.items[1].name} for a{" "}
//                       {selectedOutfit.occasion} occasion.
//                       {selectedOutfit.savings > 0 &&
//                         ` Save ₹${selectedOutfit.savings} with this complete look.`}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default AIOutfitBuilder;

// src/pages/ai-stylist/AIOutfitBuilder.jsx
import React, { useState, useEffect, useCallback, useMemo } from "react";
import * as LucideIcons from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// ✅ Core Components
import MoodSelector from "./components/core/MoodSelector";
import OccasionSelector from "./components/core/OccasionSelector";
import BudgetSlider from "./components/core/BudgetSlider";
import BodyTypeSelector from "./components/core/BodyTypeSelector";
import StylePreferenceGrid from "./components/core/StylePreferenceGrid";

// ✅ Outfit Components
import OutfitDisplay from "./components/outfit/OutfitDisplay";
import OutfitGrid from "./components/outfit/OutfitGrid";
import OutfitPriceBreakdown from "./components/outfit/OutfitPriceBreakdown";
import SizeRecommendation from "./components/outfit/SizeRecommendation";

// ✅ AI Components
import AIThinkingAnimation from "./components/ai/AIThinkingAnimation";
import AISuggestions from "./components/ai/AISuggestions";
import AIRecommendationBadge from "./components/ai/AIRecommendationBadge";
import ConfidenceScore from "./components/ai/ConfidenceScore";
import StyleExplanation from "./components/ai/StyleExplanation";

// ✅ Common Components
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import SectionHeader from "./components/common/SectionHeader";
import FilterBar from "./components/common/FilterBar";
import SortDropdown from "./components/common/SortDropdown";
import Pagination from "./components/common/Pagination";
import EmptyState from "./components/common/EmptyState";
import ErrorFallback from "./components/common/ErrorFallback";
import LoadingSkeleton from "./components/common/LoadingSkeleton";
import BackButton from "./components/common/BackButton";
import ProgressIndicator from "./components/common/ProgressIndicator";
import Modal from "../../components/common/Modal";

// ✅ Hooks
import useAIOutfit from "./hooks/useAIOutfit";
import useWardrobe from "./hooks/useWardrobe";
import useAICredits from "./hooks/useAICredits";
import useOutfitSharing from "./hooks/useOutfitSharing";

// ✅ Data Files
import { moods } from "./data/moods";
import { occasions } from "./data/occasions";
import { weatherConditions } from "./data/weather"; // Ensure this file exports an array with id, icon, color, name, tempRange
import { budgets } from "./data/budgets";
import { styles } from "./data/styles";
import { colors } from "./data/colors";

// ✅ Animation variants
const animations = {
  fadeIn: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
  },
  stagger: {
    visible: { transition: { staggerChildren: 0.05 } },
  },
};

// ✅ Helper: Get current festival
const getCurrentFestival = () => {
  const month = new Date().getMonth();
  const festivalMap = {
    0: "pongal",
    1: null,
    2: "holi",
    3: "eid",
    4: null,
    5: null,
    6: null,
    7: "raksha",
    8: "ganesh",
    9: "navratri",
    10: "diwali",
    11: "christmas",
  };
  return festivalMap[month] || null;
};

// ✅ Complete sample outfits with ALL required properties (including items)
const SAMPLE_OUTFITS = [
  {
    id: 1,
    name: "Summer Breeze",
    style: "casual",
    mood: "relaxed",
    occasion: "casual",
    weather: "sunny",
    totalPrice: 3196,
    originalTotal: 4896,
    savings: 1700,
    matchScore: 98,
    aiConfidence: 95,
    items: [
      {
        id: 101,
        name: "Linen Shirt",
        brand: "H&M",
        price: 1299,
        originalPrice: 1799,
        image:
          "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        sizes: ["S", "M", "L", "XL"],
        color: "white",
      },
      {
        id: 102,
        name: "Chino Shorts",
        brand: "Zara",
        price: 1099,
        originalPrice: 1499,
        image:
          "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
        sizes: ["30", "32", "34"],
        color: "beige",
      },
      {
        id: 103,
        name: "Canvas Sneakers",
        brand: "Bata",
        price: 799,
        originalPrice: 1299,
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        sizes: ["7", "8", "9", "10"],
        color: "white",
      },
    ],
    rating: 4.5,
    likes: 234,
    saved: false,
  },
  {
    id: 2,
    name: "Office Ready",
    style: "formal",
    mood: "professional",
    occasion: "office",
    weather: "cloudy",
    totalPrice: 8896,
    originalTotal: 14296,
    savings: 5400,
    matchScore: 95,
    aiConfidence: 92,
    items: [
      {
        id: 201,
        name: "Formal Shirt",
        brand: "Arrow",
        price: 1499,
        originalPrice: 2499,
        image:
          "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        sizes: ["S", "M", "L", "XL", "XXL"],
        color: "white",
      },
      {
        id: 202,
        name: "Slim Trousers",
        brand: "Louis Philippe",
        price: 1899,
        originalPrice: 2799,
        image:
          "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
        sizes: ["30", "32", "34", "36"],
        color: "navy",
      },
      {
        id: 203,
        name: "Leather Shoes",
        brand: "Red Tape",
        price: 2499,
        originalPrice: 3999,
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        sizes: ["7", "8", "9", "10"],
        color: "brown",
      },
      {
        id: 204,
        name: "Analog Watch",
        brand: "Titan",
        price: 2999,
        originalPrice: 4999,
        image:
          "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
        sizes: [],
        color: "silver",
      },
    ],
    rating: 4.7,
    likes: 456,
    saved: false,
  },
  {
    id: 3,
    name: "Festival Glow",
    style: "ethnic",
    mood: "confident",
    occasion: "festival",
    weather: "hot",
    totalPrice: 3497,
    originalTotal: 6297,
    savings: 2800,
    matchScore: 96,
    aiConfidence: 94,
    items: [
      {
        id: 301,
        name: "Kurta Pajama",
        brand: "Manyavar",
        price: 1999,
        originalPrice: 3499,
        image:
          "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        sizes: ["S", "M", "L", "XL"],
        color: "maroon",
      },
      {
        id: 302,
        name: "Mojari",
        brand: "Khadi",
        price: 899,
        originalPrice: 1499,
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        sizes: ["7", "8", "9", "10"],
        color: "brown",
      },
      {
        id: 303,
        name: "Necklace Set",
        brand: "Tribal",
        price: 599,
        originalPrice: 1299,
        image:
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
        sizes: [],
        color: "gold",
      },
    ],
    rating: 4.8,
    likes: 567,
    saved: false,
  },
  {
    id: 4,
    name: "Date Night",
    style: "modern",
    mood: "romantic",
    occasion: "date",
    weather: "cool",
    totalPrice: 4697,
    originalTotal: 7897,
    savings: 3200,
    matchScore: 97,
    aiConfidence: 96,
    items: [
      {
        id: 401,
        name: "Floral Dress",
        brand: "Zara",
        price: 2499,
        originalPrice: 3999,
        image:
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
        sizes: ["XS", "S", "M", "L"],
        color: "pink",
      },
      {
        id: 402,
        name: "Heeled Sandals",
        brand: "Bata",
        price: 1299,
        originalPrice: 2299,
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        sizes: ["5", "6", "7", "8"],
        color: "nude",
      },
      {
        id: 403,
        name: "Clutch Purse",
        brand: "Lavie",
        price: 899,
        originalPrice: 1599,
        image:
          "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
        sizes: [],
        color: "black",
      },
    ],
    rating: 4.6,
    likes: 345,
    saved: false,
  },
  {
    id: 5,
    name: "Weekend Casual",
    style: "casual",
    mood: "relaxed",
    occasion: "weekend",
    weather: "sunny",
    totalPrice: 2599,
    originalTotal: 3999,
    savings: 1400,
    matchScore: 94,
    aiConfidence: 91,
    items: [
      {
        id: 501,
        name: "T-Shirt",
        brand: "H&M",
        price: 599,
        originalPrice: 999,
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        sizes: ["S", "M", "L", "XL"],
        color: "grey",
      },
      {
        id: 502,
        name: "Jeans",
        brand: "Levi's",
        price: 1499,
        originalPrice: 1999,
        image:
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
        sizes: ["30", "32", "34", "36"],
        color: "blue",
      },
      {
        id: 503,
        name: "Sneakers",
        brand: "Bata",
        price: 599,
        originalPrice: 999,
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        sizes: ["7", "8", "9", "10"],
        color: "white",
      },
    ],
    rating: 4.4,
    likes: 189,
    saved: false,
  },
  {
    id: 6,
    name: "Party Ready",
    style: "party",
    mood: "energetic",
    occasion: "party",
    weather: "cool",
    totalPrice: 5299,
    originalTotal: 8499,
    savings: 3200,
    matchScore: 93,
    aiConfidence: 90,
    items: [
      {
        id: 601,
        name: "Party Shirt",
        brand: "Zara",
        price: 1499,
        originalPrice: 2499,
        image:
          "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        sizes: ["S", "M", "L", "XL"],
        color: "black",
      },
      {
        id: 602,
        name: "Slim Jeans",
        brand: "Levi's",
        price: 1799,
        originalPrice: 2499,
        image:
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
        sizes: ["30", "32", "34"],
        color: "black",
      },
      {
        id: 603,
        name: "Leather Shoes",
        brand: "Red Tape",
        price: 1999,
        originalPrice: 2999,
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        sizes: ["7", "8", "9", "10"],
        color: "black",
      },
    ],
    rating: 4.5,
    likes: 278,
    saved: false,
  },
];

const AIOutfitBuilder = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // ✅ Hooks (with safe fallbacks)
  const aiOutfit = useAIOutfit() || {};
  const {
    outfits: contextOutfits = [],
    savedOutfits = [],
    preferences = {},
    generateOutfit: generateOutfitAPI,
    saveOutfit: saveOutfitAPI,
    likeOutfit: likeOutfitAPI,
    updatePreferences,
    loading: outfitLoading = false,
    error: outfitError,
  } = aiOutfit;

  const wardrobe = useWardrobe() || {};
  const {
    items: wardrobeItems = [],
    stats: wardrobeStats = {},
    loading: wardrobeLoading = false,
  } = wardrobe;

  const creditsHook = useAICredits() || {};
  const {
    credits = 10,
    useCredits,
    hasEnoughCredits,
    packages = [],
    plans = [],
    loading: creditsLoading = false,
  } = creditsHook;

  const sharing = useOutfitSharing() || {};
  const { shareOutfit, downloadImage } = sharing;

  // ✅ Local State
  const [step, setStep] = useState(1);
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [selectedMood, setSelectedMood] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("");
  const [selectedWeather, setSelectedWeather] = useState("");
  const [selectedFestival, setSelectedFestival] =
    useState(getCurrentFestival());
  const [selectedBudget, setSelectedBudget] = useState("");
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState("grid");
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  const [aiMessages, setAiMessages] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [savedOutfitIds, setSavedOutfitIds] = useState([]);
  const [likedOutfitIds, setLikedOutfitIds] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [showCartModal, setShowCartModal] = useState(false);
  const [generatedOutfits, setGeneratedOutfits] = useState([]);

  // ✅ AI Thinking Messages
  const thinkingMessages = [
    "🧠 Analyzing your mood...",
    "🎨 Matching colors to your style...",
    "🌡️ Checking weather compatibility...",
    "📅 Considering occasion requirements...",
    "💰 Optimizing for your budget...",
    "✨ Creating stunning combinations...",
  ];

  // ✅ Simulate AI Thinking
  useEffect(() => {
    if (aiThinking) {
      const interval = setInterval(() => {
        setAiMessages((prev) => {
          const newMsg =
            thinkingMessages[
              Math.floor(Math.random() * thinkingMessages.length)
            ];
          return prev.includes(newMsg) ? prev : [...prev, newMsg];
        });
      }, 1500);
      return () => clearInterval(interval);
    } else {
      setAiMessages([]);
    }
  }, [aiThinking]);

  // ✅ Handle Generate Outfits
  const handleGenerateOutfits = useCallback(async () => {
    if (!selectedMood || !selectedOccasion) {
      setError("Please select at least mood and occasion");
      setTimeout(() => setError(""), 3000);
      return;
    }

    if (hasEnoughCredits && !hasEnoughCredits(1)) {
      setShowPremiumModal(true);
      return;
    }

    setAiThinking(true);
    setError("");

    try {
      if (generateOutfitAPI) {
        const result = await generateOutfitAPI({
          mood: selectedMood,
          occasion: selectedOccasion,
          weather: selectedWeather,
          festival: selectedFestival,
          budget: selectedBudget,
          style: selectedStyle,
          colors: selectedColors,
        });

        let outfitsToUse = [];
        if (result?.success && Array.isArray(result.outfits)) {
          outfitsToUse = result.outfits;
        } else if (Array.isArray(result)) {
          outfitsToUse = result;
        } else if (result?.data && Array.isArray(result.data)) {
          outfitsToUse = result.data;
        }

        if (outfitsToUse.length > 0) {
          if (useCredits) {
            // If useCredits is async, await; else just call
            await Promise.resolve(
              useCredits(1, `Generated: ${selectedMood} + ${selectedOccasion}`),
            );
          }
          setGeneratedOutfits(outfitsToUse);
          setStep(2);
          setSuccess(`✨ AI generated ${outfitsToUse.length} perfect outfits!`);
          setTimeout(() => setSuccess(""), 4000);
          return;
        }
      }

      // Fallback to sample data
      const fallbackOutfits = SAMPLE_OUTFITS.map((outfit) => ({
        ...outfit,
        id: Date.now() + outfit.id,
        matchScore: Math.floor(Math.random() * 15) + 85,
        aiConfidence: Math.floor(Math.random() * 10) + 90,
      }));

      setGeneratedOutfits(fallbackOutfits);
      setStep(2);
      setSuccess(`✨ Generated ${fallbackOutfits.length} outfits for you!`);
      setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      console.error("Generation error:", err);
      setGeneratedOutfits(SAMPLE_OUTFITS);
      setStep(2);
      setError("Using sample outfits. Please try again later.");
      setTimeout(() => setError(""), 4000);
    } finally {
      setAiThinking(false);
    }
  }, [
    selectedMood,
    selectedOccasion,
    selectedWeather,
    selectedFestival,
    selectedBudget,
    selectedStyle,
    selectedColors,
    generateOutfitAPI,
    useCredits,
    hasEnoughCredits,
  ]);

  // ✅ Handle Save Outfit
  const handleSaveOutfit = useCallback(
    async (outfit) => {
      if (!user) {
        setError("Please login to save outfits");
        setTimeout(() => setError(""), 3000);
        return;
      }

      const outfitId = typeof outfit === "object" ? outfit.id : outfit;
      const isAlreadySaved = savedOutfitIds.includes(outfitId);

      if (isAlreadySaved) {
        setSavedOutfitIds((prev) => prev.filter((id) => id !== outfitId));
        setSuccess("❌ Removed from saved");
      } else {
        setSavedOutfitIds((prev) => [...prev, outfitId]);
        if (saveOutfitAPI) {
          await saveOutfitAPI(
            typeof outfit === "object" ? outfit : { id: outfit },
          );
        }
        setSuccess("✅ Outfit saved!");
      }
      setTimeout(() => setSuccess(""), 2000);
    },
    [user, savedOutfitIds, saveOutfitAPI],
  );

  // ✅ Handle Like Outfit
  const handleLikeOutfit = useCallback(
    (outfit) => {
      const outfitId = typeof outfit === "object" ? outfit.id : outfit;
      setLikedOutfitIds((prev) => {
        if (prev.includes(outfitId)) {
          if (likeOutfitAPI) likeOutfitAPI(outfitId, false);
          return prev.filter((id) => id !== outfitId);
        } else {
          if (likeOutfitAPI) likeOutfitAPI(outfitId, true);
          return [...prev, outfitId];
        }
      });
      setSuccess(
        likedOutfitIds.includes(outfitId) ? "👎 Unliked" : "👍 Liked!",
      );
      setTimeout(() => setSuccess(""), 1500);
    },
    [likedOutfitIds, likeOutfitAPI],
  );

  // ✅ Handle Share Outfit
  const handleShareOutfit = useCallback(
    (outfit) => {
      if (shareOutfit) {
        shareOutfit(outfit);
      } else if (navigator.share) {
        navigator
          .share({
            title: `StyleSphere AI - ${outfit.name}`,
            text: `Check out this ${outfit.name} outfit!`,
            url: window.location.href,
          })
          .catch(() => {});
      } else {
        navigator.clipboard.writeText(window.location.href);
        setSuccess("🔗 Link copied!");
        setTimeout(() => setSuccess(""), 2000);
      }
    },
    [shareOutfit],
  );

  // ✅ Handle Add to Cart
  const handleAddToCart = useCallback((item) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      if (exists) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setSuccess("✅ Added to cart!");
    setTimeout(() => setSuccess(""), 2000);
  }, []);

  // ✅ Handle Remove from Cart
  const handleRemoveFromCart = useCallback((itemId) => {
    setCartItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  // ✅ Handle Update Cart Quantity
  const handleUpdateCartQuantity = useCallback(
    (itemId, newQuantity) => {
      if (newQuantity < 1) {
        handleRemoveFromCart(itemId);
        return;
      }
      setCartItems((prev) =>
        prev.map((i) =>
          i.id === itemId ? { ...i, quantity: newQuantity } : i,
        ),
      );
    },
    [handleRemoveFromCart],
  );

  // ✅ Handle Checkout
  const handleCheckout = useCallback(() => {
    if (cartItems.length === 0) {
      setError("Your cart is empty");
      setTimeout(() => setError(""), 2000);
      return;
    }
    setSuccess("🎉 Proceeding to checkout...");
    setTimeout(() => {
      setCartItems([]);
      setShowCartModal(false);
      setSuccess("");
    }, 2000);
  }, [cartItems]);

  // ✅ Handle Try On
  const handleTryOn = useCallback(
    (outfit) => {
      if (hasEnoughCredits && !hasEnoughCredits(2)) {
        setShowPremiumModal(true);
        return;
      }
      setSuccess("🪄 Opening Virtual Try-On...");
      setTimeout(() => setSuccess(""), 1500);
    },
    [hasEnoughCredits],
  );

  // ✅ Handle Suggestion Click
  const handleSuggestionClick = useCallback((suggestion) => {
    setSuccess(`💡 Applying: ${suggestion.title}`);
    setTimeout(() => setSuccess(""), 2000);
  }, []);

  // ✅ Handle Suggestion Dismiss
  const handleSuggestionDismiss = useCallback((id) => {
    setSuccess("👋 Suggestion dismissed");
    setTimeout(() => setSuccess(""), 1500);
  }, []);

  // ✅ Handle Size Selection
  const handleSizeSelect = useCallback((size) => {
    setSuccess(`📏 Size ${size} selected`);
    setTimeout(() => setSuccess(""), 1500);
  }, []);

  // ✅ Filter & Sort Outfits
  const filteredOutfits = useMemo(() => {
    let result = generatedOutfits.length > 0 ? [...generatedOutfits] : [];

    if (selectedBudget) {
      const budget = budgets.find((b) => b.id === selectedBudget);
      if (budget?.max) {
        result = result.filter((o) => o.totalPrice <= budget.max);
      }
    }

    if (selectedStyle.length > 0) {
      result = result.filter((o) => o.style && selectedStyle.includes(o.style));
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return (a.totalPrice || 0) - (b.totalPrice || 0);
        case "price-high":
          return (b.totalPrice || 0) - (a.totalPrice || 0);
        case "rating":
          return (b.rating || 0) - (a.rating || 0);
        case "saved":
          return (
            (savedOutfitIds.includes(b.id) ? 1 : 0) -
            (savedOutfitIds.includes(a.id) ? 1 : 0)
          );
        default:
          return (b.matchScore || 0) - (a.matchScore || 0);
      }
    });

    return result;
  }, [generatedOutfits, selectedBudget, selectedStyle, sortBy, savedOutfitIds]);

  // ✅ Reset All Filters
  const handleReset = useCallback(() => {
    setSelectedMood("");
    setSelectedOccasion("");
    setSelectedWeather("");
    setSelectedFestival(getCurrentFestival());
    setSelectedBudget("");
    setSelectedStyle([]);
    setSelectedColors([]);
    setSortBy("popular");
    setViewMode("grid");
    setGeneratedOutfits([]);
  }, []);

  // ✅ Calculate Cart Total
  const cartTotal = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
      0,
    );
  }, [cartItems]);

  // ✅ Toast Auto-Dismiss
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // ✅ Render Loading State
  if (outfitLoading || wardrobeLoading || creditsLoading) {
    return (
      <div
        className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
      >
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <LoadingSkeleton type="grid" count={6} columns={3} />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
        {/* ✅ Header Section */}
        <SectionHeader
          title="Your Personal AI Stylist"
          subtitle="Tell us your mood, occasion, and budget. Our AI creates complete outfits that match your style perfectly."
          variant="featured"
          align="center"
          badge={{ text: "AI-POWERED STYLIST", icon: LucideIcons.Sparkles }}
          gradient="from-orange-500 to-pink-500"
          className="mb-6 sm:mb-8 lg:mb-12"
        />

        {/* ✅ Festival Banner */}
        {selectedFestival && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-4 sm:mb-6 inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full border border-orange-500/20"
          >
            <LucideIcons.Flower2 className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
            <span className="text-xs sm:text-sm font-medium">
              {occasions.find((o) => o.id === selectedFestival)?.label ||
                "Festival"}{" "}
              is coming! Get festive outfit ideas 🎉
            </span>
          </motion.div>
        )}

        {/* ✅ Progress Steps */}
        <ProgressIndicator
          steps={[
            { label: "Your Style", description: "Select preferences" },
            { label: "AI Outfits", description: "View recommendations" },
            { label: "Perfect Match", description: "Save & share" },
          ]}
          currentStep={step}
          onStepClick={setStep}
          className="mb-6 sm:mb-8"
        />

        {/* ✅ Toast Messages */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 z-50 max-w-sm"
            >
              <div className="bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
                <LucideIcons.CheckCircle size={16} className="text-green-500" />
                <span className="text-xs sm:text-sm text-green-700 dark:text-green-300">
                  {success}
                </span>
              </div>
            </motion.div>
          )}
          {(error || outfitError) && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 z-50 max-w-sm"
            >
              <ErrorFallback
                error={error || outfitError}
                resetError={() => setError("")}
                variant="default"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ✅ AI Thinking Animation */}
        <AnimatePresence>
          {aiThinking && (
            <AIThinkingAnimation
              messages={aiMessages}
              className="mb-6 sm:mb-8 p-4 sm:p-6 bg-gradient-to-r from-orange-500/5 to-pink-500/5 rounded-xl border border-orange-500/20"
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {/* ✅ STEP 1: Style Preferences */}
          {step === 1 && (
            <motion.div
              key="preferences"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-4xl mx-auto"
            >
              <div
                className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                {/* Mood Selection */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <label className="text-sm sm:text-base lg:text-lg font-semibold">
                      How are you feeling today?{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <span className="text-xs text-gray-500">Select one</span>
                  </div>
                  <MoodSelector
                    selectedMood={selectedMood}
                    onMoodSelect={setSelectedMood}
                    multiple={false}
                  />
                </div>

                {/* Occasion Selection */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <label className="text-sm sm:text-base lg:text-lg font-semibold">
                      What's the occasion?{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <span className="text-xs text-gray-500">Select one</span>
                  </div>
                  <OccasionSelector
                    selectedOccasion={selectedOccasion}
                    onOccasionSelect={setSelectedOccasion}
                    multiple={false}
                  />
                </div>

                {/* Weather & Festival Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium mb-2">
                      Weather in your city
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {weatherConditions?.slice(0, 6).map((weather) => {
                        const Icon =
                          LucideIcons[weather.icon] || LucideIcons.Sun;
                        return (
                          <button
                            key={weather.id}
                            onClick={() => setSelectedWeather(weather.id)}
                            className={`p-2 rounded-lg border-2 transition-all text-center ${
                              selectedWeather === weather.id
                                ? "border-orange-500 bg-orange-500/10"
                                : isDark
                                  ? "border-gray-700 hover:border-gray-600"
                                  : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <Icon
                              size={16}
                              className="mx-auto mb-1"
                              style={{ color: weather.color }}
                            />
                            <span className="text-[10px] sm:text-xs block">
                              {weather.name}
                            </span>
                            <span className="text-[8px] text-gray-500">
                              {weather.tempRange}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium mb-2">
                      Upcoming Festival (Optional)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {occasions.slice(0, 6).map((festival) => (
                        <button
                          key={festival.id}
                          onClick={() => setSelectedFestival(festival.id)}
                          className={`p-2 rounded-lg border-2 transition-all text-center ${
                            selectedFestival === festival.id
                              ? "border-orange-500 bg-orange-500/10"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <span className="text-lg block">
                            {festival.emoji || "🎉"}
                          </span>
                          <span className="text-[10px] sm:text-xs block">
                            {festival.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Budget & Body Type Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium mb-2">
                      Your Budget
                    </label>
                    <BudgetSlider
                      value={budgets.find((b) => b.id === selectedBudget)?.max}
                      onChange={(val) => {
                        const budget = budgets.find(
                          (b) => b.max === val || b.min === val,
                        );
                        if (budget) setSelectedBudget(budget.id);
                      }}
                      showPresets={true}
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium mb-2">
                      Body Type
                    </label>
                    <BodyTypeSelector
                      selectedBodyType={preferences.bodyType}
                      onBodyTypeSelect={(val) =>
                        updatePreferences?.({ bodyType: val })
                      }
                      showDetails={false}
                      size="sm"
                    />
                  </div>
                </div>

                {/* Style Tags */}
                <div className="mb-6">
                  <label className="block text-xs sm:text-sm font-medium mb-2">
                    Style Preferences (Select multiple)
                  </label>
                  <StylePreferenceGrid
                    selectedStyles={selectedStyle}
                    onStyleSelect={setSelectedStyle}
                    multiple={true}
                    maxSelections={3}
                    size="sm"
                  />
                </div>

                {/* Color Preferences */}
                <div className="mb-6">
                  <label className="block text-xs sm:text-sm font-medium mb-2">
                    Favorite Colors (Select multiple)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {colors.slice(0, 10).map((color) => (
                      <button
                        key={color.id}
                        onClick={() => {
                          if (selectedColors.includes(color.id))
                            setSelectedColors(
                              selectedColors.filter((c) => c !== color.id),
                            );
                          else setSelectedColors([...selectedColors, color.id]);
                        }}
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 transition-all ${
                          selectedColors.includes(color.id)
                            ? "border-orange-500 scale-110"
                            : "border-transparent"
                        }`}
                        style={{ backgroundColor: color.code }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button
                    onClick={handleGenerateOutfits}
                    disabled={
                      outfitLoading || !selectedMood || !selectedOccasion
                    }
                    className="flex-1 py-2.5 sm:py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {outfitLoading ? (
                      <>
                        <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Creating...</span>
                      </>
                    ) : (
                      <>
                        <LucideIcons.Sparkles
                          size={14}
                          className="sm:w-4 sm:h-4"
                        />
                        <span>Generate AI Outfits</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleReset}
                    className="py-2.5 sm:py-3 px-4 sm:px-6 border-2 border-gray-200 dark:border-gray-700 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ✅ STEP 2: AI Generated Outfits */}
          {step === 2 && (
            <motion.div
              key="results"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Results Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div>
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">
                    Your AI Generated Outfits
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Based on your{" "}
                    {moods.find((m) => m.id === selectedMood)?.label} mood for{" "}
                    {occasions.find((o) => o.id === selectedOccasion)?.label}{" "}
                    occasion
                  </p>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-xs sm:text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                  >
                    <LucideIcons.Filter size={14} className="sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Filter</span>
                    {showFilters ? (
                      <LucideIcons.ChevronUp size={14} />
                    ) : (
                      <LucideIcons.ChevronDown size={14} />
                    )}
                  </button>
                  <button
                    onClick={() => setStep(1)}
                    className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
                  >
                    <LucideIcons.RefreshCw
                      size={14}
                      className="sm:w-4 sm:h-4"
                    />
                    <span className="hidden sm:inline">New Search</span>
                  </button>
                </div>
              </div>

              {/* Filter Panel */}
              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mb-4 sm:mb-6"
                  >
                    <FilterBar
                      filters={[
                        {
                          id: "budget",
                          label: "Budget",
                          type: "radio",
                          options: budgets.map((b) => ({
                            id: b.id,
                            label: b.label,
                            count: filteredOutfits.filter(
                              (o) => (o.totalPrice || 0) <= (b.max || Infinity),
                            ).length,
                          })),
                        },
                        {
                          id: "style",
                          label: "Style",
                          type: "checkbox",
                          options: styles
                            .slice(0, 6)
                            .map((s) => ({ id: s.id, label: s.name })),
                        },
                      ]}
                      activeFilters={{
                        budget: selectedBudget ? [selectedBudget] : [],
                        style: selectedStyle,
                      }}
                      onFilterChange={(key, value) => {
                        if (key === "budget") setSelectedBudget(value[0] || "");
                        if (key === "style") setSelectedStyle(value);
                      }}
                      onClearAll={handleReset}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Sort & View Toggle */}
              <div className="flex items-center justify-between mb-4">
                <SortDropdown
                  value={sortBy}
                  onChange={setSortBy}
                  options={[
                    {
                      id: "popular",
                      label: "Most Popular",
                      icon: LucideIcons.TrendingUp,
                    },
                    {
                      id: "price-low",
                      label: "Price: Low to High",
                      icon: LucideIcons.DollarSign,
                    },
                    {
                      id: "price-high",
                      label: "Price: High to Low",
                      icon: LucideIcons.DollarSign,
                    },
                    {
                      id: "rating",
                      label: "Top Rated",
                      icon: LucideIcons.Star,
                    },
                    {
                      id: "saved",
                      label: "Most Saved",
                      icon: LucideIcons.Heart,
                    },
                  ]}
                />
                <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded ${viewMode === "grid" ? "bg-white dark:bg-gray-600 shadow" : ""}`}
                  >
                    <LucideIcons.Grid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded ${viewMode === "list" ? "bg-white dark:bg-gray-600 shadow" : ""}`}
                  >
                    <LucideIcons.List size={16} />
                  </button>
                </div>
              </div>

              {/* Outfits Grid */}
              {filteredOutfits.length === 0 ? (
                <EmptyState
                  title="No outfits found"
                  description="Try adjusting your filters or generate new outfits"
                  illustration="search"
                  actionLabel="Generate New Outfits"
                  onAction={() => setStep(1)}
                  className="py-12"
                />
              ) : (
                <OutfitGrid
                  outfits={filteredOutfits}
                  onOutfitClick={(outfit) => {
                    setSelectedOutfit(outfit);
                    setStep(3);
                  }}
                  onLike={handleLikeOutfit}
                  onSave={handleSaveOutfit}
                  onQuickView={(outfit) => {
                    setSelectedOutfit(outfit);
                    setStep(3);
                  }}
                  loading={outfitLoading}
                  columns={viewMode === "grid" ? 3 : 1}
                  viewMode={viewMode}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  showFilters={false}
                  showStats={true}
                />
              )}

              {/* Pagination */}
              {filteredOutfits.length > 6 && (
                <div className="mt-6 flex justify-center">
                  <Pagination
                    currentPage={1}
                    totalPages={Math.ceil(filteredOutfits.length / 6)}
                    onPageChange={() => {}}
                  />
                </div>
              )}
            </motion.div>
          )}

          {/* ✅ STEP 3: Outfit Details */}
          {step === 3 && selectedOutfit && (
            <motion.div
              key="details"
              variants={animations.scaleIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-4xl mx-auto"
            >
              <BackButton
                onClick={() => setStep(2)}
                label="Back to all outfits"
                className="mb-4"
              />

              <OutfitDisplay
                outfit={selectedOutfit}
                onLike={() => handleLikeOutfit(selectedOutfit)}
                onSave={() => handleSaveOutfit(selectedOutfit)}
                onShare={() => handleShareOutfit(selectedOutfit)}
                onTryOn={() => handleTryOn(selectedOutfit)}
                onBuyNow={() => {
                  handleAddToCart(selectedOutfit);
                  setShowCartModal(true);
                }}
                onAddToCart={() => handleAddToCart(selectedOutfit)}
                onViewItem={(item) => handleAddToCart(item)}
                isLiked={likedOutfitIds.includes(selectedOutfit.id)}
                isSaved={savedOutfitIds.includes(selectedOutfit.id)}
                showActions={true}
                size="lg"
                variant="detailed"
              />

              {/* Price Breakdown */}
              <div className="mt-6">
                <OutfitPriceBreakdown
                  items={selectedOutfit.items || []}
                  totalPrice={selectedOutfit.totalPrice}
                  originalTotal={selectedOutfit.originalTotal}
                  savings={selectedOutfit.savings}
                  onCheckout={() => {
                    handleAddToCart(selectedOutfit);
                    setShowCartModal(true);
                  }}
                />
              </div>

              {/* Size Recommendation */}
              <div className="mt-6">
                <SizeRecommendation
                  product={selectedOutfit.items?.[0] || {}}
                  recommendedSize="M"
                  confidence={92}
                  alternatives={["S", "L"]}
                  sizeChart={[
                    { size: "S", chest: "36", waist: "30", hips: "36" },
                    { size: "M", chest: "38", waist: "32", hips: "38" },
                    { size: "L", chest: "40", waist: "34", hips: "40" },
                  ]}
                  onSizeSelect={handleSizeSelect}
                />
              </div>

              {/* AI Confidence & Explanation */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ConfidenceScore
                  score={selectedOutfit.aiConfidence || 90}
                  label="AI Confidence"
                />
                <AIRecommendationBadge
                  score={selectedOutfit.matchScore || 95}
                  reason={`Matches your ${moods.find((m) => m.id === selectedMood)?.label} mood for ${
                    occasions.find((o) => o.id === selectedOccasion)?.label
                  }`}
                  features={[
                    "Perfect color match",
                    "Budget optimized",
                    "Weather appropriate",
                  ]}
                  variant="detailed"
                />
              </div>

              {/* Style Explanation Component */}
              <div className="mt-6">
                <StyleExplanation
                  outfit={selectedOutfit}
                  factors={[
                    {
                      icon: LucideIcons.Palette,
                      label: "Color Harmony",
                      value: 92,
                      description: "Colors complement your style",
                      details:
                        "The navy and white combination creates a classic look.",
                    },
                    {
                      icon: LucideIcons.Shirt,
                      label: "Style Match",
                      value: 88,
                      description: "Matches your preferred style profile",
                      details:
                        "This outfit aligns with your minimalist preferences.",
                    },
                    {
                      icon: LucideIcons.Calendar,
                      label: "Occasion Fit",
                      value: 85,
                      description: "Perfect for the occasion",
                      details: "Ideal for formal events and office meetings.",
                    },
                    {
                      icon: LucideIcons.Clock,
                      label: "Seasonal Match",
                      value: 90,
                      description: "Great for current season",
                      details: "Light fabrics perfect for summer.",
                    },
                  ]}
                  summary={`This ${selectedOutfit.name} was curated based on your ${
                    moods.find((m) => m.id === selectedMood)?.label
                  } mood for a ${occasions.find((o) => o.id === selectedOccasion)?.label} occasion.`}
                  onFeedback={handleSuggestionClick}
                  onShare={() => handleShareOutfit(selectedOutfit)}
                  expanded={false}
                  showActions={true}
                  size="md"
                />
              </div>

              {/* AI Suggestions */}
              <div className="mt-6">
                <AISuggestions
                  suggestions={[
                    {
                      id: 1,
                      title: "Add a statement watch",
                      description: "Completes your professional look",
                      type: "accessory",
                      priority: "high",
                    },
                    {
                      id: 2,
                      title: "Try brown shoes instead",
                      description: "Better match for your outfit",
                      type: "fit",
                      priority: "medium",
                    },
                  ]}
                  onSelect={handleSuggestionClick}
                  onDismiss={handleSuggestionDismiss}
                  title="AI Styling Tips"
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    handleAddToCart(selectedOutfit);
                    setShowCartModal(true);
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
                >
                  Buy Complete Look - ₹
                  {selectedOutfit.totalPrice?.toLocaleString("en-IN")}
                </button>
                <button
                  onClick={() => handleTryOn(selectedOutfit)}
                  className="flex-1 py-3 border-2 border-orange-500 text-orange-500 rounded-xl font-medium hover:bg-orange-500 hover:text-white transition-all"
                >
                  Try On Virtually
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      {/* ✅ Cart Modal */}
      <AnimatePresence>
        {showCartModal && (
          <Modal isOpen={showCartModal} onClose={() => setShowCartModal(false)}>
            <div className="p-4">
              <h3 className="text-lg font-bold mb-4">
                Your Cart ({cartItems.length} items)
              </h3>
              {cartItems.length === 0 ? (
                <p className="text-sm text-gray-500">Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                      >
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-gray-500">
                            ₹{item.price} × {item.quantity}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              handleUpdateCartQuantity(
                                item.id,
                                item.quantity - 1,
                              )
                            }
                            className="p-1 bg-gray-200 dark:bg-gray-600 rounded"
                          >
                            <LucideIcons.Minus size={12} />
                          </button>
                          <span className="text-sm w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              handleUpdateCartQuantity(
                                item.id,
                                item.quantity + 1,
                              )
                            }
                            className="p-1 bg-gray-200 dark:bg-gray-600 rounded"
                          >
                            <LucideIcons.Plus size={12} />
                          </button>
                          <button
                            onClick={() => handleRemoveFromCart(item.id)}
                            className="p-1 text-red-500"
                          >
                            <LucideIcons.X size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium">Total:</span>
                    <span className="text-lg font-bold text-orange-500">
                      ₹{cartTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleCheckout}
                      className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium"
                    >
                      Checkout
                    </button>
                    <button
                      onClick={() => setShowCartModal(false)}
                      className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </>
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* ✅ Premium Modal */}
      <AnimatePresence>
        {showPremiumModal && (
          <Modal
            isOpen={showPremiumModal}
            onClose={() => setShowPremiumModal(false)}
          >
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                <LucideIcons.Zap size={24} className="text-white" />
              </div>
              <h2 className="text-xl font-bold mb-2">Need More Credits?</h2>
              <p className="text-sm text-gray-500 mb-6">
                Get unlimited AI outfit generations with StyleSphere Premium
              </p>
              <div className="space-y-3 mb-6 text-left">
                {plans.slice(0, 2).map((plan) => (
                  <div
                    key={plan.id}
                    className={`p-3 rounded-lg border-2 ${isDark ? "border-gray-700" : "border-gray-200"}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">{plan.name}</span>
                      <span className="text-sm font-bold text-orange-500">
                        ₹{plan.price}/mo
                      </span>
                    </div>
                    <ul className="text-xs text-gray-500 space-y-1">
                      {plan.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-1">
                          <LucideIcons.Check
                            size={10}
                            className="text-green-500"
                          />{" "}
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition-all">
                  Get Premium for ₹199/month
                </button>
                <button
                  onClick={() => setShowPremiumModal(false)}
                  className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-all"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AIOutfitBuilder;
