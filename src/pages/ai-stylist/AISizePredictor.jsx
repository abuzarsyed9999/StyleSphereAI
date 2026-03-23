// // src/pages/ai-stylist/AISizePredictor.jsx
// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons - Only valid Lucide React icons
//   Ruler,
//   Scale,
//   Weight,
//   Heart,
//   Activity,
//   User,
//   Users,
//   Shirt,
//   Footprints,
//   Watch,
//   Gem,
//   Award,
//   CheckCircle,
//   AlertCircle,
//   Info,
//   ArrowRight,
//   ArrowLeft,
//   Plus,
//   Minus,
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
//   Sun,
//   Moon,
//   Cloud,
//   CloudRain,
//   Wind,
//   Thermometer,
//   Briefcase,
//   HeartHandshake,
//   PartyPopper,
//   Flower2,
//   Leaf,
//   Zap,
//   Flame,
//   Droplets,
//   Percent,
//   Tag,
//   ShoppingCart,
//   Store,
//   Truck,
//   Package,
//   Box,
//   Archive,
//   Layers,
//   Grid,
//   List,
//   Settings,
//   RefreshCw,
//   Camera,
//   Scan,
//   QrCode,
//   Scissors,
//   Move,
//   ZoomIn,
//   ZoomOut,
//   RotateCw,
//   RotateCcw,
//   Maximize2,
//   Minimize2,
//   Volume2,
//   VolumeX,
//   Mic,
//   MicOff,
//   HelpCircle,
//   Star,
//   TrendingUp,
//   Clock,
//   Calendar,
//   Gift,
//   Sparkles,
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
// };

// // Body measurement categories
// const MEASUREMENT_CATEGORIES = [
//   { id: "upper", name: "Upper Body", icon: Shirt, color: "#3b82f6" },
//   { id: "lower", name: "Lower Body", icon: Scissors, color: "#f97316" },
//   { id: "footwear", name: "Footwear", icon: Footprints, color: "#8b5cf6" },
//   { id: "accessories", name: "Accessories", icon: Watch, color: "#ec4899" },
// ];

// // Measurement fields with instructions
// const MEASUREMENT_FIELDS = {
//   upper: [
//     {
//       id: "chest",
//       name: "Chest",
//       unit: "cm",
//       min: 70,
//       max: 150,
//       default: 96,
//       description: "Measure around the fullest part of your chest",
//     },
//     {
//       id: "waist",
//       name: "Waist",
//       unit: "cm",
//       min: 60,
//       max: 140,
//       default: 82,
//       description: "Measure around your natural waistline",
//     },
//     {
//       id: "hips",
//       name: "Hips",
//       unit: "cm",
//       min: 70,
//       max: 160,
//       default: 98,
//       description: "Measure around the fullest part of your hips",
//     },
//     {
//       id: "shoulder",
//       name: "Shoulder Width",
//       unit: "cm",
//       min: 35,
//       max: 60,
//       default: 45,
//       description: "Measure from shoulder bone to shoulder bone",
//     },
//     {
//       id: "sleeve",
//       name: "Sleeve Length",
//       unit: "cm",
//       min: 50,
//       max: 70,
//       default: 62,
//       description: "Measure from shoulder to wrist",
//     },
//     {
//       id: "neck",
//       name: "Neck",
//       unit: "cm",
//       min: 30,
//       max: 50,
//       default: 38,
//       description: "Measure around the base of your neck",
//     },
//   ],
//   lower: [
//     {
//       id: "waist_lower",
//       name: "Waist",
//       unit: "cm",
//       min: 60,
//       max: 140,
//       default: 82,
//       description: "Measure around your natural waistline",
//     },
//     {
//       id: "hips_lower",
//       name: "Hips",
//       unit: "cm",
//       min: 70,
//       max: 160,
//       default: 98,
//       description: "Measure around the fullest part of your hips",
//     },
//     {
//       id: "inseam",
//       name: "Inseam",
//       unit: "cm",
//       min: 60,
//       max: 100,
//       default: 78,
//       description: "Measure from crotch to ankle",
//     },
//     {
//       id: "thigh",
//       name: "Thigh",
//       unit: "cm",
//       min: 40,
//       max: 80,
//       default: 58,
//       description: "Measure around the fullest part of your thigh",
//     },
//     {
//       id: "calf",
//       name: "Calf",
//       unit: "cm",
//       min: 30,
//       max: 60,
//       default: 38,
//       description: "Measure around the fullest part of your calf",
//     },
//   ],
//   footwear: [
//     {
//       id: "foot_length",
//       name: "Foot Length",
//       unit: "cm",
//       min: 20,
//       max: 35,
//       default: 26,
//       description: "Measure from heel to longest toe",
//     },
//     {
//       id: "foot_width",
//       name: "Foot Width",
//       unit: "cm",
//       min: 7,
//       max: 15,
//       default: 10,
//       description: "Measure across the widest part of your foot",
//     },
//     {
//       id: "ankle",
//       name: "Ankle",
//       unit: "cm",
//       min: 18,
//       max: 30,
//       default: 24,
//       description: "Measure around the ankle bone",
//     },
//   ],
//   accessories: [
//     {
//       id: "wrist",
//       name: "Wrist",
//       unit: "cm",
//       min: 12,
//       max: 25,
//       default: 17,
//       description: "Measure around your wrist for watches/bracelets",
//     },
//     {
//       id: "finger",
//       name: "Finger",
//       unit: "mm",
//       min: 40,
//       max: 70,
//       default: 52,
//       description: "Measure circumference for rings",
//     },
//     {
//       id: "head",
//       name: "Head",
//       unit: "cm",
//       min: 50,
//       max: 65,
//       default: 57,
//       description: "Measure around your head for hats",
//     },
//   ],
// };

