// // src/pages/ai-stylist/AIVirtualTryOn.jsx
// import React, { useState, useEffect, useRef, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons
//   Camera,
//   Video,
//   StopCircle,
//   RefreshCw,
//   CheckCircle,
//   AlertCircle,
//   Info,
//   ArrowLeft,
//   ArrowRight,
//   Upload,
//   Image as ImageIcon,
//   Download,
//   Share2,
//   Heart,
//   Save,
//   ShoppingBag,
//   ZoomIn,
//   ZoomOut,
//   Move,
//   RotateCw,
//   Sun,
//   Moon,
//   Sparkles,
//   X,
//   Check,
//   Sliders,
//   Palette,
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
//   Loader,
//   Maximize2,
//   Minimize2,
//   Volume2,
//   VolumeX,
//   Mic,
//   MicOff,
//   Settings,
//   HelpCircle,
//   Award,
//   Zap,
//   Clock,
//   CreditCard,
//   Shield,
//   Star,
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

// // Sample clothing items for try-on
// const TRY_ON_ITEMS = [
//   {
//     id: 1,
//     category: "shirts",
//     name: "Linen Cotton Shirt",
//     brand: "H&M",
//     price: 899,
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     colors: ["white", "blue", "beige"],
//     sizes: ["S", "M", "L", "XL"],
//     type: "top",
//     popularity: 95,
//   },
//   {
//     id: 2,
//     category: "shirts",
//     name: "Premium Formal Shirt",
//     brand: "Arrow",
//     price: 1499,
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     colors: ["white", "blue", "gray"],
//     sizes: ["S", "M", "L", "XL", "XXL"],
//     type: "top",
//     popularity: 88,
//   },
//   {
//     id: 3,
//     category: "tshirts",
//     name: "Graphic Print T-Shirt",
//     brand: "Zara",
//     price: 599,
//     image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
//     colors: ["black", "white", "gray"],
//     sizes: ["S", "M", "L", "XL"],
//     type: "top",
//     popularity: 92,
//   },
//   {
//     id: 4,
//     category: "ethnic",
//     name: "Kurta Pajama Set",
//     brand: "Manyavar",
//     price: 1999,
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     colors: ["maroon", "navy", "gold"],
//     sizes: ["S", "M", "L", "XL", "XXL"],
//     type: "ethnic",
//     popularity: 96,
//   },
//   {
//     id: 5,
//     category: "dresses",
//     name: "Floral Midi Dress",
//     brand: "Zara",
//     price: 2499,
//     image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//     colors: ["pink", "blue", "green"],
//     sizes: ["XS", "S", "M", "L"],
//     type: "dress",
//     popularity: 94,
//   },
//   {
//     id: 6,
//     category: "ethnic",
//     name: "Lehenga Choli",
//     brand: "Manyavar",
//     price: 5999,
//     image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//     colors: ["red", "maroon", "gold"],
//     sizes: ["XS", "S", "M", "L", "XL"],
//     type: "ethnic",
//     popularity: 98,
//   },
//   {
//     id: 7,
//     category: "jeans",
//     name: "Slim Fit Jeans",
//     brand: "Levi's",
//     price: 1999,
//     image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
//     colors: ["blue", "black", "gray"],
//     sizes: ["28", "30", "32", "34", "36"],
//     type: "bottom",
//     popularity: 91,
//   },
//   {
//     id: 8,
//     category: "pants",
//     name: "Chino Trousers",
//     brand: "Zara",
//     price: 1299,
//     image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//     colors: ["beige", "navy", "olive"],
//     sizes: ["30", "32", "34", "36"],
//     type: "bottom",
//     popularity: 87,
//   },
//   {
//     id: 9,
//     category: "shoes",
//     name: "Canvas Sneakers",
//     brand: "Bata",
//     price: 599,
//     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//     colors: ["white", "black", "navy"],
//     sizes: ["7", "8", "9", "10"],
//     type: "footwear",
//     popularity: 93,
//   },
//   {
//     id: 10,
//     category: "shoes",
//     name: "Leather Formal Shoes",
//     brand: "Red Tape",
//     price: 2499,
//     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//     colors: ["black", "brown"],
//     sizes: ["7", "8", "9", "10", "11"],
//     type: "footwear",
//     popularity: 89,
//   },
//   {
//     id: 11,
//     category: "accessories",
//     name: "Aviator Sunglasses",
//     brand: "Fastrack",
//     price: 399,
//     image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
//     colors: ["black", "brown"],
//     type: "accessory",
//     popularity: 86,
//   },
//   {
//     id: 12,
//     category: "accessories",
//     name: "Analog Watch",
//     brand: "Titan",
//     price: 2999,
//     image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
//     colors: ["black", "brown", "silver"],
//     type: "accessory",
//     popularity: 94,
//   },
//   {
//     id: 13,
//     category: "ethnic",
//     name: "Mojari",
//     brand: "Khadi",
//     price: 899,
//     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//     colors: ["brown", "black", "maroon"],
//     sizes: ["7", "8", "9", "10"],
//     type: "footwear",
//     popularity: 85,
//   },
//   {
//     id: 14,
//     category: "accessories",
//     name: "Gold Necklace Set",
//     brand: "Tanishq",
//     price: 2999,
//     image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//     colors: ["gold"],
//     type: "accessory",
//     popularity: 92,
//   },
// ];

// // Categories for filtering
// const CATEGORIES = [
//   { id: "all", name: "All Items", icon: Shirt },
//   { id: "shirts", name: "Shirts", icon: Shirt },
//   { id: "tshirts", name: "T-Shirts", icon: Shirt },
//   { id: "ethnic", name: "Ethnic", icon: Flower2 },
//   { id: "dresses", name: "Dresses", icon: Shirt },
//   { id: "jeans", name: "Jeans", icon: Shirt },
//   { id: "pants", name: "Pants", icon: Shirt },
//   { id: "shoes", name: "Footwear", icon: Footprints },
//   { id: "accessories", name: "Accessories", icon: Watch },
// ];

// const AIVirtualTryOn = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // Refs
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const fileInputRef = useRef(null);

//   // State
//   const [step, setStep] = useState(1); // 1: camera/upload, 2: try-on, 3: results
//   const [cameraActive, setCameraActive] = useState(false);
//   const [stream, setStream] = useState(null);
//   const [capturedImage, setCapturedImage] = useState(null);
//   const [uploadedImage, setUploadedImage] = useState(null);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [triedOnItems, setTriedOnItems] = useState([]);
//   const [savedItems, setSavedItems] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [credits, setCredits] = useState(10); // Free tier credits
//   const [showPremium, setShowPremium] = useState(false);
//   const [cameraMode, setCameraMode] = useState("front"); // front/back
//   const [zoom, setZoom] = useState(1);
//   const [brightness, setBrightness] = useState(100);
//   const [contrast, setContrast] = useState(100);
//   const [showControls, setShowControls] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [processingMessage, setProcessingMessage] = useState("");
//   const [voiceMode, setVoiceMode] = useState(false);
//   const [isListening, setIsListening] = useState(false);
//   const [fullscreen, setFullscreen] = useState(false);
//   const [aiSuggestions, setAiSuggestions] = useState([]);

