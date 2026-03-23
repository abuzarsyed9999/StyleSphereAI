// // src/pages/ai-stylist/AIGiftFinder.jsx
// import React, { useState, useEffect, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons - Only valid Lucide React icons
//   Gift,
//   Sparkles,
//   Heart,
//   Share2,
//   Save,
//   ShoppingBag,
//   CheckCircle,
//   AlertCircle,
//   Info,
//   ArrowRight,
//   ArrowLeft,
//   Plus,
//   X,
//   Edit,
//   Trash2,
//   Copy,
//   Download,
//   Filter,
//   Sliders,
//   ChevronDown,
//   ChevronUp,
//   Search,
//   User,
//   Users,
//   UserPlus,
//   Calendar,
//   Clock,
//   MapPin,
//   Globe,
//   Link,
//   Star,
//   Award,
//   Crown,
//   Medal,
//   Trophy,
//   Zap,
//   Flame,
//   Coffee,
//   Briefcase,
//   Umbrella,
//   Sun,
//   Moon,
//   Cloud,
//   CloudRain,
//   Wind,
//   Thermometer,
//   PartyPopper,
//   HeartHandshake,
//   Flower2,
//   Leaf,
//   Shirt,
//   Footprints,
//   Watch,
//   Gem,
//   Wallet,
//   Book,
//   Headphones,
//   Camera,
//   Gamepad,
//   Smartphone,
//   Laptop,
//   Tablet,
//   Speaker,
//   Utensils,
//   Home,
//   Car,
//   Bike,
//   Plane,
//   Train,
//   Ship,
//   Bus,
//   Palette,
//   Video,
//   Feather,
//   Minus,
//   Square,
//   Maximize2,
//   Coins,
//   CreditCard,
//   Diamond,
//   Cake,
// } from "lucide-react";

// // Components
// import Navbar from "../../components/common/Navbar";
// import Footer from "../../components/common/Footer";
// import Button from "../../components/common/Button";
// import Modal from "../../components/common/Modal";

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
//   popIn: {
//     hidden: { opacity: 0, scale: 0.8 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { type: "spring", stiffness: 300, damping: 20 },
//     },
//     exit: {
//       opacity: 0,
//       scale: 0.8,
//       transition: { duration: 0.2 },
//     },
//   },
// };

// // Relationship types for gift giving
// const RELATIONSHIPS = [
//   { id: "spouse", label: "Spouse", icon: Heart, color: "#ec4899", emoji: "💑" },
//   {
//     id: "partner",
//     label: "Partner",
//     icon: HeartHandshake,
//     color: "#f43f5e",
//     emoji: "💕",
//   },
//   { id: "parent", label: "Parent", icon: Users, color: "#3b82f6", emoji: "👪" },
//   { id: "child", label: "Child", icon: User, color: "#10b981", emoji: "👶" },
//   {
//     id: "sibling",
//     label: "Sibling",
//     icon: Users,
//     color: "#8b5cf6",
//     emoji: "👥",
//   },
//   { id: "friend", label: "Friend", icon: Users, color: "#f59e0b", emoji: "🤝" },
//   {
//     id: "colleague",
//     label: "Colleague",
//     icon: Briefcase,
//     color: "#64748b",
//     emoji: "💼",
//   },
//   { id: "boss", label: "Boss", icon: Award, color: "#475569", emoji: "👔" },
//   {
//     id: "employee",
//     label: "Employee",
//     icon: User,
//     color: "#94a3b8",
//     emoji: "👤",
//   },
//   {
//     id: "teacher",
//     label: "Teacher",
//     icon: Book,
//     color: "#f97316",
//     emoji: "📚",
//   },
//   { id: "doctor", label: "Doctor", icon: Heart, color: "#ef4444", emoji: "⚕️" },
//   {
//     id: "neighbor",
//     label: "Neighbor",
//     icon: Home,
//     color: "#14b8a6",
//     emoji: "🏠",
//   },
// ];

// // Occasions for gift giving
// const OCCASIONS = [
//   {
//     id: "birthday",
//     name: "Birthday",
//     icon: Cake,
//     color: "#ec4899",
//     emoji: "🎂",
//     advance: 7,
//   },
//   {
//     id: "anniversary",
//     name: "Anniversary",
//     icon: Heart,
//     color: "#f43f5e",
//     emoji: "💍",
//     advance: 14,
//   },
//   {
//     id: "wedding",
//     name: "Wedding",
//     icon: HeartHandshake,
//     color: "#8b5cf6",
//     emoji: "💒",
//     advance: 30,
//   },
//   {
//     id: "engagement",
//     name: "Engagement",
//     icon: Diamond,
//     color: "#f59e0b",
//     emoji: "💎",
//     advance: 21,
//   },
//   {
//     id: "graduation",
//     name: "Graduation",
//     icon: Award,
//     color: "#3b82f6",
//     emoji: "🎓",
//     advance: 14,
//   },
//   {
//     id: "promotion",
//     name: "Promotion",
//     icon: Trophy,
//     color: "#10b981",
//     emoji: "🏆",
//     advance: 5,
//   },
//   {
//     id: "retirement",
//     name: "Retirement",
//     icon: Coffee,
//     color: "#64748b",
//     emoji: "☕",
//     advance: 30,
//   },
//   {
//     id: "housewarming",
//     name: "Housewarming",
//     icon: Home,
//     color: "#f97316",
//     emoji: "🏠",
//     advance: 14,
//   },
//   {
//     id: "baby-shower",
//     name: "Baby Shower",
//     icon: Gift,
//     color: "#ec4899",
//     emoji: "👶",
//     advance: 21,
//   },
//   {
//     id: "diwali",
//     name: "Diwali",
//     icon: Flower2,
//     color: "#f59e0b",
//     emoji: "🪔",
//     advance: 15,
//   },
//   {
//     id: "eid",
//     name: "Eid",
//     icon: Moon,
//     color: "#10b981",
//     emoji: "🌙",
//     advance: 15,
//   },
//   {
//     id: "christmas",
//     name: "Christmas",
//     icon: Gift,
//     color: "#ef4444",
//     emoji: "🎄",
//     advance: 20,
//   },
//   {
//     id: "new-year",
//     name: "New Year",
//     icon: PartyPopper,
//     color: "#8b5cf6",
//     emoji: "🎉",
//     advance: 10,
//   },
//   {
//     id: "valentine",
//     name: "Valentine's Day",
//     icon: Heart,
//     color: "#ec4899",
//     emoji: "❤️",
//     advance: 7,
//   },
//   {
//     id: "mothers-day",
//     name: "Mother's Day",
//     icon: Flower2,
//     color: "#f43f5e",
//     emoji: "🌹",
//     advance: 10,
//   },
//   {
//     id: "fathers-day",
//     name: "Father's Day",
//     icon: User,
//     color: "#3b82f6",
//     emoji: "👔",
//     advance: 10,
//   },
//   {
//     id: "rakhi",
//     name: "Raksha Bandhan",
//     icon: Heart,
//     color: "#ec4899",
//     emoji: "🎀",
//     advance: 10,
//   },
// ];

// // Gift categories
// const GIFT_CATEGORIES = [
//   { id: "fashion", name: "Fashion", icon: Shirt, color: "#ec4899" },
//   { id: "accessories", name: "Accessories", icon: Watch, color: "#8b5cf6" },
//   { id: "jewelry", name: "Jewelry", icon: Gem, color: "#f59e0b" },
//   {
//     id: "electronics",
//     name: "Electronics",
//     icon: Smartphone,
//     color: "#3b82f6",
//   },
//   { id: "home", name: "Home & Living", icon: Home, color: "#10b981" },
//   { id: "kitchen", name: "Kitchen", icon: Coffee, color: "#f97316" },
//   {
//     id: "beauty",
//     name: "Beauty & Personal Care",
//     icon: Heart,
//     color: "#ec4899",
//   },
//   { id: "books", name: "Books", icon: Book, color: "#64748b" },
//   { id: "sports", name: "Sports & Fitness", icon: Gamepad, color: "#ef4444" },
//   { id: "toys", name: "Toys & Games", icon: Gamepad, color: "#f43f5e" },
//   { id: "travel", name: "Travel", icon: Plane, color: "#14b8a6" },
//   { id: "food", name: "Food & Beverages", icon: Coffee, color: "#f59e0b" },
// ];

