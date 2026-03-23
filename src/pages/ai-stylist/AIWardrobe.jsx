// // src/pages/ai-stylist/AIWardrobe.jsx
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
//   Grid,
//   List,
//   Sun,
//   Moon,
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
//   Palette,
//   Scissors,
//   Layers,
//   FolderOpen,
//   FolderPlus,
//   Tag,
//   Percent,
//   Crown,
//   Medal,
//   Trophy,
//   Shield,
//   Truck,
//   CreditCard,
// } from "lucide-react";

// // Components
// import Navbar from "../../components/common/Navbar";
// import Footer from "../../components/common/Footer";
// import Button from "../../components/common/Button";
// import Modal from "../../components/common/Modal";
// import Loader from "../../components/common/Loader";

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
//         staggerChildren: 0.05,
//       },
//     },
//   },
// };

// // Wardrobe categories
// const WARDROBE_CATEGORIES = [
//   { id: "all", name: "All Items", icon: Layers, count: 0 },
//   { id: "tops", name: "Tops", icon: Shirt, count: 0 },
//   { id: "bottoms", name: "Bottoms", icon: Scissors, count: 0 },
//   { id: "ethnic", name: "Ethnic", icon: Flower2, count: 0 },
//   { id: "western", name: "Western", icon: Briefcase, count: 0 },
//   { id: "footwear", name: "Footwear", icon: Footprints, count: 0 },
//   { id: "accessories", name: "Accessories", icon: Watch, count: 0 },
//   { id: "outerwear", name: "Outerwear", icon: Umbrella, count: 0 },
//   { id: "activewear", name: "Activewear", icon: Zap, count: 0 },
//   { id: "formal", name: "Formal", icon: Briefcase, count: 0 },
//   { id: "casual", name: "Casual", icon: Coffee, count: 0 },
//   { id: "party", name: "Party", icon: PartyPopper, count: 0 },
// ];

// // Sample wardrobe items (user's uploaded/closet items)
// const SAMPLE_WARDROBE_ITEMS = [
//   {
//     id: 1,
//     name: "White Linen Shirt",
//     category: "tops",
//     subCategory: "shirts",
//     brand: "H&M",
//     color: "white",
//     season: "summer",
//     occasions: ["casual", "office"],
//     price: 1299,
//     purchaseDate: "2024-01-15",
//     wearCount: 12,
//     lastWorn: "2024-03-10",
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     tags: ["staple", "breathable", "versatile"],
//     favorite: true,
//   },
//   {
//     id: 2,
//     name: "Blue Slim Fit Jeans",
//     category: "bottoms",
//     subCategory: "jeans",
//     brand: "Levi's",
//     color: "blue",
//     season: "all",
//     occasions: ["casual", "weekend"],
//     price: 2499,
//     purchaseDate: "2023-12-20",
//     wearCount: 25,
//     lastWorn: "2024-03-12",
//     image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
//     tags: ["comfortable", "durable"],
//     favorite: true,
//   },
//   {
//     id: 3,
//     name: "Black Formal Trousers",
//     category: "bottoms",
//     subCategory: "formal",
//     brand: "Arrow",
//     color: "black",
//     season: "all",
//     occasions: ["formal", "office", "interview"],
//     price: 1899,
//     purchaseDate: "2024-02-01",
//     wearCount: 8,
//     lastWorn: "2024-03-05",
//     image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//     tags: ["formal", "office"],
//     favorite: false,
//   },
//   {
//     id: 4,
//     name: "Maroon Kurta",
//     category: "ethnic",
//     subCategory: "kurta",
//     brand: "Manyavar",
//     color: "maroon",
//     season: "festival",
//     occasions: ["festival", "wedding", "party"],
//     price: 2999,
//     purchaseDate: "2023-10-25",
//     wearCount: 5,
//     lastWorn: "2023-11-12",
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     tags: ["traditional", "festive"],
//     favorite: true,
//   },
//   {
//     id: 5,
//     name: "White Sneakers",
//     category: "footwear",
//     subCategory: "sneakers",
//     brand: "Bata",
//     color: "white",
//     season: "all",
//     occasions: ["casual", "travel", "weekend"],
//     price: 899,
//     purchaseDate: "2024-01-05",
//     wearCount: 30,
//     lastWorn: "2024-03-13",
//     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//     tags: ["comfortable", "daily"],
//     favorite: true,
//   },
//   {
//     id: 6,
//     name: "Silver Analog Watch",
//     category: "accessories",
//     subCategory: "watch",
//     brand: "Titan",
//     color: "silver",
//     season: "all",
//     occasions: ["formal", "party", "office"],
//     price: 3999,
//     purchaseDate: "2023-09-15",
//     wearCount: 45,
//     lastWorn: "2024-03-13",
//     image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
//     tags: ["elegant", "versatile"],
//     favorite: true,
//   },
//   {
//     id: 7,
//     name: "Black Leather Jacket",
//     category: "outerwear",
//     subCategory: "jacket",
//     brand: "Zara",
//     color: "black",
//     season: "winter",
//     occasions: ["party", "date", "casual"],
//     price: 4999,
//     purchaseDate: "2023-11-20",
//     wearCount: 8,
//     lastWorn: "2024-02-15",
//     image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
//     tags: ["stylish", "warm"],
//     favorite: true,
//   },
//   {
//     id: 8,
//     name: "Floral Midi Dress",
//     category: "western",
//     subCategory: "dress",
//     brand: "Zara",
//     color: "pink",
//     season: "summer",
//     occasions: ["date", "party", "wedding"],
//     price: 2999,
//     purchaseDate: "2024-02-10",
//     wearCount: 3,
//     lastWorn: "2024-03-08",
//     image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//     tags: ["feminine", "floral"],
//     favorite: false,
//   },
//   {
//     id: 9,
//     name: "Navy Blazer",
//     category: "formal",
//     subCategory: "blazer",
//     brand: "Louis Philippe",
//     color: "navy",
//     season: "all",
//     occasions: ["formal", "office", "interview"],
//     price: 5999,
//     purchaseDate: "2023-08-15",
//     wearCount: 15,
//     lastWorn: "2024-03-01",
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     tags: ["professional", "classy"],
//     favorite: true,
//   },
//   {
//     id: 10,
//     name: "Brown Leather Shoes",
//     category: "footwear",
//     subCategory: "formal",
//     brand: "Red Tape",
//     color: "brown",
//     season: "all",
//     occasions: ["formal", "office"],
//     price: 2999,
//     purchaseDate: "2023-12-01",
//     wearCount: 12,
//     lastWorn: "2024-03-09",
//     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//     tags: ["formal", "comfortable"],
//     favorite: false,
//   },
//   {
//     id: 11,
//     name: "Gold Necklace Set",
//     category: "accessories",
//     subCategory: "jewelry",
//     brand: "Tanishq",
//     color: "gold",
//     season: "festival",
//     occasions: ["wedding", "festival", "party"],
//     price: 14999,
//     purchaseDate: "2023-10-05",
//     wearCount: 4,
//     lastWorn: "2023-11-12",
//     image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//     tags: ["traditional", "heirloom"],
//     favorite: true,
//   },
//   {
//     id: 12,
//     name: "Cotton Kurta",
//     category: "ethnic",
//     subCategory: "kurta",
//     brand: "FabIndia",
//     color: "white",
//     season: "summer",
//     occasions: ["casual", "festival"],
//     price: 1599,
//     purchaseDate: "2024-01-20",
//     wearCount: 6,
//     lastWorn: "2024-02-28",
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     tags: ["comfortable", "handloom"],
//     favorite: true,
//   },
// ];

// // Style gap analysis templates
// const STYLE_GAPS = [
//   {
//     id: "summer_tops",
//     title: "Summer Tops",
//     description: "You need more breathable cotton tops for summer",
//     items: ["White Linen Shirt", "Cotton T-Shirt"],
//     priority: "high",
//   },
//   {
//     id: "formal_shoes",
//     title: "Formal Footwear",
//     description: "Add a pair of black formal shoes for office wear",
//     items: ["Black Leather Shoes"],
//     priority: "medium",
//   },
//   {
//     id: "party_wear",
//     title: "Party Wear",
//     description: "A stylish blazer would complete your party outfits",
//     items: ["Navy Blazer", "Black Blazer"],
//     priority: "low",
//   },
// ];