//   // Filtered items based on category and search
//   const filteredItems = TRY_ON_ITEMS.filter((item) => {
//     const matchesCategory =
//       selectedCategory === "all" || item.category === selectedCategory;
//     const matchesSearch =
//       item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       item.brand.toLowerCase().includes(searchQuery.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   // Start camera
//   const startCamera = useCallback(async () => {
//     try {
//       setLoading(true);
//       const facingMode = cameraMode === "front" ? "user" : "environment";
//       const mediaStream = await navigator.mediaDevices.getUserMedia({
//         video: { facingMode, width: { ideal: 1280 }, height: { ideal: 720 } },
//         audio: false,
//       });

//       if (videoRef.current) {
//         videoRef.current.srcObject = mediaStream;
//         setStream(mediaStream);
//         setCameraActive(true);
//         setError("");
//       }
//     } catch (err) {
//       setError(
//         "Unable to access camera. Please check permissions or use photo upload.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [cameraMode]);

//   // Stop camera
//   const stopCamera = useCallback(() => {
//     if (stream) {
//       stream.getTracks().forEach((track) => track.stop());
//       setStream(null);
//       setCameraActive(false);
//     }
//   }, [stream]);

//   // Switch camera
//   const switchCamera = () => {
//     stopCamera();
//     setCameraMode((prev) => (prev === "front" ? "back" : "front"));
//     setTimeout(() => startCamera(), 500);
//   };

//   // Capture photo from camera
//   const capturePhoto = () => {
//     if (!videoRef.current || !canvasRef.current) return;

//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     const context = canvas.getContext("2d");

//     canvas.width = video.videoWidth;
//     canvas.height = video.videoHeight;

//     // Apply brightness/contrast
//     context.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
//     context.drawImage(video, 0, 0, canvas.width, canvas.height);

//     const imageData = canvas.toDataURL("image/png");
//     setCapturedImage(imageData);
//     setStep(2);

//     // Stop camera after capture to save battery
//     stopCamera();
//   };

//   // Handle file upload
//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       setError("Please upload an image file");
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       setError("Image size should be less than 5MB");
//       return;
//     }

//     const reader = new FileReader();
//     reader.onload = (event) => {
//       setUploadedImage(event.target.result);
//       setStep(2);
//     };
//     reader.readAsDataURL(file);
//   };

//   // Simulate AI try-on
//   const tryOnItem = (item) => {
//     if (credits <= 0) {
//       setShowPremium(true);
//       return;
//     }

//     setIsProcessing(true);
//     setProcessingMessage(`✨ AI is applying ${item.name} to your photo...`);
//     setSelectedItem(item);

//     // Simulate AI processing delay
//     setTimeout(() => {
//       const newTryOn = {
//         id: Date.now(),
//         item: item,
//         timestamp: new Date().toISOString(),
//         image: capturedImage || uploadedImage,
//       };

//       setTriedOnItems((prev) => [newTryOn, ...prev]);
//       setCredits((prev) => prev - 1);
//       setIsProcessing(false);
//       setSuccess(`✨ ${item.name} applied successfully!`);
//       setTimeout(() => setSuccess(""), 3000);
//     }, 3000);
//   };

//   // Save try-on result
//   const saveTryOn = (tryOn) => {
//     setSavedItems((prev) => [...prev, tryOn.id]);
//     setSuccess("✅ Saved to your wardrobe!");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Download try-on result
//   const downloadImage = (imageData, filename) => {
//     const link = document.createElement("a");
//     link.download = `styleSphere-${filename}.png`;
//     link.href = imageData;
//     link.click();
//   };

//   // Share try-on result
//   const shareImage = async (imageData) => {
//     if (navigator.share) {
//       try {
//         const blob = await (await fetch(imageData)).blob();
//         const file = new File([blob], "styleSphere-tryon.png", {
//           type: "image/png",
//         });
//         await navigator.share({
//           title: "My StyleSphere AI Try-On",
//           text: "Check out this outfit on me!",
//           files: [file],
//         });
//       } catch (err) {
//         // Fallback to clipboard
//         navigator.clipboard.writeText("Check out StyleSphere AI Try-On!");
//         setSuccess("Link copied to clipboard!");
//       }
//     } else {
//       navigator.clipboard.writeText("Check out StyleSphere AI Try-On!");
//       setSuccess("Link copied to clipboard!");
//     }
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Voice control simulation
//   const toggleVoiceMode = () => {
//     if (!voiceMode) {
//       setIsListening(true);
//       setVoiceMode(true);
//       // Simulate voice recognition
//       setTimeout(() => {
//         setIsListening(false);
//         setSuccess("🎤 Voice command detected: 'Show me shirts'");
//         setSelectedCategory("shirts");
//       }, 3000);
//     } else {
//       setVoiceMode(false);
//       setIsListening(false);
//     }
//   };

//   // Toggle fullscreen
//   const toggleFullscreen = () => {
//     if (!document.fullscreenElement) {
//       document.documentElement.requestFullscreen();
//       setFullscreen(true);
//     } else {
//       document.exitFullscreen();
//       setFullscreen(false);
//     }
//   };

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       stopCamera();
//     };
//   }, [stopCamera]);

//   // Get AI suggestions based on selected item
//   useEffect(() => {
//     if (selectedItem) {
//       // Simulate AI suggestions
//       const suggestions = TRY_ON_ITEMS.filter(
//         (item) =>
//           item.id !== selectedItem.id && item.type === selectedItem.type,
//       )
//         .slice(0, 3)
//         .map((item) => ({
//           ...item,
//           reason: `Goes well with your ${selectedItem.name}`,
//         }));
//       setAiSuggestions(suggestions);
//     }
//   }, [selectedItem]);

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
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <Camera size={14} className="sm:w-4 sm:h-4" />
//             <span>AI VIRTUAL TRY-ON</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               See It On You, Before You Buy
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Use your camera or upload a photo to try on clothes instantly with
//             AI. No more guessing if it'll look good!
//           </p>

//           {/* Credits Display */}
//           <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full border border-purple-500/20">
//             <Zap size={16} className="text-purple-500" />
//             <span className="text-sm font-medium">
//               {credits} Free Try-Ons Left
//             </span>
//             <button
//               onClick={() => setShowPremium(true)}
//               className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all"
//             >
//               Get More
//             </button>
//           </div>
//         </motion.div>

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

//         {/* Processing Overlay */}
//         <AnimatePresence>
//           {isProcessing && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
//             >
//               <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 max-w-sm mx-4 text-center">
//                 <div className="relative w-20 h-20 mx-auto mb-4">
//                   <div className="absolute inset-0 rounded-full border-4 border-purple-200 dark:border-purple-900" />
//                   <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin" />
//                   <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-purple-500 animate-pulse" />
//                 </div>
//                 <p className="text-sm sm:text-base font-medium mb-2">
//                   AI is working its magic
//                 </p>
//                 <p className="text-xs text-gray-500">{processingMessage}</p>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Step 1: Camera/Upload */}
//         {step === 1 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="max-w-4xl mx-auto"
//           >
//             <div
//               className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
//                 {/* Camera Option */}
//                 <div className="text-center">
//                   <div
//                     className={`relative h-48 sm:h-64 rounded-xl overflow-hidden mb-4 ${
//                       cameraActive ? "" : "bg-gray-100 dark:bg-gray-700"
//                     }`}
//                   >
//                     {cameraActive ? (
//                       <video
//                         ref={videoRef}
//                         autoPlay
//                         playsInline
//                         className="w-full h-full object-cover"
//                       />
//                     ) : (
//                       <div className="absolute inset-0 flex items-center justify-center">
//                         <Camera size={48} className="text-gray-400" />
//                       </div>
//                     )}