// // Sample gift recommendations
// const SAMPLE_GIFTS = [
//   {
//     id: 1001,
//     name: "Titan Raga Analog Watch",
//     category: "accessories",
//     subcategory: "watch",
//     price: 3999,
//     originalPrice: 5999,
//     discount: 33,
//     brand: "Titan",
//     rating: 4.5,
//     reviews: 1234,
//     image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
//     occasions: ["birthday", "anniversary", "valentine"],
//     relationships: ["spouse", "partner", "parent"],
//     gender: "female",
//     ageRange: [25, 60],
//     tags: ["elegant", "premium", "gift-worthy"],
//     inStock: true,
//     affiliate: "titan",
//   },
//   {
//     id: 1002,
//     name: "Fastrack Analog Watch",
//     category: "accessories",
//     subcategory: "watch",
//     price: 1995,
//     originalPrice: 2995,
//     discount: 33,
//     brand: "Fastrack",
//     rating: 4.3,
//     reviews: 3456,
//     image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
//     occasions: ["birthday", "graduation", "promotion"],
//     relationships: ["sibling", "friend", "colleague"],
//     gender: "male",
//     ageRange: [18, 35],
//     tags: ["sporty", "casual", "trendy"],
//     inStock: true,
//     affiliate: "fastrack",
//   },
//   {
//     id: 1003,
//     name: "Tanishq Gold Necklace",
//     category: "jewelry",
//     subcategory: "necklace",
//     price: 24999,
//     originalPrice: 29999,
//     discount: 16,
//     brand: "Tanishq",
//     rating: 4.8,
//     reviews: 567,
//     image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//     occasions: ["wedding", "anniversary", "engagement"],
//     relationships: ["spouse", "partner", "parent"],
//     gender: "female",
//     ageRange: [25, 70],
//     tags: ["traditional", "premium", "heirloom"],
//     inStock: true,
//     affiliate: "tanishq",
//   },
//   {
//     id: 1004,
//     name: "Samsung Galaxy Buds2 Pro",
//     category: "electronics",
//     subcategory: "audio",
//     price: 9999,
//     originalPrice: 11999,
//     discount: 16,
//     brand: "Samsung",
//     rating: 4.6,
//     reviews: 2345,
//     image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
//     occasions: ["birthday", "promotion", "graduation"],
//     relationships: ["sibling", "friend", "colleague"],
//     gender: "unisex",
//     ageRange: [15, 50],
//     tags: ["tech", "wireless", "premium"],
//     inStock: true,
//     affiliate: "samsung",
//   },
//   {
//     id: 1005,
//     name: "Forest Essentials Gift Hamper",
//     category: "beauty",
//     subcategory: "skincare",
//     price: 2999,
//     originalPrice: 3999,
//     discount: 25,
//     brand: "Forest Essentials",
//     rating: 4.7,
//     reviews: 890,
//     image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
//     occasions: ["diwali", "eid", "mothers-day"],
//     relationships: ["parent", "spouse", "friend"],
//     gender: "female",
//     ageRange: [20, 60],
//     tags: ["luxury", "natural", "gift-set"],
//     inStock: true,
//     affiliate: "nykaa",
//   },
//   {
//     id: 1006,
//     name: "Prestige Smart Grill",
//     category: "kitchen",
//     subcategory: "appliance",
//     price: 3999,
//     originalPrice: 5499,
//     discount: 27,
//     brand: "Prestige",
//     rating: 4.4,
//     reviews: 1567,
//     image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500",
//     occasions: ["housewarming", "anniversary", "diwali"],
//     relationships: ["parent", "colleague", "neighbor"],
//     gender: "unisex",
//     ageRange: [25, 70],
//     tags: ["useful", "kitchen", "appliance"],
//     inStock: true,
//     affiliate: "amazon",
//   },
//   {
//     id: 1007,
//     name: "Levi's Denim Jacket",
//     category: "fashion",
//     subcategory: "jacket",
//     price: 3999,
//     originalPrice: 5999,
//     discount: 33,
//     brand: "Levi's",
//     rating: 4.5,
//     reviews: 3456,
//     image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
//     occasions: ["birthday", "christmas", "new-year"],
//     relationships: ["sibling", "friend", "child"],
//     gender: "male",
//     ageRange: [15, 40],
//     tags: ["stylish", "denim", "casual"],
//     inStock: true,
//     affiliate: "myntra",
//   },
//   {
//     id: 1008,
//     name: "Kindle Paperwhite",
//     category: "electronics",
//     subcategory: "ebook",
//     price: 12999,
//     originalPrice: 14999,
//     discount: 13,
//     brand: "Amazon",
//     rating: 4.7,
//     reviews: 5678,
//     image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=500",
//     occasions: ["birthday", "graduation", "retirement"],
//     relationships: ["parent", "friend", "colleague"],
//     gender: "unisex",
//     ageRange: [20, 80],
//     tags: ["reading", "tech", "useful"],
//     inStock: true,
//     affiliate: "amazon",
//   },
//   {
//     id: 1009,
//     name: "Hidesign Leather Wallet",
//     category: "accessories",
//     subcategory: "wallet",
//     price: 2499,
//     originalPrice: 3499,
//     discount: 28,
//     brand: "Hidesign",
//     rating: 4.5,
//     reviews: 890,
//     image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
//     occasions: ["birthday", "promotion", "fathers-day"],
//     relationships: ["father", "brother", "friend"],
//     gender: "male",
//     ageRange: [18, 70],
//     tags: ["leather", "premium", "minimalist"],
//     inStock: true,
//     affiliate: "amazon",
//   },
//   {
//     id: 1010,
//     name: "Nykaa Makeup Kit",
//     category: "beauty",
//     subcategory: "makeup",
//     price: 1999,
//     originalPrice: 2999,
//     discount: 33,
//     brand: "Nykaa",
//     rating: 4.4,
//     reviews: 2345,
//     image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
//     occasions: ["birthday", "valentine", "diwali"],
//     relationships: ["girlfriend", "sister", "friend"],
//     gender: "female",
//     ageRange: [15, 50],
//     tags: ["makeup", "beauty", "gift-set"],
//     inStock: true,
//     affiliate: "nykaa",
//   },
// ];

// // Gift bundles
// const GIFT_BUNDLES = [
//   {
//     id: 2001,
//     name: "Romantic Anniversary Bundle",
//     price: 9999,
//     originalPrice: 14999,
//     discount: 33,
//     items: [1001, 1003], // Watch + Necklace
//     image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//     occasions: ["anniversary", "valentine"],
//     relationships: ["spouse", "partner"],
//     rating: 4.9,
//   },
//   {
//     id: 2002,
//     name: "Tech Lover's Bundle",
//     price: 19999,
//     originalPrice: 26998,
//     discount: 26,
//     items: [1004, 1008], // Buds + Kindle
//     image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
//     occasions: ["birthday", "promotion", "graduation"],
//     relationships: ["sibling", "friend", "colleague"],
//     rating: 4.7,
//   },
//   {
//     id: 2003,
//     name: "Pamper Her Gift Set",
//     price: 4999,
//     originalPrice: 7998,
//     discount: 37,
//     items: [1005, 1010], // Forest Essentials + Nykaa
//     image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
//     occasions: ["birthday", "diwali", "mothers-day"],
//     relationships: ["mother", "sister", "girlfriend"],
//     rating: 4.8,
//   },
// ];

// const AIGiftFinder = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // State
//   const [step, setStep] = useState(1); // 1: recipient, 2: occasion, 3: budget, 4: results
//   const [recipient, setRecipient] = useState({
//     relationship: "",
//     gender: "",
//     age: "",
//     interests: [],
//     personality: [],
//     budget: "",
//   });

//   const [occasion, setOccasion] = useState({
//     type: "",
//     date: "",
//     message: "",
//   });

//   const [budget, setBudget] = useState({
//     min: 500,
//     max: 5000,
//   });

//   const [gifts, setGifts] = useState([]);
//   const [bundles, setBundles] = useState([]);
//   const [selectedGift, setSelectedGift] = useState(null);
//   const [savedGifts, setSavedGifts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [showGiftModal, setShowGiftModal] = useState(false);
//   const [showBundleModal, setShowBundleModal] = useState(false);
//   const [giftHistory, setGiftHistory] = useState([]);
//   const [aiSuggestions, setAiSuggestions] = useState([]);

//   // Interest options
//   const interestOptions = [
//     { id: "fashion", label: "Fashion", icon: Shirt },
//     { id: "tech", label: "Technology", icon: Smartphone },
//     { id: "books", label: "Reading", icon: Book },
//     { id: "music", label: "Music", icon: Headphones },
//     { id: "sports", label: "Sports", icon: Gamepad },
//     { id: "cooking", label: "Cooking", icon: Utensils },
//     { id: "travel", label: "Travel", icon: Plane },
//     { id: "fitness", label: "Fitness", icon: Gamepad },
//     { id: "art", label: "Art", icon: Palette },
//     { id: "photography", label: "Photography", icon: Camera },
//     { id: "gaming", label: "Gaming", icon: Gamepad },
//     { id: "movies", label: "Movies", icon: Video },
//   ];

//   // Personality traits
//   const personalityOptions = [
//     { id: "practical", label: "Practical", emoji: "🔧" },
//     { id: "sentimental", label: "Sentimental", emoji: "💝" },
//     { id: "adventurous", label: "Adventurous", emoji: "🧗" },
//     { id: "creative", label: "Creative", emoji: "🎨" },
//     { id: "minimalist", label: "Minimalist", emoji: "⚪" },
//     { id: "luxury", label: "Loves Luxury", emoji: "💎" },
//     { id: "fun-loving", label: "Fun-loving", emoji: "🎉" },
//     { id: "relaxed", label: "Relaxed", emoji: "😌" },
//   ];

//   // Handle gift search
//   const searchGifts = useCallback(() => {
//     if (!recipient.relationship || !occasion.type) {
//       setError("Please fill in recipient and occasion details");
//       return;
//     }

//     setLoading(true);

//     // Simulate AI search
//     setTimeout(() => {
//       // Filter gifts based on criteria
//       const filtered = SAMPLE_GIFTS.filter((gift) => {
//         // Check relationship
//         if (!gift.relationships.includes(recipient.relationship)) return false;

//         // Check occasion
//         if (!gift.occasions.includes(occasion.type)) return false;

//         // Check gender
//         if (
//           recipient.gender &&
//           gift.gender !== "unisex" &&
//           gift.gender !== recipient.gender
//         )
//           return false;

//         // Check price range
//         if (gift.price < budget.min || gift.price > budget.max) return false;

//         return true;
//       });

//       // Filter bundles
//       const filteredBundles = GIFT_BUNDLES.filter((bundle) => {
//         if (!bundle.relationships.includes(recipient.relationship))
//           return false;
//         if (!bundle.occasions.includes(occasion.type)) return false;
//         if (bundle.price < budget.min || bundle.price > budget.max)
//           return false;
//         return true;
//       });

//       setGifts(filtered);
//       setBundles(filteredBundles);
//       setStep(4);
//       setLoading(false);

//       if (filtered.length === 0) {
//         setError("No gifts found. Try adjusting your criteria.");
//       } else {
//         setSuccess(`✨ Found ${filtered.length} perfect gifts for you!`);
//       }
//       setTimeout(() => {
//         setSuccess("");
//         setError("");
//       }, 3000);
//     }, 2000);
//   }, [recipient, occasion, budget]);

//   // Save gift
//   const saveGift = (gift) => {
//     if (savedGifts.includes(gift.id)) {
//       setSavedGifts((prev) => prev.filter((id) => id !== gift.id));
//       setSuccess("❌ Gift removed from saved");
//     } else {
//       setSavedGifts((prev) => [...prev, gift.id]);
//       setSuccess("✅ Gift saved to your collection!");
//     }
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Add to cart
//   const addToCart = (gift) => {
//     setSuccess(`✅ ${gift.name} added to cart!`);
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Buy now
//   const buyNow = (gift) => {
//     setSuccess(`✅ Proceeding to checkout with ${gift.name}`);
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Schedule reminder
//   const scheduleReminder = (gift, occasion) => {
//     setSuccess(
//       `🔔 Reminder set for ${occasion.type}! We'll notify you 3 days before.`,
//     );
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Get gift suggestions based on recipient
//   const getAiSuggestions = () => {
//     const suggestions = [];