// // Brand size charts (Indian brands)
// const BRAND_SIZE_CHARTS = {
//   shirts: {
//     Manyavar: {
//       S: { chest: 92 },
//       M: { chest: 96 },
//       L: { chest: 100 },
//       XL: { chest: 104 },
//       XXL: { chest: 108 },
//     },
//     Arrow: {
//       S: { chest: 94 },
//       M: { chest: 98 },
//       L: { chest: 102 },
//       XL: { chest: 106 },
//       XXL: { chest: 110 },
//     },
//     "Louis Philippe": {
//       S: { chest: 93 },
//       M: { chest: 97 },
//       L: { chest: 101 },
//       XL: { chest: 105 },
//       XXL: { chest: 109 },
//     },
//     "H&M": {
//       XS: { chest: 88 },
//       S: { chest: 92 },
//       M: { chest: 96 },
//       L: { chest: 100 },
//       XL: { chest: 104 },
//     },
//     Zara: {
//       XS: { chest: 86 },
//       S: { chest: 90 },
//       M: { chest: 94 },
//       L: { chest: 98 },
//       XL: { chest: 102 },
//     },
//   },
//   jeans: {
//     "Levi's": {
//       28: { waist: 71 },
//       30: { waist: 76 },
//       32: { waist: 81 },
//       34: { waist: 86 },
//       36: { waist: 91 },
//     },
//     "H&M": {
//       28: { waist: 71 },
//       30: { waist: 76 },
//       32: { waist: 81 },
//       34: { waist: 86 },
//       36: { waist: 91 },
//     },
//     Zara: {
//       28: { waist: 72 },
//       30: { waist: 77 },
//       32: { waist: 82 },
//       34: { waist: 87 },
//       36: { waist: 92 },
//     },
//   },
//   footwear: {
//     Bata: {
//       7: { length: 25 },
//       8: { length: 26 },
//       9: { length: 27 },
//       10: { length: 28 },
//       11: { length: 29 },
//     },
//     "Red Tape": {
//       7: { length: 25.5 },
//       8: { length: 26.5 },
//       9: { length: 27.5 },
//       10: { length: 28.5 },
//       11: { length: 29.5 },
//     },
//     Woodland: {
//       7: { length: 25 },
//       8: { length: 26 },
//       9: { length: 27 },
//       10: { length: 28 },
//       11: { length: 29 },
//     },
//   },
// };

// // Sample size history
// const SIZE_HISTORY = [
//   {
//     id: 1,
//     brand: "H&M",
//     product: "Linen Shirt",
//     size: "M",
//     date: "2024-02-15",
//     fit: "perfect",
//   },
//   {
//     id: 2,
//     brand: "Levi's",
//     product: "Jeans",
//     size: "32",
//     date: "2024-01-20",
//     fit: "loose",
//   },
//   {
//     id: 3,
//     brand: "Bata",
//     product: "Sneakers",
//     size: "8",
//     date: "2024-03-01",
//     fit: "perfect",
//   },
//   {
//     id: 4,
//     brand: "Zara",
//     product: "Jacket",
//     size: "L",
//     date: "2024-02-28",
//     fit: "tight",
//   },
// ];

// // Sample product size recommendations
// const SAMPLE_PRODUCTS = [
//   {
//     id: 101,
//     name: "Premium Linen Shirt",
//     brand: "H&M",
//     category: "shirts",
//     measurements: { chest: 96, waist: 82, shoulder: 45 },
//     price: 1299,
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//   },
//   {
//     id: 102,
//     name: "Slim Fit Jeans",
//     brand: "Levi's",
//     category: "jeans",
//     measurements: { waist: 81, inseam: 78 },
//     price: 2499,
//     image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
//   },
//   {
//     id: 103,
//     name: "Running Shoes",
//     brand: "Bata",
//     category: "footwear",
//     measurements: { length: 26 },
//     price: 1599,
//     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//   },
// ];

// const AISizePredictor = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // State
//   const [step, setStep] = useState(1); // 1: profile, 2: measurements, 3: predictions, 4: history
//   const [selectedCategory, setSelectedCategory] = useState("upper");
//   const [measurements, setMeasurements] = useState({});
//   const [bodyProfile, setBodyProfile] = useState({
//     height: 170,
//     weight: 70,
//     age: 28,
//     gender: "male",
//     bodyType: "average",
//     fitPreference: "regular", // slim, regular, relaxed
//   });

//   const [sizePredictions, setSizePredictions] = useState([]);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [sizeHistory, setSizeHistory] = useState(SIZE_HISTORY);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [confidenceScore, setConfidenceScore] = useState(0);
//   const [showCamera, setShowCamera] = useState(false);
//   const [capturedImage, setCapturedImage] = useState(null);
//   const [aiAnalysis, setAiAnalysis] = useState(null);

//   // Initialize measurements with defaults
//   useEffect(() => {
//     const initialMeasurements = {};
//     Object.keys(MEASUREMENT_FIELDS).forEach((category) => {
//       MEASUREMENT_FIELDS[category].forEach((field) => {
//         initialMeasurements[field.id] = field.default;
//       });
//     });
//     setMeasurements(initialMeasurements);
//   }, []);

//   // Calculate BMI
//   const bmi = useMemo(() => {
//     const heightInM = bodyProfile.height / 100;
//     return (bodyProfile.weight / (heightInM * heightInM)).toFixed(1);
//   }, [bodyProfile.height, bodyProfile.weight]);

//   // Get BMI category
//   const bmiCategory = useMemo(() => {
//     if (bmi < 18.5) return { label: "Underweight", color: "#3b82f6" };
//     if (bmi < 25) return { label: "Normal", color: "#10b981" };
//     if (bmi < 30) return { label: "Overweight", color: "#f97316" };
//     return { label: "Obese", color: "#ef4444" };
//   }, [bmi]);

//   // Handle measurement change
//   const handleMeasurementChange = (fieldId, value) => {
//     setMeasurements((prev) => ({
//       ...prev,
//       [fieldId]: parseInt(value) || 0,
//     }));
//   };

//   // AI Size Prediction
//   const predictSize = useCallback(
//     (product) => {
//       setLoading(true);
//       setSelectedProduct(product);

//       // Simulate AI prediction
//       setTimeout(() => {
//         let predictedSize = "";
//         let confidence = 0;
//         let alternatives = [];

//         // Simple prediction logic based on measurements
//         if (product.category === "shirts") {
//           const chest = measurements.chest || 96;
//           if (chest < 92) predictedSize = "S";
//           else if (chest < 96) predictedSize = "M";
//           else if (chest < 100) predictedSize = "L";
//           else if (chest < 104) predictedSize = "XL";
//           else predictedSize = "XXL";

