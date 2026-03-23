// // src/pages/ai-stylist/AIStyleQuiz.jsx
// import React, { useState, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons
//   Sparkles,
//   Heart,
//   Shirt,
//   Footprints,
//   Watch,
//   Gem,
//   Umbrella,
//   Coffee,
//   Briefcase,
//   HeartHandshake,
//   PartyPopper,
//   Flower2,
//   Leaf,
//   Zap,
//   Flame,
//   Droplets,
//   Sun,
//   Moon,
//   Cloud,
//   CloudRain,
//   Wind,
//   Thermometer,
//   Palette,
//   Scissors,
//   Layers,
//   Award,
//   Crown,
//   Medal,
//   Trophy,
//   Star,
//   TrendingUp,
//   CheckCircle,
//   AlertCircle,
//   Info,
//   ArrowRight,
//   ArrowLeft,
//   RotateCw,
//   X,
//   User,
//   Users,
//   Calendar,
//   Clock,
//   MapPin,
//   Gift,
//   ShoppingBag,
//   Camera,
//   Upload,
//   RefreshCw,
//   Save,
//   Share2,
//   Download,
//   Filter,
//   Sliders,
//   ChevronDown,
//   ChevronUp,
//   Search,
//   HelpCircle,
//   Minus,
//   Square,
//   Maximize2,
//   Coins,
//   CreditCard,
//   Feather,
// } from "lucide-react";

// // Components
// import Navbar from "../../components/common/Navbar";
// import Footer from "../../components/common/Footer";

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
// };

// // Style categories
// const STYLE_CATEGORIES = [
//   {
//     id: "ethnic",
//     name: "Ethnic",
//     icon: Flower2,
//     emoji: "👘",
//     description: "Kurta, Saree, Lehenga",
//     color: "#ec4899",
//   },
//   {
//     id: "western",
//     name: "Western",
//     icon: Shirt,
//     emoji: "👔",
//     description: "Shirts, Jeans, Dresses",
//     color: "#3b82f6",
//   },
//   {
//     id: "indo-western",
//     name: "Indo-Western",
//     icon: Layers,
//     emoji: "🤵",
//     description: "Fusion wear",
//     color: "#8b5cf6",
//   },
//   {
//     id: "traditional",
//     name: "Traditional",
//     icon: Award,
//     emoji: "🎎",
//     description: "Classic Indian",
//     color: "#f59e0b",
//   },
//   {
//     id: "modern",
//     name: "Modern",
//     icon: Sparkles,
//     emoji: "🆕",
//     description: "Contemporary",
//     color: "#10b981",
//   },
//   {
//     id: "bohemian",
//     name: "Bohemian",
//     icon: Feather,
//     emoji: "🌺",
//     description: "Free-spirited",
//     color: "#f97316",
//   },
//   {
//     id: "minimalist",
//     name: "Minimalist",
//     icon: Minus,
//     emoji: "⚪",
//     description: "Simple, clean",
//     color: "#64748b",
//   },
//   {
//     id: "streetwear",
//     name: "Streetwear",
//     icon: Zap,
//     emoji: "🛹",
//     description: "Urban, cool",
//     color: "#ef4444",
//   },
//   {
//     id: "formal",
//     name: "Formal",
//     icon: Briefcase,
//     emoji: "👔",
//     description: "Business, office",
//     color: "#475569",
//   },
//   {
//     id: "casual",
//     name: "Casual",
//     icon: Coffee,
//     emoji: "👕",
//     description: "Everyday",
//     color: "#14b8a6",
//   },
//   {
//     id: "party",
//     name: "Party",
//     icon: PartyPopper,
//     emoji: "🎉",
//     description: "Night out",
//     color: "#ec4899",
//   },
//   {
//     id: "bridal",
//     name: "Bridal",
//     icon: Crown,
//     emoji: "👰",
//     description: "Wedding",
//     color: "#f43f5e",
//   },
// ];

// // Color preferences
// const COLOR_PALETTES = [
//   {
//     id: "earthy",
//     name: "Earthy",
//     colors: ["#8B4513", "#A0522D", "#CD853F", "#D2B48C", "#F4A460"],
//     emoji: "🌱",
//   },
//   {
//     id: "pastel",
//     name: "Pastel",
//     colors: ["#FFB6C1", "#E6E6FA", "#B0E0E6", "#98FB98", "#FFDAB9"],
//     emoji: "🌸",
//   },
//   {
//     id: "vibrant",
//     name: "Vibrant",
//     colors: ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF"],
//     emoji: "🌈",
//   },
//   {
//     id: "monochrome",
//     name: "Monochrome",
//     colors: ["#000000", "#333333", "#666666", "#999999", "#CCCCCC"],
//     emoji: "⚫",
//   },
//   {
//     id: "neutral",
//     name: "Neutral",
//     colors: ["#F5F5F5", "#E0E0E0", "#BDBDBD", "#9E9E9E", "#757575"],
//     emoji: "🩶",
//   },
//   {
//     id: "royal",
//     name: "Royal",
//     colors: ["#800080", "#4B0082", "#000080", "#8B0000", "#006400"],
//     emoji: "👑",
//   },
// ];

// // Fabric preferences
// const FABRIC_PREFERENCES = [
//   {
//     id: "cotton",
//     name: "Cotton",
//     emoji: "🌿",
//     description: "Breathable, everyday",
//   },
//   {
//     id: "silk",
//     name: "Silk",
//     emoji: "✨",
//     description: "Luxurious, traditional",
//   },
//   { id: "linen", name: "Linen", emoji: "🍃", description: "Light, summer" },
//   { id: "wool", name: "Wool", emoji: "🐑", description: "Warm, winter" },
//   { id: "denim", name: "Denim", emoji: "👖", description: "Casual, durable" },
//   {
//     id: "polyester",
//     name: "Polyester",
//     emoji: "🧵",
//     description: "Affordable, versatile",
//   },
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
//     description: "Rustic, eco-friendly",
//   },
// ];

// // Fit preferences
// const FIT_PREFERENCES = [
//   {
//     id: "slim",
//     name: "Slim Fit",
//     icon: Minus,
//     emoji: "📏",
//     description: "Tailored, body-hugging",
//   },
//   {
//     id: "regular",
//     name: "Regular Fit",
//     icon: Square,
//     emoji: "👔",
//     description: "Classic, comfortable",
//   },
//   {
//     id: "relaxed",
//     name: "Relaxed Fit",
//     icon: Maximize2,
//     emoji: "👕",
//     description: "Loose, casual",
//   },
//   {
//     id: "oversized",
//     name: "Oversized",
//     icon: Maximize2,
//     emoji: "🧥",
//     description: "Trendy, baggy",
//   },
// ];