//     if (
//       recipient.relationship === "spouse" ||
//       recipient.relationship === "partner"
//     ) {
//       suggestions.push({
//         id: 1,
//         text: "Consider jewelry or watches for romantic occasions",
//         icon: Gem,
//       });
//       suggestions.push({
//         id: 2,
//         text: "Personalized gifts like photo albums work great",
//         icon: Heart,
//       });
//     }

//     if (recipient.relationship === "parent") {
//       suggestions.push({
//         id: 3,
//         text: "Practical gifts like kitchen appliances are appreciated",
//         icon: Coffee,
//       });
//       suggestions.push({
//         id: 4,
//         text: "Health & wellness products make thoughtful gifts",
//         icon: Heart,
//       });
//     }

//     if (recipient.relationship === "friend") {
//       suggestions.push({
//         id: 5,
//         text: "Trendy fashion accessories are always safe",
//         icon: Watch,
//       });
//       suggestions.push({
//         id: 6,
//         text: "Experience gifts like spa vouchers work well",
//         icon: Gift,
//       });
//     }

//     setAiSuggestions(suggestions);
//   };

//   useEffect(() => {
//     if (recipient.relationship) {
//       getAiSuggestions();
//     }
//   }, [recipient.relationship]);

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
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <Gift size={14} className="sm:w-4 sm:h-4" />
//             <span>AI GIFT FINDER</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
//               Find the Perfect Gift
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Tell us about the recipient and occasion. Our AI finds thoughtful
//             gifts they'll love.
//           </p>
//         </motion.div>

//         {/* Toast Messages */}
//         <AnimatePresence>
//           {success && (
//             <motion.div
//               key="success"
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
//               key="error"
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

//         {/* Progress Steps */}
//         <div className="flex items-center justify-center mb-8">
//           {[1, 2, 3, 4].map((s) => (
//             <div key={s} className="flex items-center">
//               <div
//                 className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all
//                   ${
//                     step >= s
//                       ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
//                       : isDark
//                         ? "bg-gray-800 text-gray-400"
//                         : "bg-gray-200 text-gray-600"
//                   }`}
//               >
//                 {step > s ? (
//                   <CheckCircle size={12} className="sm:w-4 sm:h-4" />
//                 ) : (
//                   s
//                 )}
//               </div>
//               {s < 4 && (
//                 <div
//                   className={`w-8 sm:w-12 h-0.5 sm:h-1 mx-1 sm:mx-2 rounded-full transition-all
//                     ${
//                       step > s
//                         ? "bg-gradient-to-r from-purple-500 to-indigo-500"
//                         : isDark
//                           ? "bg-gray-800"
//                           : "bg-gray-200"
//                     }`}
//                 />
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Step 1: Recipient Info */}
//         {step === 1 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className={`max-w-2xl mx-auto p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//           >
//             <h2 className="text-sm font-semibold mb-4">
//               Who are you buying for?
//             </h2>

//             {/* Relationship */}
//             <div className="mb-4">
//               <label className="text-xs font-medium mb-2 block">
//                 Relationship *
//               </label>
//               <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                 {RELATIONSHIPS.map((rel) => {
//                   const Icon = rel.icon;
//                   const isSelected = recipient.relationship === rel.id;

//                   return (
//                     <button
//                       key={rel.id}
//                       onClick={() =>
//                         setRecipient({ ...recipient, relationship: rel.id })
//                       }
//                       className={`p-2 rounded-lg border-2 transition-all ${
//                         isSelected
//                           ? "border-purple-500 bg-purple-500/10"
//                           : isDark
//                             ? "border-gray-700 hover:border-gray-600"
//                             : "border-gray-200 hover:border-gray-300"
//                       }`}
//                     >
//                       <div className="flex items-center gap-2">
//                         <Icon size={14} style={{ color: rel.color }} />
//                         <span className="text-xs">{rel.label}</span>
//                       </div>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Gender */}
//             <div className="mb-4">
//               <label className="text-xs font-medium mb-2 block">
//                 Gender (Optional)
//               </label>
//               <div className="flex gap-2">
//                 {["male", "female", "unisex"].map((g) => (
//                   <button
//                     key={g}
//                     onClick={() => setRecipient({ ...recipient, gender: g })}
//                     className={`flex-1 p-2 rounded-lg border-2 transition-all capitalize ${
//                       recipient.gender === g
//                         ? "border-purple-500 bg-purple-500/10"
//                         : isDark
//                           ? "border-gray-700 hover:border-gray-600"
//                           : "border-gray-200 hover:border-gray-300"
//                     }`}
//                   >
//                     <span className="text-xs">{g}</span>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Age Range */}
//             <div className="mb-4">
//               <label className="text-xs font-medium mb-2 block">
//                 Age Range (Optional)
//               </label>
//               <select
//                 value={recipient.age}
//                 onChange={(e) =>
//                   setRecipient({ ...recipient, age: e.target.value })
//                 }
//                 className={`w-full p-2 text-xs rounded-lg border ${
//                   isDark
//                     ? "bg-gray-700 border-gray-600 text-white"
//                     : "bg-white border-gray-200"
//                 } focus:border-purple-500 focus:outline-none`}
//               >
//                 <option value="">Select age range</option>
//                 <option value="0-12">0-12 years</option>
//                 <option value="13-17">13-17 years</option>
//                 <option value="18-25">18-25 years</option>
//                 <option value="26-35">26-35 years</option>
//                 <option value="36-50">36-50 years</option>
//                 <option value="51-65">51-65 years</option>
//                 <option value="65+">65+ years</option>
//               </select>
//             </div>

//             {/* Interests */}
//             <div className="mb-4">
//               <label className="text-xs font-medium mb-2 block">
//                 Interests (Select multiple)
//               </label>
//               <div className="flex flex-wrap gap-2">
//                 {interestOptions.map((interest) => {
//                   const Icon = interest.icon;
//                   const isSelected = recipient.interests?.includes(interest.id);

//                   return (
//                     <button
//                       key={interest.id}
//                       onClick={() => {
//                         const newInterests = isSelected
//                           ? recipient.interests.filter((i) => i !== interest.id)
//                           : [...(recipient.interests || []), interest.id];
//                         setRecipient({ ...recipient, interests: newInterests });
//                       }}
//                       className={`px-2 py-1 rounded-full text-[10px] border-2 transition-all flex items-center gap-1 ${
//                         isSelected
//                           ? "border-purple-500 bg-purple-500/10 text-purple-500"
//                           : isDark
//                             ? "border-gray-700 hover:border-gray-600"
//                             : "border-gray-200 hover:border-gray-300"
//                       }`}
//                     >
//                       <Icon size={10} />
//                       {interest.label}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Personality */}
//             <div className="mb-6">
//               <label className="text-xs font-medium mb-2 block">
//                 Personality Traits (Select multiple)
//               </label>
//               <div className="flex flex-wrap gap-2">
//                 {personalityOptions.map((trait) => {
//                   const isSelected = recipient.personality?.includes(trait.id);

//                   return (
//                     <button
//                       key={trait.id}
//                       onClick={() => {
//                         const newPersonality = isSelected
//                           ? recipient.personality.filter((p) => p !== trait.id)
//                           : [...(recipient.personality || []), trait.id];
//                         setRecipient({
//                           ...recipient,
//                           personality: newPersonality,
//                         });
//                       }}
//                       className={`px-2 py-1 rounded-full text-[10px] border-2 transition-all ${
//                         isSelected
//                           ? "border-purple-500 bg-purple-500/10 text-purple-500"
//                           : isDark
//                             ? "border-gray-700 hover:border-gray-600"
//                             : "border-gray-200 hover:border-gray-300"
//                       }`}
//                     >
//                       {trait.emoji} {trait.label}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* AI Suggestions */}
//             {aiSuggestions.length > 0 && (
//               <div className="mb-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
//                 <p className="text-xs font-medium mb-2 flex items-center gap-1">
//                   <Sparkles size={12} className="text-purple-500" />
//                   AI Gift Suggestions
//                 </p>
//                 <div className="space-y-1">
//                   {aiSuggestions.map((suggestion) => (
//                     <p
//                       key={suggestion.id}
//                       className="text-[10px] text-gray-600 dark:text-gray-400 flex items-start gap-1"
//                     >
//                       <span className="text-purple-500">•</span>
//                       {suggestion.text}
//                     </p>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Navigation */}
//             <div className="flex gap-2">
//               <button
//                 onClick={() => setStep(2)}
//                 disabled={!recipient.relationship}
//                 className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-indigo-600 transition-all disabled:opacity-50"
//               >
//                 Next: Occasion
//               </button>
//             </div>
//           </motion.div>
//         )}

//         {/* Step 2: Occasion */}
//         {step === 2 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className={`max-w-2xl mx-auto p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//           >
//             <h2 className="text-sm font-semibold mb-4">What's the occasion?</h2>

//             {/* Occasion Type */}
//             <div className="mb-4">
//               <label className="text-xs font-medium mb-2 block">
//                 Occasion *
//               </label>
//               <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                 {OCCASIONS.map((occ) => {
//                   const Icon = occ.icon;
//                   const isSelected = occasion.type === occ.id;

//                   return (
//                     <button
//                       key={occ.id}
//                       onClick={() => setOccasion({ ...occasion, type: occ.id })}
//                       className={`p-2 rounded-lg border-2 transition-all ${
//                         isSelected
//                           ? "border-purple-500 bg-purple-500/10"
//                           : isDark
//                             ? "border-gray-700 hover:border-gray-600"
//                             : "border-gray-200 hover:border-gray-300"
//                       }`}
//                     >
//                       <div className="flex items-center gap-2">
//                         <span className="text-lg">{occ.emoji}</span>
//                         <span className="text-xs">{occ.name}</span>
//                       </div>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Date */}
//             <div className="mb-4">
//               <label className="text-xs font-medium mb-2 block">
//                 Date (Optional)
//               </label>
//               <input
//                 type="date"
//                 value={occasion.date}
//                 onChange={(e) =>
//                   setOccasion({ ...occasion, date: e.target.value })
//                 }
//                 className={`w-full p-2 text-xs rounded-lg border ${
//                   isDark
//                     ? "bg-gray-700 border-gray-600 text-white"
//                     : "bg-white border-gray-200"
//                 } focus:border-purple-500 focus:outline-none`}
//               />
//             </div>