//           confidence = 95;
//           alternatives = ["M", "L"];
//         } else if (product.category === "jeans") {
//           const waist = measurements.waist_lower || 82;
//           if (waist < 73) predictedSize = "28";
//           else if (waist < 78) predictedSize = "30";
//           else if (waist < 83) predictedSize = "32";
//           else if (waist < 88) predictedSize = "34";
//           else predictedSize = "36";

//           confidence = 92;
//           alternatives = ["32", "34"];
//         } else if (product.category === "footwear") {
//           const footLength = measurements.foot_length || 26;
//           if (footLength < 25) predictedSize = "7";
//           else if (footLength < 26) predictedSize = "8";
//           else if (footLength < 27) predictedSize = "9";
//           else if (footLength < 28) predictedSize = "10";
//           else predictedSize = "11";

//           confidence = 94;
//           alternatives = ["8", "9"];
//         }

//         setSizePredictions([
//           {
//             product,
//             predictedSize,
//             confidence,
//             alternatives,
//             brandFit: "Perfect for your measurements",
//             notes: "Based on your body profile and past purchases",
//           },
//         ]);

//         setConfidenceScore(confidence);
//         setStep(3);
//         setLoading(false);
//       }, 2000);
//     },
//     [measurements],
//   );

//   // Save measurement profile
//   const saveProfile = () => {
//     localStorage.setItem("userMeasurements", JSON.stringify(measurements));
//     localStorage.setItem("userBodyProfile", JSON.stringify(bodyProfile));
//     setSuccess("✅ Body profile saved successfully!");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Load saved profile
//   const loadProfile = () => {
//     const savedMeasurements = localStorage.getItem("userMeasurements");
//     const savedBodyProfile = localStorage.getItem("userBodyProfile");

//     if (savedMeasurements) {
//       setMeasurements(JSON.parse(savedMeasurements));
//     }
//     if (savedBodyProfile) {
//       setBodyProfile(JSON.parse(savedBodyProfile));
//     }
//     setSuccess("✅ Profile loaded!");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // AI Body Analysis from photo
//   const analyzeBodyFromPhoto = (imageData) => {
//     setLoading(true);
//     setCapturedImage(imageData);

//     // Simulate AI analysis
//     setTimeout(() => {
//       const analysis = {
//         estimatedHeight: 172,
//         estimatedWeight: 68,
//         bodyType: "athletic",
//         measurements: {
//           chest: 98,
//           waist: 84,
//           hips: 96,
//         },
//         confidence: 85,
//       };
//       setAiAnalysis(analysis);
//       setLoading(false);
//       setSuccess("✅ AI analyzed your body successfully!");
//       setTimeout(() => setSuccess(""), 3000);
//     }, 3000);
//   };

//   // Record fit feedback
//   const recordFitFeedback = (product, size, fit) => {
//     const newEntry = {
//       id: Date.now(),
//       brand: product.brand,
//       product: product.name,
//       size,
//       fit,
//       date: new Date().toISOString().split("T")[0],
//     };
//     setSizeHistory((prev) => [newEntry, ...prev]);
//     setSuccess("✅ Feedback recorded! AI will learn from this.");
//     setTimeout(() => setSuccess(""), 3000);
//   };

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
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <Ruler size={14} className="sm:w-4 sm:h-4" />
//             <span>AI SIZE PREDICTOR</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
//               Perfect Fit, Every Time
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Enter your measurements or upload a photo. AI predicts your exact
//             size across brands and reduces returns.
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
//                       ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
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
//                         ? "bg-gradient-to-r from-blue-500 to-indigo-500"
//                         : isDark
//                           ? "bg-gray-800"
//                           : "bg-gray-200"
//                     }`}
//                 />
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Step 1: Body Profile */}
//         {step === 1 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="max-w-2xl mx-auto"
//           >
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg mb-4`}
//             >
//               <h2 className="text-sm font-semibold mb-4">Basic Information</h2>

//               {/* Photo Upload Option */}
//               <div className="mb-6">
//                 <div className="flex items-center gap-4">
//                   <button
//                     onClick={() => setShowCamera(true)}
//                     className="flex-1 py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-500/5 transition-all flex items-center justify-center gap-2"
//                   >
//                     <Camera size={16} />
//                     <span className="text-xs">Take Photo</span>
//                   </button>
//                   <button
//                     onClick={() =>
//                       document.getElementById("photo-upload").click()
//                     }
//                     className="flex-1 py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-500/5 transition-all flex items-center justify-center gap-2"
//                   >
//                     <Upload size={16} />
//                     <span className="text-xs">Upload Photo</span>
//                   </button>
//                   <input
//                     id="photo-upload"
//                     type="file"
//                     accept="image/*"
//                     className="hidden"
//                     onChange={(e) => {
//                       const file = e.target.files[0];
//                       if (file) {
//                         const reader = new FileReader();
//                         reader.onload = (event) => {
//                           analyzeBodyFromPhoto(event.target.result);
//                         };
//                         reader.readAsDataURL(file);
//                       }
//                     }}
//                   />
//                 </div>
//                 {capturedImage && (
//                   <div className="mt-4 flex items-center gap-4">
//                     <img
//                       src={capturedImage}
//                       alt="captured"
//                       className="w-16 h-16 rounded-lg object-cover"
//                     />
//                     <div>
//                       <p className="text-xs font-medium">Photo Captured</p>
//                       <p className="text-[10px] text-gray-500">
//                         AI analysis complete
//                       </p>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Basic Measurements */}
//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Height (cm)
//                   </label>
//                   <input
//                     type="number"
//                     value={bodyProfile.height}
//                     onChange={(e) =>
//                       setBodyProfile({
//                         ...bodyProfile,
//                         height: parseInt(e.target.value) || 0,
//                       })
//                     }
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-blue-500 focus:outline-none`}
//                   />
//                 </div>
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Weight (kg)
//                   </label>
//                   <input
//                     type="number"
//                     value={bodyProfile.weight}
//                     onChange={(e) =>
//                       setBodyProfile({
//                         ...bodyProfile,
//                         weight: parseInt(e.target.value) || 0,
//                       })
//                     }
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-blue-500 focus:outline-none`}
//                   />
//                 </div>
//               </div>

//               {/* BMI Display */}
//               <div
//                 className={`p-3 rounded-lg mb-4 ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
//               >
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-xs text-gray-500">Your BMI</p>
//                     <p className="text-lg font-bold">{bmi}</p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-xs text-gray-500">Category</p>
//                     <p
//                       className="text-sm font-medium"
//                       style={{ color: bmiCategory.color }}
//                     >
//                       {bmiCategory.label}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Gender & Fit Preference */}
//               <div className="grid grid-cols-2 gap-4 mb-4">
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Gender
//                   </label>
//                   <select
//                     value={bodyProfile.gender}
//                     onChange={(e) =>
//                       setBodyProfile({ ...bodyProfile, gender: e.target.value })
//                     }
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-blue-500 focus:outline-none`}
//                   >
//                     <option value="male">Male</option>
//                     <option value="female">Female</option>
//                     <option value="unisex">Unisex</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Fit Preference
//                   </label>
//                   <select
//                     value={bodyProfile.fitPreference}
//                     onChange={(e) =>
//                       setBodyProfile({
//                         ...bodyProfile,
//                         fitPreference: e.target.value,
//                       })
//                     }
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-blue-500 focus:outline-none`}
//                   >
//                     <option value="slim">Slim Fit</option>
//                     <option value="regular">Regular Fit</option>
//                     <option value="relaxed">Relaxed Fit</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Body Type */}
//               <div className="mb-4">
//                 <label className="text-xs font-medium mb-2 block">
//                   Body Type
//                 </label>
//                 <div className="flex gap-2">
//                   {["slim", "athletic", "average", "curvy", "plus"].map(
//                     (type) => (
//                       <button
//                         key={type}
//                         onClick={() =>
//                           setBodyProfile({ ...bodyProfile, bodyType: type })
//                         }
//                         className={`flex-1 py-2 rounded-lg text-xs capitalize transition-all ${
//                           bodyProfile.bodyType === type
//                             ? "bg-blue-500 text-white"
//                             : isDark
//                               ? "bg-gray-700 hover:bg-gray-600"
//                               : "bg-gray-100 hover:bg-gray-200"
//                         }`}
//                       >
//                         {type}
//                       </button>
//                     ),
//                   )}
//                 </div>
//               </div>