// // Outfit combinations from wardrobe
// const SAMPLE_OUTFITS = [
//   {
//     id: 101,
//     name: "Office Ready",
//     items: [1, 3, 10, 6], // White shirt + Black trousers + Brown shoes + Watch
//     occasions: ["office", "formal"],
//     seasons: ["all"],
//     rating: 4.5,
//   },
//   {
//     id: 102,
//     name: "Weekend Casual",
//     items: [1, 2, 5], // White shirt + Jeans + Sneakers
//     occasions: ["casual", "weekend"],
//     seasons: ["all"],
//     rating: 4.8,
//   },
//   {
//     id: 103,
//     name: "Festival Special",
//     items: [4, 11, 13], // Maroon Kurta + Gold Necklace + Mojari
//     occasions: ["festival", "wedding"],
//     seasons: ["festival"],
//     rating: 4.9,
//   },
// ];

// const AIWardrobe = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // Refs
//   const fileInputRef = useRef(null);
//   const uploadAreaRef = useRef(null);

//   // State
//   const [viewMode, setViewMode] = useState("grid"); // grid/list
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [wardrobeItems, setWardrobeItems] = useState(SAMPLE_WARDROBE_ITEMS);
//   const [filteredItems, setFilteredItems] = useState(SAMPLE_WARDROBE_ITEMS);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [sortBy, setSortBy] = useState("recent"); // recent, price, wearCount, name
//   const [showFilters, setShowFilters] = useState(false);
//   const [selectedItems, setSelectedItems] = useState([]);
//   const [showUploadModal, setShowUploadModal] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [showOutfitGenerator, setShowOutfitGenerator] = useState(false);
//   const [generatedOutfits, setGeneratedOutfits] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [wardrobeStats, setWardrobeStats] = useState({
//     totalItems: 0,
//     totalValue: 0,
//     mostWorn: null,
//     leastWorn: null,
//     categories: {},
//     seasons: {},
//     occasions: {},
//   });
//   const [styleGaps, setStyleGaps] = useState(STYLE_GAPS);
//   const [showItemDetails, setShowItemDetails] = useState(null);
//   const [editMode, setEditMode] = useState(false);
//   const [editItem, setEditItem] = useState(null);
//   const [viewMode2, setViewMode2] = useState("wardrobe"); // wardrobe, outfits, stats

//   // Calculate wardrobe statistics
//   useEffect(() => {
//     const totalItems = wardrobeItems.length;
//     const totalValue = wardrobeItems.reduce((sum, item) => sum + item.price, 0);

//     // Find most/least worn
//     let mostWorn = wardrobeItems.reduce(
//       (max, item) => (item.wearCount > (max?.wearCount || 0) ? item : max),
//       null,
//     );
//     let leastWorn = wardrobeItems.reduce(
//       (min, item) =>
//         item.wearCount < (min?.wearCount || Infinity) ? item : min,
//       null,
//     );

//     // Category counts
//     const categories = {};
//     wardrobeItems.forEach((item) => {
//       categories[item.category] = (categories[item.category] || 0) + 1;
//     });

//     // Season counts
//     const seasons = {};
//     wardrobeItems.forEach((item) => {
//       seasons[item.season] = (seasons[item.season] || 0) + 1;
//     });

//     // Occasion counts
//     const occasions = {};
//     wardrobeItems.forEach((item) => {
//       item.occasions.forEach((occ) => {
//         occasions[occ] = (occasions[occ] || 0) + 1;
//       });
//     });

//     setWardrobeStats({
//       totalItems,
//       totalValue,
//       mostWorn,
//       leastWorn,
//       categories,
//       seasons,
//       occasions,
//     });

//     // Update category counts
//     WARDROBE_CATEGORIES.forEach((cat) => {
//       if (cat.id !== "all") {
//         cat.count = wardrobeItems.filter(
//           (item) => item.category === cat.id,
//         ).length;
//       }
//     });
//     WARDROBE_CATEGORIES[0].count = wardrobeItems.length;
//   }, [wardrobeItems]);

//   // Filter and sort items
//   useEffect(() => {
//     let filtered = [...wardrobeItems];

//     // Apply category filter
//     if (selectedCategory !== "all") {
//       filtered = filtered.filter((item) => item.category === selectedCategory);
//     }

//     // Apply search
//     if (searchQuery) {
//       const query = searchQuery.toLowerCase();
//       filtered = filtered.filter(
//         (item) =>
//           item.name.toLowerCase().includes(query) ||
//           item.brand.toLowerCase().includes(query) ||
//           item.tags.some((tag) => tag.toLowerCase().includes(query)),
//       );
//     }

//     // Apply sorting
//     filtered.sort((a, b) => {
//       switch (sortBy) {
//         case "recent":
//           return new Date(b.purchaseDate) - new Date(a.purchaseDate);
//         case "price-high":
//           return b.price - a.price;
//         case "price-low":
//           return a.price - b.price;
//         case "wearCount":
//           return b.wearCount - a.wearCount;
//         case "name":
//           return a.name.localeCompare(b.name);
//         default:
//           return 0;
//       }
//     });

//     setFilteredItems(filtered);
//   }, [wardrobeItems, selectedCategory, searchQuery, sortBy]);

//   // Handle file upload for new items
//   const handleFileUpload = (e) => {
//     const files = Array.from(e.target.files);
//     if (files.length === 0) return;

//     setUploading(true);
//     setUploadProgress(0);

//     // Simulate upload progress
//     const interval = setInterval(() => {
//       setUploadProgress((prev) => {
//         if (prev >= 100) {
//           clearInterval(interval);
//           return 100;
//         }
//         return prev + 10;
//       });
//     }, 200);

//     // Simulate AI processing of images
//     setTimeout(() => {
//       clearInterval(interval);
//       setUploadProgress(100);

//       // Create new wardrobe items (simulated)
//       const newItems = files.map((file, index) => ({
//         id: Date.now() + index,
//         name: `New Item ${index + 1}`,
//         category: "tops",
//         subCategory: "shirts",
//         brand: "Unknown",
//         color: "black",
//         season: "all",
//         occasions: ["casual"],
//         price: 999,
//         purchaseDate: new Date().toISOString().split("T")[0],
//         wearCount: 0,
//         lastWorn: null,
//         image: URL.createObjectURL(file),
//         tags: ["new"],
//         favorite: false,
//       }));

//       setWardrobeItems((prev) => [...prev, ...newItems]);
//       setUploading(false);
//       setShowUploadModal(false);
//       setSuccess(`✅ Added ${newItems.length} items to your wardrobe!`);
//       setTimeout(() => setSuccess(""), 3000);
//     }, 2000);
//   };

//   // Remove item from wardrobe
//   const removeItem = (itemId) => {
//     if (window.confirm("Remove this item from your wardrobe?")) {
//       setWardrobeItems((prev) => prev.filter((item) => item.id !== itemId));
//       setSuccess("✅ Item removed from wardrobe");
//       setTimeout(() => setSuccess(""), 2000);
//     }
//   };

//   // Toggle favorite
//   const toggleFavorite = (itemId) => {
//     setWardrobeItems((prev) =>
//       prev.map((item) =>
//         item.id === itemId ? { ...item, favorite: !item.favorite } : item,
//       ),
//     );
//   };

//   // Update wear count
//   const incrementWearCount = (itemId) => {
//     setWardrobeItems((prev) =>
//       prev.map((item) =>
//         item.id === itemId
//           ? {
//               ...item,
//               wearCount: item.wearCount + 1,
//               lastWorn: new Date().toISOString().split("T")[0],
//             }
//           : item,
//       ),
//     );
//     setSuccess("✅ Wear count updated!");
//     setTimeout(() => setSuccess(""), 1500);
//   };

//   // Generate outfit combinations
//   const generateOutfits = () => {
//     setLoading(true);

//     // Simulate AI outfit generation
//     setTimeout(() => {
//       const outfits = [];

//       // Generate 5 random outfits
//       for (let i = 0; i < 5; i++) {
//         const tops = wardrobeItems.filter((item) => item.category === "tops");
//         const bottoms = wardrobeItems.filter((item) =>
//           ["bottoms", "jeans", "pants"].includes(item.category),
//         );
//         const footwear = wardrobeItems.filter(
//           (item) => item.category === "footwear",
//         );
//         const accessories = wardrobeItems.filter(
//           (item) => item.category === "accessories",
//         );