//             {/* Personal Message */}
//             <div className="mb-6">
//               <label className="text-xs font-medium mb-2 block">
//                 Personal Message (Optional)
//               </label>
//               <textarea
//                 value={occasion.message}
//                 onChange={(e) =>
//                   setOccasion({ ...occasion, message: e.target.value })
//                 }
//                 rows={2}
//                 placeholder="Add a personal touch..."
//                 className={`w-full p-2 text-xs rounded-lg border ${
//                   isDark
//                     ? "bg-gray-700 border-gray-600 text-white"
//                     : "bg-white border-gray-200"
//                 } focus:border-purple-500 focus:outline-none`}
//               />
//             </div>

//             {/* Navigation */}
//             <div className="flex gap-2">
//               <button
//                 onClick={() => setStep(1)}
//                 className="flex-1 py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//               >
//                 Back
//               </button>
//               <button
//                 onClick={() => setStep(3)}
//                 disabled={!occasion.type}
//                 className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-indigo-600 transition-all disabled:opacity-50"
//               >
//                 Next: Budget
//               </button>
//             </div>
//           </motion.div>
//         )}

//         {/* Step 3: Budget */}
//         {step === 3 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className={`max-w-2xl mx-auto p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//           >
//             <h2 className="text-sm font-semibold mb-4">What's your budget?</h2>

//             {/* Budget Range */}
//             <div className="mb-6">
//               <label className="text-xs font-medium mb-2 block">
//                 Budget Range (₹)
//               </label>
//               <div className="flex items-center gap-2">
//                 <input
//                   type="range"
//                   min="100"
//                   max="100000"
//                   step="100"
//                   value={budget.max}
//                   onChange={(e) =>
//                     setBudget({ ...budget, max: parseInt(e.target.value) })
//                   }
//                   className="flex-1"
//                 />
//                 <span className="text-xs font-medium">
//                   ₹{budget.max.toLocaleString()}
//                 </span>
//               </div>
//               <div className="flex justify-between text-[10px] text-gray-500 mt-1">
//                 <span>₹100</span>
//                 <span>₹1,000</span>
//                 <span>₹5,000</span>
//                 <span>₹10,000</span>
//                 <span>₹1,00,000</span>
//               </div>
//             </div>

//             {/* Quick Budget Selectors */}
//             <div className="mb-6">
//               <label className="text-xs font-medium mb-2 block">
//                 Quick Select
//               </label>
//               <div className="flex flex-wrap gap-2">
//                 {[500, 1000, 2000, 5000, 10000, 25000, 50000, 100000].map(
//                   (amount) => (
//                     <button
//                       key={amount}
//                       onClick={() => setBudget({ ...budget, max: amount })}
//                       className={`px-3 py-1 rounded-full text-[10px] border-2 transition-all ${
//                         budget.max === amount
//                           ? "border-purple-500 bg-purple-500/10 text-purple-500"
//                           : isDark
//                             ? "border-gray-700 hover:border-gray-600"
//                             : "border-gray-200 hover:border-gray-300"
//                       }`}
//                     >
//                       ₹{amount.toLocaleString()}
//                     </button>
//                   ),
//                 )}
//               </div>
//             </div>

//             {/* Gift Suggestions by Price */}
//             <div className="mb-6 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
//               <p className="text-xs font-medium mb-2">What you can get:</p>
//               <ul className="space-y-1 text-[10px] text-gray-600 dark:text-gray-400">
//                 {budget.max < 1000 && (
//                   <>
//                     <li>• Fashion accessories (scarves, wallets)</li>
//                     <li>• Books and stationery</li>
//                     <li>• Small beauty products</li>
//                   </>
//                 )}
//                 {budget.max >= 1000 && budget.max < 5000 && (
//                   <>
//                     <li>• Branded fashion items</li>
//                     <li>• Smart watches and earphones</li>
//                     <li>• Premium beauty hampers</li>
//                   </>
//                 )}
//                 {budget.max >= 5000 && budget.max < 20000 && (
//                   <>
//                     <li>• Designer wear and jewelry</li>
//                     <li>• Tablets and e-readers</li>
//                     <li>• Home appliances</li>
//                   </>
//                 )}
//                 {budget.max >= 20000 && (
//                   <>
//                     <li>• Luxury watches and jewelry</li>
//                     <li>• Premium gadgets</li>
//                     <li>• Designer handbags</li>
//                   </>
//                 )}
//               </ul>
//             </div>

//             {/* Navigation */}
//             <div className="flex gap-2">
//               <button
//                 onClick={() => setStep(2)}
//                 className="flex-1 py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//               >
//                 Back
//               </button>
//               <button
//                 onClick={searchGifts}
//                 disabled={loading}
//                 className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-indigo-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                     <span>Searching...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Sparkles size={14} />
//                     <span>Find Gifts</span>
//                   </>
//                 )}
//               </button>
//             </div>
//           </motion.div>
//         )}

//         {/* Step 4: Results */}
//         {step === 4 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="space-y-6"
//           >
//             {/* Results Header */}
//             <div className="flex items-center justify-between">
//               <div>
//                 <h2 className="text-sm font-semibold">Recommended Gifts</h2>
//                 <p className="text-xs text-gray-500">
//                   Based on{" "}
//                   {
//                     RELATIONSHIPS.find((r) => r.id === recipient.relationship)
//                       ?.label
//                   }{" "}
//                   for {OCCASIONS.find((o) => o.id === occasion.type)?.name}
//                 </p>
//               </div>
//               <button
//                 onClick={() => setStep(1)}
//                 className="text-xs text-purple-500 hover:underline flex items-center gap-1"
//               >
//                 <ArrowLeft size={12} />
//                 Start Over
//               </button>
//             </div>

//             {/* Gift Bundles */}
//             {bundles.length > 0 && (
//               <div
//                 className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 <h3 className="text-xs font-semibold mb-3 flex items-center gap-1">
//                   <Gift size={14} className="text-purple-500" />
//                   Recommended Gift Bundles
//                 </h3>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {bundles.map((bundle) => (
//                     <div
//                       key={bundle.id}
//                       className={`p-3 rounded-lg border-2 ${
//                         isDark ? "border-gray-700" : "border-gray-200"
//                       } hover:border-purple-500 transition-all cursor-pointer`}
//                       onClick={() => {
//                         setSelectedGift(bundle);
//                         setShowBundleModal(true);
//                       }}
//                     >
//                       <div
//                         className="h-32 bg-cover bg-center rounded-lg mb-2"
//                         style={{ backgroundImage: `url(${bundle.image})` }}
//                       />
//                       <h4 className="text-xs font-semibold">{bundle.name}</h4>
//                       <div className="flex items-center justify-between mt-1">
//                         <div>
//                           <span className="text-sm font-bold text-purple-500">
//                             ₹{bundle.price}
//                           </span>
//                           <span className="text-[10px] text-gray-400 line-through ml-1">
//                             ₹{bundle.originalPrice}
//                           </span>
//                         </div>
//                         <span className="text-[10px] px-1.5 py-0.5 bg-green-500 text-white rounded-full">
//                           {bundle.discount}% off
//                         </span>
//                       </div>
//                       <p className="text-[10px] text-gray-500 mt-1">
//                         {bundle.items.length} items in bundle
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Individual Gifts */}
//             <div
//               className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h3 className="text-xs font-semibold mb-3">Individual Gifts</h3>

//               {gifts.length === 0 ? (
//                 <div className="text-center py-8">
//                   <Gift size={32} className="mx-auto text-gray-400 mb-2" />
//                   <p className="text-xs text-gray-500">
//                     No gifts found. Try adjusting your criteria.
//                   </p>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
//                   {gifts.map((gift) => (
//                     <div
//                       key={gift.id}
//                       className={`p-2 rounded-lg border-2 ${
//                         isDark ? "border-gray-700" : "border-gray-200"
//                       } hover:border-purple-500 transition-all cursor-pointer`}
//                       onClick={() => {
//                         setSelectedGift(gift);
//                         setShowGiftModal(true);
//                       }}
//                     >
//                       <div
//                         className="h-24 bg-cover bg-center rounded-lg mb-2"
//                         style={{ backgroundImage: `url(${gift.image})` }}
//                       />
//                       <h4 className="text-xs font-semibold truncate">
//                         {gift.name}
//                       </h4>
//                       <p className="text-[10px] text-gray-500">{gift.brand}</p>
//                       <div className="flex items-center justify-between mt-1">
//                         <span className="text-xs font-bold text-purple-500">
//                           ₹{gift.price}
//                         </span>
//                         <div className="flex items-center gap-0.5">
//                           <Star
//                             size={8}
//                             className="fill-yellow-400 text-yellow-400"
//                           />
//                           <span className="text-[8px]">{gift.rating}</span>
//                         </div>
//                       </div>
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           saveGift(gift);
//                         }}
//                         className="mt-2 w-full py-1 text-[8px] border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                       >
//                         {savedGifts.includes(gift.id) ? "Saved ✓" : "Save Gift"}
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Gift History */}
//             {giftHistory.length > 0 && (
//               <div
//                 className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 <h3 className="text-xs font-semibold mb-3">Recently Viewed</h3>
//                 <div className="flex gap-2 overflow-x-auto pb-2">
//                   {giftHistory.map((gift) => (
//                     <div
//                       key={gift.id}
//                       className="flex-shrink-0 w-16 text-center cursor-pointer"
//                       onClick={() => {
//                         setSelectedGift(gift);
//                         setShowGiftModal(true);
//                       }}
//                     >
//                       <div
//                         className="w-16 h-16 rounded-lg bg-cover bg-center mb-1"
//                         style={{ backgroundImage: `url(${gift.image})` }}
//                       />
//                       <p className="text-[8px] truncate">{gift.name}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </motion.div>
//         )}

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       {/* Gift Detail Modal */}
//       <AnimatePresence>
//         {showGiftModal && selectedGift && (
//           <Modal isOpen={showGiftModal} onClose={() => setShowGiftModal(false)}>
//             <div className="flex flex-col">
//               <img
//                 src={selectedGift.image}
//                 alt={selectedGift.name}
//                 className="w-full h-48 object-cover rounded-lg mb-4"
//               />

//               <h3 className="text-lg font-bold mb-1">{selectedGift.name}</h3>
//               <p className="text-sm text-gray-500 mb-2">{selectedGift.brand}</p>