//               {/* Save/Load Buttons */}
//               <div className="flex gap-2">
//                 <button
//                   onClick={saveProfile}
//                   className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Save Profile
//                 </button>
//                 <button
//                   onClick={loadProfile}
//                   className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Load Profile
//                 </button>
//               </div>
//             </div>

//             {/* Navigation */}
//             <button
//               onClick={() => setStep(2)}
//               className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg text-sm font-medium hover:from-blue-600 hover:to-indigo-600 transition-all"
//             >
//               Next: Enter Measurements
//             </button>
//           </motion.div>
//         )}

//         {/* Step 2: Measurements */}
//         {step === 2 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="max-w-2xl mx-auto"
//           >
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               {/* Category Tabs */}
//               <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
//                 {MEASUREMENT_CATEGORIES.map((cat) => {
//                   const Icon = cat.icon;
//                   return (
//                     <button
//                       key={cat.id}
//                       onClick={() => setSelectedCategory(cat.id)}
//                       className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
//                         selectedCategory === cat.id
//                           ? "bg-blue-500 text-white"
//                           : isDark
//                             ? "bg-gray-700 hover:bg-gray-600"
//                             : "bg-gray-100 hover:bg-gray-200"
//                       }`}
//                     >
//                       <Icon size={14} />
//                       {cat.name}
//                     </button>
//                   );
//                 })}
//               </div>

//               {/* Measurement Fields */}
//               <div className="space-y-4">
//                 {MEASUREMENT_FIELDS[selectedCategory].map((field) => (
//                   <div key={field.id}>
//                     <div className="flex items-center justify-between mb-1">
//                       <label className="text-xs font-medium">
//                         {field.name} ({field.unit})
//                       </label>
//                       <span
//                         className="text-xs text-blue-500 cursor-pointer hover:underline"
//                         onClick={() => alert(field.description)}
//                       >
//                         <Info size={12} className="inline" /> How to measure
//                       </span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <input
//                         type="range"
//                         min={field.min}
//                         max={field.max}
//                         value={measurements[field.id] || field.default}
//                         onChange={(e) =>
//                           handleMeasurementChange(field.id, e.target.value)
//                         }
//                         className="flex-1"
//                       />
//                       <input
//                         type="number"
//                         value={measurements[field.id] || field.default}
//                         onChange={(e) =>
//                           handleMeasurementChange(field.id, e.target.value)
//                         }
//                         className="w-16 p-1 text-xs text-center rounded border dark:bg-gray-700 dark:border-gray-600"
//                       />
//                     </div>
//                     <div className="flex justify-between text-[10px] text-gray-500 mt-1">
//                       <span>
//                         {field.min}
//                         {field.unit}
//                       </span>
//                       <span>
//                         {field.max}
//                         {field.unit}
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* AI Confidence Note */}
//               <div className="mt-6 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
//                 <p className="text-xs text-blue-600 dark:text-blue-400 flex items-start gap-2">
//                   <Info size={14} className="flex-shrink-0 mt-0.5" />
//                   <span>
//                     More measurements = better predictions. AI confidence
//                     increases with each measurement added.
//                   </span>
//                 </p>
//               </div>
//             </div>

//             {/* Navigation */}
//             <div className="flex gap-2 mt-4">
//               <button
//                 onClick={() => setStep(1)}
//                 className="flex-1 py-3 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//               >
//                 Back
//               </button>
//               <button
//                 onClick={() => setStep(4)}
//                 className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg text-sm font-medium hover:from-blue-600 hover:to-indigo-600 transition-all"
//               >
//                 View History
//               </button>
//             </div>
//           </motion.div>
//         )}

//         {/* Step 3: Size Predictions */}
//         {step === 3 && selectedProduct && (
//           <motion.div
//             variants={animations.scaleIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="max-w-2xl mx-auto"
//           >
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               {/* Product Info */}
//               <div className="flex gap-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
//                 <img
//                   src={selectedProduct.image}
//                   alt={selectedProduct.name}
//                   className="w-16 h-16 rounded-lg object-cover"
//                 />
//                 <div>
//                   <h3 className="text-sm font-semibold">
//                     {selectedProduct.name}
//                   </h3>
//                   <p className="text-xs text-gray-500">
//                     {selectedProduct.brand}
//                   </p>
//                   <p className="text-xs font-bold text-blue-500 mt-1">
//                     ₹{selectedProduct.price}
//                   </p>
//                 </div>
//               </div>