//         if (tops.length > 0 && bottoms.length > 0 && footwear.length > 0) {
//           const outfit = {
//             id: Date.now() + i,
//             name: `Outfit ${i + 1}`,
//             items: [
//               tops[Math.floor(Math.random() * tops.length)],
//               bottoms[Math.floor(Math.random() * bottoms.length)],
//               footwear[Math.floor(Math.random() * footwear.length)],
//               accessories[Math.floor(Math.random() * accessories.length)],
//             ].filter(Boolean),
//             occasion: ["casual", "formal", "party"][
//               Math.floor(Math.random() * 3)
//             ],
//             season: "all",
//             rating: Math.floor(Math.random() * 2) + 3 + Math.random(),
//           };
//           outfits.push(outfit);
//         }
//       }

//       setGeneratedOutfits(outfits);
//       setShowOutfitGenerator(true);
//       setLoading(false);
//     }, 2000);
//   };

//   // Save outfit to collection
//   const saveOutfit = (outfit) => {
//     setSuccess("✅ Outfit saved to your collection!");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Get AI style gap analysis
//   const analyzeStyleGaps = () => {
//     // Simulate AI analysis
//     const gaps = [];

//     // Check for formal shoes
//     if (
//       !wardrobeItems.some(
//         (item) =>
//           item.category === "footwear" && item.occasions.includes("formal"),
//       )
//     ) {
//       gaps.push({
//         id: "formal_shoes",
//         title: "Missing Formal Footwear",
//         description: "Add black/brown formal shoes for office and events",
//         items: ["Black Leather Shoes"],
//         priority: "high",
//       });
//     }

//     // Check for blazer
//     if (
//       !wardrobeItems.some((item) => item.name.toLowerCase().includes("blazer"))
//     ) {
//       gaps.push({
//         id: "blazer",
//         title: "No Blazer Found",
//         description: "A navy blazer would complete your formal wardrobe",
//         items: ["Navy Blazer"],
//         priority: "medium",
//       });
//     }

//     // Check for summer wear
//     if (
//       !wardrobeItems.some(
//         (item) => item.season === "summer" && item.category === "tops",
//       )
//     ) {
//       gaps.push({
//         id: "summer_tops",
//         title: "Summer Tops Needed",
//         description: "Add lightweight cotton shirts for summer",
//         items: ["White Linen Shirt", "Cotton T-Shirt"],
//         priority: "high",
//       });
//     }

//     setStyleGaps(gaps);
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
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <Layers size={14} className="sm:w-4 sm:h-4" />
//             <span>AI VIRTUAL WARDROBE</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
//               Your Digital Wardrobe
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Upload your clothes, track what you wear, and let AI create perfect
//             outfits from your own wardrobe.
//           </p>

//           {/* Stats Cards */}
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
//             <div
//               className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="text-2xl sm:text-3xl font-bold text-emerald-500">
//                 {wardrobeStats.totalItems}
//               </div>
//               <div className="text-xs text-gray-500">Total Items</div>
//             </div>
//             <div
//               className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="text-2xl sm:text-3xl font-bold text-emerald-500">
//                 ₹{(wardrobeStats.totalValue / 1000).toFixed(1)}k
//               </div>
//               <div className="text-xs text-gray-500">Wardrobe Value</div>
//             </div>
//             <div
//               className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="text-2xl sm:text-3xl font-bold text-emerald-500">
//                 {wardrobeStats.mostWorn?.wearCount || 0}
//               </div>
//               <div className="text-xs text-gray-500">Most Worn</div>
//             </div>
//             <div
//               className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="text-2xl sm:text-3xl font-bold text-emerald-500">
//                 {Object.keys(wardrobeStats.categories).length}
//               </div>
//               <div className="text-xs text-gray-500">Categories</div>
//             </div>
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

//         {/* View Mode Tabs */}
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
//             <button
//               onClick={() => setViewMode2("wardrobe")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all ${
//                 viewMode2 === "wardrobe"
//                   ? "bg-emerald-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               Wardrobe
//             </button>
//             <button
//               onClick={() => setViewMode2("outfits")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all ${
//                 viewMode2 === "outfits"
//                   ? "bg-emerald-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               Outfits
//             </button>
//             <button
//               onClick={() => setViewMode2("stats")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all ${
//                 viewMode2 === "stats"
//                   ? "bg-emerald-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               Analytics
//             </button>
//           </div>

//           <button
//             onClick={() => setShowUploadModal(true)}
//             className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
//           >
//             <Plus size={14} />
//             <span className="hidden sm:inline">Add Items</span>
//             <span className="sm:hidden">Add</span>
//           </button>
//         </div>

//         {/* Wardrobe View */}
//         {viewMode2 === "wardrobe" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//           >
//             {/* Search and Filter Bar */}
//             <div
//               className={`mb-6 p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="flex flex-col sm:flex-row gap-3">
//                 {/* Search */}
//                 <div className="flex-1 relative">
//                   <Search
//                     size={14}
//                     className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                   />
//                   <input
//                     type="text"
//                     placeholder="Search your wardrobe..."
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     className={`w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-emerald-500 focus:outline-none`}
//                   />
//                 </div>

//                 {/* Sort */}
//                 <select
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                   className={`px-3 py-2 text-xs sm:text-sm rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 >
//                   <option value="recent">Recently Added</option>
//                   <option value="name">Name</option>
//                   <option value="price-high">Price: High to Low</option>
//                   <option value="price-low">Price: Low to High</option>
//                   <option value="wearCount">Most Worn</option>
//                 </select>

//                 {/* View Toggle */}
//                 <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
//                   <button
//                     onClick={() => setViewMode("grid")}
//                     className={`p-1.5 rounded ${viewMode === "grid" ? "bg-white dark:bg-gray-600 shadow" : ""}`}
//                   >
//                     <Grid size={16} />
//                   </button>
//                   <button
//                     onClick={() => setViewMode("list")}
//                     className={`p-1.5 rounded ${viewMode === "list" ? "bg-white dark:bg-gray-600 shadow" : ""}`}
//                   >
//                     <List size={16} />
//                   </button>
//                 </div>
//               </div>

//               {/* Categories */}
//               <div className="flex overflow-x-auto gap-1 mt-3 pb-1">
//                 {WARDROBE_CATEGORIES.map((category) => (
//                   <button
//                     key={category.id}
//                     onClick={() => setSelectedCategory(category.id)}
//                     className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
//                       selectedCategory === category.id
//                         ? "bg-emerald-500 text-white"
//                         : isDark
//                           ? "bg-gray-700 hover:bg-gray-600"
//                           : "bg-gray-100 hover:bg-gray-200"
//                     }`}
//                   >
//                     <category.icon size={12} />
//                     {category.name}
//                     <span className="text-[10px] ml-1 opacity-70">
//                       ({category.count})
//                     </span>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Items Grid/List */}
//             {filteredItems.length === 0 ? (
//               <div
//                 className={`text-center py-12 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"}`}
//               >
//                 <Layers size={48} className="mx-auto text-gray-400 mb-3" />
//                 <p className="text-sm text-gray-500">No items found</p>
//                 <button
//                   onClick={() => setShowUploadModal(true)}
//                   className="mt-3 text-emerald-500 text-sm hover:underline"
//                 >
//                   Add your first item
//                 </button>
//               </div>
//             ) : (
//               <div
//                 className={
//                   viewMode === "grid"
//                     ? "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4"
//                     : "space-y-2"
//                 }
//               >
//                 {filteredItems.map((item) => (
//                   <motion.div
//                     key={item.id}
//                     layout
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     whileHover={{ y: -2 }}
//                     className={`relative rounded-xl overflow-hidden ${
//                       viewMode === "grid" ? "" : "flex gap-3"
//                     } ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg hover:shadow-xl transition-all`}
//                   >
//                     {/* Image */}
//                     <div
//                       className={
//                         viewMode === "grid" ? "aspect-square" : "w-20 h-20"
//                       }
//                     >
//                       <img
//                         src={item.image}
//                         alt={item.name}
//                         className="w-full h-full object-cover"
//                       />