//               {/* Price */}
//               <div className="flex items-center gap-2 mb-4">
//                 <span className="text-2xl font-bold text-purple-500">
//                   ₹{selectedGift.price}
//                 </span>
//                 {selectedGift.originalPrice > selectedGift.price && (
//                   <>
//                     <span className="text-sm text-gray-400 line-through">
//                       ₹{selectedGift.originalPrice}
//                     </span>
//                     <span className="text-xs px-2 py-1 bg-green-500 text-white rounded-full">
//                       {selectedGift.discount}% off
//                     </span>
//                   </>
//                 )}
//               </div>

//               {/* Rating */}
//               <div className="flex items-center gap-2 mb-4">
//                 <div className="flex items-center gap-0.5">
//                   {[...Array(5)].map((_, i) => (
//                     <Star
//                       key={i}
//                       size={12}
//                       className={
//                         i < Math.floor(selectedGift.rating)
//                           ? "fill-yellow-400 text-yellow-400"
//                           : "text-gray-300"
//                       }
//                     />
//                   ))}
//                 </div>
//                 <span className="text-xs">
//                   {selectedGift.rating} ({selectedGift.reviews} reviews)
//                 </span>
//               </div>

//               {/* Tags */}
//               <div className="flex flex-wrap gap-1 mb-4">
//                 {selectedGift.tags.map((tag) => (
//                   <span
//                     key={tag}
//                     className="text-[10px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
//                   >
//                     {tag}
//                   </span>
//                 ))}
//               </div>

//               {/* Perfect for */}
//               <div className="mb-4">
//                 <p className="text-xs font-medium mb-2">Perfect for</p>
//                 <div className="flex flex-wrap gap-1">
//                   {selectedGift.occasions.map((occ) => {
//                     const occasionData = OCCASIONS.find((o) => o.id === occ);
//                     return (
//                       <span
//                         key={occ}
//                         className="text-[10px] px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full"
//                       >
//                         {occasionData?.emoji} {occasionData?.name}
//                       </span>
//                     );
//                   })}
//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => addToCart(selectedGift)}
//                   className="flex-1 py-2 bg-purple-500 text-white rounded-lg text-sm font-medium hover:bg-purple-600 transition-all"
//                 >
//                   Add to Cart
//                 </button>
//                 <button
//                   onClick={() => buyNow(selectedGift)}
//                   className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-sm font-medium hover:from-purple-600 hover:to-indigo-600 transition-all"
//                 >
//                   Buy Now
//                 </button>
//               </div>

//               {/* Schedule Reminder */}
//               {occasion.date && (
//                 <button
//                   onClick={() => scheduleReminder(selectedGift, occasion)}
//                   className="mt-2 w-full py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-1"
//                 >
//                   <Clock size={12} />
//                   Set Reminder for{" "}
//                   {new Date(occasion.date).toLocaleDateString()}
//                 </button>
//               )}
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       {/* Bundle Modal */}
//       <AnimatePresence>
//         {showBundleModal && selectedGift && (
//           <Modal
//             isOpen={showBundleModal}
//             onClose={() => setShowBundleModal(false)}
//             size="lg"
//           >
//             <h3 className="text-lg font-bold mb-4">{selectedGift.name}</h3>

//             <div className="space-y-3 mb-4">
//               {selectedGift.items.map((itemId) => {
//                 const item = SAMPLE_GIFTS.find((g) => g.id === itemId);
//                 return item ? (
//                   <div
//                     key={item.id}
//                     className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 dark:bg-gray-700"
//                   >
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="w-12 h-12 rounded object-cover"
//                     />
//                     <div className="flex-1">
//                       <p className="text-xs font-medium">{item.name}</p>
//                       <p className="text-[10px] text-gray-500">{item.brand}</p>
//                     </div>
//                     <span className="text-sm font-bold text-purple-500">
//                       ₹{item.price}
//                     </span>
//                   </div>
//                 ) : null;
//               })}
//             </div>

//             <div className="flex items-center justify-between mb-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
//               <div>
//                 <p className="text-xs text-gray-500">Bundle Price</p>
//                 <p className="text-xl font-bold text-purple-500">
//                   ₹{selectedGift.price}
//                 </p>
//               </div>
//               <div className="text-right">
//                 <p className="text-xs text-gray-500">You Save</p>
//                 <p className="text-sm font-bold text-green-500">
//                   ₹{selectedGift.originalPrice - selectedGift.price}
//                 </p>
//               </div>
//             </div>

//             <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-indigo-600 transition-all">
//               Buy Bundle
//             </button>
//           </Modal>
//         )}
//       </AnimatePresence>

//       <Footer />
//     </div>
//   );
// };

// export default AIGiftFinder;

// src/pages/ai-stylist/AIGiftFinder.jsx
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// ✅ Icons - Valid Lucide React icons only
import {
  Gift,
  Sparkles,
  Heart,
  Share2,
  Save,
  ShoppingBag,
  CheckCircle,
  AlertCircle,
  Info,
  ArrowRight,
  ArrowLeft,
  Plus,
  X,
  Edit,
  Trash2,
  Copy,
  Download,
  Filter,
  Sliders,
  ChevronDown,
  ChevronUp,
  Search,
  User,
  Users,
  UserPlus,
  Calendar,
  Clock,
  MapPin,
  Globe,
  Link,
  Star,
  Award,
  Crown,
  Medal,
  Trophy,
  Zap,
  Flame,
  Coffee,
  Briefcase,
  Umbrella,
  Sun,
  Moon,
  Cloud,
  CloudRain,
  Wind,
  Thermometer,
  PartyPopper,
  HeartHandshake,
  Flower2,
  Leaf,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Wallet,
  Book,
  Headphones,
  Camera,
  Gamepad,
  Smartphone,
  Laptop,
  Tablet,
  Speaker,
  Utensils,
  Home,
  Car,
  Bike,
  Plane,
  Train,
  Ship,
  Bus,
  Palette,
  Video,
  Feather,
  Minus,
  Square,
  Maximize2,
  Coins,
  CreditCard,
  Diamond,
  Cake,
} from "lucide-react";

// ✅ Common Components - Fixed paths
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";

// ✅ Animation variants
const animations = {
  fadeIn: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3 },
    },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  },
  slideIn: {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: { duration: 0.2 },
    },
  },
  popIn: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.2 },
    },
  },
};

// ✅ Relationship types for gift giving
const RELATIONSHIPS = [
  { id: "spouse", label: "Spouse", icon: Heart, color: "#ec4899", emoji: "💑" },
  {
    id: "partner",
    label: "Partner",
    icon: HeartHandshake,
    color: "#f43f5e",
    emoji: "💕",
  },
  { id: "parent", label: "Parent", icon: Users, color: "#3b82f6", emoji: "👪" },
  { id: "child", label: "Child", icon: User, color: "#10b981", emoji: "👶" },
  {
    id: "sibling",
    label: "Sibling",
    icon: Users,
    color: "#8b5cf6",
    emoji: "👥",
  },
  { id: "friend", label: "Friend", icon: Users, color: "#f59e0b", emoji: "🤝" },
  {
    id: "colleague",
    label: "Colleague",
    icon: Briefcase,
    color: "#64748b",
    emoji: "💼",
  },
  { id: "boss", label: "Boss", icon: Award, color: "#475569", emoji: "👔" },
  {
    id: "employee",
    label: "Employee",
    icon: User,
    color: "#94a3b8",
    emoji: "👤",
  },
  {
    id: "teacher",
    label: "Teacher",
    icon: Book,
    color: "#f97316",
    emoji: "📚",
  },
  { id: "doctor", label: "Doctor", icon: Heart, color: "#ef4444", emoji: "⚕️" },
  {
    id: "neighbor",
    label: "Neighbor",
    icon: Home,
    color: "#14b8a6",
    emoji: "🏠",
  },
];

// ✅ Occasions for gift giving
const OCCASIONS = [
  {
    id: "birthday",
    name: "Birthday",
    icon: Cake,
    color: "#ec4899",
    emoji: "🎂",
    advance: 7,
  },
  {
    id: "anniversary",
    name: "Anniversary",
    icon: Heart,
    color: "#f43f5e",
    emoji: "💍",
    advance: 14,
  },
  {
    id: "wedding",
    name: "Wedding",
    icon: HeartHandshake,
    color: "#8b5cf6",
    emoji: "💒",
    advance: 30,
  },
  {
    id: "engagement",
    name: "Engagement",
    icon: Diamond,
    color: "#f59e0b",
    emoji: "💎",
    advance: 21,
  },
  {
    id: "graduation",
    name: "Graduation",
    icon: Award,
    color: "#3b82f6",
    emoji: "🎓",
    advance: 14,
  },
  {
    id: "promotion",
    name: "Promotion",
    icon: Trophy,
    color: "#10b981",
    emoji: "🏆",
    advance: 5,
  },
  {
    id: "retirement",
    name: "Retirement",
    icon: Coffee,
    color: "#64748b",
    emoji: "☕",
    advance: 30,
  },
  {
    id: "housewarming",
    name: "Housewarming",
    icon: Home,
    color: "#f97316",
    emoji: "🏠",
    advance: 14,
  },
  {
    id: "baby-shower",
    name: "Baby Shower",
    icon: Gift,
    color: "#ec4899",
    emoji: "👶",
    advance: 21,
  },
  {
    id: "diwali",
    name: "Diwali",
    icon: Flower2,
    color: "#f59e0b",
    emoji: "🪔",
    advance: 15,
  },
  {
    id: "eid",
    name: "Eid",
    icon: Moon,
    color: "#10b981",
    emoji: "🌙",
    advance: 15,
  },
  {
    id: "christmas",
    name: "Christmas",
    icon: Gift,
    color: "#ef4444",
    emoji: "🎄",
    advance: 20,
  },
  {
    id: "new-year",
    name: "New Year",
    icon: PartyPopper,
    color: "#8b5cf6",
    emoji: "🎉",
    advance: 10,
  },
  {
    id: "valentine",
    name: "Valentine's Day",
    icon: Heart,
    color: "#ec4899",
    emoji: "❤️",
    advance: 7,
  },
  {
    id: "mothers-day",
    name: "Mother's Day",
    icon: Flower2,
    color: "#f43f5e",
    emoji: "🌹",
    advance: 10,
  },
  {
    id: "fathers-day",
    name: "Father's Day",
    icon: User,
    color: "#3b82f6",
    emoji: "👔",
    advance: 10,
  },
  {
    id: "rakhi",
    name: "Raksha Bandhan",
    icon: Heart,
    color: "#ec4899",
    emoji: "🎀",
    advance: 10,
  },
];