//                     {/* Camera Controls */}
//                     {cameraActive && (
//                       <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
//                         <button
//                           onClick={capturePhoto}
//                           className="w-12 h-12 rounded-full bg-purple-500 text-white flex items-center justify-center hover:bg-purple-600 transition-all"
//                         >
//                           <Camera size={20} />
//                         </button>
//                         <button
//                           onClick={switchCamera}
//                           className="w-10 h-10 rounded-full bg-gray-800/50 text-white backdrop-blur flex items-center justify-center hover:bg-gray-800/70 transition-all"
//                         >
//                           <RefreshCw size={16} />
//                         </button>
//                       </div>
//                     )}
//                   </div>

//                   <div className="space-y-2">
//                     {!cameraActive ? (
//                       <button
//                         onClick={startCamera}
//                         disabled={loading}
//                         className="w-full py-2.5 sm:py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
//                       >
//                         {loading ? (
//                           <>
//                             <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                             <span>Starting Camera...</span>
//                           </>
//                         ) : (
//                           <>
//                             <Video size={14} />
//                             <span>Start Camera</span>
//                           </>
//                         )}
//                       </button>
//                     ) : (
//                       <button
//                         onClick={stopCamera}
//                         className="w-full py-2.5 sm:py-3 bg-red-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-red-600 transition-all flex items-center justify-center gap-2"
//                       >
//                         <StopCircle size={14} />
//                         <span>Stop Camera</span>
//                       </button>
//                     )}

//                     <p className="text-xs text-gray-500">
//                       Position yourself in good lighting for best results
//                     </p>
//                   </div>
//                 </div>

//                 {/* Upload Option */}
//                 <div className="text-center">
//                   <div
//                     onClick={() => fileInputRef.current?.click()}
//                     className={`h-48 sm:h-64 rounded-xl border-2 border-dashed ${
//                       isDark
//                         ? "border-gray-700 hover:border-purple-500 bg-gray-800"
//                         : "border-gray-300 hover:border-purple-500 bg-gray-50"
//                     } flex flex-col items-center justify-center gap-3 cursor-pointer transition-all mb-4`}
//                   >
//                     <Upload size={32} className="text-gray-400" />
//                     <div>
//                       <p className="text-sm font-medium">
//                         Click to upload a photo
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         PNG, JPG up to 5MB
//                       </p>
//                     </div>
//                   </div>
//                   <input
//                     ref={fileInputRef}
//                     type="file"
//                     accept="image/*"
//                     onChange={handleFileUpload}
//                     className="hidden"
//                   />

//                   <div className="space-y-2">
//                     <p className="text-xs text-gray-500">
//                       Upload a full-body photo for best results
//                     </p>

//                     {/* Sample Images */}
//                     <div className="flex justify-center gap-2">
//                       {[1, 2, 3].map((i) => (
//                         <div
//                           key={i}
//                           className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gray-200 dark:bg-gray-700 overflow-hidden cursor-pointer hover:ring-2 ring-purple-500 transition-all"
//                         >
//                           <img
//                             src={`https://images.unsplash.com/photo-${i === 1 ? "1539109136881-3be0616acf4b" : i === 2 ? "1490481651871-ab68de25d43d" : "1515886657613-9f3515b0c78f"}?w=100`}
//                             alt="sample"
//                             className="w-full h-full object-cover"
//                           />
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Voice Control */}
//               <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
//                 <button
//                   onClick={toggleVoiceMode}
//                   className={`w-full py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all ${
//                     voiceMode
//                       ? "bg-purple-500 text-white"
//                       : isDark
//                         ? "bg-gray-700 hover:bg-gray-600"
//                         : "bg-gray-100 hover:bg-gray-200"
//                   }`}
//                 >
//                   {isListening ? (
//                     <>
//                       <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
//                       <span>Listening... Say 'Show me shirts'</span>
//                     </>
//                   ) : (
//                     <>
//                       <Mic size={14} />
//                       <span>
//                         {voiceMode ? "Voice Mode Active" : "Try Voice Control"}
//                       </span>
//                     </>
//                   )}
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Step 2: Try-On */}
//         {step === 2 && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//           >
//             <div className="grid lg:grid-cols-3 gap-6">
//               {/* Left: Image Preview */}
//               <div className="lg:col-span-2">
//                 <div
//                   className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//                 >
//                   {/* Image Controls */}
//                   <div className="flex items-center justify-between mb-4">
//                     <h2 className="text-sm sm:text-base font-semibold">
//                       Your Photo
//                     </h2>
//                     <div className="flex items-center gap-2">
//                       <button
//                         onClick={() => setShowControls(!showControls)}
//                         className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                       >
//                         <Sliders size={14} />
//                       </button>
//                       <button
//                         onClick={toggleFullscreen}
//                         className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                       >
//                         {fullscreen ? (
//                           <Minimize2 size={14} />
//                         ) : (
//                           <Maximize2 size={14} />
//                         )}
//                       </button>
//                       <button
//                         onClick={() => setStep(1)}
//                         className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                       >
//                         <RefreshCw size={14} />
//                       </button>
//                     </div>
//                   </div>

//                   {/* Image Display */}
//                   <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 mb-4">
//                     <img
//                       src={capturedImage || uploadedImage}
//                       alt="user"
//                       className="w-full h-full object-cover"
//                       style={{
//                         filter: `brightness(${brightness}%) contrast(${contrast}%)`,
//                         transform: `scale(${zoom})`,
//                       }}
//                     />