//                       {/* Favorite Badge */}
//                       <button
//                         onClick={() => toggleFavorite(item.id)}
//                         className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/90 dark:bg-gray-800/90 flex items-center justify-center hover:scale-110 transition-transform"
//                       >
//                         <Heart
//                           size={12}
//                           className={
//                             item.favorite
//                               ? "fill-red-500 text-red-500"
//                               : "text-gray-400"
//                           }
//                         />
//                       </button>
//                     </div>

//                     {/* Details */}
//                     <div className={viewMode === "grid" ? "p-3" : "flex-1 p-2"}>
//                       <h3 className="text-xs sm:text-sm font-semibold truncate">
//                         {item.name}
//                       </h3>
//                       <p className="text-[10px] text-gray-500">{item.brand}</p>

//                       <div className="flex items-center justify-between mt-1">
//                         <span className="text-xs font-bold text-emerald-500">
//                           ₹{item.price}
//                         </span>
//                         <div className="flex items-center gap-1">
//                           <Clock size={10} className="text-gray-400" />
//                           <span className="text-[8px] text-gray-500">
//                             {item.wearCount} wears
//                           </span>
//                         </div>
//                       </div>

//                       {/* Tags */}
//                       <div className="flex flex-wrap gap-1 mt-2">
//                         {item.tags.slice(0, 2).map((tag) => (
//                           <span
//                             key={tag}
//                             className="text-[8px] px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-full"
//                           >
//                             {tag}
//                           </span>
//                         ))}
//                       </div>

//                       {/* Actions */}
//                       <div className="flex items-center gap-1 mt-2">
//                         <button
//                           onClick={() => incrementWearCount(item.id)}
//                           className="text-[10px] px-2 py-1 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded hover:bg-emerald-200 dark:hover:bg-emerald-900/40 transition-all"
//                           title="Mark as worn today"
//                         >
//                           + Wear
//                         </button>
//                         <button
//                           onClick={() => setShowItemDetails(item)}
//                           className="text-[10px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
//                         >
//                           Details
//                         </button>
//                         <button
//                           onClick={() => removeItem(item.id)}
//                           className="text-[10px] px-2 py-1 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded hover:bg-red-200 dark:hover:bg-red-900/40 transition-all"
//                         >
//                           <Trash2 size={10} />
//                         </button>
//                       </div>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             )}
//           </motion.div>
//         )}

//         {/* Outfits View */}
//         {viewMode2 === "outfits" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//           >
//             {/* Generate Outfits Button */}
//             <div className="text-center mb-6">
//               <button
//                 onClick={generateOutfits}
//                 disabled={loading || wardrobeItems.length < 3}
//                 className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2 mx-auto"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                     <span>AI is creating outfits...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Sparkles size={16} />
//                     <span>Generate Outfits from My Wardrobe</span>
//                   </>
//                 )}
//               </button>
//               {wardrobeItems.length < 3 && (
//                 <p className="text-xs text-gray-500 mt-2">
//                   Add at least 3 items to generate outfits
//                 </p>
//               )}
//             </div>