// ✅ Gift categories
const GIFT_CATEGORIES = [
  { id: "fashion", name: "Fashion", icon: Shirt, color: "#ec4899" },
  { id: "accessories", name: "Accessories", icon: Watch, color: "#8b5cf6" },
  { id: "jewelry", name: "Jewelry", icon: Gem, color: "#f59e0b" },
  {
    id: "electronics",
    name: "Electronics",
    icon: Smartphone,
    color: "#3b82f6",
  },
  { id: "home", name: "Home & Living", icon: Home, color: "#10b981" },
  { id: "kitchen", name: "Kitchen", icon: Coffee, color: "#f97316" },
  {
    id: "beauty",
    name: "Beauty & Personal Care",
    icon: Heart,
    color: "#ec4899",
  },
  { id: "books", name: "Books", icon: Book, color: "#64748b" },
  { id: "sports", name: "Sports & Fitness", icon: Gamepad, color: "#ef4444" },
  { id: "toys", name: "Toys & Games", icon: Gamepad, color: "#f43f5e" },
  { id: "travel", name: "Travel", icon: Plane, color: "#14b8a6" },
  { id: "food", name: "Food & Beverages", icon: Coffee, color: "#f59e0b" },
];

// ✅ Sample gift recommendations
const SAMPLE_GIFTS = [
  {
    id: 1001,
    name: "Titan Raga Analog Watch",
    category: "accessories",
    subcategory: "watch",
    price: 3999,
    originalPrice: 5999,
    discount: 33,
    brand: "Titan",
    rating: 4.5,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
    occasions: ["birthday", "anniversary", "valentine"],
    relationships: ["spouse", "partner", "parent"],
    gender: "female",
    ageRange: [25, 60],
    tags: ["elegant", "premium", "gift-worthy"],
    inStock: true,
    affiliate: "titan",
  },
  {
    id: 1002,
    name: "Fastrack Analog Watch",
    category: "accessories",
    subcategory: "watch",
    price: 1995,
    originalPrice: 2995,
    discount: 33,
    brand: "Fastrack",
    rating: 4.3,
    reviews: 3456,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
    occasions: ["birthday", "graduation", "promotion"],
    relationships: ["sibling", "friend", "colleague"],
    gender: "male",
    ageRange: [18, 35],
    tags: ["sporty", "casual", "trendy"],
    inStock: true,
    affiliate: "fastrack",
  },
  {
    id: 1003,
    name: "Tanishq Gold Necklace",
    category: "jewelry",
    subcategory: "necklace",
    price: 24999,
    originalPrice: 29999,
    discount: 16,
    brand: "Tanishq",
    rating: 4.8,
    reviews: 567,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
    occasions: ["wedding", "anniversary", "engagement"],
    relationships: ["spouse", "partner", "parent"],
    gender: "female",
    ageRange: [25, 70],
    tags: ["traditional", "premium", "heirloom"],
    inStock: true,
    affiliate: "tanishq",
  },
  {
    id: 1004,
    name: "Samsung Galaxy Buds2 Pro",
    category: "electronics",
    subcategory: "audio",
    price: 9999,
    originalPrice: 11999,
    discount: 16,
    brand: "Samsung",
    rating: 4.6,
    reviews: 2345,
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
    occasions: ["birthday", "promotion", "graduation"],
    relationships: ["sibling", "friend", "colleague"],
    gender: "unisex",
    ageRange: [15, 50],
    tags: ["tech", "wireless", "premium"],
    inStock: true,
    affiliate: "samsung",
  },
  {
    id: 1005,
    name: "Forest Essentials Gift Hamper",
    category: "beauty",
    subcategory: "skincare",
    price: 2999,
    originalPrice: 3999,
    discount: 25,
    brand: "Forest Essentials",
    rating: 4.7,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
    occasions: ["diwali", "eid", "mothers-day"],
    relationships: ["parent", "spouse", "friend"],
    gender: "female",
    ageRange: [20, 60],
    tags: ["luxury", "natural", "gift-set"],
    inStock: true,
    affiliate: "nykaa",
  },
  {
    id: 1006,
    name: "Prestige Smart Grill",
    category: "kitchen",
    subcategory: "appliance",
    price: 3999,
    originalPrice: 5499,
    discount: 27,
    brand: "Prestige",
    rating: 4.4,
    reviews: 1567,
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500",
    occasions: ["housewarming", "anniversary", "diwali"],
    relationships: ["parent", "colleague", "neighbor"],
    gender: "unisex",
    ageRange: [25, 70],
    tags: ["useful", "kitchen", "appliance"],
    inStock: true,
    affiliate: "amazon",
  },
  {
    id: 1007,
    name: "Levi's Denim Jacket",
    category: "fashion",
    subcategory: "jacket",
    price: 3999,
    originalPrice: 5999,
    discount: 33,
    brand: "Levi's",
    rating: 4.5,
    reviews: 3456,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    occasions: ["birthday", "christmas", "new-year"],
    relationships: ["sibling", "friend", "child"],
    gender: "male",
    ageRange: [15, 40],
    tags: ["stylish", "denim", "casual"],
    inStock: true,
    affiliate: "myntra",
  },
  {
    id: 1008,
    name: "Kindle Paperwhite",
    category: "electronics",
    subcategory: "ebook",
    price: 12999,
    originalPrice: 14999,
    discount: 13,
    brand: "Amazon",
    rating: 4.7,
    reviews: 5678,
    image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=500",
    occasions: ["birthday", "graduation", "retirement"],
    relationships: ["parent", "friend", "colleague"],
    gender: "unisex",
    ageRange: [20, 80],
    tags: ["reading", "tech", "useful"],
    inStock: true,
    affiliate: "amazon",
  },
];

// ✅ Gift bundles
const GIFT_BUNDLES = [
  {
    id: 2001,
    name: "Romantic Anniversary Bundle",
    price: 9999,
    originalPrice: 14999,
    discount: 33,
    items: [1001, 1003],
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
    occasions: ["anniversary", "valentine"],
    relationships: ["spouse", "partner"],
    rating: 4.9,
  },
  {
    id: 2002,
    name: "Tech Lover's Bundle",
    price: 19999,
    originalPrice: 26998,
    discount: 26,
    items: [1004, 1008],
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500",
    occasions: ["birthday", "promotion", "graduation"],
    relationships: ["sibling", "friend", "colleague"],
    rating: 4.7,
  },
  {
    id: 2003,
    name: "Pamper Her Gift Set",
    price: 4999,
    originalPrice: 7998,
    discount: 37,
    items: [1005, 1010],
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500",
    occasions: ["birthday", "diwali", "mothers-day"],
    relationships: ["mother", "sister", "girlfriend"],
    rating: 4.8,
  },
];

// ✅ Interest options
const interestOptions = [
  { id: "fashion", label: "Fashion", icon: Shirt },
  { id: "tech", label: "Technology", icon: Smartphone },
  { id: "books", label: "Reading", icon: Book },
  { id: "music", label: "Music", icon: Headphones },
  { id: "sports", label: "Sports", icon: Gamepad },
  { id: "cooking", label: "Cooking", icon: Utensils },
  { id: "travel", label: "Travel", icon: Plane },
  { id: "fitness", label: "Fitness", icon: Gamepad },
  { id: "art", label: "Art", icon: Palette },
  { id: "photography", label: "Photography", icon: Camera },
  { id: "gaming", label: "Gaming", icon: Gamepad },
  { id: "movies", label: "Movies", icon: Video },
];

// ✅ Personality traits
const personalityOptions = [
  { id: "practical", label: "Practical", emoji: "🔧" },
  { id: "sentimental", label: "Sentimental", emoji: "💝" },
  { id: "adventurous", label: "Adventurous", emoji: "🧗" },
  { id: "creative", label: "Creative", emoji: "🎨" },
  { id: "minimalist", label: "Minimalist", emoji: "⚪" },
  { id: "luxury", label: "Loves Luxury", emoji: "💎" },
  { id: "fun-loving", label: "Fun-loving", emoji: "🎉" },
  { id: "relaxed", label: "Relaxed", emoji: "😌" },
];