//               {/* Size Prediction Card */}
//               <div className="mb-6">
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="text-xs font-medium">
//                     AI Recommended Size
//                   </span>
//                   <div className="flex items-center gap-1">
//                     <Sparkles size={12} className="text-blue-500" />
//                     <span className="text-xs text-blue-500">
//                       {confidenceScore}% confidence
//                     </span>
//                   </div>
//                 </div>

//                 <div
//                   className={`p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"} text-center`}
//                 >
//                   <div className="text-4xl font-bold text-blue-500 mb-2">
//                     {sizePredictions[0]?.predictedSize}
//                   </div>
//                   <p className="text-xs text-gray-500">
//                     {sizePredictions[0]?.brandFit}
//                   </p>
//                 </div>

//                 {/* Alternative Sizes */}
//                 <div className="mt-3">
//                   <p className="text-xs text-gray-500 mb-2">
//                     Alternative sizes that may work:
//                   </p>
//                   <div className="flex gap-2">
//                     {sizePredictions[0]?.alternatives.map((size) => (
//                       <div
//                         key={size}
//                         className="flex-1 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-center text-sm font-medium"
//                       >
//                         {size}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Fit Feedback */}
//               <div className="mb-4">
//                 <p className="text-xs font-medium mb-2">
//                   How did it fit? (Help AI learn)
//                 </p>
//                 <div className="flex gap-2">
//                   {["perfect", "tight", "loose"].map((fit) => (
//                     <button
//                       key={fit}
//                       onClick={() =>
//                         recordFitFeedback(
//                           selectedProduct,
//                           sizePredictions[0]?.predictedSize,
//                           fit,
//                         )
//                       }
//                       className={`flex-1 py-2 rounded-lg text-xs capitalize transition-all ${
//                         fit === "perfect"
//                           ? "bg-green-500 text-white"
//                           : fit === "tight"
//                             ? "bg-orange-500 text-white"
//                             : "bg-red-500 text-white"
//                       }`}
//                     >
//                       {fit}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Brand Comparison */}
//               <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
//                 <p className="text-xs font-medium mb-2">
//                   How this brand compares
//                 </p>
//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between text-xs">
//                     <span>H&M</span>
//                     <span className="text-green-500">Same as predicted</span>
//                   </div>
//                   <div className="flex items-center justify-between text-xs">
//                     <span>Zara</span>
//                     <span className="text-orange-500">Size down</span>
//                   </div>
//                   <div className="flex items-center justify-between text-xs">
//                     <span>Levi's</span>
//                     <span className="text-green-500">Same as predicted</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="flex gap-2 mt-6">
//                 <button
//                   onClick={() => setStep(2)}
//                   className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Back
//                 </button>
//                 <button
//                   onClick={() => {
//                     setSuccess("✅ Size saved! Added to your profile.");
//                     setTimeout(() => setSuccess(""), 3000);
//                   }}
//                   className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-xs font-medium hover:bg-blue-600 transition-all"
//                 >
//                   Save Size
//                 </button>
//               </div>
//             </div>

//             {/* Try Another Product */}
//             <div
//               className={`mt-4 p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <p className="text-xs font-medium mb-3">Try another product</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {SAMPLE_PRODUCTS.map((product) => (
//                   <div
//                     key={product.id}
//                     className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 cursor-pointer transition-all"
//                     onClick={() => predictSize(product)}
//                   >
//                     <img
//                       src={product.image}
//                       alt={product.name}
//                       className="w-full h-12 object-cover rounded mb-1"
//                     />
//                     <p className="text-[10px] truncate">{product.name}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Step 4: Size History */}
//         {step === 4 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="max-w-2xl mx-auto"
//           >
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">Your Size History</h2>

//               {/* Stats */}
//               <div className="grid grid-cols-3 gap-2 mb-4">
//                 <div
//                   className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//                 >
//                   <p className="text-xs text-gray-500">Total</p>
//                   <p className="text-sm font-bold">{sizeHistory.length}</p>
//                 </div>
//                 <div
//                   className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//                 >
//                   <p className="text-xs text-gray-500">Perfect Fit</p>
//                   <p className="text-sm font-bold text-green-500">
//                     {sizeHistory.filter((h) => h.fit === "perfect").length}
//                   </p>
//                 </div>
//                 <div
//                   className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//                 >
//                   <p className="text-xs text-gray-500">Learning</p>
//                   <p className="text-sm font-bold text-blue-500">
//                     {sizeHistory.filter((h) => h.fit !== "perfect").length}
//                   </p>
//                 </div>
//               </div>

//               {/* History List */}
//               <div className="space-y-2 max-h-96 overflow-y-auto">
//                 {sizeHistory.map((entry) => (
//                   <div
//                     key={entry.id}
//                     className={`p-3 rounded-lg border ${
//                       entry.fit === "perfect"
//                         ? "border-green-500/30 bg-green-500/5"
//                         : entry.fit === "tight"
//                           ? "border-orange-500/30 bg-orange-500/5"
//                           : "border-red-500/30 bg-red-500/5"
//                     }`}
//                   >
//                     <div className="flex items-center justify-between mb-1">
//                       <p className="text-xs font-medium">{entry.product}</p>
//                       <span
//                         className={`text-[10px] px-2 py-0.5 rounded-full ${
//                           entry.fit === "perfect"
//                             ? "bg-green-500 text-white"
//                             : entry.fit === "tight"
//                               ? "bg-orange-500 text-white"
//                               : "bg-red-500 text-white"
//                         }`}
//                       >
//                         {entry.fit}
//                       </span>
//                     </div>
//                     <div className="flex items-center justify-between text-[10px] text-gray-500">
//                       <span>
//                         {entry.brand} • Size {entry.size}
//                       </span>
//                       <span>{entry.date}</span>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Navigation */}
//               <div className="flex gap-2 mt-4">
//                 <button
//                   onClick={() => setStep(2)}
//                   className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Back to Measurements
//                 </button>
//                 <button
//                   onClick={() => setStep(3)}
//                   className="flex-1 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg text-xs font-medium hover:from-blue-600 hover:to-indigo-600 transition-all"
//                 >
//                   Try Size Predictor
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Camera Modal */}
//         <AnimatePresence>
//           {showCamera && (
//             <Modal isOpen={showCamera} onClose={() => setShowCamera(false)}>
//               <div className="text-center">
//                 <div className="relative w-full aspect-video bg-gray-900 rounded-lg mb-4 flex items-center justify-center">
//                   <Camera size={48} className="text-gray-600" />
//                   <p className="absolute bottom-4 left-0 right-0 text-xs text-white bg-black/50 py-1">
//                     Position yourself in good lighting
//                   </p>
//                 </div>