//             {/* Outfits Grid */}
//             {generatedOutfits.length > 0 && (
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {generatedOutfits.map((outfit) => (
//                   <div
//                     key={outfit.id}
//                     className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//                   >
//                     <h3 className="text-sm font-semibold mb-3">
//                       {outfit.name}
//                     </h3>

//                     {/* Items Grid */}
//                     <div className="grid grid-cols-2 gap-2 mb-3">
//                       {outfit.items.map((item) => (
//                         <div key={item.id} className="flex items-center gap-2">
//                           <div
//                             className="w-8 h-8 rounded bg-cover bg-center"
//                             style={{ backgroundImage: `url(${item.image})` }}
//                           />
//                           <div className="flex-1 min-w-0">
//                             <p className="text-xs truncate">{item.name}</p>
//                             <p className="text-[10px] text-gray-500">
//                               {item.brand}
//                             </p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Outfit Details */}
//                     <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
//                       <span className="capitalize">{outfit.occasion}</span>
//                       <div className="flex items-center gap-1">
//                         <Star
//                           size={10}
//                           className="fill-yellow-400 text-yellow-400"
//                         />
//                         <span>{outfit.rating.toFixed(1)}</span>
//                       </div>
//                     </div>

//                     {/* Actions */}
//                     <div className="flex gap-2">
//                       <button
//                         onClick={() => saveOutfit(outfit)}
//                         className="flex-1 py-1.5 text-xs bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-all"
//                       >
//                         Save Outfit
//                       </button>
//                       <button className="px-3 py-1.5 text-xs border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
//                         <Share2 size={12} />
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </motion.div>
//         )}

//         {/* Analytics View */}
//         {viewMode2 === "stats" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="space-y-6"
//           >
//             {/* Category Distribution */}
//             <div
//               className={`p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h3 className="text-sm font-semibold mb-4">
//                 Wardrobe Composition
//               </h3>
//               <div className="space-y-3">
//                 {Object.entries(wardrobeStats.categories).map(
//                   ([category, count]) => {
//                     const percentage = (count / wardrobeStats.totalItems) * 100;
//                     const categoryInfo = WARDROBE_CATEGORIES.find(
//                       (c) => c.id === category,
//                     );

//                     return (
//                       <div key={category}>
//                         <div className="flex items-center justify-between text-xs mb-1">
//                           <span className="capitalize">{category}</span>
//                           <span>
//                             {count} items ({percentage.toFixed(1)}%)
//                           </span>
//                         </div>
//                         <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
//                           <div
//                             className="h-full bg-emerald-500 rounded-full"
//                             style={{ width: `${percentage}%` }}
//                           />
//                         </div>
//                       </div>
//                     );
//                   },
//                 )}
//               </div>
//             </div>

//             {/* Style Gaps */}
//             <div
//               className={`p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-sm font-semibold">AI Style Gap Analysis</h3>
//                 <button
//                   onClick={analyzeStyleGaps}
//                   className="text-xs text-emerald-500 hover:underline flex items-center gap-1"
//                 >
//                   <RefreshCw size={12} />
//                   Refresh
//                 </button>
//               </div>

//               <div className="space-y-3">
//                 {styleGaps.map((gap) => (
//                   <div
//                     key={gap.id}
//                     className={`p-3 rounded-lg ${
//                       gap.priority === "high"
//                         ? "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
//                         : gap.priority === "medium"
//                           ? "bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800"
//                           : "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
//                     }`}
//                   >
//                     <h4 className="text-xs font-semibold mb-1">{gap.title}</h4>
//                     <p className="text-[10px] text-gray-600 dark:text-gray-400 mb-2">
//                       {gap.description}
//                     </p>
//                     <div className="flex items-center gap-2">
//                       {gap.items.map((item) => (
//                         <span
//                           key={item}
//                           className="text-[8px] px-2 py-1 bg-white dark:bg-gray-800 rounded-full"
//                         >
//                           {item}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Wear Frequency */}
//             <div
//               className={`p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h3 className="text-sm font-semibold mb-4">Most Worn Items</h3>
//               <div className="space-y-2">
//                 {wardrobeItems
//                   .sort((a, b) => b.wearCount - a.wearCount)
//                   .slice(0, 5)
//                   .map((item) => (
//                     <div key={item.id} className="flex items-center gap-3">
//                       <div
//                         className="w-8 h-8 rounded bg-cover bg-center"
//                         style={{ backgroundImage: `url(${item.image})` }}
//                       />
//                       <div className="flex-1">
//                         <p className="text-xs font-medium">{item.name}</p>
//                         <p className="text-[10px] text-gray-500">
//                           Worn {item.wearCount} times
//                         </p>
//                       </div>
//                       <div className="text-xs font-bold text-emerald-500">
//                         {(
//                           (item.wearCount / wardrobeStats.totalItems) *
//                           100
//                         ).toFixed(1)}
//                         %
//                       </div>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       {/* Upload Modal */}
//       <AnimatePresence>
//         {showUploadModal && (
//           <Modal
//             isOpen={showUploadModal}
//             onClose={() => setShowUploadModal(false)}
//           >
//             <div className="text-center">
//               <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center">
//                 <Upload size={24} className="text-white" />
//               </div>

//               <h2 className="text-xl font-bold mb-2">Add to Your Wardrobe</h2>
//               <p className="text-sm text-gray-500 mb-6">
//                 Upload photos of your clothes. AI will automatically catalog
//                 them.
//               </p>

//               {/* Upload Area */}
//               <div
//                 ref={uploadAreaRef}
//                 onClick={() => fileInputRef.current?.click()}
//                 className={`border-2 border-dashed rounded-xl p-8 mb-4 cursor-pointer transition-all ${
//                   isDark
//                     ? "border-gray-700 hover:border-emerald-500"
//                     : "border-gray-300 hover:border-emerald-500"
//                 }`}
//               >
//                 <Camera size={32} className="mx-auto text-gray-400 mb-2" />
//                 <p className="text-sm mb-1">Click to upload photos</p>
//                 <p className="text-xs text-gray-500">or drag and drop</p>
//               </div>
//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 multiple
//                 accept="image/*"
//                 onChange={handleFileUpload}
//                 className="hidden"
//               />

//               {/* Upload Progress */}
//               {uploading && (
//                 <div className="mb-4">
//                   <div className="flex items-center justify-between text-xs mb-1">
//                     <span>Uploading...</span>
//                     <span>{uploadProgress}%</span>
//                   </div>
//                   <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-emerald-500 rounded-full transition-all duration-200"
//                       style={{ width: `${uploadProgress}%` }}
//                     />
//                   </div>
//                 </div>
//               )}

//               <p className="text-[10px] text-gray-500">
//                 Supported formats: JPG, PNG • Max 5MB per image
//               </p>
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       {/* Item Details Modal */}
//       <AnimatePresence>
//         {showItemDetails && (
//           <Modal
//             isOpen={showItemDetails}
//             onClose={() => setShowItemDetails(null)}
//           >
//             <div className="flex flex-col">
//               <img
//                 src={showItemDetails.image}
//                 alt={showItemDetails.name}
//                 className="w-full h-48 object-cover rounded-lg mb-4"
//               />

//               <h3 className="text-lg font-bold mb-1">{showItemDetails.name}</h3>
//               <p className="text-sm text-gray-500 mb-3">
//                 {showItemDetails.brand}
//               </p>

//               <div className="grid grid-cols-2 gap-3 mb-4">
//                 <div
//                   className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//                 >
//                   <p className="text-xs text-gray-500">Price</p>
//                   <p className="text-sm font-bold">₹{showItemDetails.price}</p>
//                 </div>
//                 <div
//                   className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//                 >
//                   <p className="text-xs text-gray-500">Worn</p>
//                   <p className="text-sm font-bold">
//                     {showItemDetails.wearCount} times
//                   </p>
//                 </div>
//                 <div
//                   className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//                 >
//                   <p className="text-xs text-gray-500">Last Worn</p>
//                   <p className="text-sm font-bold">
//                     {showItemDetails.lastWorn || "Never"}
//                   </p>
//                 </div>
//                 <div
//                   className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//                 >
//                   <p className="text-xs text-gray-500">Cost per Wear</p>
//                   <p className="text-sm font-bold">
//                     ₹
//                     {showItemDetails.wearCount > 0
//                       ? (
//                           showItemDetails.price / showItemDetails.wearCount
//                         ).toFixed(0)
//                       : showItemDetails.price}
//                   </p>
//                 </div>
//               </div>

//               {/* Tags */}
//               <div className="mb-4">
//                 <p className="text-xs font-medium mb-2">Tags</p>
//                 <div className="flex flex-wrap gap-1">
//                   {showItemDetails.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="text-[10px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Occasions */}
//               <div className="mb-4">
//                 <p className="text-xs font-medium mb-2">Perfect for</p>
//                 <div className="flex flex-wrap gap-1">
//                   {showItemDetails.occasions.map((occ) => (
//                     <span
//                       key={occ}
//                       className="text-[10px] px-2 py-1 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full capitalize"
//                     >
//                       {occ}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => incrementWearCount(showItemDetails.id)}
//                   className="flex-1 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-all"
//                 >
//                   Mark as Worn Today
//                 </button>
//                 <button
//                   onClick={() => setShowItemDetails(null)}
//                   className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       <Footer />
//     </div>
//   );
// };

// export default AIWardrobe;

// src/pages/ai-stylist/AIWardrobe.jsx
import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// Icons
import {
  Shirt,
  Footprints,
  Watch,
  Umbrella,
  Coffee,
  Briefcase,
  PartyPopper,
  Flower2,
  Sparkles,
  Heart,
  Share2,
  ShoppingBag,
  Camera,
  Upload,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Plus,
  X,
  Edit,
  Trash2,
  Search,
  Grid,
  List,
  Layers,
  Scissors,
  Clock,
  Star,
  Zap,
  Filter,
  ChevronDown,
  ChevronUp,
  Moon,
  Sun,
  Image as ImageIcon,
  FolderOpen,
  FolderPlus,
  TrendingUp,
  Award,
  Crown,
  Medal,
  Trophy,
  Shield,
  Truck,
  CreditCard,
  Percent,
  Tag,
  Palette,
  Copy,
  Download,
  ArrowLeft,
  ArrowRight,
  Minus,
  Info,
  HelpCircle,
  Settings,
} from "lucide-react";

// Common Components
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import SectionHeader from "./components/common/SectionHeader";
import FilterBar from "./components/common/FilterBar";
import LoadingSkeleton from "./components/common/LoadingSkeleton";
import EmptyState from "./components/common/EmptyState";
import ErrorFallback from "./components/common/ErrorFallback";
import BackButton from "./components/common/BackButton";
import Modal from "../../components/common/Modal";
import Tooltip from "./components/common/Tooltip";
import ProgressIndicator from "./components/common/ProgressIndicator";

// Wardrobe Components
import WardrobeGrid from "./components/wardrobe/WardrobeGrid";
import WardrobeItem from "./components/wardrobe/WardrobeItem";
import WardrobeUploader from "./components/wardrobe/WardrobeUploader";
import WardrobeAnalyzer from "./components/wardrobe/WardrobeAnalyzer";
import OutfitFromWardrobe from "./components/wardrobe/OutfitFromWardrobe";
import MissingItemsList from "./components/wardrobe/MissingItemsList";
import StyleGapAnalyzer from "./components/wardrobe/StyleGapAnalyzer";

// Outfit Components
import OutfitCard from "./components/outfit/OutfitCard";
import OutfitGrid from "./components/outfit/OutfitGrid";
import ItemCard from "./components/outfit/ItemCard";
import OutfitActions from "./components/outfit/OutfitActions";

// AI Components
import AIThinkingAnimation from "./components/ai/AIThinkingAnimation";
import AISuggestions from "./components/ai/AISuggestions";
import AIRecommendationBadge from "./components/ai/AIRecommendationBadge";
import ConfidenceScore from "./components/ai/ConfidenceScore";

// Hooks
// import useWardrobe from "./hooks/useWardrobe";
// import useAIOutfit from "./hooks/useAIOutfit";
import useOutfitSharing from "./hooks/useOutfitSharing";

// Context
// import { useWardrobeContext } from "./context/WardrobeContext";
// import { useWardrobe } from "./context/WardrobeContext"; // ✅ CORRECT
import { useWardrobe } from "./context/WardrobeContext";
// import { useAIOutfitContext } from "./context/AIOutfitContext";
// import { useAIOutfit } from "./context/AIOutfitContext";
import { useAIOutfit } from "./context/AIOutfitContext"; // ✅ CORRECT
// Data imports
import { categories } from "./data/categories";
import { styles } from "./data/styles";
import { colors } from "./data/colors";
import { occasions } from "./data/occasions";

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
  stagger: {
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  },
};

// Wardrobe categories with icons
const WARDROBE_CATEGORIES = [
  { id: "all", name: "All Items", icon: Layers, count: 0 },
  { id: "tops", name: "Tops", icon: Shirt, count: 0 },
  { id: "bottoms", name: "Bottoms", icon: Scissors, count: 0 },
  { id: "ethnic", name: "Ethnic", icon: Flower2, count: 0 },
  { id: "western", name: "Western", icon: Briefcase, count: 0 },
  { id: "footwear", name: "Footwear", icon: Footprints, count: 0 },
  { id: "accessories", name: "Accessories", icon: Watch, count: 0 },
  { id: "outerwear", name: "Outerwear", icon: Umbrella, count: 0 },
  { id: "activewear", name: "Activewear", icon: Zap, count: 0 },
  { id: "formal", name: "Formal", icon: Briefcase, count: 0 },
  { id: "casual", name: "Casual", icon: Coffee, count: 0 },
  { id: "party", name: "Party", icon: PartyPopper, count: 0 },
];

// Sample wardrobe items (user's uploaded/closet items)
const SAMPLE_WARDROBE_ITEMS = [
  {
    id: 1,
    name: "White Linen Shirt",
    category: "tops",
    subCategory: "shirts",
    brand: "H&M",
    color: "white",
    season: "summer",
    occasions: ["casual", "office"],
    price: 1299,
    purchaseDate: "2024-01-15",
    wearCount: 12,
    lastWorn: "2024-03-10",
    image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    tags: ["staple", "breathable", "versatile"],
    favorite: true,
  },
  {
    id: 2,
    name: "Blue Slim Fit Jeans",
    category: "bottoms",
    subCategory: "jeans",
    brand: "Levi's",
    color: "blue",
    season: "all",
    occasions: ["casual", "weekend"],
    price: 2499,
    purchaseDate: "2023-12-20",
    wearCount: 25,
    lastWorn: "2024-03-12",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
    tags: ["comfortable", "durable"],
    favorite: true,
  },
  {
    id: 3,
    name: "Black Formal Trousers",
    category: "bottoms",
    subCategory: "formal",
    brand: "Arrow",
    color: "black",
    season: "all",
    occasions: ["formal", "office", "interview"],
    price: 1899,
    purchaseDate: "2024-02-01",
    wearCount: 8,
    lastWorn: "2024-03-05",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
    tags: ["formal", "office"],
    favorite: false,
  },
  {
    id: 4,
    name: "Maroon Kurta",
    category: "ethnic",
    subCategory: "kurta",
    brand: "Manyavar",
    color: "maroon",
    season: "festival",
    occasions: ["festival", "wedding", "party"],
    price: 2999,
    purchaseDate: "2023-10-25",
    wearCount: 5,
    lastWorn: "2023-11-12",
    image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    tags: ["traditional", "festive"],
    favorite: true,
  },
  {
    id: 5,
    name: "White Sneakers",
    category: "footwear",
    subCategory: "sneakers",
    brand: "Bata",
    color: "white",
    season: "all",
    occasions: ["casual", "travel", "weekend"],
    price: 899,
    purchaseDate: "2024-01-05",
    wearCount: 30,
    lastWorn: "2024-03-13",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
    tags: ["comfortable", "daily"],
    favorite: true,
  },
  {
    id: 6,
    name: "Silver Analog Watch",
    category: "accessories",
    subCategory: "watch",
    brand: "Titan",
    color: "silver",
    season: "all",
    occasions: ["formal", "party", "office"],
    price: 3999,
    purchaseDate: "2023-09-15",
    wearCount: 45,
    lastWorn: "2024-03-13",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
    tags: ["elegant", "versatile"],
    favorite: true,
  },
  {
    id: 7,
    name: "Black Leather Jacket",
    category: "outerwear",
    subCategory: "jacket",
    brand: "Zara",
    color: "black",
    season: "winter",
    occasions: ["party", "date", "casual"],
    price: 4999,
    purchaseDate: "2023-11-20",
    wearCount: 8,
    lastWorn: "2024-02-15",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    tags: ["stylish", "warm"],
    favorite: true,
  },
  {
    id: 8,
    name: "Floral Midi Dress",
    category: "western",
    subCategory: "dress",
    brand: "Zara",
    color: "pink",
    season: "summer",
    occasions: ["date", "party", "wedding"],
    price: 2999,
    purchaseDate: "2024-02-10",
    wearCount: 3,
    lastWorn: "2024-03-08",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
    tags: ["feminine", "floral"],
    favorite: false,
  },
  {
    id: 9,
    name: "Navy Blazer",
    category: "formal",
    subCategory: "blazer",
    brand: "Louis Philippe",
    color: "navy",
    season: "all",
    occasions: ["formal", "office", "interview"],
    price: 5999,
    purchaseDate: "2023-08-15",
    wearCount: 15,
    lastWorn: "2024-03-01",
    image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    tags: ["professional", "classy"],
    favorite: true,
  },
  {
    id: 10,
    name: "Brown Leather Shoes",
    category: "footwear",
    subCategory: "formal",
    brand: "Red Tape",
    color: "brown",
    season: "all",
    occasions: ["formal", "office"],
    price: 2999,
    purchaseDate: "2023-12-01",
    wearCount: 12,
    lastWorn: "2024-03-09",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
    tags: ["formal", "comfortable"],
    favorite: false,
  },
  {
    id: 11,
    name: "Gold Necklace Set",
    category: "accessories",
    subCategory: "jewelry",
    brand: "Tanishq",
    color: "gold",
    season: "festival",
    occasions: ["wedding", "festival", "party"],
    price: 14999,
    purchaseDate: "2023-10-05",
    wearCount: 4,
    lastWorn: "2023-11-12",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
    tags: ["traditional", "heirloom"],
    favorite: true,
  },
  {
    id: 12,
    name: "Cotton Kurta",
    category: "ethnic",
    subCategory: "kurta",
    brand: "FabIndia",
    color: "white",
    season: "summer",
    occasions: ["casual", "festival"],
    price: 1599,
    purchaseDate: "2024-01-20",
    wearCount: 6,
    lastWorn: "2024-02-28",
    image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    tags: ["comfortable", "handloom"],
    favorite: true,
  },
];

// Style gap analysis templates
const STYLE_GAPS = [
  {
    id: "summer_tops",
    title: "Summer Tops",
    description: "You need more breathable cotton tops for summer",
    items: ["White Linen Shirt", "Cotton T-Shirt"],
    priority: "high",
  },
  {
    id: "formal_shoes",
    title: "Formal Footwear",
    description: "Add a pair of black formal shoes for office wear",
    items: ["Black Leather Shoes"],
    priority: "medium",
  },
  {
    id: "party_wear",
    title: "Party Wear",
    description: "A stylish blazer would complete your party outfits",
    items: ["Navy Blazer", "Black Blazer"],
    priority: "low",
  },
];

// Outfit combinations from wardrobe
const SAMPLE_OUTFITS = [
  {
    id: 101,
    name: "Office Ready",
    items: [1, 3, 10, 6],
    occasions: ["office", "formal"],
    seasons: ["all"],
    rating: 4.5,
  },
  {
    id: 102,
    name: "Weekend Casual",
    items: [1, 2, 5],
    occasions: ["casual", "weekend"],
    seasons: ["all"],
    rating: 4.8,
  },
  {
    id: 103,
    name: "Festival Special",
    items: [4, 11],
    occasions: ["festival", "wedding"],
    seasons: ["festival"],
    rating: 4.9,
  },
];

const AIWardrobe = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  // Refs
  const fileInputRef = useRef(null);
  const uploadAreaRef = useRef(null);

  // Context
  const {
    items: contextItems,
    addItem,
    updateItem,
    deleteItem,
    incrementWear,
    toggleFavorite,
    loading: contextLoading,
    error: contextError,
  } = useWardrobe();

  // Hooks
  const { generateOutfit, isGenerating } = useAIOutfit();
  const { shareOutfit, downloadImage } = useOutfitSharing();

  // State
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [wardrobeItems, setWardrobeItems] = useState(SAMPLE_WARDROBE_ITEMS);
  const [filteredItems, setFilteredItems] = useState(SAMPLE_WARDROBE_ITEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showOutfitGenerator, setShowOutfitGenerator] = useState(false);
  const [generatedOutfits, setGeneratedOutfits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [wardrobeStats, setWardrobeStats] = useState({
    totalItems: 0,
    totalValue: 0,
    mostWorn: null,
    leastWorn: null,
    categories: {},
    seasons: {},
    occasions: {},
  });
  const [styleGaps, setStyleGaps] = useState(STYLE_GAPS);
  const [showItemDetails, setShowItemDetails] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [viewMode2, setViewMode2] = useState("wardrobe");
  const [filters, setFilters] = useState({
    colors: [],
    sizes: [],
    brands: [],
    seasons: [],
    priceRange: [0, 50000],
  });

  // Calculate wardrobe statistics
  useEffect(() => {
    const totalItems = wardrobeItems.length;
    const totalValue = wardrobeItems.reduce((sum, item) => sum + item.price, 0);

    const mostWorn = wardrobeItems.reduce(
      (max, item) => (item.wearCount > (max?.wearCount || 0) ? item : max),
      null,
    );
    const leastWorn = wardrobeItems.reduce(
      (min, item) =>
        item.wearCount < (min?.wearCount || Infinity) ? item : min,
      null,
    );

    const categories = {};
    const seasons = {};
    const occasions = {};

    wardrobeItems.forEach((item) => {
      categories[item.category] = (categories[item.category] || 0) + 1;
      seasons[item.season] = (seasons[item.season] || 0) + 1;
      item.occasions.forEach((occ) => {
        occasions[occ] = (occasions[occ] || 0) + 1;
      });
    });

    setWardrobeStats({
      totalItems,
      totalValue,
      mostWorn,
      leastWorn,
      categories,
      seasons,
      occasions,
    });

    // Update category counts
    WARDROBE_CATEGORIES.forEach((cat) => {
      if (cat.id !== "all") {
        cat.count = wardrobeItems.filter(
          (item) => item.category === cat.id,
        ).length;
      }
    });
    WARDROBE_CATEGORIES[0].count = wardrobeItems.length;
  }, [wardrobeItems]);

  // Filter and sort items
  useEffect(() => {
    let filtered = [...wardrobeItems];

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.brand.toLowerCase().includes(query) ||
          item.tags.some((tag) => tag.toLowerCase().includes(query)),
      );
    }

    // Apply filters
    if (filters.colors.length > 0) {
      filtered = filtered.filter((item) => filters.colors.includes(item.color));
    }
    if (filters.seasons.length > 0) {
      filtered = filtered.filter((item) =>
        filters.seasons.includes(item.season),
      );
    }
    if (filters.priceRange) {
      filtered = filtered.filter(
        (item) =>
          item.price >= filters.priceRange[0] &&
          item.price <= filters.priceRange[1],
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.purchaseDate) - new Date(a.purchaseDate);
        case "price-high":
          return b.price - a.price;
        case "price-low":
          return a.price - b.price;
        case "wearCount":
          return b.wearCount - a.wearCount;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredItems(filtered);
  }, [wardrobeItems, selectedCategory, searchQuery, sortBy, filters]);

  // Handle file upload for new items
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);

      const newItems = files.map((file, index) => ({
        id: Date.now() + index,
        name: `New Item ${index + 1}`,
        category: "tops",
        subCategory: "shirts",
        brand: "Unknown",
        color: "black",
        season: "all",
        occasions: ["casual"],
        price: 999,
        purchaseDate: new Date().toISOString().split("T")[0],
        wearCount: 0,
        lastWorn: null,
        image: URL.createObjectURL(file),
        tags: ["new"],
        favorite: false,
      }));

      newItems.forEach((item) => addItem(item));
      setWardrobeItems((prev) => [...prev, ...newItems]);
      setUploading(false);
      setShowUploadModal(false);
      setSuccess(`✅ Added ${newItems.length} items to your wardrobe!`);
      setTimeout(() => setSuccess(""), 3000);
    }, 2000);
  };

  // Remove item from wardrobe
  const removeItem = (itemId) => {
    if (window.confirm("Remove this item from your wardrobe?")) {
      deleteItem(itemId);
      setWardrobeItems((prev) => prev.filter((item) => item.id !== itemId));
      setSuccess("✅ Item removed from wardrobe");
      setTimeout(() => setSuccess(""), 2000);
    }
  };

  // Toggle favorite
  const handleToggleFavorite = (itemId) => {
    toggleFavorite(itemId);
    setWardrobeItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, favorite: !item.favorite } : item,
      ),
    );
  };

  // Update wear count
  const handleIncrementWear = (itemId) => {
    incrementWear(itemId);
    setWardrobeItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              wearCount: item.wearCount + 1,
              lastWorn: new Date().toISOString().split("T")[0],
            }
          : item,
      ),
    );
    setSuccess("✅ Wear count updated!");
    setTimeout(() => setSuccess(""), 1500);
  };

  // Generate outfit combinations
  const generateOutfits = async () => {
    setLoading(true);

    try {
      const result = await generateOutfit({ items: wardrobeItems });
      if (result.success) {
        setGeneratedOutfits(result.outfits);
        setShowOutfitGenerator(true);
      }
    } catch (err) {
      setError("Failed to generate outfits");
    } finally {
      setLoading(false);
    }
  };

  // Save outfit to collection
  const saveOutfit = (outfit) => {
    setSuccess("✅ Outfit saved to your collection!");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Get AI style gap analysis
  const analyzeStyleGaps = () => {
    const gaps = [];

    if (
      !wardrobeItems.some(
        (item) =>
          item.category === "footwear" && item.occasions.includes("formal"),
      )
    ) {
      gaps.push({
        id: "formal_shoes",
        title: "Missing Formal Footwear",
        description: "Add black/brown formal shoes for office and events",
        items: ["Black Leather Shoes"],
        priority: "high",
      });
    }

    if (
      !wardrobeItems.some((item) => item.name.toLowerCase().includes("blazer"))
    ) {
      gaps.push({
        id: "blazer",
        title: "No Blazer Found",
        description: "A navy blazer would complete your formal wardrobe",
        items: ["Navy Blazer"],
        priority: "medium",
      });
    }

    if (
      !wardrobeItems.some(
        (item) => item.season === "summer" && item.category === "tops",
      )
    ) {
      gaps.push({
        id: "summer_tops",
        title: "Summer Tops Needed",
        description: "Add lightweight cotton shirts for summer",
        items: ["White Linen Shirt", "Cotton T-Shirt"],
        priority: "high",
      });
    }

    setStyleGaps(gaps);
  };

  // Filter configuration for FilterBar
  const filterConfig = [
    {
      id: "colors",
      label: "Colors",
      type: "color",
      options: colors.map((c) => ({ id: c.id, label: c.name, color: c.code })),
    },
    {
      id: "seasons",
      label: "Seasons",
      type: "checkbox",
      options: [
        { id: "summer", label: "Summer" },
        { id: "winter", label: "Winter" },
        { id: "all", label: "All Season" },
        { id: "festival", label: "Festival" },
      ],
    },
    {
      id: "priceRange",
      label: "Price Range",
      type: "range",
      min: 0,
      max: 50000,
      step: 1000,
    },
  ];

  return (
    <div
      className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
        {/* Header Section */}
        <SectionHeader
          title="Your Digital Wardrobe"
          subtitle="Upload your clothes, track what you wear, and let AI create perfect outfits from your own wardrobe."
          variant="featured"
          align="center"
          badge={{
            text: "AI VIRTUAL WARDROBE",
            icon: Layers,
          }}
          gradient="from-emerald-500 to-teal-500"
          className="mb-6 sm:mb-8 lg:mb-12"
        />

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8 mb-8">
          <div
            className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
          >
            <div className="text-2xl sm:text-3xl font-bold text-emerald-500">
              {wardrobeStats.totalItems}
            </div>
            <div className="text-xs text-gray-500">Total Items</div>
          </div>
          <div
            className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
          >
            <div className="text-2xl sm:text-3xl font-bold text-emerald-500">
              ₹{(wardrobeStats.totalValue / 1000).toFixed(1)}k
            </div>
            <div className="text-xs text-gray-500">Wardrobe Value</div>
          </div>
          <div
            className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
          >
            <div className="text-2xl sm:text-3xl font-bold text-emerald-500">
              {wardrobeStats.mostWorn?.wearCount || 0}
            </div>
            <div className="text-xs text-gray-500">Most Worn</div>
          </div>
          <div
            className={`p-3 sm:p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
          >
            <div className="text-2xl sm:text-3xl font-bold text-emerald-500">
              {Object.keys(wardrobeStats.categories).length}
            </div>
            <div className="text-xs text-gray-500">Categories</div>
          </div>
        </div>

        {/* Toast Messages */}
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
              <ErrorFallback
                error={error}
                resetError={() => setError("")}
                variant="default"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* View Mode Tabs */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            <button
              onClick={() => setViewMode2("wardrobe")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all ${
                viewMode2 === "wardrobe"
                  ? "bg-emerald-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              Wardrobe
            </button>
            <button
              onClick={() => setViewMode2("outfits")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all ${
                viewMode2 === "outfits"
                  ? "bg-emerald-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              Outfits
            </button>
            <button
              onClick={() => setViewMode2("stats")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all ${
                viewMode2 === "stats"
                  ? "bg-emerald-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              Analytics
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
            >
              <Plus size={14} />
              <span className="hidden sm:inline">Add Items</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>

        {/* Wardrobe View */}
        {viewMode2 === "wardrobe" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Search and Filter Bar */}
            <div
              className={`mb-6 p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search your wardrobe..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-lg border ${
                      isDark
                        ? "bg-gray-700 border-gray-600 text-white"
                        : "bg-white border-gray-200"
                    } focus:border-emerald-500 focus:outline-none`}
                  />
                </div>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={`px-3 py-2 text-xs sm:text-sm rounded-lg border ${
                    isDark
                      ? "bg-gray-700 border-gray-600 text-white"
                      : "bg-white border-gray-200"
                  } focus:border-emerald-500 focus:outline-none`}
                >
                  <option value="recent">Recently Added</option>
                  <option value="name">Name</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="wearCount">Most Worn</option>
                </select>

                {/* Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`px-3 py-2 rounded-lg border flex items-center gap-2 ${
                    showFilters
                      ? "bg-emerald-500 text-white border-emerald-500"
                      : isDark
                        ? "bg-gray-700 border-gray-600"
                        : "bg-white border-gray-200"
                  }`}
                >
                  <Filter size={14} />
                  <span className="text-xs">Filters</span>
                </button>

                {/* View Toggle */}
                <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded ${viewMode === "grid" ? "bg-white dark:bg-gray-600 shadow" : ""}`}
                  >
                    <Grid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded ${viewMode === "list" ? "bg-white dark:bg-gray-600 shadow" : ""}`}
                  >
                    <List size={16} />
                  </button>
                </div>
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
                    <FilterBar
                      filters={filterConfig}
                      activeFilters={filters}
                      onFilterChange={(key, value) =>
                        setFilters((prev) => ({ ...prev, [key]: value }))
                      }
                      className="mt-4"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Categories */}
              <div className="flex overflow-x-auto gap-1 mt-3 pb-1 scrollbar-hide">
                {WARDROBE_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
                      selectedCategory === category.id
                        ? "bg-emerald-500 text-white"
                        : isDark
                          ? "bg-gray-700 hover:bg-gray-600"
                          : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    <category.icon size={12} />
                    {category.name}
                    <span className="text-[10px] ml-1 opacity-70">
                      ({category.count})
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Items Grid/List */}
            {loading || contextLoading ? (
              <LoadingSkeleton type="grid" count={8} columns={4} />
            ) : filteredItems.length === 0 ? (
              <EmptyState
                title="No items found"
                description="Try adjusting your filters or add new items to your wardrobe"
                illustration="search"
                actionLabel="Add Items"
                onAction={() => setShowUploadModal(true)}
                className="py-12"
              />
            ) : (
              <WardrobeGrid
                items={filteredItems}
                viewMode={viewMode}
                onItemClick={(item) => setShowItemDetails(item)}
                onFavorite={handleToggleFavorite}
                onWear={handleIncrementWear}
                onDelete={removeItem}
                columns={
                  viewMode === "grid"
                    ? { default: 2, sm: 3, lg: 4, xl: 5 }
                    : { default: 1 }
                }
              />
            )}
          </motion.div>
        )}

        {/* Outfits View */}
        {viewMode2 === "outfits" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Generate Outfits Button */}
            <div className="text-center mb-6">
              <button
                onClick={generateOutfits}
                disabled={loading || isGenerating || wardrobeItems.length < 3}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2 mx-auto"
              >
                {loading || isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>AI is creating outfits...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Generate Outfits from My Wardrobe</span>
                  </>
                )}
              </button>
              {wardrobeItems.length < 3 && (
                <p className="text-xs text-gray-500 mt-2">
                  Add at least 3 items to generate outfits
                </p>
              )}
            </div>

            {/* Outfits Grid */}
            {generatedOutfits.length > 0 && (
              <OutfitGrid
                outfits={generatedOutfits}
                renderCard={(outfit) => (
                  <OutfitCard
                    key={outfit.id}
                    outfit={outfit}
                    onSave={() => saveOutfit(outfit)}
                    onShare={() => shareOutfit(outfit)}
                    onLike={() => {}}
                    onClick={() => {}}
                    showMatchScore={false}
                  />
                )}
                columns={{ default: 1, md: 2 }}
              />
            )}

            {generatedOutfits.length === 0 && !loading && !isGenerating && (
              <EmptyState
                title="No Outfits Generated"
                description="Click the button above to let AI create outfits from your wardrobe"
                illustration="sparkles"
              />
            )}
          </motion.div>
        )}

        {/* Analytics View */}
        {viewMode2 === "stats" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            <WardrobeAnalyzer
              stats={wardrobeStats}
              categories={WARDROBE_CATEGORIES}
              className={isDark ? "bg-gray-800" : "bg-white"}
            />

            <StyleGapAnalyzer
              gaps={styleGaps}
              onRefresh={analyzeStyleGaps}
              className={isDark ? "bg-gray-800" : "bg-white"}
            />

            {/* Most Worn Items */}
            <div
              className={`p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h3 className="text-sm font-semibold mb-4">Most Worn Items</h3>
              <div className="space-y-2">
                {wardrobeItems
                  .sort((a, b) => b.wearCount - a.wearCount)
                  .slice(0, 5)
                  .map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded bg-cover bg-center"
                        style={{ backgroundImage: `url(${item.image})` }}
                      />
                      <div className="flex-1">
                        <p className="text-xs font-medium">{item.name}</p>
                        <p className="text-[10px] text-gray-500">
                          Worn {item.wearCount} times
                        </p>
                      </div>
                      <div className="text-xs font-bold text-emerald-500">
                        {(
                          (item.wearCount / wardrobeStats.totalItems) *
                          100
                        ).toFixed(1)}
                        %
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <Modal
            isOpen={showUploadModal}
            onClose={() => setShowUploadModal(false)}
          >
            <WardrobeUploader
              onUpload={handleFileUpload}
              uploading={uploading}
              progress={uploadProgress}
              fileInputRef={fileInputRef}
              uploadAreaRef={uploadAreaRef}
            />
          </Modal>
        )}
      </AnimatePresence>

      {/* Item Details Modal */}
      <AnimatePresence>
        {showItemDetails && (
          <Modal
            isOpen={showItemDetails}
            onClose={() => setShowItemDetails(null)}
          >
            <div className="p-4">
              <img
                src={showItemDetails.image}
                alt={showItemDetails.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

              <h3 className="text-lg font-bold mb-1">{showItemDetails.name}</h3>
              <p className="text-sm text-gray-500 mb-3">
                {showItemDetails.brand}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div
                  className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="text-sm font-bold">₹{showItemDetails.price}</p>
                </div>
                <div
                  className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <p className="text-xs text-gray-500">Worn</p>
                  <p className="text-sm font-bold">
                    {showItemDetails.wearCount} times
                  </p>
                </div>
                <div
                  className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <p className="text-xs text-gray-500">Last Worn</p>
                  <p className="text-sm font-bold">
                    {showItemDetails.lastWorn || "Never"}
                  </p>
                </div>
                <div
                  className={`p-2 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <p className="text-xs text-gray-500">Cost per Wear</p>
                  <p className="text-sm font-bold">
                    ₹
                    {showItemDetails.wearCount > 0
                      ? (
                          showItemDetails.price / showItemDetails.wearCount
                        ).toFixed(0)
                      : showItemDetails.price}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-4">
                <p className="text-xs font-medium mb-2">Tags</p>
                <div className="flex flex-wrap gap-1">
                  {showItemDetails.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Occasions */}
              <div className="mb-4">
                <p className="text-xs font-medium mb-2">Perfect for</p>
                <div className="flex flex-wrap gap-1">
                  {showItemDetails.occasions.map((occ) => (
                    <span
                      key={occ}
                      className="text-[10px] px-2 py-1 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full capitalize"
                    >
                      {occ}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    handleIncrementWear(showItemDetails.id);
                    setShowItemDetails(null);
                  }}
                  className="flex-1 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-all"
                >
                  Mark as Worn Today
                </button>
                <button
                  onClick={() => setShowItemDetails(null)}
                  className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Close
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

export default AIWardrobe;