//                     {/* Zoom Controls */}
//                     {showControls && (
//                       <div className="absolute bottom-4 left-4 right-4 bg-white dark:bg-gray-800 rounded-lg p-3 shadow-lg">
//                         <div className="space-y-3">
//                           <div>
//                             <label className="text-xs flex items-center justify-between mb-1">
//                               <span>Zoom</span>
//                               <span>{zoom.toFixed(1)}x</span>
//                             </label>
//                             <input
//                               type="range"
//                               min="1"
//                               max="2"
//                               step="0.1"
//                               value={zoom}
//                               onChange={(e) =>
//                                 setZoom(parseFloat(e.target.value))
//                               }
//                               className="w-full"
//                             />
//                           </div>
//                           <div>
//                             <label className="text-xs flex items-center justify-between mb-1">
//                               <span>Brightness</span>
//                               <span>{brightness}%</span>
//                             </label>
//                             <input
//                               type="range"
//                               min="50"
//                               max="150"
//                               value={brightness}
//                               onChange={(e) =>
//                                 setBrightness(parseInt(e.target.value))
//                               }
//                               className="w-full"
//                             />
//                           </div>
//                           <div>
//                             <label className="text-xs flex items-center justify-between mb-1">
//                               <span>Contrast</span>
//                               <span>{contrast}%</span>
//                             </label>
//                             <input
//                               type="range"
//                               min="50"
//                               max="150"
//                               value={contrast}
//                               onChange={(e) =>
//                                 setContrast(parseInt(e.target.value))
//                               }
//                               className="w-full"
//                             />
//                           </div>
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   {/* Try-On History */}
//                   {triedOnItems.length > 0 && (
//                     <div>
//                       <h3 className="text-xs sm:text-sm font-medium mb-2">
//                         Recently Tried
//                       </h3>
//                       <div className="flex gap-2 overflow-x-auto pb-2">
//                         {triedOnItems.slice(0, 5).map((tryOn) => (
//                           <div
//                             key={tryOn.id}
//                             className="flex-shrink-0 w-16 sm:w-20 relative cursor-pointer hover:ring-2 ring-purple-500 rounded-lg overflow-hidden"
//                             onClick={() => setSelectedItem(tryOn.item)}
//                           >
//                             <img
//                               src={tryOn.item.image}
//                               alt={tryOn.item.name}
//                               className="w-full h-16 sm:h-20 object-cover"
//                             />
//                             <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[8px] text-center py-0.5">
//                               {tryOn.item.name.split(" ")[0]}
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Right: Clothing Items */}
//               <div className="lg:col-span-1">
//                 <div
//                   className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg sticky top-20`}
//                 >
//                   {/* Search and Filter */}
//                   <div className="mb-4">
//                     <input
//                       type="text"
//                       placeholder="Search items..."
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       className={`w-full px-3 py-2 text-xs sm:text-sm rounded-lg border ${
//                         isDark
//                           ? "bg-gray-700 border-gray-600 text-white"
//                           : "bg-white border-gray-200"
//                       } focus:border-purple-500 focus:outline-none`}
//                     />
//                   </div>

//                   {/* Categories */}
//                   <div className="flex overflow-x-auto gap-1 pb-2 mb-4">
//                     {CATEGORIES.map((category) => {
//                       const Icon = category.icon;
//                       const isSelected = selectedCategory === category.id;

//                       return (
//                         <button
//                           key={category.id}
//                           onClick={() => setSelectedCategory(category.id)}
//                           className={`flex-shrink-0 px-2 py-1 rounded-lg text-[10px] sm:text-xs font-medium transition-all flex items-center gap-1 ${
//                             isSelected
//                               ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
//                               : isDark
//                                 ? "bg-gray-700 hover:bg-gray-600"
//                                 : "bg-gray-100 hover:bg-gray-200"
//                           }`}
//                         >
//                           <Icon size={10} />
//                           {category.name}
//                         </button>
//                       );
//                     })}
//                   </div>

//                   {/* Items Grid */}
//                   <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
//                     {filteredItems.map((item) => (
//                       <motion.div
//                         key={item.id}
//                         layout
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         className={`p-2 rounded-lg border-2 cursor-pointer transition-all ${
//                           selectedItem?.id === item.id
//                             ? "border-purple-500 bg-purple-500/10"
//                             : isDark
//                               ? "border-gray-700 hover:border-gray-600"
//                               : "border-gray-200 hover:border-gray-300"
//                         }`}
//                         onClick={() => tryOnItem(item)}
//                       >
//                         <div className="flex gap-2">
//                           <div
//                             className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-cover bg-center flex-shrink-0"
//                             style={{ backgroundImage: `url(${item.image})` }}
//                           />
//                           <div className="flex-1 min-w-0">
//                             <h4 className="text-xs sm:text-sm font-semibold truncate">
//                               {item.name}
//                             </h4>
//                             <p className="text-[10px] text-gray-500">
//                               {item.brand}
//                             </p>
//                             <div className="flex items-center justify-between mt-1">
//                               <span className="text-xs font-bold text-purple-500">
//                                 ₹{item.price}
//                               </span>
//                               <div className="flex items-center gap-0.5">
//                                 <Star
//                                   size={8}
//                                   className="fill-yellow-400 text-yellow-400"
//                                 />
//                                 <span className="text-[8px]">
//                                   {item.popularity}%
//                                 </span>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </motion.div>
//                     ))}
//                   </div>

//                   {/* Credits Info */}
//                   <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
//                     <p className="text-[10px] text-gray-500 text-center">
//                       {credits} try-on credits remaining • Each try-on costs 1
//                       credit
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Step 3: Results */}
//         {step === 3 && selectedItem && (
//           <motion.div
//             variants={animations.scaleIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="max-w-4xl mx-auto"
//           >
//             <div
//               className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               {/* Header */}
//               <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-6">
//                 <div>
//                   <h2 className="text-xl sm:text-2xl font-bold">
//                     Try-On Complete!
//                   </h2>
//                   <p className="text-xs sm:text-sm text-gray-500 mt-1">
//                     See how {selectedItem.name} looks on you
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() =>
//                       downloadImage(capturedImage || uploadedImage, "tryon")
//                     }
//                     className="p-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                   >
//                     <Download size={16} />
//                   </button>
//                   <button
//                     onClick={() => shareImage(capturedImage || uploadedImage)}
//                     className="p-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                   >
//                     <Share2 size={16} />
//                   </button>
//                   <button
//                     onClick={() => saveTryOn({ id: Date.now() })}
//                     className={`p-2 rounded-lg border-2 ${
//                       savedItems.includes(Date.now())
//                         ? "border-red-500 bg-red-500/10 text-red-500"
//                         : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
//                     } transition-all`}
//                   >
//                     <Heart
//                       size={16}
//                       className={
//                         savedItems.includes(Date.now()) ? "fill-red-500" : ""
//                       }
//                     />
//                   </button>
//                 </div>
//               </div>

//               {/* Image Comparison */}
//               <div className="grid sm:grid-cols-2 gap-4 mb-6">
//                 <div>
//                   <p className="text-xs font-medium mb-2">Original</p>
//                   <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
//                     <img
//                       src={capturedImage || uploadedImage}
//                       alt="original"
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>
//                 <div>
//                   <p className="text-xs font-medium mb-2">
//                     With {selectedItem.name}
//                   </p>
//                   <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gradient-to-br from-purple-500/20 to-pink-500/20 relative">
//                     <img
//                       src={capturedImage || uploadedImage}
//                       alt="tryon"
//                       className="w-full h-full object-cover opacity-75"
//                     />
//                     <img
//                       src={selectedItem.image}
//                       alt={selectedItem.name}
//                       className="absolute inset-0 w-full h-full object-cover mix-blend-multiply"
//                     />
//                     <div className="absolute top-2 right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-[10px] flex items-center gap-1">
//                       <Sparkles size={10} />
//                       <span>AI Applied</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* AI Suggestions */}
//               {aiSuggestions.length > 0 && (
//                 <div className="mb-6">
//                   <h3 className="text-sm font-medium mb-3">
//                     AI Stylist Suggestions
//                   </h3>
//                   <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
//                     {aiSuggestions.map((suggestion) => (
//                       <div
//                         key={suggestion.id}
//                         className={`p-2 rounded-lg border-2 ${
//                           isDark ? "border-gray-700" : "border-gray-200"
//                         } hover:border-purple-500 cursor-pointer transition-all`}
//                         onClick={() => tryOnItem(suggestion)}
//                       >
//                         <div
//                           className="h-16 bg-cover bg-center rounded mb-2"
//                           style={{
//                             backgroundImage: `url(${suggestion.image})`,
//                           }}
//                         />
//                         <p className="text-[10px] font-medium truncate">
//                           {suggestion.name}
//                         </p>
//                         <p className="text-[8px] text-gray-500">
//                           {suggestion.reason}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {/* Action Buttons */}
//               <div className="flex flex-col sm:flex-row gap-3">
//                 <button
//                   onClick={() => setStep(2)}
//                   className="flex-1 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Try More Items
//                 </button>
//                 <button
//                   onClick={() => {
//                     // Add to cart logic
//                     setSuccess("✅ Added to cart!");
//                     setTimeout(() => setSuccess(""), 2000);
//                   }}
//                   className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
//                 >
//                   <ShoppingBag size={16} />
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       {/* Premium Modal */}
//       <AnimatePresence>
//         {showPremium && (
//           <Modal isOpen={showPremium} onClose={() => setShowPremium(false)}>
//             <div className="text-center">
//               <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
//                 <Zap size={24} className="text-white" />
//               </div>