// // Price preferences
// const PRICE_PREFERENCES = [
//   {
//     id: "budget",
//     name: "Budget",
//     range: "Under ₹1,000",
//     emoji: "💰",
//     icon: Coins,
//   },
//   {
//     id: "economy",
//     name: "Economy",
//     range: "₹1,000 - ₹2,500",
//     emoji: "💳",
//     icon: CreditCard,
//   },
//   {
//     id: "moderate",
//     name: "Moderate",
//     range: "₹2,500 - ₹5,000",
//     emoji: "💎",
//     icon: Gem,
//   },
//   {
//     id: "premium",
//     name: "Premium",
//     range: "₹5,000 - ₹10,000",
//     emoji: "👑",
//     icon: Crown,
//   },
//   { id: "luxury", name: "Luxury", range: "₹10,000+", emoji: "💎", icon: Award },
// ];

// // Shopping habits
// const SHOPPING_HABITS = [
//   {
//     id: "trendy",
//     name: "Trendy",
//     emoji: "📈",
//     description: "Follow latest fashion",
//   },
//   {
//     id: "classic",
//     name: "Classic",
//     emoji: "⌛",
//     description: "Timeless pieces",
//   },
//   {
//     id: "minimalist",
//     name: "Minimalist",
//     emoji: "⚪",
//     description: "Buy less, choose better",
//   },
//   {
//     id: "impulsive",
//     name: "Impulsive",
//     emoji: "⚡",
//     description: "Shop on a whim",
//   },
//   {
//     id: "planned",
//     name: "Planned",
//     emoji: "📅",
//     description: "Plan purchases",
//   },
//   {
//     id: "sale-hunter",
//     name: "Sale Hunter",
//     emoji: "🏷️",
//     description: "Wait for discounts",
//   },
// ];

// // Occasion options
// const OCCASION_OPTIONS = [
//   "casual",
//   "formal",
//   "party",
//   "festival",
//   "wedding",
//   "date",
//   "sports",
//   "travel",
// ];

// // Style icons (for the summary)
// const styleIcons = {
//   ethnic: "👘",
//   western: "👔",
//   "indo-western": "🤵",
//   traditional: "🎎",
//   modern: "🆕",
//   bohemian: "🌺",
//   minimalist: "⚪",
//   streetwear: "🛹",
//   formal: "👔",
//   casual: "👕",
//   party: "🎉",
//   bridal: "👰",
// };

// const AIStyleQuiz = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // State
//   const [step, setStep] = useState(1);
//   const [quizData, setQuizData] = useState({
//     // Step 1: Basic Info
//     gender: "",
//     age: "",
//     occupation: "",

//     // Step 2: Style Preferences
//     preferredStyles: [],
//     avoidedStyles: [],

//     // Step 3: Colors & Fabrics
//     colorPalettes: [],
//     preferredFabrics: [],
//     avoidedFabrics: [],

//     // Step 4: Fit & Budget
//     fitPreference: "",
//     pricePreference: "",
//     shoppingHabit: "",

//     // Step 5: Occasions
//     frequentOccasions: [],
//     upcomingEvents: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [quizComplete, setQuizComplete] = useState(false);
//   const [aiAnalysis, setAiAnalysis] = useState(null);
//   const [showResults, setShowResults] = useState(false);

//   // Progress percentage
//   const progressPercentage = (step / 5) * 100;

//   // Handle multi-select
//   const handleMultiSelect = (field, value) => {
//     setQuizData((prev) => {
//       const current = prev[field] || [];
//       if (current.includes(value)) {
//         return { ...prev, [field]: current.filter((item) => item !== value) };
//       } else {
//         return { ...prev, [field]: [...current, value] };
//       }
//     });
//   };

//   // Handle single select
//   const handleSingleSelect = (field, value) => {
//     setQuizData((prev) => ({ ...prev, [field]: value }));
//   };

//   // Submit quiz and get AI analysis
//   const submitQuiz = useCallback(() => {
//     setLoading(true);

//     // Simulate AI analysis
//     setTimeout(() => {
//       const analysis = {
//         styleProfile: {
//           primary: quizData.preferredStyles[0] || "casual",
//           secondary: quizData.preferredStyles[1] || "modern",
//           avoided: quizData.avoidedStyles,
//         },
//         recommendations: [
//           "You'll love our Ethnic Fusion collection",
//           "Try pastel colors for summer events",
//           "Cotton and linen fabrics suit your climate",
//         ],
//         suggestedBrands: ["Manyavar", "FabIndia", "H&M"],
//         styleScore: 85,
//         confidence: 92,
//       };

//       setAiAnalysis(analysis);
//       setQuizComplete(true);
//       setLoading(false);
//       setSuccess("✅ Quiz completed! AI has analyzed your style.");
//       setTimeout(() => setSuccess(""), 3000);
//     }, 2000);
//   }, [quizData]);

//   // Reset quiz
//   const resetQuiz = () => {
//     setQuizData({
//       gender: "",
//       age: "",
//       occupation: "",
//       preferredStyles: [],
//       avoidedStyles: [],
//       colorPalettes: [],
//       preferredFabrics: [],
//       avoidedFabrics: [],
//       fitPreference: "",
//       pricePreference: "",
//       shoppingHabit: "",
//       frequentOccasions: [],
//       upcomingEvents: "",
//     });
//     setStep(1);
//     setQuizComplete(false);
//     setAiAnalysis(null);
//   };

//   return (
//     <div
//       className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
//     >
//       <Navbar />

//       <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-3xl">
//         {/* Header Section */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-6 sm:mb-8"
//         >
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3">
//             <Sparkles size={14} />
//             <span>STYLE QUIZ</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
//             <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               Discover Your Style DNA
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Answer a few questions and let AI analyze your unique style
//             preferences.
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
//                 <CheckCircle size={16} className="text-green-500" />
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
//                 <AlertCircle size={16} className="text-red-500" />
//                 <span className="text-xs sm:text-sm text-red-700 dark:text-red-300">
//                   {error}
//                 </span>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Progress Bar */}
//         <div className="mb-6">
//           <div className="flex items-center justify-between text-xs mb-1">
//             <span>Step {step} of 5</span>
//             <span>{Math.round(progressPercentage)}% Complete</span>
//           </div>
//           <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
//             <motion.div
//               initial={{ width: 0 }}
//               animate={{ width: `${progressPercentage}%` }}
//               className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
//             />
//           </div>
//         </div>

//         {/* Quiz Content */}
//         {!quizComplete ? (
//           <div
//             className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//           >
//             <AnimatePresence mode="wait">
//               {/* Step 1: Basic Info */}
//               {step === 1 && (
//                 <motion.div
//                   key="step1"
//                   variants={animations.fadeIn}
//                   initial="hidden"
//                   animate="visible"
//                   exit="exit"
//                   className="space-y-4"
//                 >
//                   <h2 className="text-lg font-semibold mb-4">
//                     Tell us about yourself
//                   </h2>