const AIGiftFinder = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // ✅ State
  const [step, setStep] = useState(1);
  const [recipient, setRecipient] = useState({
    relationship: "",
    gender: "",
    age: "",
    interests: [],
    personality: [],
    budget: "",
  });
  const [occasion, setOccasion] = useState({
    type: "",
    date: "",
    message: "",
  });
  const [budget, setBudget] = useState({ min: 500, max: 5000 });
  const [gifts, setGifts] = useState([]);
  const [bundles, setBundles] = useState([]);
  const [selectedGift, setSelectedGift] = useState(null);
  const [savedGifts, setSavedGifts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [showBundleModal, setShowBundleModal] = useState(false);
  const [giftHistory, setGiftHistory] = useState([]);
  const [aiSuggestions, setAiSuggestions] = useState([]);

  // ✅ Handle gift search
  const searchGifts = useCallback(() => {
    if (!recipient.relationship || !occasion.type) {
      setError("Please fill in recipient and occasion details");
      setTimeout(() => setError(""), 3000);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const filtered = SAMPLE_GIFTS.filter((gift) => {
        if (!gift.relationships.includes(recipient.relationship)) return false;
        if (!gift.occasions.includes(occasion.type)) return false;
        if (
          recipient.gender &&
          gift.gender !== "unisex" &&
          gift.gender !== recipient.gender
        )
          return false;
        if (gift.price < budget.min || gift.price > budget.max) return false;
        return true;
      });
      const filteredBundles = GIFT_BUNDLES.filter((bundle) => {
        if (!bundle.relationships.includes(recipient.relationship))
          return false;
        if (!bundle.occasions.includes(occasion.type)) return false;
        if (bundle.price < budget.min || bundle.price > budget.max)
          return false;
        return true;
      });
      setGifts(filtered);
      setBundles(filteredBundles);
      setStep(4);
      setLoading(false);
      if (filtered.length === 0) {
        setError("No gifts found. Try adjusting your criteria.");
      } else {
        setSuccess(`✨ Found ${filtered.length} perfect gifts for you!`);
      }
      setTimeout(() => {
        setSuccess("");
        setError("");
      }, 3000);
    }, 2000);
  }, [recipient, occasion, budget]);

  // ✅ Save gift
  const saveGift = (gift) => {
    if (savedGifts.includes(gift.id)) {
      setSavedGifts((prev) => prev.filter((id) => id !== gift.id));
      setSuccess("❌ Gift removed from saved");
    } else {
      setSavedGifts((prev) => [...prev, gift.id]);
      setSuccess("✅ Gift saved to your collection!");
    }
    setTimeout(() => setSuccess(""), 2000);
  };

  // ✅ Add to cart
  const addToCart = (gift) => {
    setSuccess(`✅ ${gift.name} added to cart!`);
    setTimeout(() => setSuccess(""), 2000);
  };

  // ✅ Buy now
  const buyNow = (gift) => {
    setSuccess(`✅ Proceeding to checkout with ${gift.name}`);
    setTimeout(() => setSuccess(""), 2000);
  };

  // ✅ Schedule reminder
  const scheduleReminder = (gift, occ) => {
    setSuccess(
      `🔔 Reminder set for ${occ.type}! We'll notify you 3 days before.`,
    );
    setTimeout(() => setSuccess(""), 3000);
  };

  // ✅ Get AI suggestions
  const getAiSuggestions = () => {
    const suggestions = [];
    if (
      recipient.relationship === "spouse" ||
      recipient.relationship === "partner"
    ) {
      suggestions.push({
        id: 1,
        text: "Consider jewelry or watches for romantic occasions",
        icon: Gem,
      });
      suggestions.push({
        id: 2,
        text: "Personalized gifts like photo albums work great",
        icon: Heart,
      });
    }
    if (recipient.relationship === "parent") {
      suggestions.push({
        id: 3,
        text: "Practical gifts like kitchen appliances are appreciated",
        icon: Coffee,
      });
      suggestions.push({
        id: 4,
        text: "Health & wellness products make thoughtful gifts",
        icon: Heart,
      });
    }
    if (recipient.relationship === "friend") {
      suggestions.push({
        id: 5,
        text: "Trendy fashion accessories are always safe",
        icon: Watch,
      });
      suggestions.push({
        id: 6,
        text: "Experience gifts like spa vouchers work well",
        icon: Gift,
      });
    }
    setAiSuggestions(suggestions);
  };

  useEffect(() => {
    if (recipient.relationship) getAiSuggestions();
  }, [recipient.relationship]);

  return (
    <div
      className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
        {/* ✅ Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8 lg:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            <Gift size={14} className="sm:w-4 sm:h-4" />
            <span>AI GIFT FINDER</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Find the Perfect Gift
            </span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
            Tell us about the recipient and occasion. Our AI finds thoughtful
            gifts they'll love.
          </p>
        </motion.div>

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
                <CheckCircle
                  size={16}
                  className="text-green-500 flex-shrink-0"
                />
                <span className="text-xs sm:text-sm text-green-700 dark:text-green-300">
                  {success}
                </span>
              </div>
            </motion.div>
          )}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 z-50 max-w-sm"
            >
              <div className="bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-red-700 dark:text-red-300">
                  {error}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ✅ Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all ${step >= s ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white" : isDark ? "bg-gray-800 text-gray-400" : "bg-gray-200 text-gray-600"}`}
              >
                {step > s ? (
                  <CheckCircle size={12} className="sm:w-4 sm:h-4" />
                ) : (
                  s
                )}
              </div>
              {s < 4 && (
                <div
                  className={`w-8 sm:w-12 h-0.5 sm:h-1 mx-1 sm:mx-2 rounded-full transition-all ${step > s ? "bg-gradient-to-r from-purple-500 to-indigo-500" : isDark ? "bg-gray-800" : "bg-gray-200"}`}
                />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* ✅ Step 1: Recipient Info */}
          {step === 1 && (
            <motion.div
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`max-w-2xl mx-auto p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-4">
                Who are you buying for?
              </h2>

              {/* Relationship */}
              <div className="mb-4">
                <label className="text-xs font-medium mb-2 block">
                  Relationship *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {RELATIONSHIPS.map((rel) => {
                    const Icon = rel.icon;
                    const isSelected = recipient.relationship === rel.id;
                    return (
                      <button
                        key={rel.id}
                        onClick={() =>
                          setRecipient({ ...recipient, relationship: rel.id })
                        }
                        className={`p-2 rounded-lg border-2 transition-all ${isSelected ? "border-purple-500 bg-purple-500/10" : isDark ? "border-gray-700 hover:border-gray-600" : "border-gray-200 hover:border-gray-300"}`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon size={14} style={{ color: rel.color }} />
                          <span className="text-xs">{rel.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gender */}
              <div className="mb-4">
                <label className="text-xs font-medium mb-2 block">
                  Gender (Optional)
                </label>
                <div className="flex gap-2">
                  {["male", "female", "unisex"].map((g) => (
                    <button
                      key={g}
                      onClick={() => setRecipient({ ...recipient, gender: g })}
                      className={`flex-1 p-2 rounded-lg border-2 transition-all capitalize ${recipient.gender === g ? "border-purple-500 bg-purple-500/10" : isDark ? "border-gray-700 hover:border-gray-600" : "border-gray-200 hover:border-gray-300"}`}
                    >
                      <span className="text-xs">{g}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Range */}
              <div className="mb-4">
                <label className="text-xs font-medium mb-2 block">
                  Age Range (Optional)
                </label>
                <select
                  value={recipient.age}
                  onChange={(e) =>
                    setRecipient({ ...recipient, age: e.target.value })
                  }
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-purple-500 focus:outline-none`}
                >
                  <option value="">Select age range</option>
                  <option value="0-12">0-12 years</option>
                  <option value="13-17">13-17 years</option>
                  <option value="18-25">18-25 years</option>
                  <option value="26-35">26-35 years</option>
                  <option value="36-50">36-50 years</option>
                  <option value="51-65">51-65 years</option>
                  <option value="65+">65+ years</option>
                </select>
              </div>

              {/* Interests */}
              <div className="mb-4">
                <label className="text-xs font-medium mb-2 block">
                  Interests (Select multiple)
                </label>
                <div className="flex flex-wrap gap-2">
                  {interestOptions.map((interest) => {
                    const Icon = interest.icon;
                    const isSelected = recipient.interests?.includes(
                      interest.id,
                    );
                    return (
                      <button
                        key={interest.id}
                        onClick={() => {
                          const newInterests = isSelected
                            ? recipient.interests.filter(
                                (i) => i !== interest.id,
                              )
                            : [...(recipient.interests || []), interest.id];
                          setRecipient({
                            ...recipient,
                            interests: newInterests,
                          });
                        }}
                        className={`px-2 py-1 rounded-full text-[10px] border-2 transition-all flex items-center gap-1 ${isSelected ? "border-purple-500 bg-purple-500/10 text-purple-500" : isDark ? "border-gray-700 hover:border-gray-600" : "border-gray-200 hover:border-gray-300"}`}
                      >
                        <Icon size={10} />
                        {interest.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Personality */}
              <div className="mb-6">
                <label className="text-xs font-medium mb-2 block">
                  Personality Traits (Select multiple)
                </label>
                <div className="flex flex-wrap gap-2">
                  {personalityOptions.map((trait) => {
                    const isSelected = recipient.personality?.includes(
                      trait.id,
                    );
                    return (
                      <button
                        key={trait.id}
                        onClick={() => {
                          const newPersonality = isSelected
                            ? recipient.personality.filter(
                                (p) => p !== trait.id,
                              )
                            : [...(recipient.personality || []), trait.id];
                          setRecipient({
                            ...recipient,
                            personality: newPersonality,
                          });
                        }}
                        className={`px-2 py-1 rounded-full text-[10px] border-2 transition-all ${isSelected ? "border-purple-500 bg-purple-500/10 text-purple-500" : isDark ? "border-gray-700 hover:border-gray-600" : "border-gray-200 hover:border-gray-300"}`}
                      >
                        {trait.emoji} {trait.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* AI Suggestions */}
              {aiSuggestions.length > 0 && (
                <div className="mb-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <p className="text-xs font-medium mb-2 flex items-center gap-1">
                    <Sparkles size={12} className="text-purple-500" />
                    AI Gift Suggestions
                  </p>
                  <div className="space-y-1">
                    {aiSuggestions.map((suggestion) => (
                      <p
                        key={suggestion.id}
                        className="text-[10px] text-gray-600 dark:text-gray-400 flex items-start gap-1"
                      >
                        <span className="text-purple-500">•</span>
                        {suggestion.text}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex gap-2">
                <button
                  onClick={() => setStep(2)}
                  disabled={!recipient.relationship}
                  className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-indigo-600 transition-all disabled:opacity-50"
                >
                  Next: Occasion
                </button>
              </div>
            </motion.div>
          )}

          {/* ✅ Step 2: Occasion */}
          {step === 2 && (
            <motion.div
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`max-w-2xl mx-auto p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-4">
                What's the occasion?
              </h2>

              {/* Occasion Type */}
              <div className="mb-4">
                <label className="text-xs font-medium mb-2 block">
                  Occasion *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {OCCASIONS.map((occ) => {
                    const Icon = occ.icon;
                    const isSelected = occasion.type === occ.id;
                    return (
                      <button
                        key={occ.id}
                        onClick={() =>
                          setOccasion({ ...occasion, type: occ.id })
                        }
                        className={`p-2 rounded-lg border-2 transition-all ${isSelected ? "border-purple-500 bg-purple-500/10" : isDark ? "border-gray-700 hover:border-gray-600" : "border-gray-200 hover:border-gray-300"}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{occ.emoji}</span>
                          <span className="text-xs">{occ.name}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date */}
              <div className="mb-4">
                <label className="text-xs font-medium mb-2 block">
                  Date (Optional)
                </label>
                <input
                  type="date"
                  value={occasion.date}
                  onChange={(e) =>
                    setOccasion({ ...occasion, date: e.target.value })
                  }
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-purple-500 focus:outline-none`}
                />
              </div>

              {/* Personal Message */}
              <div className="mb-6">
                <label className="text-xs font-medium mb-2 block">
                  Personal Message (Optional)
                </label>
                <textarea
                  value={occasion.message}
                  onChange={(e) =>
                    setOccasion({ ...occasion, message: e.target.value })
                  }
                  rows={2}
                  placeholder="Add a personal touch..."
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-purple-500 focus:outline-none`}
                />
              </div>

              {/* Navigation */}
              <div className="flex gap-2">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!occasion.type}
                  className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-indigo-600 transition-all disabled:opacity-50"
                >
                  Next: Budget
                </button>
              </div>
            </motion.div>
          )}

          {/* ✅ Step 3: Budget */}
          {step === 3 && (
            <motion.div
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`max-w-2xl mx-auto p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-4">
                What's your budget?
              </h2>

              {/* Budget Range */}
              <div className="mb-6">
                <label className="text-xs font-medium mb-2 block">
                  Budget Range (₹)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="100"
                    max="100000"
                    step="100"
                    value={budget.max}
                    onChange={(e) =>
                      setBudget({ ...budget, max: parseInt(e.target.value) })
                    }
                    className="flex-1"
                  />
                  <span className="text-xs font-medium">
                    ₹{budget.max.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                  <span>₹100</span>
                  <span>₹1,000</span>
                  <span>₹5,000</span>
                  <span>₹10,000</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              {/* Quick Budget Selectors */}
              <div className="mb-6">
                <label className="text-xs font-medium mb-2 block">
                  Quick Select
                </label>
                <div className="flex flex-wrap gap-2">
                  {[500, 1000, 2000, 5000, 10000, 25000, 50000, 100000].map(
                    (amount) => (
                      <button
                        key={amount}
                        onClick={() => setBudget({ ...budget, max: amount })}
                        className={`px-3 py-1 rounded-full text-[10px] border-2 transition-all ${budget.max === amount ? "border-purple-500 bg-purple-500/10 text-purple-500" : isDark ? "border-gray-700 hover:border-gray-600" : "border-gray-200 hover:border-gray-300"}`}
                      >
                        ₹{amount.toLocaleString()}
                      </button>
                    ),
                  )}
                </div>
              </div>

              {/* Gift Suggestions by Price */}
              <div className="mb-6 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-xs font-medium mb-2">What you can get:</p>
                <ul className="space-y-1 text-[10px] text-gray-600 dark:text-gray-400">
                  {budget.max < 1000 && (
                    <>
                      <li>• Fashion accessories (scarves, wallets)</li>
                      <li>• Books and stationery</li>
                      <li>• Small beauty products</li>
                    </>
                  )}
                  {budget.max >= 1000 && budget.max < 5000 && (
                    <>
                      <li>• Branded fashion items</li>
                      <li>• Smart watches and earphones</li>
                      <li>• Premium beauty hampers</li>
                    </>
                  )}
                  {budget.max >= 5000 && budget.max < 20000 && (
                    <>
                      <li>• Designer wear and jewelry</li>
                      <li>• Tablets and e-readers</li>
                      <li>• Home appliances</li>
                    </>
                  )}
                  {budget.max >= 20000 && (
                    <>
                      <li>• Luxury watches and jewelry</li>
                      <li>• Premium gadgets</li>
                      <li>• Designer handbags</li>
                    </>
                  )}
                </ul>
              </div>

              {/* Navigation */}
              <div className="flex gap-2">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={searchGifts}
                  disabled={loading}
                  className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-indigo-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Searching...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} />
                      <span>Find Gifts</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* ✅ Step 4: Results */}
          {step === 4 && (
            <motion.div
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {/* Results Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold">Recommended Gifts</h2>
                  <p className="text-xs text-gray-500">
                    Based on{" "}
                    {
                      RELATIONSHIPS.find((r) => r.id === recipient.relationship)
                        ?.label
                    }{" "}
                    for {OCCASIONS.find((o) => o.id === occasion.type)?.name}
                  </p>
                </div>
                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-purple-500 hover:underline flex items-center gap-1"
                >
                  <ArrowLeft size={12} />
                  Start Over
                </button>
              </div>

              {/* Gift Bundles */}
              {bundles.length > 0 && (
                <div
                  className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                >
                  <h3 className="text-xs font-semibold mb-3 flex items-center gap-1">
                    <Gift size={14} className="text-purple-500" />
                    Recommended Gift Bundles
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {bundles.map((bundle) => (
                      <div
                        key={bundle.id}
                        className={`p-3 rounded-lg border-2 ${isDark ? "border-gray-700" : "border-gray-200"} hover:border-purple-500 transition-all cursor-pointer`}
                        onClick={() => {
                          setSelectedGift(bundle);
                          setShowBundleModal(true);
                        }}
                      >
                        <div
                          className="h-32 bg-cover bg-center rounded-lg mb-2"
                          style={{ backgroundImage: `url(${bundle.image})` }}
                        />
                        <h4 className="text-xs font-semibold">{bundle.name}</h4>
                        <div className="flex items-center justify-between mt-1">
                          <div>
                            <span className="text-sm font-bold text-purple-500">
                              ₹{bundle.price}
                            </span>
                            <span className="text-[10px] text-gray-400 line-through ml-1">
                              ₹{bundle.originalPrice}
                            </span>
                          </div>
                          <span className="text-[10px] px-1.5 py-0.5 bg-green-500 text-white rounded-full">
                            {bundle.discount}% off
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-1">
                          {bundle.items.length} items in bundle
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Individual Gifts */}
              <div
                className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h3 className="text-xs font-semibold mb-3">Individual Gifts</h3>
                {gifts.length === 0 ? (
                  <div className="text-center py-8">
                    <Gift size={32} className="mx-auto text-gray-400 mb-2" />
                    <p className="text-xs text-gray-500">
                      No gifts found. Try adjusting your criteria.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                    {gifts.map((gift) => (
                      <div
                        key={gift.id}
                        className={`p-2 rounded-lg border-2 ${isDark ? "border-gray-700" : "border-gray-200"} hover:border-purple-500 transition-all cursor-pointer`}
                        onClick={() => {
                          setSelectedGift(gift);
                          setShowGiftModal(true);
                        }}
                      >
                        <div
                          className="h-24 bg-cover bg-center rounded-lg mb-2"
                          style={{ backgroundImage: `url(${gift.image})` }}
                        />
                        <h4 className="text-xs font-semibold truncate">
                          {gift.name}
                        </h4>
                        <p className="text-[10px] text-gray-500">
                          {gift.brand}
                        </p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs font-bold text-purple-500">
                            ₹{gift.price}
                          </span>
                          <div className="flex items-center gap-0.5">
                            <Star
                              size={8}
                              className="fill-yellow-400 text-yellow-400"
                            />
                            <span className="text-[8px]">{gift.rating}</span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            saveGift(gift);
                          }}
                          className="mt-2 w-full py-1 text-[8px] border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                        >
                          {savedGifts.includes(gift.id)
                            ? "Saved ✓"
                            : "Save Gift"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Gift History */}
              {giftHistory.length > 0 && (
                <div
                  className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                >
                  <h3 className="text-xs font-semibold mb-3">
                    Recently Viewed
                  </h3>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {giftHistory.map((gift) => (
                      <div
                        key={gift.id}
                        className="flex-shrink-0 w-16 text-center cursor-pointer"
                        onClick={() => {
                          setSelectedGift(gift);
                          setShowGiftModal(true);
                        }}
                      >
                        <div
                          className="w-16 h-16 rounded-lg bg-cover bg-center mb-1"
                          style={{ backgroundImage: `url(${gift.image})` }}
                        />
                        <p className="text-[8px] truncate">{gift.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ✅ Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      {/* ✅ Gift Detail Modal */}
      <AnimatePresence>
        {showGiftModal && selectedGift && (
          <Modal isOpen={showGiftModal} onClose={() => setShowGiftModal(false)}>
            <div className="flex flex-col">
              <img
                src={selectedGift.image}
                alt={selectedGift.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-bold mb-1">{selectedGift.name}</h3>
              <p className="text-sm text-gray-500 mb-2">{selectedGift.brand}</p>

              {/* Price */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl font-bold text-purple-500">
                  ₹{selectedGift.price}
                </span>
                {selectedGift.originalPrice > selectedGift.price && (
                  <>
                    <span className="text-sm text-gray-400 line-through">
                      ₹{selectedGift.originalPrice}
                    </span>
                    <span className="text-xs px-2 py-1 bg-green-500 text-white rounded-full">
                      {selectedGift.discount}% off
                    </span>
                  </>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={
                        i < Math.floor(selectedGift.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                </div>
                <span className="text-xs">
                  {selectedGift.rating} ({selectedGift.reviews} reviews)
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {selectedGift.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Perfect for */}
              <div className="mb-4">
                <p className="text-xs font-medium mb-2">Perfect for</p>
                <div className="flex flex-wrap gap-1">
                  {selectedGift.occasions.map((occ) => {
                    const occasionData = OCCASIONS.find((o) => o.id === occ);
                    return (
                      <span
                        key={occ}
                        className="text-[10px] px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full"
                      >
                        {occasionData?.emoji} {occasionData?.name}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => addToCart(selectedGift)}
                  className="flex-1 py-2 bg-purple-500 text-white rounded-lg text-sm font-medium hover:bg-purple-600 transition-all"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => buyNow(selectedGift)}
                  className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg text-sm font-medium hover:from-purple-600 hover:to-indigo-600 transition-all"
                >
                  Buy Now
                </button>
              </div>

              {/* Schedule Reminder */}
              {occasion.date && (
                <button
                  onClick={() => scheduleReminder(selectedGift, occasion)}
                  className="mt-2 w-full py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-1"
                >
                  <Clock size={12} />
                  Set Reminder for{" "}
                  {new Date(occasion.date).toLocaleDateString()}
                </button>
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* ✅ Bundle Modal */}
      <AnimatePresence>
        {showBundleModal && selectedGift && (
          <Modal
            isOpen={showBundleModal}
            onClose={() => setShowBundleModal(false)}
          >
            <h3 className="text-lg font-bold mb-4">{selectedGift.name}</h3>
            <div className="space-y-3 mb-4">
              {selectedGift.items.map((itemId) => {
                const item = SAMPLE_GIFTS.find((g) => g.id === itemId);
                return item ? (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 dark:bg-gray-700"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-xs font-medium">{item.name}</p>
                      <p className="text-[10px] text-gray-500">{item.brand}</p>
                    </div>
                    <span className="text-sm font-bold text-purple-500">
                      ₹{item.price}
                    </span>
                  </div>
                ) : null;
              })}
            </div>
            <div className="flex items-center justify-between mb-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div>
                <p className="text-xs text-gray-500">Bundle Price</p>
                <p className="text-xl font-bold text-purple-500">
                  ₹{selectedGift.price}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">You Save</p>
                <p className="text-sm font-bold text-green-500">
                  ₹{selectedGift.originalPrice - selectedGift.price}
                </p>
              </div>
            </div>
            <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-indigo-600 transition-all">
              Buy Bundle
            </button>
          </Modal>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AIGiftFinder;