//               <h2 className="text-xl font-bold mb-2">Need More Credits?</h2>
//               <p className="text-sm text-gray-500 mb-6">
//                 Get unlimited try-ons with StyleSphere Premium
//               </p>

//               <div className="space-y-3 mb-6">
//                 <div className="flex items-center gap-2 text-sm">
//                   <CheckCircle size={16} className="text-green-500" />
//                   <span>100 try-on credits per month</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-sm">
//                   <CheckCircle size={16} className="text-green-500" />
//                   <span>Save unlimited outfits to wardrobe</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-sm">
//                   <CheckCircle size={16} className="text-green-500" />
//                   <span>Priority AI processing</span>
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all">
//                   Get Premium for ₹199/month
//                 </button>
//                 <button
//                   onClick={() => setShowPremium(false)}
//                   className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-all"
//                 >
//                   Maybe later
//                 </button>
//               </div>
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       {/* Hidden canvas for image processing */}
//       <canvas ref={canvasRef} style={{ display: "none" }} />

//       <Footer />
//     </div>
//   );
// };

// export default AIVirtualTryOn;

// src/pages/ai-stylist/AIVirtualTryOn.jsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// Icons
import {
  Camera,
  Video,
  StopCircle,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Upload,
  Download,
  Share2,
  Heart,
  ShoppingBag,
  Sliders,
  Shirt,
  Footprints,
  Watch,
  Flower2,
  Sparkles,
  Mic,
  Maximize2,
  Minimize2,
  Zap,
  Star,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  Grid,
  List,
  Filter,
  Search,
  Info,
  HelpCircle,
  Settings,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Clock,
  Award,
  TrendingUp,
  Users,
  ThumbsUp,
  MessageCircle,
  Share,
  Copy,
  Link,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Printer,
  Bookmark,
  Flag,
  MoreHorizontal,
  Edit,
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  CreditCard,
  Truck,
  Shield,
  Star as StarIcon,
  Users as UsersIcon,
  Gift as GiftIcon,
} from "lucide-react";

// Common Components
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import SectionHeader from "./components/common/SectionHeader";
import ErrorFallback from "./components/common/ErrorFallback";
import Modal from "../../components/common/Modal";
import LoadingSkeleton from "./components/common/LoadingSkeleton";
import EmptyState from "./components/common/EmptyState";
import BackButton from "./components/common/BackButton";
import Tooltip from "./components/common/Tooltip";

// TryOn Components
import TryOnViewer from "./components/tryon/TryOnViewer";
import CameraCapture from "./components/tryon/CameraCapture";
import ImageUploader from "./components/tryon/ImageUploader";
import TryOnResult from "./components/tryon/TryOnResult";
import TryOnHistory from "./components/tryon/TryOnHistory";
import CreditDisplay from "./components/tryon/CreditDisplay";

// AI Components
import AIThinkingAnimation from "./components/ai/AIThinkingAnimation";
import AISuggestions from "./components/ai/AISuggestions";

// Hooks and Context
import { useAICredits } from "./context/AICreditContext";
import { useTryOn } from "./context/TryOnContext";
import { useWardrobe } from "./context/WardrobeContext";
import useOutfitSharing from "./hooks/useOutfitSharing";
import useVirtualTryOn from "./hooks/useVirtualTryOn";

// Data imports
import { tryOnItems } from "./data/tryOnItems";
import { categories } from "./data/categories";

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

// Toast notification component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
    warning: "bg-yellow-500",
  }[type];

  const Icon = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
    warning: AlertCircle,
  }[type];

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className={`fixed top-20 right-4 z-50 max-w-sm w-full sm:w-96 ${bgColor} text-white rounded-lg shadow-lg overflow-hidden`}
    >
      <div className="p-4 flex items-start gap-3">
        <Icon size={20} className="flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-medium">{message}</p>
        </div>
        <button onClick={onClose} className="flex-shrink-0">
          <X size={16} />
        </button>
      </div>
    </motion.div>
  );
};