//                   {/* Gender */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       Gender
//                     </label>
//                     <div className="flex gap-2">
//                       {[
//                         "male",
//                         "female",
//                         "non-binary",
//                         "prefer-not-to-say",
//                       ].map((g) => (
//                         <button
//                           key={g}
//                           onClick={() => handleSingleSelect("gender", g)}
//                           className={`flex-1 py-2 rounded-lg text-xs capitalize transition-all ${
//                             quizData.gender === g
//                               ? "bg-purple-500 text-white"
//                               : isDark
//                                 ? "bg-gray-700 hover:bg-gray-600"
//                                 : "bg-gray-100 hover:bg-gray-200"
//                           }`}
//                         >
//                           {g.replace("-", " ")}
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Age */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       Age Group
//                     </label>
//                     <select
//                       value={quizData.age}
//                       onChange={(e) =>
//                         handleSingleSelect("age", e.target.value)
//                       }
//                       className={`w-full p-2 text-xs rounded-lg border ${
//                         isDark
//                           ? "bg-gray-700 border-gray-600 text-white"
//                           : "bg-white border-gray-200"
//                       } focus:border-purple-500 focus:outline-none`}
//                     >
//                       <option value="">Select age group</option>
//                       <option value="18-24">18-24 years</option>
//                       <option value="25-34">25-34 years</option>
//                       <option value="35-44">35-44 years</option>
//                       <option value="45-54">45-54 years</option>
//                       <option value="55+">55+ years</option>
//                     </select>
//                   </div>

//                   {/* Occupation */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       Occupation
//                     </label>
//                     <input
//                       type="text"
//                       value={quizData.occupation}
//                       onChange={(e) =>
//                         handleSingleSelect("occupation", e.target.value)
//                       }
//                       placeholder="e.g., Software Engineer, Teacher, Student"
//                       className={`w-full p-2 text-xs rounded-lg border ${
//                         isDark
//                           ? "bg-gray-700 border-gray-600 text-white"
//                           : "bg-white border-gray-200"
//                       } focus:border-purple-500 focus:outline-none`}
//                     />
//                   </div>

//                   {/* Navigation */}
//                   <div className="flex justify-end pt-4">
//                     <button
//                       onClick={() => setStep(2)}
//                       disabled={!quizData.gender || !quizData.age}
//                       className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
//                     >
//                       Next
//                       <ArrowRight size={14} />
//                     </button>
//                   </div>
//                 </motion.div>
//               )}

//               {/* Step 2: Style Preferences */}
//               {step === 2 && (
//                 <motion.div
//                   key="step2"
//                   variants={animations.fadeIn}
//                   initial="hidden"
//                   animate="visible"
//                   exit="exit"
//                   className="space-y-4"
//                 >
//                   <h2 className="text-lg font-semibold mb-4">
//                     What styles do you prefer?
//                   </h2>