//                 <div className="flex gap-2">
//                   <button
//                     onClick={() => {
//                       // Simulate photo capture
//                       analyzeBodyFromPhoto("captured-image");
//                       setShowCamera(false);
//                     }}
//                     className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-all"
//                   >
//                     Capture
//                   </button>
//                   <button
//                     onClick={() => setShowCamera(false)}
//                     className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </div>
//             </Modal>
//           )}
//         </AnimatePresence>

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default AISizePredictor;

// src/pages/ai-stylist/AISizePredictor.jsx
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// ✅ Icons - All valid Lucide React icons
import {
  Ruler,
  User,
  Scale,
  Heart,
  Activity,
  HelpCircle,
  Save,
  RefreshCw,
  Check,
  X,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Camera,
  Upload,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Sparkles,
  ShoppingBag,
  Share2,
  ChevronDown,
  ChevronUp,
  Info,
  Award,
  TrendingUp,
  Shield,
  Star,
  Calendar,
  Clock,
  MapPin,
  Bell,
  Settings,
  Filter,
  Search,
  Plus,
  Minus,
  Edit,
  Trash2,
  Copy,
  Download,
  Sliders,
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
  Footprints as FootprintsIcon,
} from "lucide-react";

// ✅ Common Components - Fixed paths
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";

// ✅ Size Components - Local paths
import MeasurementForm from "./components/size/MeasurementForm";
import SizeChart from "./components/size/SizeChart";
import SizeComparison from "./components/size/SizeComparison";
import FitFeedback from "./components/size/FitFeedback";
import BodyTypeIllustration from "./components/size/BodyTypeIllustration";
import MeasurementGuide from "./components/size/MeasurementGuide";
import SizeHistory from "./components/size/SizeHistory";
import SizePredictionCard from "./components/size/SizePredictionCard";

// ✅ AI Components - Local paths
import AIRecommendationBadge from "./components/ai/AIRecommendationBadge";
import ConfidenceScore from "./components/ai/ConfidenceScore";
import AIThinkingAnimation from "./components/ai/AIThinkingAnimation";

// ✅ Hooks & Context - Fixed paths
import { useSize } from "./context/SizeContext";
import useSizePredictor from "./hooks/useSizePredictor";

// ✅ Data Files - Local paths
import { bodyTypes } from "./data/bodyTypes";
import {
  SIZE_CHARTS,
  getSizeChart,
  getBrandsByCategory,
} from "./data/sizeCharts";
import {
  MEASUREMENT_GUIDES,
  getMeasurementGuide,
} from "./data/measurementGuides";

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
};

// ✅ Sample products for size prediction
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "White Linen Shirt",
    brand: "H&M",
    category: "shirts",
    price: 899,
    image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    inStock: true,
  },
  {
    id: 2,
    name: "Slim Fit Jeans",
    brand: "Levi's",
    category: "jeans",
    price: 2499,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
    inStock: true,
  },
  {
    id: 3,
    name: "Running Shoes",
    brand: "Nike",
    category: "footwear",
    price: 4999,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
    inStock: true,
  },
  {
    id: 4,
    name: "Cotton Kurta",
    brand: "Manyavar",
    category: "ethnic",
    price: 1999,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
    inStock: true,
  },
];