// Amazon-inspired product card
const ProductCard = ({ item, selected, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { isDark } = useTheme();

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`
        relative p-3 rounded-lg border-2 cursor-pointer transition-all
        ${
          selected
            ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/20"
            : isDark
              ? "border-gray-700 hover:border-gray-600 bg-gray-800 hover:shadow-lg hover:shadow-gray-900/30"
              : "border-gray-200 hover:border-gray-300 bg-white hover:shadow-lg hover:shadow-gray-200/50"
        }
      `}
      onClick={onClick}
    >
      {/* Amazon-style badge */}
      {item.popularity > 90 && (
        <div className="absolute top-2 left-2 z-10">
          <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-medium">
            Best Seller
          </span>
        </div>
      )}

      {/* Prime badge */}
      <div className="absolute top-2 right-2 z-10">
        <div className="bg-blue-600 text-white text-[8px] px-1.5 py-0.5 rounded flex items-center gap-0.5">
          <span className="text-[6px]">PRIME</span>
          <Truck size={6} />
        </div>
      </div>

      <div className="flex gap-3">
        {/* Product Image */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-300"
            style={{ transform: isHovered ? "scale(1.1)" : "scale(1)" }}
          />
          {isHovered && (
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <Camera size={20} className="text-white" />
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <h4 className="text-xs sm:text-sm font-semibold truncate hover:text-purple-500 transition-colors">
            {item.name}
          </h4>

          {/* Brand and Rating */}
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-[10px] text-gray-500">{item.brand}</span>
            <span className="text-[8px] text-gray-400">•</span>
            <div className="flex items-center gap-0.5">
              <Star size={8} className="fill-yellow-400 text-yellow-400" />
              <span className="text-[8px] font-medium">4.5</span>
              <span className="text-[8px] text-gray-400">(123)</span>
            </div>
          </div>

          {/* Price and Savings */}
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
              ₹{item.price}
            </span>
            {item.originalPrice && (
              <>
                <span className="text-[10px] text-gray-400 line-through">
                  ₹{item.originalPrice}
                </span>
                <span className="text-[8px] text-green-600 dark:text-green-400 font-medium">
                  {Math.round(
                    ((item.originalPrice - item.price) / item.originalPrice) *
                      100,
                  )}
                  % off
                </span>
              </>
            )}
          </div>

          {/* Delivery */}
          <p className="text-[8px] text-green-600 dark:text-green-400 mt-0.5">
            Free delivery • Tomorrow
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const AIVirtualTryOn = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  // Refs
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const containerRef = useRef(null);

  // Context
  const {
    history: tryOnHistory,
    addToHistory,
    clearHistory,
    applyTryOn: contextApplyTryOn,
    capturePhoto: contextCapturePhoto,
    startCamera: contextStartCamera,
    stopCamera: contextStopCamera,
    uploadImage,
    resetTryOn,
    loading: contextLoading,
    error: contextError,
  } = useTryOn();

  const { credits, useCredits, hasEnoughCredits, purchaseCredits } =
    useAICredits();
  const { savedItems, addToSaved, removeFromSaved } = useWardrobe();

  // Hooks
  const {
    applyItem,
    isProcessing,
    processingMessage,
    error: tryOnError,
    clearError,
    result,
  } = useVirtualTryOn();

  const { shareImage, downloadImage } = useOutfitSharing();

  // Local state
  const [step, setStep] = useState(1);
  const [cameraActive, setCameraActive] = useState(false);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [triedOnItems, setTriedOnItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [showPremium, setShowPremium] = useState(false);
  const [cameraMode, setCameraMode] = useState("front");
  const [zoom, setZoom] = useState(1);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [showControls, setShowControls] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [voiceMode, setVoiceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    brands: [],
    sizes: [],
    colors: [],
  });
  const [sortBy, setSortBy] = useState("popularity");

  // Toast functions
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Filtered and sorted items
  const filteredItems = tryOnItems
    .filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice =
        item.price >= filters.priceRange[0] &&
        item.price <= filters.priceRange[1];
      return matchesCategory && matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name);
        case "popularity":
        default:
          return b.popularity - a.popularity;
      }
    });

  // Start camera with error handling
  const startCamera = useCallback(async () => {
    try {
      setLoading(true);
      const facingMode = cameraMode === "front" ? "user" : "environment";

      // Check if mediaDevices is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera not supported in this browser");
      }

      const constraints = {
        video: {
          facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          aspectRatio: { ideal: 4 / 3 },
        },
        audio: false,
      };

      const mediaStream =
        await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current
            .play()
            .catch((e) => console.error("Error playing video:", e));
        };
        setStream(mediaStream);
        setCameraActive(true);
        addToast("Camera started successfully", "success");
      }
    } catch (err) {
      console.error("Camera error:", err);
      let errorMessage = "Unable to access camera.";

      if (err.name === "NotAllowedError") {
        errorMessage = "Camera access denied. Please allow camera permissions.";
      } else if (err.name === "NotFoundError") {
        errorMessage = "No camera found on this device.";
      } else if (err.name === "NotReadableError") {
        errorMessage = "Camera is already in use by another application.";
      }

      addToast(errorMessage, "error");
    } finally {
      setLoading(false);
    }
  }, [cameraMode]);

  // Stop camera
  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => {
        track.stop();
      });
      setStream(null);
      setCameraActive(false);
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }
  }, [stream]);

  // Switch camera
  const switchCamera = async () => {
    stopCamera();
    setCameraMode((prev) => (prev === "front" ? "back" : "front"));
    // Small delay to ensure clean switch
    setTimeout(() => {
      startCamera();
    }, 300);
  };

  // Capture photo with better quality
  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) {
      addToast("Camera not ready", "error");
      return;
    }

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");

      // Set canvas size to match video dimensions
      canvas.width = video.videoWidth || 1280;
      canvas.height = video.videoHeight || 720;

      // Apply image adjustments
      context.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Get high quality image
      const imageData = canvas.toDataURL("image/jpeg", 0.95);
      setCapturedImage(imageData);
      setStep(2);
      stopCamera();
      addToast("Photo captured successfully", "success");
    } catch (err) {
      console.error("Capture error:", err);
      addToast("Failed to capture photo", "error");
    }
  };

  // Handle file upload with validation
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      addToast("Please upload an image file", "error");
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      addToast("Image size should be less than 10MB", "error");
      return;
    }

    // Validate dimensions
    const img = new Image();
    img.onload = () => {
      if (img.width < 300 || img.height < 400) {
        addToast("Image too small. Please upload a larger photo.", "warning");
      }
    };
    img.src = URL.createObjectURL(file);

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedImage(event.target.result);
      setStep(2);
      addToast("Image uploaded successfully", "success");
    };
    reader.onerror = () => {
      addToast("Failed to read file", "error");
    };
    reader.readAsDataURL(file);
  };

  // Try on item with credit check
  const tryOnItem = async (item) => {
    if (!hasEnoughCredits(1)) {
      setShowPremium(true);
      addToast("Insufficient credits. Please purchase more.", "warning");
      return;
    }

    const image = capturedImage || uploadedImage;
    if (!image) {
      addToast("Please capture or upload a photo first", "error");
      return;
    }

    setSelectedItem(item);

    const result = await applyItem(image, item);

    if (result?.success) {
      useCredits(1, `Try-on: ${item.name}`);

      const newTryOn = {
        id: Date.now(),
        item: item,
        timestamp: new Date().toISOString(),
        image: result.image,
      };
      setTriedOnItems((prev) => [newTryOn, ...prev]);
      addToHistory(newTryOn);
      addToast(`✨ ${item.name} applied successfully!`, "success");
    } else {
      addToast("Failed to apply item. Please try again.", "error");
    }
  };

  // Save try-on result
  const handleSaveTryOn = (tryOn) => {
    if (!user) {
      addToast("Please login to save items", "error");
      return;
    }

    if (savedItems.some((item) => item.id === tryOn.id)) {
      removeFromSaved(tryOn.id);
      addToast("Removed from saved", "success");
    } else {
      addToSaved(tryOn);
      addToast("Saved to wardrobe!", "success");
    }
  };

  // Voice control
  const toggleVoiceMode = () => {
    if (!voiceMode) {
      setIsListening(true);
      setVoiceMode(true);

      // Simulate voice recognition
      const recognition = new (
        window.SpeechRecognition || window.webkitSpeechRecognition
      )();
      recognition.lang = "en-US";
      recognition.start();

      recognition.onresult = (event) => {
        const command = event.results[0][0].transcript.toLowerCase();
        if (command.includes("shirt")) {
          setSelectedCategory("shirts");
          addToast("Showing shirts", "info");
        } else if (command.includes("jeans")) {
          setSelectedCategory("jeans");
          addToast("Showing jeans", "info");
        } else if (command.includes("ethnic")) {
          setSelectedCategory("ethnic");
          addToast("Showing ethnic wear", "info");
        }
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
        addToast("Voice command failed", "error");
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } else {
      setVoiceMode(false);
      setIsListening(false);
    }
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setFullscreen(true);
    } else {
      document.exitFullscreen();
      setFullscreen(false);
    }
  };

  // Reset to step 1
  const resetToStart = () => {
    setStep(1);
    setCapturedImage(null);
    setUploadedImage(null);
    setSelectedItem(null);
    setShowControls(false);
    setZoom(1);
    setBrightness(100);
    setContrast(100);
    if (cameraActive) {
      stopCamera();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  // Get AI suggestions based on selected item
  useEffect(() => {
    if (selectedItem) {
      const suggestions = tryOnItems
        .filter(
          (item) =>
            item.id !== selectedItem.id && item.type === selectedItem.type,
        )
        .slice(0, 3)
        .map((item) => ({
          ...item,
          reason: `Goes well with your ${selectedItem.name}`,
        }));
      setAiSuggestions(suggestions);
    }
  }, [selectedItem]);

  return (
    <div
      ref={containerRef}
      className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <Navbar />

      {/* Toasts Container */}
      <div className="fixed top-20 right-4 z-50 space-y-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <Toast
              key={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </AnimatePresence>
      </div>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
        {/* Header Section - Amazon Style */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Virtual Try-On
              </span>
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              See how clothes look on you before you buy
            </p>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Credits Bar - Amazon Style */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-4 mb-6 text-white">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Zap size={24} />
              </div>
              <div>
                <p className="text-sm opacity-90">Available Credits</p>
                <p className="text-2xl font-bold">
                  {credits || 0}{" "}
                  <span className="text-sm font-normal opacity-90">
                    credits
                  </span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowPremium(true)}
                className="px-4 py-2 bg-white text-purple-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Buy Credits
              </button>
              <Tooltip content="Each try-on costs 1 credit">
                <HelpCircle size={20} className="opacity-90 cursor-help" />
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Processing Overlay */}
        <AnimatePresence>
          {isProcessing && (
            <AIThinkingAnimation
              messages={[processingMessage || "AI is applying the item..."]}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center"
            />
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {/* Step 1: Camera/Upload */}
          {step === 1 && (
            <motion.div
              key="capture"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Camera Option */}
                <div
                  className={`rounded-xl p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                >
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Camera className="text-purple-500" />
                    Use Camera
                  </h2>

                  <div
                    className={`relative aspect-[4/3] rounded-lg overflow-hidden mb-4 ${
                      cameraActive ? "" : "bg-gray-100 dark:bg-gray-700"
                    }`}
                  >
                    {cameraActive ? (
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <Camera size={48} className="text-gray-400 mb-2" />
                        <p className="text-sm text-gray-500">Camera is off</p>
                      </div>
                    )}

                    {/* Camera Controls */}
                    {cameraActive && (
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
                        <button
                          onClick={capturePhoto}
                          className="w-14 h-14 rounded-full bg-purple-500 text-white flex items-center justify-center hover:bg-purple-600 transition-all shadow-lg"
                        >
                          <Camera size={24} />
                        </button>
                        <button
                          onClick={switchCamera}
                          className="w-10 h-10 rounded-full bg-gray-800/50 text-white backdrop-blur flex items-center justify-center hover:bg-gray-800/70 transition-all"
                        >
                          <RefreshCw size={16} />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-3">
                    {!cameraActive ? (
                      <button
                        onClick={startCamera}
                        disabled={loading}
                        className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Starting...</span>
                          </>
                        ) : (
                          <>
                            <Video size={18} />
                            <span>Start Camera</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <button
                        onClick={stopCamera}
                        className="flex-1 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all flex items-center justify-center gap-2"
                      >
                        <StopCircle size={18} />
                        <span>Stop Camera</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 mt-3 text-center">
                    Position yourself in good lighting for best results
                  </p>
                </div>

                {/* Upload Option */}
                <div
                  className={`rounded-xl p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                >
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Upload className="text-purple-500" />
                    Upload Photo
                  </h2>

                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className={`
                      aspect-[4/3] rounded-lg border-2 border-dashed
                      flex flex-col items-center justify-center gap-3 cursor-pointer
                      transition-all hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/10
                      ${isDark ? "border-gray-700 bg-gray-800" : "border-gray-300 bg-gray-50"}
                    `}
                  >
                    <Upload size={48} className="text-gray-400" />
                    <div className="text-center">
                      <p className="text-sm font-medium">
                        Click to upload a photo
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        PNG, JPG up to 10MB
                      </p>
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  <div className="mt-4">
                    <p className="text-xs text-gray-500 mb-2">Sample photos:</p>
                    <div className="flex gap-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-12 h-12 rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-purple-500 transition-all"
                          onClick={() => {
                            // Load sample image
                            const img = new Image();
                            img.src = `https://images.unsplash.com/photo-${
                              i === 1
                                ? "1539109136881-3be0616acf4b"
                                : i === 2
                                  ? "1490481651871-ab68de25d43d"
                                  : "1515886657613-9f3515b0c78f"
                            }?w=200`;
                            img.onload = () => {
                              setUploadedImage(img.src);
                              setStep(2);
                            };
                          }}
                        >
                          <img
                            src={`https://images.unsplash.com/photo-${
                              i === 1
                                ? "1539109136881-3be0616acf4b"
                                : i === 2
                                  ? "1490481651871-ab68de25d43d"
                                  : "1515886657613-9f3515b0c78f"
                            }?w=100`}
                            alt="sample"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Voice Control */}
              <div
                className={`mt-6 rounded-xl p-4 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <button
                  onClick={toggleVoiceMode}
                  className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-3 transition-all ${
                    voiceMode
                      ? "bg-purple-500 text-white"
                      : isDark
                        ? "bg-gray-700 hover:bg-gray-600"
                        : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {isListening ? (
                    <>
                      <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
                      <span>Listening... Say 'Show me shirts'</span>
                    </>
                  ) : (
                    <>
                      <Mic size={18} />
                      <span>
                        {voiceMode ? "Voice Mode Active" : "Try Voice Control"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Try-On */}
          {step === 2 && (
            <motion.div
              key="tryon"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Left: Image Preview */}
                <div className="lg:col-span-2">
                  <div
                    className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                  >
                    {/* Image Controls */}
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-lg font-semibold">Your Photo</h2>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setShowControls(!showControls)}
                          className={`p-2 rounded-lg transition-all ${
                            showControls
                              ? "bg-purple-500 text-white"
                              : "hover:bg-gray-100 dark:hover:bg-gray-700"
                          }`}
                        >
                          <Sliders size={18} />
                        </button>
                        <button
                          onClick={toggleFullscreen}
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                        >
                          {fullscreen ? (
                            <Minimize2 size={18} />
                          ) : (
                            <Maximize2 size={18} />
                          )}
                        </button>
                        <button
                          onClick={resetToStart}
                          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                        >
                          <RefreshCw size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Image Display */}
                    <TryOnViewer
                      image={capturedImage || uploadedImage}
                      zoom={zoom}
                      brightness={brightness}
                      contrast={contrast}
                      showControls={showControls}
                      onZoomChange={setZoom}
                      onBrightnessChange={setBrightness}
                      onContrastChange={setContrast}
                    />

                    {/* Try-On History */}
                    {triedOnItems.length > 0 && (
                      <TryOnHistory
                        items={triedOnItems}
                        onSelect={(item) => setSelectedItem(item)}
                        className="mt-4"
                      />
                    )}
                  </div>
                </div>

                {/* Right: Clothing Items */}
                <div className="lg:col-span-1">
                  <div
                    className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg sticky top-20`}
                  >
                    {/* Search and Filter */}
                    <div className="space-y-3 mb-4">
                      <div className="relative">
                        <Search
                          size={16}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="text"
                          placeholder="Search items..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className={`w-full pl-9 pr-3 py-2 text-sm rounded-lg border ${
                            isDark
                              ? "bg-gray-700 border-gray-600 text-white"
                              : "bg-white border-gray-200"
                          } focus:border-purple-500 focus:outline-none`}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => setShowFilters(!showFilters)}
                          className={`flex items-center gap-1 px-2 py-1 rounded-lg text-sm ${
                            showFilters ? "text-purple-500" : "text-gray-500"
                          } hover:bg-gray-100 dark:hover:bg-gray-700`}
                        >
                          <Filter size={14} />
                          Filters
                        </button>
                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                          className={`text-sm rounded-lg border px-2 py-1 ${
                            isDark
                              ? "bg-gray-700 border-gray-600 text-white"
                              : "bg-white border-gray-200"
                          }`}
                        >
                          <option value="popularity">Popularity</option>
                          <option value="price-low">Price: Low to High</option>
                          <option value="price-high">Price: High to Low</option>
                          <option value="name">Name</option>
                        </select>
                      </div>

                      {/* Filters Panel */}
                      <AnimatePresence>
                        {showFilters && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-3 pt-2">
                              <div>
                                <label className="text-xs font-medium block mb-1">
                                  Price Range
                                </label>
                                <div className="flex items-center gap-2">
                                  <input
                                    type="range"
                                    min="0"
                                    max="5000"
                                    step="100"
                                    value={filters.priceRange[1]}
                                    onChange={(e) =>
                                      setFilters((prev) => ({
                                        ...prev,
                                        priceRange: [
                                          prev.priceRange[0],
                                          parseInt(e.target.value),
                                        ],
                                      }))
                                    }
                                    className="flex-1"
                                  />
                                  <span className="text-xs">
                                    ₹{filters.priceRange[1]}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Categories */}
                    <div className="flex overflow-x-auto gap-1 pb-2 mb-4 scrollbar-hide">
                      {categories.map((category) => {
                        const Icon = category.icon;
                        const isSelected = selectedCategory === category.id;

                        return (
                          <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                              isSelected
                                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                                : isDark
                                  ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                            }`}
                          >
                            <Icon size={12} />
                            {category.name}
                          </button>
                        );
                      })}
                    </div>

                    {/* Items Grid */}
                    <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
                      {filteredItems.length === 0 ? (
                        <EmptyState
                          title="No items found"
                          description="Try adjusting your filters"
                          illustration="search"
                          size="sm"
                        />
                      ) : (
                        filteredItems.map((item) => (
                          <ProductCard
                            key={item.id}
                            item={item}
                            selected={selectedItem?.id === item.id}
                            onClick={() => tryOnItem(item)}
                          />
                        ))
                      )}
                    </div>

                    {/* Credits Info */}
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{filteredItems.length} items</span>
                        <span>{credits || 0} credits left</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Results */}
          {step === 3 && selectedItem && (
            <motion.div
              key="results"
              variants={animations.scaleIn}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <TryOnResult
                originalImage={capturedImage || uploadedImage}
                resultImage={result?.image || capturedImage || uploadedImage}
                item={selectedItem}
                onDownload={() => {
                  downloadImage(
                    result?.image || capturedImage || uploadedImage,
                    "tryon",
                  );
                  addToast("Image downloaded successfully", "success");
                }}
                onShare={() => {
                  shareImage(result?.image || capturedImage || uploadedImage);
                  addToast("Sharing options opened", "info");
                }}
                onSave={() =>
                  handleSaveTryOn({ id: Date.now(), item: selectedItem })
                }
                onTryMore={() => setStep(2)}
                onAddToCart={() => {
                  addToast(
                    "Added to cart! Check your cart to complete purchase.",
                    "success",
                  );
                }}
                isSaved={savedItems.some((item) => item.id === selectedItem.id)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Suggestions */}
        {step === 3 && aiSuggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <h2 className="text-lg font-semibold mb-4">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {aiSuggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    isDark
                      ? "border-gray-700 hover:border-purple-500 bg-gray-800"
                      : "border-gray-200 hover:border-purple-500 bg-white"
                  }`}
                  onClick={() => tryOnItem(suggestion)}
                >
                  <div className="flex gap-3">
                    <div
                      className="w-16 h-16 rounded-lg bg-cover bg-center"
                      style={{ backgroundImage: `url(${suggestion.image})` }}
                    />
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold">
                        {suggestion.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {suggestion.reason}
                      </p>
                      <p className="text-sm font-bold text-purple-500 mt-1">
                        ₹{suggestion.price}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      {/* Premium Modal - Amazon Style */}
      <AnimatePresence>
        {showPremium && (
          <Modal isOpen={showPremium} onClose={() => setShowPremium(false)}>
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <Zap size={32} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Get More Credits</h2>
                <p className="text-sm text-gray-500">
                  Choose the best plan for your needs
                </p>
              </div>

              <div className="grid gap-4 mb-6">
                {/* Credit Packs */}
                {[
                  { credits: 10, price: 99, popular: false },
                  { credits: 30, price: 249, popular: true },
                  { credits: 100, price: 699, popular: false },
                ].map((pack, index) => (
                  <div
                    key={index}
                    className={`relative p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-purple-500 ${
                      pack.popular
                        ? "border-purple-500 bg-purple-50 dark:bg-purple-900/10"
                        : isDark
                          ? "border-gray-700 bg-gray-800"
                          : "border-gray-200 bg-white"
                    }`}
                    onClick={() => {
                      purchaseCredits(pack);
                      setShowPremium(false);
                      addToast(
                        `Successfully purchased ${pack.credits} credits!`,
                        "success",
                      );
                    }}
                  >
                    {pack.popular && (
                      <span className="absolute -top-2 left-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-0.5 rounded-full">
                        Best Value
                      </span>
                    )}
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold">
                          {pack.credits} Credits
                        </h3>
                        <p className="text-sm text-gray-500">₹{pack.price}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-purple-500">
                          ₹{(pack.price / pack.credits).toFixed(2)}/credit
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Subscription Plans */}
              <div className="mb-6">
                <h3 className="text-sm font-medium mb-3">
                  Or Subscribe & Save
                </h3>
                <div className="grid gap-3">
                  {[
                    {
                      name: "Basic",
                      credits: 50,
                      price: 199,
                      features: ["50 credits/month", "Basic try-on"],
                    },
                    {
                      name: "Premium",
                      credits: 200,
                      price: 599,
                      features: [
                        "200 credits/month",
                        "HD try-on",
                        "Priority support",
                      ],
                    },
                  ].map((plan, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg border ${
                        isDark ? "border-gray-700" : "border-gray-200"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{plan.name}</h4>
                        <span className="text-lg font-bold text-purple-500">
                          ₹{plan.price}
                          <span className="text-xs text-gray-500">/mo</span>
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">
                        {plan.credits} credits/month
                      </p>
                      <ul className="space-y-1">
                        {plan.features.map((feature, i) => (
                          <li
                            key={i}
                            className="text-xs text-gray-500 flex items-center gap-1"
                          >
                            <Check size={10} className="text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setShowPremium(false)}
                className="w-full py-2 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
              >
                Maybe later
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Hidden canvas for image processing */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      <Footer />
    </div>
  );
};

export default AIVirtualTryOn;