//                   {/* Preferred Styles */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       Select your favorite styles (multiple)
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {STYLE_CATEGORIES.map((style) => (
//                         <button
//                           key={style.id}
//                           onClick={() =>
//                             handleMultiSelect("preferredStyles", style.id)
//                           }
//                           className={`p-2 rounded-lg border-2 transition-all ${
//                             quizData.preferredStyles.includes(style.id)
//                               ? "border-purple-500 bg-purple-500/10"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600"
//                                 : "border-gray-200 hover:border-gray-300"
//                           }`}
//                         >
//                           <div className="flex items-center gap-2">
//                             <span className="text-lg">{style.emoji}</span>
//                             <span className="text-xs">{style.name}</span>
//                           </div>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Avoided Styles */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       Styles you avoid (optional)
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {STYLE_CATEGORIES.map((style) => (
//                         <button
//                           key={style.id}
//                           onClick={() =>
//                             handleMultiSelect("avoidedStyles", style.id)
//                           }
//                           className={`p-2 rounded-lg border-2 transition-all ${
//                             quizData.avoidedStyles.includes(style.id)
//                               ? "border-red-500 bg-red-500/10 line-through"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600"
//                                 : "border-gray-200 hover:border-gray-300"
//                           }`}
//                         >
//                           <div className="flex items-center gap-2">
//                             <span className="text-lg">{style.emoji}</span>
//                             <span className="text-xs">{style.name}</span>
//                           </div>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Navigation */}
//                   <div className="flex justify-between pt-4">
//                     <button
//                       onClick={() => setStep(1)}
//                       className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
//                     >
//                       <ArrowLeft size={14} />
//                       Back
//                     </button>
//                     <button
//                       onClick={() => setStep(3)}
//                       disabled={quizData.preferredStyles.length === 0}
//                       className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
//                     >
//                       Next
//                       <ArrowRight size={14} />
//                     </button>
//                   </div>
//                 </motion.div>
//               )}

//               {/* Step 3: Colors & Fabrics */}
//               {step === 3 && (
//                 <motion.div
//                   key="step3"
//                   variants={animations.fadeIn}
//                   initial="hidden"
//                   animate="visible"
//                   exit="exit"
//                   className="space-y-4"
//                 >
//                   <h2 className="text-lg font-semibold mb-4">
//                     Colors & Fabrics
//                   </h2>

//                   {/* Color Palettes */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       Preferred color palettes (multiple)
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {COLOR_PALETTES.map((palette) => (
//                         <button
//                           key={palette.id}
//                           onClick={() =>
//                             handleMultiSelect("colorPalettes", palette.id)
//                           }
//                           className={`p-2 rounded-lg border-2 transition-all ${
//                             quizData.colorPalettes.includes(palette.id)
//                               ? "border-purple-500 bg-purple-500/10"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600"
//                                 : "border-gray-200 hover:border-gray-300"
//                           }`}
//                         >
//                           <div className="flex items-center gap-2 mb-1">
//                             <span className="text-lg">{palette.emoji}</span>
//                             <span className="text-xs">{palette.name}</span>
//                           </div>
//                           <div className="flex gap-1">
//                             {palette.colors.map((color, idx) => (
//                               <div
//                                 key={idx}
//                                 className="w-4 h-4 rounded-full"
//                                 style={{ backgroundColor: color }}
//                               />
//                             ))}
//                           </div>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Preferred Fabrics */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       Preferred fabrics (multiple)
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {FABRIC_PREFERENCES.map((fabric) => (
//                         <button
//                           key={fabric.id}
//                           onClick={() =>
//                             handleMultiSelect("preferredFabrics", fabric.id)
//                           }
//                           className={`p-2 rounded-lg border-2 transition-all ${
//                             quizData.preferredFabrics.includes(fabric.id)
//                               ? "border-purple-500 bg-purple-500/10"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600"
//                                 : "border-gray-200 hover:border-gray-300"
//                           }`}
//                         >
//                           <div className="flex items-center gap-2">
//                             <span className="text-lg">{fabric.emoji}</span>
//                             <span className="text-xs">{fabric.name}</span>
//                           </div>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Navigation */}
//                   <div className="flex justify-between pt-4">
//                     <button
//                       onClick={() => setStep(2)}
//                       className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
//                     >
//                       <ArrowLeft size={14} />
//                       Back
//                     </button>
//                     <button
//                       onClick={() => setStep(4)}
//                       className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2"
//                     >
//                       Next
//                       <ArrowRight size={14} />
//                     </button>
//                   </div>
//                 </motion.div>
//               )}

//               {/* Step 4: Fit & Budget */}
//               {step === 4 && (
//                 <motion.div
//                   key="step4"
//                   variants={animations.fadeIn}
//                   initial="hidden"
//                   animate="visible"
//                   exit="exit"
//                   className="space-y-4"
//                 >
//                   <h2 className="text-lg font-semibold mb-4">
//                     Fit & Budget Preferences
//                   </h2>

//                   {/* Fit Preference */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       How do you like your clothes to fit?
//                     </label>
//                     <div className="grid grid-cols-2 gap-2">
//                       {FIT_PREFERENCES.map((fit) => (
//                         <button
//                           key={fit.id}
//                           onClick={() =>
//                             handleSingleSelect("fitPreference", fit.id)
//                           }
//                           className={`p-2 rounded-lg border-2 transition-all ${
//                             quizData.fitPreference === fit.id
//                               ? "border-purple-500 bg-purple-500/10"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600"
//                                 : "border-gray-200 hover:border-gray-300"
//                           }`}
//                         >
//                           <div className="flex items-center gap-2">
//                             <span className="text-lg">{fit.emoji}</span>
//                             <span className="text-xs">{fit.name}</span>
//                           </div>
//                           <p className="text-[10px] text-gray-500 mt-1">
//                             {fit.description}
//                           </p>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Price Preference */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       What's your typical budget?
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {PRICE_PREFERENCES.map((price) => (
//                         <button
//                           key={price.id}
//                           onClick={() =>
//                             handleSingleSelect("pricePreference", price.id)
//                           }
//                           className={`p-2 rounded-lg border-2 transition-all ${
//                             quizData.pricePreference === price.id
//                               ? "border-purple-500 bg-purple-500/10"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600"
//                                 : "border-gray-200 hover:border-gray-300"
//                           }`}
//                         >
//                           <div className="flex items-center gap-2">
//                             <span className="text-lg">{price.emoji}</span>
//                             <span className="text-xs">{price.name}</span>
//                           </div>
//                           <p className="text-[10px] text-gray-500 mt-1">
//                             {price.range}
//                           </p>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Shopping Habit */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       How would you describe your shopping habit?
//                     </label>
//                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
//                       {SHOPPING_HABITS.map((habit) => (
//                         <button
//                           key={habit.id}
//                           onClick={() =>
//                             handleSingleSelect("shoppingHabit", habit.id)
//                           }
//                           className={`p-2 rounded-lg border-2 transition-all ${
//                             quizData.shoppingHabit === habit.id
//                               ? "border-purple-500 bg-purple-500/10"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600"
//                                 : "border-gray-200 hover:border-gray-300"
//                           }`}
//                         >
//                           <div className="flex items-center gap-2">
//                             <span className="text-lg">{habit.emoji}</span>
//                             <span className="text-xs">{habit.name}</span>
//                           </div>
//                           <p className="text-[10px] text-gray-500 mt-1">
//                             {habit.description}
//                           </p>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Navigation */}
//                   <div className="flex justify-between pt-4">
//                     <button
//                       onClick={() => setStep(3)}
//                       className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
//                     >
//                       <ArrowLeft size={14} />
//                       Back
//                     </button>
//                     <button
//                       onClick={() => setStep(5)}
//                       disabled={
//                         !quizData.fitPreference || !quizData.pricePreference
//                       }
//                       className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
//                     >
//                       Next
//                       <ArrowRight size={14} />
//                     </button>
//                   </div>
//                 </motion.div>
//               )}

//               {/* Step 5: Occasions */}
//               {step === 5 && (
//                 <motion.div
//                   key="step5"
//                   variants={animations.fadeIn}
//                   initial="hidden"
//                   animate="visible"
//                   exit="exit"
//                   className="space-y-4"
//                 >
//                   <h2 className="text-lg font-semibold mb-4">
//                     Your Lifestyle & Occasions
//                   </h2>

//                   {/* Frequent Occasions */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       What occasions do you dress up for most?
//                     </label>
//                     <div className="grid grid-cols-2 gap-2">
//                       {OCCASION_OPTIONS.map((occ) => (
//                         <button
//                           key={occ}
//                           onClick={() =>
//                             handleMultiSelect("frequentOccasions", occ)
//                           }
//                           className={`p-2 rounded-lg border-2 capitalize transition-all ${
//                             quizData.frequentOccasions.includes(occ)
//                               ? "border-purple-500 bg-purple-500/10"
//                               : isDark
//                                 ? "border-gray-700 hover:border-gray-600"
//                                 : "border-gray-200 hover:border-gray-300"
//                           }`}
//                         >
//                           <span className="text-xs">{occ}</span>
//                         </button>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Upcoming Events */}
//                   <div>
//                     <label className="text-xs font-medium mb-2 block">
//                       Any upcoming events? (Optional)
//                     </label>
//                     <textarea
//                       value={quizData.upcomingEvents}
//                       onChange={(e) =>
//                         setQuizData({
//                           ...quizData,
//                           upcomingEvents: e.target.value,
//                         })
//                       }
//                       placeholder="e.g., Cousin's wedding in April, Office party next month"
//                       rows={3}
//                       className={`w-full p-2 text-xs rounded-lg border ${
//                         isDark
//                           ? "bg-gray-700 border-gray-600 text-white"
//                           : "bg-white border-gray-200"
//                       } focus:border-purple-500 focus:outline-none`}
//                     />
//                   </div>

//                   {/* Navigation */}
//                   <div className="flex justify-between pt-4">
//                     <button
//                       onClick={() => setStep(4)}
//                       className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
//                     >
//                       <ArrowLeft size={14} />
//                       Back
//                     </button>
//                     <button
//                       onClick={submitQuiz}
//                       disabled={loading}
//                       className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
//                     >
//                       {loading ? (
//                         <>
//                           <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                           Analyzing...
//                         </>
//                       ) : (
//                         <>
//                           <Sparkles size={14} />
//                           Complete Quiz
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         ) : (
//           /* Results Section */
//           <motion.div
//             variants={animations.scaleIn}
//             initial="hidden"
//             animate="visible"
//             className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//           >
//             <div className="text-center mb-6">
//               <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
//                 <Sparkles size={24} className="text-white" />
//               </div>
//               <h2 className="text-xl font-bold mb-2">
//                 Your Style Profile is Ready!
//               </h2>
//               <p className="text-xs text-gray-500">
//                 AI has analyzed your preferences
//               </p>
//             </div>

//             {/* Style Score */}
//             {aiAnalysis && (
//               <>
//                 <div
//                   className={`p-4 rounded-lg mb-4 ${isDark ? "bg-gray-700" : "bg-gray-100"} text-center`}
//                 >
//                   <p className="text-xs text-gray-500 mb-1">
//                     Style Confidence Score
//                   </p>
//                   <div className="text-3xl font-bold text-purple-500 mb-2">
//                     {aiAnalysis.styleScore}%
//                   </div>
//                   <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
//                     <motion.div
//                       initial={{ width: 0 }}
//                       animate={{ width: `${aiAnalysis.styleScore}%` }}
//                       className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
//                     />
//                   </div>
//                 </div>

//                 {/* Primary Style */}
//                 <div className="mb-4">
//                   <p className="text-xs font-medium mb-2">Your Primary Style</p>
//                   <div
//                     className={`p-3 rounded-lg border-2 border-purple-500 ${isDark ? "bg-purple-500/10" : "bg-purple-50"}`}
//                   >
//                     <div className="flex items-center gap-3">
//                       <span className="text-2xl">
//                         {styleIcons[aiAnalysis.styleProfile?.primary] || "👔"}
//                       </span>
//                       <div>
//                         <p className="text-sm font-semibold capitalize">
//                           {aiAnalysis.styleProfile?.primary}
//                         </p>
//                         <p className="text-[10px] text-gray-500">
//                           Primary style preference
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Secondary Style */}
//                 {aiAnalysis.styleProfile?.secondary && (
//                   <div className="mb-4">
//                     <p className="text-xs font-medium mb-2">Secondary Style</p>
//                     <div
//                       className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//                     >
//                       <div className="flex items-center gap-3">
//                         <span className="text-2xl">
//                           {styleIcons[aiAnalysis.styleProfile.secondary] ||
//                             "👔"}
//                         </span>
//                         <div>
//                           <p className="text-sm font-semibold capitalize">
//                             {aiAnalysis.styleProfile.secondary}
//                           </p>
//                           <p className="text-[10px] text-gray-500">
//                             Complementary style
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {/* Avoided Styles */}
//                 {aiAnalysis.styleProfile?.avoided?.length > 0 && (
//                   <div className="mb-4">
//                     <p className="text-xs font-medium mb-2">Styles to Avoid</p>
//                     <div className="flex flex-wrap gap-1">
//                       {aiAnalysis.styleProfile.avoided.map((style) => (
//                         <span
//                           key={style}
//                           className="text-[10px] px-2 py-1 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full"
//                         >
//                           {style} ✕
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 )}

//                 {/* AI Recommendations */}
//                 <div className="mb-4">
//                   <p className="text-xs font-medium mb-2">AI Recommendations</p>
//                   <div className="space-y-2">
//                     {aiAnalysis.recommendations.map((rec, idx) => (
//                       <div key={idx} className="flex items-start gap-2 text-xs">
//                         <Sparkles
//                           size={12}
//                           className="text-purple-500 flex-shrink-0 mt-0.5"
//                         />
//                         <span className="text-gray-600 dark:text-gray-400">
//                           {rec}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Suggested Brands */}
//                 <div className="mb-4">
//                   <p className="text-xs font-medium mb-2">
//                     Suggested Brands for You
//                   </p>
//                   <div className="flex flex-wrap gap-2">
//                     {aiAnalysis.suggestedBrands.map((brand) => (
//                       <span
//                         key={brand}
//                         className="text-xs px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full"
//                       >
//                         {brand}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </>
//             )}

//             {/* Action Buttons */}
//             <div className="flex gap-2 mt-6">
//               <button
//                 onClick={resetQuiz}
//                 className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
//               >
//                 <RotateCw size={14} />
//                 Retake Quiz
//               </button>
//               <button
//                 onClick={() => setShowResults(true)}
//                 className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
//               >
//                 <ShoppingBag size={14} />
//                 Shop My Style
//               </button>
//             </div>
//           </motion.div>
//         )}

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default AIStyleQuiz;
// src/pages/ai-stylist/AIStyleQuiz.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// Icons
import {
  Sparkles,
  Heart,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Umbrella,
  Coffee,
  Briefcase,
  HeartHandshake,
  PartyPopper,
  Flower2,
  Leaf,
  Zap,
  Flame,
  Droplets,
  Sun,
  Moon,
  Cloud,
  CloudRain,
  Wind,
  Thermometer,
  Palette,
  Scissors,
  Layers,
  Award,
  Crown,
  Medal,
  Trophy,
  Star,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Info,
  ArrowRight,
  ArrowLeft,
  RotateCw,
  X,
  User,
  Users,
  Calendar,
  Clock,
  MapPin,
  Gift,
  ShoppingBag,
  Camera,
  Upload,
  RefreshCw,
  Save,
  Share2,
  Download,
  Filter,
  Sliders,
  ChevronDown,
  ChevronUp,
  Search,
  HelpCircle,
  Minus,
  Square,
  Maximize2,
  Coins,
  CreditCard,
  Feather,
} from "lucide-react";

// Common Components
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

// Animation variants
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
};

// Style categories
const STYLE_CATEGORIES = [
  {
    id: "ethnic",
    name: "Ethnic",
    icon: Flower2,
    emoji: "👘",
    description: "Kurta, Saree, Lehenga",
    color: "#ec4899",
  },
  {
    id: "western",
    name: "Western",
    icon: Shirt,
    emoji: "👔",
    description: "Shirts, Jeans, Dresses",
    color: "#3b82f6",
  },
  {
    id: "indo-western",
    name: "Indo-Western",
    icon: Layers,
    emoji: "🤵",
    description: "Fusion wear",
    color: "#8b5cf6",
  },
  {
    id: "traditional",
    name: "Traditional",
    icon: Award,
    emoji: "🎎",
    description: "Classic Indian",
    color: "#f59e0b",
  },
  {
    id: "modern",
    name: "Modern",
    icon: Sparkles,
    emoji: "🆕",
    description: "Contemporary",
    color: "#10b981",
  },
  {
    id: "bohemian",
    name: "Bohemian",
    icon: Feather,
    emoji: "🌺",
    description: "Free-spirited",
    color: "#f97316",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    icon: Minus,
    emoji: "⚪",
    description: "Simple, clean",
    color: "#64748b",
  },
  {
    id: "streetwear",
    name: "Streetwear",
    icon: Zap,
    emoji: "🛹",
    description: "Urban, cool",
    color: "#ef4444",
  },
  {
    id: "formal",
    name: "Formal",
    icon: Briefcase,
    emoji: "👔",
    description: "Business, office",
    color: "#475569",
  },
  {
    id: "casual",
    name: "Casual",
    icon: Coffee,
    emoji: "👕",
    description: "Everyday",
    color: "#14b8a6",
  },
  {
    id: "party",
    name: "Party",
    icon: PartyPopper,
    emoji: "🎉",
    description: "Night out",
    color: "#ec4899",
  },
  {
    id: "bridal",
    name: "Bridal",
    icon: Crown,
    emoji: "👰",
    description: "Wedding",
    color: "#f43f5e",
  },
];

// Color palettes
const COLOR_PALETTES = [
  {
    id: "earthy",
    name: "Earthy",
    colors: ["#8B4513", "#A0522D", "#CD853F", "#D2B48C", "#F4A460"],
    emoji: "🌱",
  },
  {
    id: "pastel",
    name: "Pastel",
    colors: ["#FFB6C1", "#E6E6FA", "#B0E0E6", "#98FB98", "#FFDAB9"],
    emoji: "🌸",
  },
  {
    id: "vibrant",
    name: "Vibrant",
    colors: ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF"],
    emoji: "🌈",
  },
  {
    id: "monochrome",
    name: "Monochrome",
    colors: ["#000000", "#333333", "#666666", "#999999", "#CCCCCC"],
    emoji: "⚫",
  },
  {
    id: "neutral",
    name: "Neutral",
    colors: ["#F5F5F5", "#E0E0E0", "#BDBDBD", "#9E9E9E", "#757575"],
    emoji: "🩶",
  },
  {
    id: "royal",
    name: "Royal",
    colors: ["#800080", "#4B0082", "#000080", "#8B0000", "#006400"],
    emoji: "👑",
  },
];

// Fabric preferences
const FABRIC_PREFERENCES = [
  {
    id: "cotton",
    name: "Cotton",
    emoji: "🌿",
    description: "Breathable, everyday",
  },
  {
    id: "silk",
    name: "Silk",
    emoji: "✨",
    description: "Luxurious, traditional",
  },
  { id: "linen", name: "Linen", emoji: "🍃", description: "Light, summer" },
  { id: "wool", name: "Wool", emoji: "🐑", description: "Warm, winter" },
  { id: "denim", name: "Denim", emoji: "👖", description: "Casual, durable" },
  {
    id: "polyester",
    name: "Polyester",
    emoji: "🧵",
    description: "Affordable, versatile",
  },
  {
    id: "chiffon",
    name: "Chiffon",
    emoji: "🎀",
    description: "Flowly, evening",
  },
  {
    id: "georgette",
    name: "Georgette",
    emoji: "💃",
    description: "Sarees, dresses",
  },
  {
    id: "khadi",
    name: "Khadi",
    emoji: "🇮🇳",
    description: "Handwoven, eco-friendly",
  },
  {
    id: "jute",
    name: "Jute",
    emoji: "👜",
    description: "Rustic, eco-friendly",
  },
];

// Fit preferences
const FIT_PREFERENCES = [
  {
    id: "slim",
    name: "Slim Fit",
    icon: Minus,
    emoji: "📏",
    description: "Tailored, body-hugging",
  },
  {
    id: "regular",
    name: "Regular Fit",
    icon: Square,
    emoji: "👔",
    description: "Classic, comfortable",
  },
  {
    id: "relaxed",
    name: "Relaxed Fit",
    icon: Maximize2,
    emoji: "👕",
    description: "Loose, casual",
  },
  {
    id: "oversized",
    name: "Oversized",
    icon: Maximize2,
    emoji: "🧥",
    description: "Trendy, baggy",
  },
];

// Price preferences
const PRICE_PREFERENCES = [
  {
    id: "budget",
    name: "Budget",
    range: "Under ₹1,000",
    emoji: "💰",
    icon: Coins,
  },
  {
    id: "economy",
    name: "Economy",
    range: "₹1,000 - ₹2,500",
    emoji: "💳",
    icon: CreditCard,
  },
  {
    id: "moderate",
    name: "Moderate",
    range: "₹2,500 - ₹5,000",
    emoji: "💎",
    icon: Gem,
  },
  {
    id: "premium",
    name: "Premium",
    range: "₹5,000 - ₹10,000",
    emoji: "👑",
    icon: Crown,
  },
  { id: "luxury", name: "Luxury", range: "₹10,000+", emoji: "💎", icon: Award },
];

// Shopping habits
const SHOPPING_HABITS = [
  {
    id: "trendy",
    name: "Trendy",
    emoji: "📈",
    description: "Follow latest fashion",
  },
  {
    id: "classic",
    name: "Classic",
    emoji: "⌛",
    description: "Timeless pieces",
  },
  {
    id: "minimalist",
    name: "Minimalist",
    emoji: "⚪",
    description: "Buy less, choose better",
  },
  {
    id: "impulsive",
    name: "Impulsive",
    emoji: "⚡",
    description: "Shop on a whim",
  },
  {
    id: "planned",
    name: "Planned",
    emoji: "📅",
    description: "Plan purchases",
  },
  {
    id: "sale-hunter",
    name: "Sale Hunter",
    emoji: "🏷️",
    description: "Wait for discounts",
  },
];

// Occasion options
const OCCASION_OPTIONS = [
  "casual",
  "formal",
  "party",
  "festival",
  "wedding",
  "date",
  "sports",
  "travel",
];

// Style icons (for the summary)
const styleIcons = {
  ethnic: "👘",
  western: "👔",
  "indo-western": "🤵",
  traditional: "🎎",
  modern: "🆕",
  bohemian: "🌺",
  minimalist: "⚪",
  streetwear: "🛹",
  formal: "👔",
  casual: "👕",
  party: "🎉",
  bridal: "👰",
};

const AIStyleQuiz = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // State
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [quizComplete, setQuizComplete] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [quizData, setQuizData] = useState({
    // Step 1: Basic Info
    gender: "",
    age: "",
    occupation: "",

    // Step 2: Style Preferences
    preferredStyles: [],
    avoidedStyles: [],

    // Step 3: Colors & Fabrics
    colorPalettes: [],
    preferredFabrics: [],
    avoidedFabrics: [],

    // Step 4: Fit & Budget
    fitPreference: "",
    pricePreference: "",
    shoppingHabit: "",

    // Step 5: Occasions
    frequentOccasions: [],
    upcomingEvents: "",
  });

  // Progress percentage
  const progressPercentage = (step / 5) * 100;

  // Handle multi-select
  const handleMultiSelect = (field, value) => {
    setQuizData((prev) => {
      const current = prev[field] || [];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter((item) => item !== value) };
      } else {
        return { ...prev, [field]: [...current, value] };
      }
    });
  };

  // Handle single select
  const handleSingleSelect = (field, value) => {
    setQuizData((prev) => ({ ...prev, [field]: value }));
  };

  // Validate current step
  const validateStep = () => {
    switch (step) {
      case 1:
        return quizData.gender && quizData.age;
      case 2:
        return quizData.preferredStyles.length > 0;
      case 3:
        return true; // Optional
      case 4:
        return quizData.fitPreference && quizData.pricePreference;
      case 5:
        return true; // Optional
      default:
        return true;
    }
  };

  // Next step
  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    } else {
      setError("Please fill in the required fields");
      setTimeout(() => setError(""), 3000);
    }
  };

  // Previous step
  const handlePrevious = () => {
    setStep((prev) => prev - 1);
  };

  // Submit quiz and get AI analysis
  const submitQuiz = () => {
    setLoading(true);
    setError("");

    // Simulate AI analysis
    setTimeout(() => {
      const analysis = {
        styleProfile: {
          primary: quizData.preferredStyles[0] || "casual",
          secondary: quizData.preferredStyles[1] || "modern",
          avoided: quizData.avoidedStyles,
        },
        recommendations: [
          "You'll love our Ethnic Fusion collection",
          "Try pastel colors for summer events",
          "Cotton and linen fabrics suit your climate",
        ],
        suggestedBrands: ["Manyavar", "FabIndia", "H&M"],
        styleScore: 85,
        confidence: 92,
        colorPalette: quizData.colorPalettes[0] || "neutral",
        fitPreference: quizData.fitPreference,
        priceRange: quizData.pricePreference,
      };

      setAiAnalysis(analysis);
      setQuizComplete(true);
      setLoading(false);
      setSuccess("✅ Quiz completed! AI has analyzed your style.");
      setTimeout(() => setSuccess(""), 3000);
    }, 2000);
  };

  // Reset quiz
  const resetQuiz = () => {
    setQuizData({
      gender: "",
      age: "",
      occupation: "",
      preferredStyles: [],
      avoidedStyles: [],
      colorPalettes: [],
      preferredFabrics: [],
      avoidedFabrics: [],
      fitPreference: "",
      pricePreference: "",
      shoppingHabit: "",
      frequentOccasions: [],
      upcomingEvents: "",
    });
    setStep(1);
    setQuizComplete(false);
    setAiAnalysis(null);
  };

  // Shop by style
  const handleShopByStyle = () => {
    // Navigate to shop with style filters
    window.location.href = `/shop?style=${aiAnalysis?.styleProfile?.primary}`;
  };

  return (
    <div
      className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-3xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3">
            <Sparkles size={14} />
            <span>STYLE QUIZ</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              Discover Your Style DNA
            </span>
          </h1>

          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
            Answer a few questions and let AI analyze your unique style
            preferences.
          </p>
        </motion.div>

        {/* Toast Messages */}
        <AnimatePresence>
          {success && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 z-50 max-w-sm"
            >
              <div className="bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
                <CheckCircle size={16} className="text-green-500" />
                <span className="text-xs sm:text-sm text-green-700 dark:text-green-300">
                  {success}
                </span>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 z-50 max-w-sm"
            >
              <div className="bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
                <AlertCircle size={16} className="text-red-500" />
                <span className="text-xs sm:text-sm text-red-700 dark:text-red-300">
                  {error}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs mb-1">
            <span>Step {step} of 5</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
            />
          </div>
        </div>

        {/* Quiz Content */}
        {!quizComplete ? (
          <div
            className={`p-4 sm:p-6 rounded-xl ${
              isDark ? "bg-gray-800" : "bg-white"
            } shadow-lg`}
          >
            <AnimatePresence mode="wait">
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  variants={animations.fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-4"
                >
                  <h2 className="text-lg font-semibold mb-4">
                    Tell us about yourself
                  </h2>

                  {/* Gender */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      {[
                        "male",
                        "female",
                        "non-binary",
                        "prefer-not-to-say",
                      ].map((g) => (
                        <button
                          key={g}
                          onClick={() => handleSingleSelect("gender", g)}
                          className={`flex-1 py-2 rounded-lg text-xs capitalize transition-all ${
                            quizData.gender === g
                              ? "bg-purple-500 text-white"
                              : isDark
                                ? "bg-gray-700 hover:bg-gray-600"
                                : "bg-gray-100 hover:bg-gray-200"
                          }`}
                        >
                          {g.replace("-", " ")}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Age */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      Age Group <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={quizData.age}
                      onChange={(e) =>
                        handleSingleSelect("age", e.target.value)
                      }
                      className={`w-full p-2 text-xs rounded-lg border ${
                        isDark
                          ? "bg-gray-700 border-gray-600 text-white"
                          : "bg-white border-gray-200"
                      } focus:border-purple-500 focus:outline-none`}
                    >
                      <option value="">Select age group</option>
                      <option value="18-24">18-24 years</option>
                      <option value="25-34">25-34 years</option>
                      <option value="35-44">35-44 years</option>
                      <option value="45-54">45-54 years</option>
                      <option value="55+">55+ years</option>
                    </select>
                  </div>

                  {/* Occupation */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      Occupation
                    </label>
                    <div className="relative">
                      <User
                        size={14}
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="text"
                        value={quizData.occupation}
                        onChange={(e) =>
                          handleSingleSelect("occupation", e.target.value)
                        }
                        placeholder="e.g., Software Engineer, Teacher, Student"
                        className={`w-full pl-8 pr-3 py-2 text-xs rounded-lg border ${
                          isDark
                            ? "bg-gray-700 border-gray-600 text-white"
                            : "bg-white border-gray-200"
                        } focus:border-purple-500 focus:outline-none`}
                      />
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-end pt-4">
                    <button
                      onClick={handleNext}
                      disabled={!quizData.gender || !quizData.age}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      Next
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Style Preferences */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  variants={animations.fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-4"
                >
                  <h2 className="text-lg font-semibold mb-4">
                    What styles do you prefer?
                  </h2>

                  {/* Preferred Styles */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      Select your favorite styles (multiple){" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {STYLE_CATEGORIES.map((style) => (
                        <button
                          key={style.id}
                          onClick={() =>
                            handleMultiSelect("preferredStyles", style.id)
                          }
                          className={`p-2 rounded-lg border-2 transition-all ${
                            quizData.preferredStyles.includes(style.id)
                              ? "border-purple-500 bg-purple-500/10"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{style.emoji}</span>
                            <span className="text-xs">{style.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Avoided Styles */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      Styles you avoid (optional)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {STYLE_CATEGORIES.map((style) => (
                        <button
                          key={style.id}
                          onClick={() =>
                            handleMultiSelect("avoidedStyles", style.id)
                          }
                          className={`p-2 rounded-lg border-2 transition-all ${
                            quizData.avoidedStyles.includes(style.id)
                              ? "border-red-500 bg-red-500/10 line-through"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{style.emoji}</span>
                            <span className="text-xs">{style.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between pt-4">
                    <button
                      onClick={handlePrevious}
                      className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft size={14} />
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      disabled={quizData.preferredStyles.length === 0}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      Next
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Colors & Fabrics */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  variants={animations.fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-4"
                >
                  <h2 className="text-lg font-semibold mb-4">
                    Colors & Fabrics
                  </h2>

                  {/* Color Palettes */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      Preferred color palettes (multiple)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {COLOR_PALETTES.map((palette) => (
                        <button
                          key={palette.id}
                          onClick={() =>
                            handleMultiSelect("colorPalettes", palette.id)
                          }
                          className={`p-2 rounded-lg border-2 transition-all ${
                            quizData.colorPalettes.includes(palette.id)
                              ? "border-purple-500 bg-purple-500/10"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{palette.emoji}</span>
                            <span className="text-xs">{palette.name}</span>
                          </div>
                          <div className="flex gap-1">
                            {palette.colors.map((color, idx) => (
                              <div
                                key={idx}
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preferred Fabrics */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      Preferred fabrics (multiple)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {FABRIC_PREFERENCES.map((fabric) => (
                        <button
                          key={fabric.id}
                          onClick={() =>
                            handleMultiSelect("preferredFabrics", fabric.id)
                          }
                          className={`p-2 rounded-lg border-2 transition-all ${
                            quizData.preferredFabrics.includes(fabric.id)
                              ? "border-purple-500 bg-purple-500/10"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{fabric.emoji}</span>
                            <span className="text-xs">{fabric.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between pt-4">
                    <button
                      onClick={handlePrevious}
                      className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft size={14} />
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2"
                    >
                      Next
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Fit & Budget */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  variants={animations.fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-4"
                >
                  <h2 className="text-lg font-semibold mb-4">
                    Fit & Budget Preferences
                  </h2>

                  {/* Fit Preference */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      How do you like your clothes to fit?{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {FIT_PREFERENCES.map((fit) => (
                        <button
                          key={fit.id}
                          onClick={() =>
                            handleSingleSelect("fitPreference", fit.id)
                          }
                          className={`p-2 rounded-lg border-2 transition-all ${
                            quizData.fitPreference === fit.id
                              ? "border-purple-500 bg-purple-500/10"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{fit.emoji}</span>
                            <span className="text-xs">{fit.name}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 mt-1">
                            {fit.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Preference */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      What's your typical budget?{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {PRICE_PREFERENCES.map((price) => (
                        <button
                          key={price.id}
                          onClick={() =>
                            handleSingleSelect("pricePreference", price.id)
                          }
                          className={`p-2 rounded-lg border-2 transition-all ${
                            quizData.pricePreference === price.id
                              ? "border-purple-500 bg-purple-500/10"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{price.emoji}</span>
                            <span className="text-xs">{price.name}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 mt-1">
                            {price.range}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Shopping Habit */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      How would you describe your shopping habit?
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {SHOPPING_HABITS.map((habit) => (
                        <button
                          key={habit.id}
                          onClick={() =>
                            handleSingleSelect("shoppingHabit", habit.id)
                          }
                          className={`p-2 rounded-lg border-2 transition-all ${
                            quizData.shoppingHabit === habit.id
                              ? "border-purple-500 bg-purple-500/10"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{habit.emoji}</span>
                            <span className="text-xs">{habit.name}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 mt-1">
                            {habit.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between pt-4">
                    <button
                      onClick={handlePrevious}
                      className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft size={14} />
                      Back
                    </button>
                    <button
                      onClick={handleNext}
                      disabled={
                        !quizData.fitPreference || !quizData.pricePreference
                      }
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      Next
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 5: Occasions */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  variants={animations.fadeIn}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="space-y-4"
                >
                  <h2 className="text-lg font-semibold mb-4">
                    Your Lifestyle & Occasions
                  </h2>

                  {/* Frequent Occasions */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      What occasions do you dress up for most?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {OCCASION_OPTIONS.map((occ) => (
                        <button
                          key={occ}
                          onClick={() =>
                            handleMultiSelect("frequentOccasions", occ)
                          }
                          className={`p-2 rounded-lg border-2 capitalize transition-all ${
                            quizData.frequentOccasions.includes(occ)
                              ? "border-purple-500 bg-purple-500/10"
                              : isDark
                                ? "border-gray-700 hover:border-gray-600"
                                : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <span className="text-xs">{occ}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Upcoming Events */}
                  <div>
                    <label className="text-xs font-medium mb-2 block">
                      Any upcoming events? (Optional)
                    </label>
                    <textarea
                      value={quizData.upcomingEvents}
                      onChange={(e) =>
                        setQuizData({
                          ...quizData,
                          upcomingEvents: e.target.value,
                        })
                      }
                      placeholder="e.g., Cousin's wedding in April, Office party next month"
                      rows={3}
                      className={`w-full p-2 text-xs rounded-lg border ${
                        isDark
                          ? "bg-gray-700 border-gray-600 text-white"
                          : "bg-white border-gray-200"
                      } focus:border-purple-500 focus:outline-none`}
                    />
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between pt-4">
                    <button
                      onClick={handlePrevious}
                      className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
                    >
                      <ArrowLeft size={14} />
                      Back
                    </button>
                    <button
                      onClick={submitQuiz}
                      disabled={loading}
                      className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Sparkles size={14} />
                          Complete Quiz
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          /* Results Section */
          <motion.div
            variants={animations.scaleIn}
            initial="hidden"
            animate="visible"
            className={`p-4 sm:p-6 rounded-xl ${
              isDark ? "bg-gray-800" : "bg-white"
            } shadow-lg`}
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <Sparkles size={24} className="text-white" />
              </div>
              <h2 className="text-xl font-bold mb-2">
                Your Style Profile is Ready!
              </h2>
              <p className="text-xs text-gray-500">
                AI has analyzed your preferences
              </p>
            </div>

            {aiAnalysis && (
              <>
                {/* Style Score */}
                <div
                  className={`p-4 rounded-lg mb-4 ${
                    isDark ? "bg-gray-700" : "bg-gray-100"
                  } text-center`}
                >
                  <p className="text-xs text-gray-500 mb-1">
                    Style Compatibility Score
                  </p>
                  <div className="text-3xl font-bold text-purple-500 mb-2">
                    {aiAnalysis.styleScore}%
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${aiAnalysis.styleScore}%` }}
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    />
                  </div>
                </div>

                {/* Primary Style */}
                <div className="mb-4">
                  <p className="text-xs font-medium mb-2">Your Primary Style</p>
                  <div
                    className={`p-3 rounded-lg border-2 border-purple-500 ${
                      isDark ? "bg-purple-500/10" : "bg-purple-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">
                        {styleIcons[aiAnalysis.styleProfile?.primary] || "👔"}
                      </span>
                      <div>
                        <p className="text-sm font-semibold capitalize">
                          {aiAnalysis.styleProfile?.primary}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          Primary style preference
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary Style */}
                {aiAnalysis.styleProfile?.secondary && (
                  <div className="mb-4">
                    <p className="text-xs font-medium mb-2">Secondary Style</p>
                    <div
                      className={`p-3 rounded-lg ${
                        isDark ? "bg-gray-700" : "bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">
                          {styleIcons[aiAnalysis.styleProfile.secondary] ||
                            "👔"}
                        </span>
                        <div>
                          <p className="text-sm font-semibold capitalize">
                            {aiAnalysis.styleProfile.secondary}
                          </p>
                          <p className="text-[10px] text-gray-500">
                            Complementary style
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Avoided Styles */}
                {aiAnalysis.styleProfile?.avoided?.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-medium mb-2">Styles to Avoid</p>
                    <div className="flex flex-wrap gap-1">
                      {aiAnalysis.styleProfile.avoided.map((style) => (
                        <span
                          key={style}
                          className="text-[10px] px-2 py-1 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full"
                        >
                          {style} ✕
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Recommendations */}
                <div className="mb-4">
                  <p className="text-xs font-medium mb-2">
                    AI Recommendations for You
                  </p>
                  <div className="space-y-2">
                    {aiAnalysis.recommendations.map((rec, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs">
                        <Sparkles
                          size={12}
                          className="text-purple-500 flex-shrink-0 mt-0.5"
                        />
                        <span className="text-gray-600 dark:text-gray-400">
                          {rec}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggested Brands */}
                <div className="mb-4">
                  <p className="text-xs font-medium mb-2">
                    Suggested Brands for You
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {aiAnalysis.suggestedBrands.map((brand) => (
                      <span
                        key={brand}
                        className="text-xs px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 mt-6">
              <button
                onClick={resetQuiz}
                className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
              >
                <RotateCw size={14} />
                Retake Quiz
              </button>
              <button
                onClick={handleShopByStyle}
                className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag size={14} />
                Shop My Style
              </button>
            </div>
          </motion.div>
        )}

        {/* Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      <Footer />
    </div>
  );
};

export default AIStyleQuiz;