const AISizePredictor = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // ✅ Context Hooks
  const sizeContext = useSize?.() || {};
  const {
    measurements,
    bodyProfile,
    sizeHistory,
    predictions,
    savedSizes,
    loading: contextLoading,
    error: contextError,
    saveMeasurements,
    saveBodyProfile,
    addToHistory,
    addPrediction,
    saveSize,
    removeSavedSize,
    predictSize: contextPredictSize,
    recordFitFeedback,
    calculateBMI,
    getSizeStats,
  } = sizeContext;

  const sizeHook = useSizePredictor?.() || {};
  const {
    loading: hookLoading,
    error: hookError,
    predictSize: hookPredictSize,
    recordFitFeedback: hookRecordFit,
    getBrandSize,
    getSizeChart: hookGetSizeChart,
  } = sizeHook;

  // ✅ Local State
  const [step, setStep] = useState(1); // 1: measurements, 2: body type, 3: prediction, 4: history
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [predictedSize, setPredictedSize] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [alternatives, setAlternatives] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("H&M");
  const [selectedCategory, setSelectedCategory] = useState("shirts");
  const [showGuide, setShowGuide] = useState(true);
  const [showComparison, setShowComparison] = useState(true);
  const [activeSection, setActiveSection] = useState("basic");
  const [localMeasurements, setLocalMeasurements] = useState({});
  const [selectedBodyType, setSelectedBodyType] = useState(null);
  const [fitFeedback, setFitFeedback] = useState(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [savedSizeIds, setSavedSizeIds] = useState([]);
  const [viewMode, setViewMode] = useState("prediction"); // prediction, chart, comparison, history

  // ✅ Load measurements on mount
  useEffect(() => {
    if (measurements) {
      setLocalMeasurements(measurements);
    }
  }, [measurements]);

  // ✅ Handle save measurements
  const handleSaveMeasurements = useCallback(
    (newMeasurements) => {
      setLoading(true);
      try {
        saveMeasurements?.(newMeasurements);
        setLocalMeasurements(newMeasurements);
        setSuccess("✅ Measurements saved!");
        setStep(2);
      } catch (err) {
        setError("Failed to save measurements");
      } finally {
        setLoading(false);
        setTimeout(() => {
          setSuccess("");
          setError("");
        }, 3000);
      }
    },
    [saveMeasurements],
  );

  // ✅ Handle save body profile
  const handleSaveBodyProfile = useCallback(
    (profile) => {
      setLoading(true);
      try {
        saveBodyProfile?.(profile);
        setSelectedBodyType(profile.type);
        setSuccess("✅ Body profile saved!");
        setStep(3);
      } catch (err) {
        setError("Failed to save body profile");
      } finally {
        setLoading(false);
        setTimeout(() => {
          setSuccess("");
          setError("");
        }, 3000);
      }
    },
    [saveBodyProfile],
  );

  // ✅ Handle predict size
  const handlePredictSize = useCallback(
    async (product) => {
      if (!measurements) {
        setError("Please enter your measurements first");
        return;
      }
      setLoading(true);
      try {
        // Try context prediction first, fallback to hook
        const prediction =
          contextPredictSize?.(product) || (await hookPredictSize?.(product));
        if (prediction) {
          setPredictedSize(prediction.predictedSize);
          setConfidence(prediction.confidence);
          setAlternatives(prediction.alternatives);
          setSelectedProduct(product);
          setStep(3);
          setSuccess("✨ AI predicted your perfect size!");
        }
      } catch (err) {
        setError("Failed to predict size. Please try again.");
      } finally {
        setLoading(false);
        setTimeout(() => {
          setSuccess("");
          setError("");
        }, 3000);
      }
    },
    [measurements, contextPredictSize, hookPredictSize],
  );

  // ✅ Handle fit feedback
  const handleFitFeedback = useCallback(
    (feedback) => {
      try {
        recordFitFeedback?.(
          feedback.product,
          feedback.size,
          feedback.fit,
          feedback.notes,
        );
        hookRecordFit?.(
          feedback.product,
          feedback.size,
          feedback.fit,
          feedback.notes,
        );
        addToHistory?.(feedback);
        setSuccess("✅ Feedback recorded! AI will learn from this.");
        setShowFeedbackModal(false);
      } catch (err) {
        setError("Failed to record feedback");
      } finally {
        setTimeout(() => {
          setSuccess("");
          setError("");
        }, 3000);
      }
    },
    [recordFitFeedback, hookRecordFit, addToHistory],
  );

  // ✅ Handle save size
  const handleSaveSize = useCallback(
    (size) => {
      try {
        saveSize?.(size);
        setSavedSizeIds((prev) => [...prev, size.id]);
        setSuccess("✅ Size saved to your collection!");
      } catch (err) {
        setError("Failed to save size");
      } finally {
        setTimeout(() => {
          setSuccess("");
          setError("");
        }, 2000);
      }
    },
    [saveSize],
  );

  // ✅ Handle remove saved size
  const handleRemoveSavedSize = useCallback(
    (sizeId) => {
      try {
        removeSavedSize?.(sizeId);
        setSavedSizeIds((prev) => prev.filter((id) => id !== sizeId));
        setSuccess("❌ Size removed from saved");
      } catch (err) {
        setError("Failed to remove size");
      } finally {
        setTimeout(() => {
          setSuccess("");
          setError("");
        }, 2000);
      }
    },
    [removeSavedSize],
  );

  // ✅ Handle size selection
  const handleSizeSelect = useCallback((size) => {
    setPredictedSize(size);
    setSuccess(`📏 Size ${size} selected`);
    setTimeout(() => setSuccess(""), 1500);
  }, []);

  // ✅ Get BMI
  const bmi = useMemo(() => calculateBMI?.(), [calculateBMI]);

  // ✅ Get size stats
  const sizeStats = useMemo(() => getSizeStats?.(), [getSizeStats]);

  // ✅ Filter products by category
  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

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
            <Ruler size={14} className="sm:w-4 sm:h-4" />
            <span>AI SIZE PREDICTOR</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
              Find Your Perfect Size
            </span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
            Enter your measurements, and our AI predicts your perfect size
            across 20+ brands. Never worry about returns again!
          </p>
        </motion.div>

        {/* ✅ Toast Messages */}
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
                <Check size={16} className="text-green-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-green-700 dark:text-green-300">
                  {success}
                </span>
              </div>
            </motion.div>
          )}
          {(error || contextError || hookError) && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 z-50 max-w-sm"
            >
              <div className="bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-red-700 dark:text-red-300">
                  {error || contextError || hookError}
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
                className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all
                  ${
                    step >= s
                      ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
                      : isDark
                        ? "bg-gray-800 text-gray-400"
                        : "bg-gray-200 text-gray-600"
                  }`}
              >
                {step > s ? <Check size={12} className="sm:w-4 sm:h-4" /> : s}
              </div>
              {s < 4 && (
                <div
                  className={`w-8 sm:w-12 h-0.5 sm:h-1 mx-1 sm:mx-2 rounded-full transition-all
                    ${
                      step > s
                        ? "bg-gradient-to-r from-purple-500 to-indigo-500"
                        : isDark
                          ? "bg-gray-800"
                          : "bg-gray-200"
                    }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* ✅ View Tabs */}
        <div className="flex items-center justify-center gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: "prediction", label: "Predict Size", icon: Sparkles },
            { id: "chart", label: "Size Chart", icon: Ruler },
            { id: "comparison", label: "Compare Brands", icon: Scale },
            { id: "history", label: "Size History", icon: Clock },
          ].map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setViewMode(view.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap
                  ${
                    viewMode === view.id
                      ? "bg-purple-500 text-white"
                      : isDark
                        ? "bg-gray-700 hover:bg-gray-600"
                        : "bg-gray-100 hover:bg-gray-200"
                  }`}
              >
                <Icon size={14} />
                {view.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* ✅ STEP 1: Measurements */}
          {step === 1 && viewMode === "prediction" && (
            <motion.div
              key="measurements"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-2xl mx-auto"
            >
              <MeasurementForm
                onSave={handleSaveMeasurements}
                onNext={() => setStep(2)}
                initialMeasurements={localMeasurements}
                showGuide={showGuide}
              />
            </motion.div>
          )}

          {/* ✅ STEP 2: Body Type */}
          {step === 2 && viewMode === "prediction" && (
            <motion.div
              key="bodyType"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-2xl mx-auto space-y-6"
            >
              <BodyTypeIllustration
                selectedType={selectedBodyType}
                onSelect={setSelectedBodyType}
                showTips={true}
              />
              <div className="flex gap-2">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1"
                >
                  <ArrowLeft size={14} className="mr-1" />
                  Back
                </Button>
                <Button
                  onClick={() =>
                    handleSaveBodyProfile({ type: selectedBodyType })
                  }
                  disabled={!selectedBodyType}
                  className="flex-1"
                >
                  Save & Continue
                  <ArrowRight size={14} className="ml-1" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* ✅ STEP 3: Size Prediction */}
          {step === 3 && viewMode === "prediction" && (
            <motion.div
              key="prediction"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-2xl mx-auto space-y-6"
            >
              {/* Product Selector */}
              <div
                className={`rounded-xl p-4 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h3 className="text-sm font-semibold mb-3">Select a Product</h3>
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                  {["shirts", "jeans", "footwear", "ethnic"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-all
                        ${
                          selectedCategory === cat
                            ? "bg-purple-500 text-white"
                            : isDark
                              ? "bg-gray-700 hover:bg-gray-600"
                              : "bg-gray-100 hover:bg-gray-200"
                        }`}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handlePredictSize(product)}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all
                        ${
                          selectedProduct?.id === product.id
                            ? "border-purple-500 bg-purple-500/10"
                            : isDark
                              ? "border-gray-700 hover:border-gray-600"
                              : "border-gray-200 hover:border-gray-300"
                        }`}
                    >
                      <div
                        className="h-24 bg-cover bg-center rounded mb-2"
                        style={{ backgroundImage: `url(${product.image})` }}
                      />
                      <p className="text-xs font-medium truncate">
                        {product.name}
                      </p>
                      <p className="text-[10px] text-gray-500">
                        {product.brand}
                      </p>
                      <p className="text-xs font-bold text-purple-500">
                        ₹{product.price}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prediction Result */}
              {selectedProduct && predictedSize && (
                <SizePredictionCard
                  product={selectedProduct}
                  predictedSize={predictedSize}
                  confidence={confidence}
                  alternatives={alternatives}
                  onSelect={handleSizeSelect}
                  onAddToCart={() => setSuccess("✅ Added to cart!")}
                  onSave={() =>
                    handleSaveSize({
                      id: Date.now(),
                      product: selectedProduct,
                      size: predictedSize,
                    })
                  }
                  onShare={() => setSuccess("🔗 Link copied!")}
                  isSaved={savedSizeIds.some((id) => id === Date.now())}
                  showDetails={true}
                />
              )}

              {/* BMI & Stats */}
              {bmi && (
                <div
                  className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                >
                  <h3 className="text-sm font-semibold mb-3">
                    Your Health Stats
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <p className="text-2xl font-bold text-purple-500">
                        {bmi.value}
                      </p>
                      <p className="text-xs text-gray-500">BMI</p>
                      <p
                        className={`text-xs font-medium ${bmi.category === "Normal" ? "text-green-500" : "text-orange-500"}`}
                      >
                        {bmi.category}
                      </p>
                    </div>
                    {sizeStats && (
                      <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-2xl font-bold text-green-500">
                          {sizeStats.accuracy}%
                        </p>
                        <p className="text-xs text-gray-500">Fit Accuracy</p>
                        <p className="text-xs text-gray-500">
                          {sizeStats.perfectFits} perfect fits
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex gap-2">
                <Button
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1"
                >
                  <ArrowLeft size={14} className="mr-1" />
                  Edit Profile
                </Button>
                <Button
                  onClick={() => setShowFeedbackModal(true)}
                  className="flex-1"
                >
                  Record Fit Feedback
                </Button>
              </div>
            </motion.div>
          )}

          {/* ✅ View: Size Chart */}
          {viewMode === "chart" && (
            <motion.div
              key="sizeChart"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-2xl mx-auto space-y-6"
            >
              <div
                className={`rounded-xl p-4 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold">Brand Size Chart</h3>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className={`p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"}`}
                  >
                    {getBrandsByCategory(selectedCategory).map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                </div>
                <SizeChart
                  brand={selectedBrand}
                  category={selectedCategory}
                  onSizeSelect={handleSizeSelect}
                  showComparison={showComparison}
                />
              </div>
              <MeasurementGuide
                bodyPart={
                  selectedCategory === "shirts"
                    ? "chest"
                    : selectedCategory === "jeans"
                      ? "waist"
                      : "foot"
                }
                onSelectPart={() => {}}
                showVideo={true}
              />
            </motion.div>
          )}

          {/* ✅ View: Size Comparison */}
          {viewMode === "comparison" && (
            <motion.div
              key="comparison"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-2xl mx-auto"
            >
              <SizeComparison
                brand1="H&M"
                brand2="Zara"
                category={selectedCategory}
                measurement="chest"
                userSize={predictedSize || "M"}
                onSelect={(brand) => setSelectedBrand(brand.name)}
              />
              <div
                className={`mt-6 p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h3 className="text-sm font-semibold mb-3">
                  Size Conversion Guide
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
                    <p className="font-medium">US</p>
                    <p className="text-gray-500">S/M/L</p>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
                    <p className="font-medium">UK</p>
                    <p className="text-gray-500">8/10/12</p>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
                    <p className="font-medium">EU</p>
                    <p className="text-gray-500">36/38/40</p>
                  </div>
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
                    <p className="font-medium">IN</p>
                    <p className="text-gray-500">38/40/42</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ✅ View: Size History */}
          {viewMode === "history" && (
            <motion.div
              key="history"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="max-w-2xl mx-auto"
            >
              <SizeHistory
                history={sizeHistory}
                onViewDetails={(item) => setSelectedProduct(item)}
                onDelete={handleRemoveSavedSize}
                onEdit={(item) => setFitFeedback(item)}
                onFilter={(fit) => {}}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ✅ Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      {/* ✅ Fit Feedback Modal */}
      <AnimatePresence>
        {showFeedbackModal && selectedProduct && (
          <Modal
            isOpen={showFeedbackModal}
            onClose={() => setShowFeedbackModal(false)}
          >
            <FitFeedback
              product={selectedProduct}
              size={predictedSize}
              onSubmit={handleFitFeedback}
              onSkip={() => setShowFeedbackModal(false)}
              showPhoto={true}
            />
          </Modal>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AISizePredictor;
