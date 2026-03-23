// // src/pages/ai-stylist/AIMoodBoard.jsx
// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext"; // ← FIXED: Changed from hooks to context
// import {
//   // Core Icons - Only valid Lucide React icons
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
//   Plus,
//   Minus,
//   Grid,
//   Image,
//   Video,
//   Link,
//   Pin,
//   PinOff,
//   Copy,
//   Edit,
//   Trash2,
//   MoreHorizontal,
//   MoreVertical,
//   Move,
//   MoveHorizontal,
//   MoveVertical,
//   Maximize2,
//   Minimize2,
//   LayoutGrid,
//   Columns,
//   Rows,
//   Square,
//   Circle,
//   Triangle,
//   Bookmark,
//   BookmarkPlus,
//   BookmarkMinus,
//   BookmarkCheck,
//   Folder,
//   FolderPlus,
//   FolderOpen,
//   FolderTree,
//   File,
//   FilePlus,
//   FileImage,
//   FileVideo,
//   FileText,
//   Archive,
//   ArchiveRestore,
//   ArchiveX,
//   Box,
//   Package,
//   PackageOpen,
//   PackagePlus,
//   PackageSearch,
//   PackageX,
//   Tag,
//   Tags,
//   Feather,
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

// // Mood categories
// const MOOD_CATEGORIES = [
//   {
//     id: "romantic",
//     name: "Romantic",
//     icon: Heart,
//     color: "#ec4899",
//     emoji: "🌹",
//   },
//   {
//     id: "confident",
//     name: "Confident",
//     icon: Zap,
//     color: "#ef4444",
//     emoji: "🦁",
//   },
//   {
//     id: "relaxed",
//     name: "Relaxed",
//     icon: Coffee,
//     color: "#10b981",
//     emoji: "😌",
//   },
//   {
//     id: "energetic",
//     name: "Energetic",
//     icon: Flame,
//     color: "#f97316",
//     emoji: "⚡",
//   },
//   {
//     id: "professional",
//     name: "Professional",
//     icon: Briefcase,
//     color: "#3b82f6",
//     emoji: "👔",
//   },
//   {
//     id: "creative",
//     name: "Creative",
//     icon: Palette,
//     color: "#8b5cf6",
//     emoji: "🎨",
//   },
//   {
//     id: "mysterious",
//     name: "Mysterious",
//     icon: Moon,
//     color: "#6366f1",
//     emoji: "🌙",
//   },
//   {
//     id: "playful",
//     name: "Playful",
//     icon: PartyPopper,
//     color: "#f43f5e",
//     emoji: "🎭",
//   },
//   {
//     id: "bohemian",
//     name: "Bohemian",
//     icon: Feather,
//     color: "#f97316",
//     emoji: "🌺",
//   },
//   {
//     id: "minimalist",
//     name: "Minimalist",
//     icon: Minus,
//     color: "#64748b",
//     emoji: "⚪",
//   },
//   {
//     id: "vintage",
//     name: "Vintage",
//     icon: Clock,
//     color: "#b45309",
//     emoji: "📻",
//   },
//   {
//     id: "futuristic",
//     name: "Futuristic",
//     icon: Zap,
//     color: "#a855f7",
//     emoji: "🤖",
//   },
// ];

// // Sample images for mood board (would come from API/unsplash)
// const SAMPLE_IMAGES = [
//   {
//     id: 1,
//     url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//     title: "Floral Dress",
//     category: "dress",
//     tags: ["romantic", "summer", "floral"],
//   },
//   {
//     id: 2,
//     url: "https://images.unsplash.com/photo-1539009138480-01154f9b9b7d?w=500",
//     title: "Elegant Suit",
//     category: "formal",
//     tags: ["professional", "formal", "business"],
//   },
//   {
//     id: 3,
//     url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500",
//     title: "Casual Outfit",
//     category: "casual",
//     tags: ["relaxed", "casual", "everyday"],
//   },
//   {
//     id: 4,
//     url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//     title: "Traditional Wear",
//     category: "ethnic",
//     tags: ["traditional", "festival", "ethnic"],
//   },
//   {
//     id: 5,
//     url: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     title: "Classic Shirt",
//     category: "shirt",
//     tags: ["formal", "classic", "minimalist"],
//   },
//   {
//     id: 6,
//     url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
//     title: "Denim Jeans",
//     category: "jeans",
//     tags: ["casual", "denim", "everyday"],
//   },
//   {
//     id: 7,
//     url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//     title: "Stylish Shoes",
//     category: "footwear",
//     tags: ["shoes", "casual", "sneakers"],
//   },
//   {
//     id: 8,
//     url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
//     title: "Elegant Watch",
//     category: "accessories",
//     tags: ["watch", "luxury", "accessories"],
//   },
//   {
//     id: 9,
//     url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//     title: "Gold Jewelry",
//     category: "jewelry",
//     tags: ["jewelry", "luxury", "traditional"],
//   },
//   {
//     id: 10,
//     url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
//     title: "Handbag",
//     category: "accessories",
//     tags: ["bag", "accessories", "fashion"],
//   },
//   {
//     id: 11,
//     url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
//     title: "Leather Jacket",
//     category: "outerwear",
//     tags: ["jacket", "leather", "edgy"],
//   },
//   {
//     id: 12,
//     url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//     title: "Summer Dress",
//     category: "dress",
//     tags: ["summer", "dress", "floral"],
//   },
// ];

// // Sample color palettes
// const COLOR_PALETTES = [
//   {
//     id: "sunset",
//     name: "Sunset",
//     colors: ["#FF6B6B", "#FF8E53", "#FFD93D", "#6BCB77", "#4D96FF"],
//     emoji: "🌅",
//   },
//   {
//     id: "ocean",
//     name: "Ocean",
//     colors: ["#064663", "#0F4C5C", "#1B7F8C", "#4A9B9B", "#7AC7C7"],
//     emoji: "🌊",
//   },
//   {
//     id: "forest",
//     name: "Forest",
//     colors: ["#1B512D", "#2D6A4F", "#40916C", "#52B788", "#74C69D"],
//     emoji: "🌲",
//   },
//   {
//     id: "lavender",
//     name: "Lavender",
//     colors: ["#7B2CBF", "#9D4EDD", "#C77DFF", "#E0AAFF", "#F3D9FF"],
//     emoji: "🌸",
//   },
//   {
//     id: "earthy",
//     name: "Earthy",
//     colors: ["#5E3A2B", "#7B5E3B", "#A67B5B", "#C4A27A", "#E3C9A9"],
//     emoji: "🌱",
//   },
//   {
//     id: "pastel",
//     name: "Pastel",
//     colors: ["#FFB3BA", "#FFDFBA", "#FFFFBA", "#BAFFC9", "#BAE1FF"],
//     emoji: "🎨",
//   },
// ];

// const AIMoodBoard = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // Refs
//   const fileInputRef = useRef(null);
//   const boardRef = useRef(null);

//   // State
//   const [boards, setBoards] = useState([]);
//   const [currentBoard, setCurrentBoard] = useState(null);
//   const [boardItems, setBoardItems] = useState([]);
//   const [availableImages, setAvailableImages] = useState(SAMPLE_IMAGES);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedMood, setSelectedMood] = useState("all");
//   const [viewMode, setViewMode] = useState("grid");
//   const [showCreateBoard, setShowCreateBoard] = useState(false);
//   const [showColorPalette, setShowColorPalette] = useState(false);
//   const [selectedPalette, setSelectedPalette] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [boardTitle, setBoardTitle] = useState("");
//   const [boardDescription, setBoardDescription] = useState("");
//   const [boardMood, setBoardMood] = useState("");
//   const [aiSuggestions, setAiSuggestions] = useState([]);

//   // Filter images based on search and mood
//   const filteredImages = availableImages.filter((img) => {
//     const matchesSearch =
//       img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       img.tags.some((tag) =>
//         tag.toLowerCase().includes(searchQuery.toLowerCase()),
//       );
//     const matchesMood =
//       selectedMood === "all" || img.tags.includes(selectedMood);
//     return matchesSearch && matchesMood;
//   });

//   // Create new board
//   const createBoard = () => {
//     if (!boardTitle) {
//       setError("Please enter a board name");
//       return;
//     }

//     const newBoard = {
//       id: Date.now(),
//       title: boardTitle,
//       description: boardDescription,
//       mood: boardMood,
//       items: [],
//       createdAt: new Date().toISOString(),
//       colorPalette: selectedPalette,
//     };

//     setBoards([...boards, newBoard]);
//     setCurrentBoard(newBoard);
//     setBoardItems([]);
//     setShowCreateBoard(false);
//     setBoardTitle("");
//     setBoardDescription("");
//     setBoardMood("");
//     setSelectedPalette(null);
//     setSuccess("✅ Mood board created!");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Add image to board
//   const addToBoard = (image) => {
//     if (!currentBoard) {
//       setError("Please create or select a board first");
//       return;
//     }

//     const newItem = {
//       ...image,
//       boardId: currentBoard.id,
//       addedAt: new Date().toISOString(),
//       position: boardItems.length,
//     };

//     setBoardItems([...boardItems, newItem]);

//     setBoards((prev) =>
//       prev.map((board) =>
//         board.id === currentBoard.id
//           ? { ...board, items: [...board.items, newItem] }
//           : board,
//       ),
//     );

//     setSuccess("✅ Image added to board!");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Remove item from board
//   const removeFromBoard = (itemId) => {
//     setBoardItems((prev) => prev.filter((item) => item.id !== itemId));
//     setSuccess("✅ Item removed from board");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Handle file upload
//   const handleFileUpload = (e) => {
//     const files = Array.from(e.target.files);

//     files.forEach((file) => {
//       const reader = new FileReader();
//       reader.onload = (event) => {
//         const newImage = {
//           id: Date.now() + Math.random(),
//           url: event.target.result,
//           title: file.name,
//           category: "uploaded",
//           tags: ["custom"],
//           uploaded: true,
//         };
//         setAvailableImages((prev) => [newImage, ...prev]);
//       };
//       reader.readAsDataURL(file);
//     });

//     setSuccess(`✅ ${files.length} image(s) uploaded!`);
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Get AI suggestions based on board
//   const getAISuggestions = useCallback(() => {
//     if (boardItems.length === 0) return;

//     setLoading(true);

//     setTimeout(() => {
//       const suggestions = [
//         {
//           type: "color",
//           suggestion: "Based on your board, you might like earthy tones",
//           palette: COLOR_PALETTES[4],
//         },
//         {
//           type: "style",
//           suggestion: "Your board shows a preference for minimalist styles",
//           items: ["White Linen Shirt", "Black Trousers", "Minimalist Watch"],
//         },
//         {
//           type: "occasion",
//           suggestion: "These items would work well for casual occasions",
//         },
//       ];

//       setAiSuggestions(suggestions);
//       setLoading(false);
//     }, 2000);
//   }, [boardItems]);

//   useEffect(() => {
//     getAISuggestions();
//   }, [boardItems, getAISuggestions]);

//   // Export board as image
//   const exportBoard = () => {
//     setSuccess("✅ Board exported as image!");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Share board
//   const shareBoard = () => {
//     if (navigator.share) {
//       navigator.share({
//         title: currentBoard?.title || "My Style Mood Board",
//         text: "Check out my fashion mood board on StyleSphere!",
//         url: window.location.href,
//       });
//     } else {
//       navigator.clipboard.writeText(window.location.href);
//       setSuccess("🔗 Link copied to clipboard!");
//       setTimeout(() => setSuccess(""), 2000);
//     }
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
//           className="text-center mb-6 sm:mb-8"
//         >
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3">
//             <Palette size={14} />
//             <span>MOOD BOARD</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
//             <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
//               Create Your Style Vision
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Collect images, colors, and ideas. Let AI analyze your style and
//             suggest outfits.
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

//         {/* Main Toolbar */}
//         <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
//           <div className="flex items-center gap-2">
//             <select
//               value={currentBoard?.id || ""}
//               onChange={(e) => {
//                 const board = boards.find(
//                   (b) => b.id === parseInt(e.target.value),
//                 );
//                 setCurrentBoard(board);
//                 setBoardItems(board?.items || []);
//               }}
//               className={`px-3 py-1.5 text-xs rounded-lg border ${
//                 isDark
//                   ? "bg-gray-700 border-gray-600 text-white"
//                   : "bg-white border-gray-200"
//               } focus:border-pink-500 focus:outline-none`}
//             >
//               <option value="">Select a board</option>
//               {boards.map((board) => (
//                 <option key={board.id} value={board.id}>
//                   {board.title}
//                 </option>
//               ))}
//             </select>

//             <button
//               onClick={() => setShowCreateBoard(true)}
//               className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-xs font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
//             >
//               <Plus size={14} />
//               New Board
//             </button>
//           </div>

//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => setShowColorPalette(!showColorPalette)}
//               className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//               title="Color Palette"
//             >
//               <Palette size={16} />
//             </button>

//             <button
//               onClick={exportBoard}
//               disabled={!currentBoard}
//               className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
//               title="Export Board"
//             >
//               <Download size={16} />
//             </button>

//             <button
//               onClick={shareBoard}
//               disabled={!currentBoard}
//               className="p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
//               title="Share Board"
//             >
//               <Share2 size={16} />
//             </button>

//             <div className="flex items-center gap-1 ml-2 border-l border-gray-200 dark:border-gray-700 pl-2">
//               <button
//                 onClick={() => setViewMode("grid")}
//                 className={`p-1.5 rounded-lg transition-all ${
//                   viewMode === "grid"
//                     ? "bg-pink-500 text-white"
//                     : "hover:bg-gray-100 dark:hover:bg-gray-700"
//                 }`}
//               >
//                 <Grid size={16} />
//               </button>
//               <button
//                 onClick={() => setViewMode("board")}
//                 className={`p-1.5 rounded-lg transition-all ${
//                   viewMode === "board"
//                     ? "bg-pink-500 text-white"
//                     : "hover:bg-gray-100 dark:hover:bg-gray-700"
//                 }`}
//               >
//                 <LayoutGrid size={16} />
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Color Palette Panel */}
//         <AnimatePresence>
//           {showColorPalette && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               className="overflow-hidden mb-6"
//             >
//               <div
//                 className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 <h3 className="text-sm font-semibold mb-3">Color Palettes</h3>
//                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
//                   {COLOR_PALETTES.map((palette) => (
//                     <button
//                       key={palette.id}
//                       onClick={() => setSelectedPalette(palette)}
//                       className={`p-2 rounded-lg border-2 transition-all ${
//                         selectedPalette?.id === palette.id
//                           ? "border-pink-500"
//                           : "border-transparent hover:border-gray-300"
//                       }`}
//                     >
//                       <div className="flex items-center gap-2 mb-1">
//                         <span className="text-lg">{palette.emoji}</span>
//                         <span className="text-xs">{palette.name}</span>
//                       </div>
//                       <div className="flex gap-1">
//                         {palette.colors.map((color, idx) => (
//                           <div
//                             key={idx}
//                             className="flex-1 h-4 rounded"
//                             style={{ backgroundColor: color }}
//                           />
//                         ))}
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Main Content */}
//         <div className="grid lg:grid-cols-3 gap-6">
//           {/* Left Panel - Image Library */}
//           <div className="lg:col-span-1">
//             <div
//               className={`p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg sticky top-20`}
//             >
//               <h2 className="text-sm font-semibold mb-3">Image Library</h2>

//               <div className="space-y-2 mb-4">
//                 <div className="relative">
//                   <Search
//                     size={14}
//                     className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                   />
//                   <input
//                     type="text"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     placeholder="Search images..."
//                     className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-pink-500 focus:outline-none`}
//                   />
//                 </div>

//                 <div className="flex overflow-x-auto gap-1 pb-1">
//                   <button
//                     onClick={() => setSelectedMood("all")}
//                     className={`px-2 py-1 rounded-full text-[10px] whitespace-nowrap transition-all ${
//                       selectedMood === "all"
//                         ? "bg-pink-500 text-white"
//                         : isDark
//                           ? "bg-gray-700 hover:bg-gray-600"
//                           : "bg-gray-100 hover:bg-gray-200"
//                     }`}
//                   >
//                     All
//                   </button>
//                   {MOOD_CATEGORIES.slice(0, 8).map((mood) => (
//                     <button
//                       key={mood.id}
//                       onClick={() => setSelectedMood(mood.id)}
//                       className={`px-2 py-1 rounded-full text-[10px] whitespace-nowrap flex items-center gap-1 transition-all ${
//                         selectedMood === mood.id
//                           ? "bg-pink-500 text-white"
//                           : isDark
//                             ? "bg-gray-700 hover:bg-gray-600"
//                             : "bg-gray-100 hover:bg-gray-200"
//                       }`}
//                     >
//                       <span>{mood.emoji}</span>
//                       {mood.name}
//                     </button>
//                   ))}
//                 </div>

//                 <button
//                   onClick={() => fileInputRef.current?.click()}
//                   className="w-full py-2 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-xs hover:border-pink-500 hover:bg-pink-500/5 transition-all flex items-center justify-center gap-2"
//                 >
//                   <Upload size={14} />
//                   Upload Images
//                 </button>
//                 <input
//                   ref={fileInputRef}
//                   type="file"
//                   multiple
//                   accept="image/*"
//                   onChange={handleFileUpload}
//                   className="hidden"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-2 max-h-[600px] overflow-y-auto pr-1">
//                 {filteredImages.map((image) => (
//                   <motion.div
//                     key={image.id}
//                     layout
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="relative group cursor-pointer"
//                     onClick={() => addToBoard(image)}
//                   >
//                     <img
//                       src={image.url}
//                       alt={image.title}
//                       className="w-full h-24 object-cover rounded-lg"
//                     />
//                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
//                       <Plus size={20} className="text-white" />
//                     </div>
//                     {image.uploaded && (
//                       <span className="absolute top-1 left-1 text-[8px] px-1 py-0.5 bg-blue-500 text-white rounded">
//                         New
//                       </span>
//                     )}
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Right Panel - Mood Board */}
//           <div className="lg:col-span-2">
//             {currentBoard ? (
//               <>
//                 <div
//                   className={`p-4 rounded-lg mb-4 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//                 >
//                   <div className="flex items-start justify-between">
//                     <div>
//                       <h2 className="text-lg font-semibold">
//                         {currentBoard.title}
//                       </h2>
//                       {currentBoard.description && (
//                         <p className="text-xs text-gray-500 mt-1">
//                           {currentBoard.description}
//                         </p>
//                       )}
//                       <p className="text-[10px] text-gray-500 mt-2">
//                         {boardItems.length} items • Created{" "}
//                         {new Date(currentBoard.createdAt).toLocaleDateString()}
//                       </p>
//                     </div>

//                     {selectedPalette && (
//                       <div className="flex gap-1">
//                         {selectedPalette.colors.map((color, idx) => (
//                           <div
//                             key={idx}
//                             className="w-4 h-4 rounded-full"
//                             style={{ backgroundColor: color }}
//                             title={selectedPalette.name}
//                           />
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div
//                   ref={boardRef}
//                   className={`min-h-[500px] p-4 rounded-lg ${
//                     isDark ? "bg-gray-800" : "bg-white"
//                   } shadow-lg transition-all`}
//                 >
//                   {boardItems.length === 0 ? (
//                     <div className="h-[500px] flex flex-col items-center justify-center text-center">
//                       <Palette size={48} className="text-gray-400 mb-3" />
//                       <p className="text-sm text-gray-500 mb-2">
//                         Your board is empty
//                       </p>
//                       <p className="text-xs text-gray-400">
//                         Click on images from the library to add them here
//                       </p>
//                     </div>
//                   ) : (
//                     <div className="grid grid-cols-2 gap-2">
//                       {boardItems.map((item) => (
//                         <div key={item.id} className="relative group">
//                           <img
//                             src={item.url}
//                             alt={item.title}
//                             className="w-full rounded-lg"
//                           />
//                           <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
//                             <button
//                               onClick={(e) => {
//                                 e.stopPropagation();
//                                 removeFromBoard(item.id);
//                               }}
//                               className="p-1 bg-red-500 text-white rounded hover:bg-red-600"
//                             >
//                               <Trash2 size={14} />
//                             </button>
//                           </div>
//                           <span className="absolute top-2 left-2 text-[8px] px-1 py-0.5 bg-black/50 text-white rounded">
//                             {item.tags[0]}
//                           </span>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {aiSuggestions.length > 0 && (
//                   <div
//                     className={`mt-4 p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//                   >
//                     <h3 className="text-sm font-semibold mb-3 flex items-center gap-1">
//                       <Sparkles size={14} className="text-pink-500" />
//                       AI Style Insights
//                     </h3>
//                     <div className="space-y-2">
//                       {aiSuggestions.map((suggestion, idx) => (
//                         <div
//                           key={idx}
//                           className="text-xs flex items-start gap-2"
//                         >
//                           <Sparkles
//                             size={10}
//                             className="text-pink-500 flex-shrink-0 mt-0.5"
//                           />
//                           <span className="text-gray-600 dark:text-gray-400">
//                             {suggestion.suggestion}
//                           </span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </>
//             ) : (
//               <div
//                 className={`h-[600px] flex flex-col items-center justify-center rounded-lg ${
//                   isDark ? "bg-gray-800" : "bg-white"
//                 } shadow-lg`}
//               >
//                 <Palette size={64} className="text-gray-400 mb-4" />
//                 <h3 className="text-lg font-semibold mb-2">
//                   No Board Selected
//                 </h3>
//                 <p className="text-sm text-gray-500 mb-4">
//                   Create a new board to get started
//                 </p>
//                 <button
//                   onClick={() => setShowCreateBoard(true)}
//                   className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-sm font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
//                 >
//                   Create New Board
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="h-8 sm:h-12" />
//       </main>

//       {/* Create Board Modal */}
//       <AnimatePresence>
//         {showCreateBoard && (
//           <Modal
//             isOpen={showCreateBoard}
//             onClose={() => setShowCreateBoard(false)}
//           >
//             <h2 className="text-lg font-bold mb-4">Create New Mood Board</h2>

//             <div className="space-y-4">
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Board Name *
//                 </label>
//                 <input
//                   type="text"
//                   value={boardTitle}
//                   onChange={(e) => setBoardTitle(e.target.value)}
//                   placeholder="e.g., Summer Vibes, Wedding Inspiration"
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-pink-500 focus:outline-none`}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Description (Optional)
//                 </label>
//                 <textarea
//                   value={boardDescription}
//                   onChange={(e) => setBoardDescription(e.target.value)}
//                   rows={2}
//                   placeholder="What's this board for?"
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-pink-500 focus:outline-none`}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Mood / Theme
//                 </label>
//                 <select
//                   value={boardMood}
//                   onChange={(e) => setBoardMood(e.target.value)}
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-pink-500 focus:outline-none`}
//                 >
//                   <option value="">Select a mood</option>
//                   {MOOD_CATEGORIES.map((mood) => (
//                     <option key={mood.id} value={mood.id}>
//                       {mood.emoji} {mood.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div className="flex gap-2 pt-2">
//                 <button
//                   onClick={createBoard}
//                   className="flex-1 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-sm font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
//                 >
//                   Create Board
//                 </button>
//                 <button
//                   onClick={() => setShowCreateBoard(false)}
//                   className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Cancel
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

// export default AIMoodBoard;

// src/pages/ai-stylist/AIMoodBoard.jsx
import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// Icons
import {
  Sparkles,
  Heart,
  Palette,
  Layers,
  CheckCircle,
  AlertCircle,
  X,
  Upload,
  Download,
  Share2,
  Search,
  Plus,
  Minus,
  Grid,
  Trash2,
  LayoutGrid,
  Bookmark,
  FolderPlus,
  Tag,
  Camera,
  RefreshCw,
  Filter,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  MoreHorizontal,
  Move,
  Sun,
  Moon,
  Zap,
  Coffee,
  Briefcase,
  PartyPopper,
  Flower2,
  Clock,
  Star,
  TrendingUp,
  Award,
  Crown,
  Users,
  Gift,
  ShoppingBag,
} from "lucide-react";

// Common Components
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import SectionHeader from "./components/common/SectionHeader";
import LoadingSkeleton from "./components/common/LoadingSkeleton";
import EmptyState from "./components/common/EmptyState";
import ErrorFallback from "./components/common/ErrorFallback";
import Modal from "../../components/common/Modal";
import Tooltip from "./components/common/Tooltip";

// Core Components
import MoodSelector from "./components/core/MoodSelector";

// Outfit Components
import OutfitCarousel from "./components/outfit/OutfitCarousel";

// AI Components
import AIThinkingAnimation from "./components/ai/AIThinkingAnimation";
import AISuggestions from "./components/ai/AISuggestions";

// Hooks
import useOutfitSharing from "./hooks/useOutfitSharing";

// Context
import { useWardrobe } from "./context/WardrobeContext";

// Animation variants
const animations = {
  fadeIn: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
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
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  },
};

// Sample images for mood board
const SAMPLE_IMAGES = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
    title: "Floral Dress",
    category: "dress",
    tags: ["romantic", "summer", "floral"],
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1539009138480-01154f9b9b7d?w=500",
    title: "Elegant Suit",
    category: "formal",
    tags: ["professional", "formal", "business"],
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500",
    title: "Casual Outfit",
    category: "casual",
    tags: ["relaxed", "casual", "everyday"],
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
    title: "Traditional Wear",
    category: "ethnic",
    tags: ["traditional", "festival", "ethnic"],
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    title: "Classic Shirt",
    category: "shirt",
    tags: ["formal", "classic", "minimalist"],
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
    title: "Denim Jeans",
    category: "jeans",
    tags: ["casual", "denim", "everyday"],
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
    title: "Stylish Shoes",
    category: "footwear",
    tags: ["shoes", "casual", "sneakers"],
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
    title: "Elegant Watch",
    category: "accessories",
    tags: ["watch", "luxury", "accessories"],
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
    title: "Gold Jewelry",
    category: "jewelry",
    tags: ["jewelry", "luxury", "traditional"],
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    title: "Handbag",
    category: "accessories",
    tags: ["bag", "accessories", "fashion"],
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    title: "Leather Jacket",
    category: "outerwear",
    tags: ["jacket", "leather", "edgy"],
  },
];

// Color palettes
const COLOR_PALETTES = [
  {
    id: "sunset",
    name: "Sunset",
    colors: ["#FF6B6B", "#FF8E53", "#FFD93D", "#6BCB77", "#4D96FF"],
    emoji: "🌅",
  },
  {
    id: "ocean",
    name: "Ocean",
    colors: ["#064663", "#0F4C5C", "#1B7F8C", "#4A9B9B", "#7AC7C7"],
    emoji: "🌊",
  },
  {
    id: "forest",
    name: "Forest",
    colors: ["#1B512D", "#2D6A4F", "#40916C", "#52B788", "#74C69D"],
    emoji: "🌲",
  },
  {
    id: "lavender",
    name: "Lavender",
    colors: ["#7B2CBF", "#9D4EDD", "#C77DFF", "#E0AAFF", "#F3D9FF"],
    emoji: "🌸",
  },
  {
    id: "earthy",
    name: "Earthy",
    colors: ["#5E3A2B", "#7B5E3B", "#A67B5B", "#C4A27A", "#E3C9A9"],
    emoji: "🌱",
  },
  {
    id: "pastel",
    name: "Pastel",
    colors: ["#FFB3BA", "#FFDFBA", "#FFFFBA", "#BAFFC9", "#BAE1FF"],
    emoji: "🎨",
  },
];

const AIMoodBoard = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // Refs
  const fileInputRef = useRef(null);
  const boardRef = useRef(null);

  // Context
  const wardrobeContext = useWardrobe() || {};
  const {
    savedItems = [],
    addToSaved = () => {},
    removeFromSaved = () => {},
  } = wardrobeContext;

  // Hooks
  const outfitSharing = useOutfitSharing() || {};
  const { shareOutfit = () => {}, downloadImage = () => {} } = outfitSharing;

  // State
  const [boards, setBoards] = useState([]);
  const [currentBoard, setCurrentBoard] = useState(null);
  const [boardItems, setBoardItems] = useState([]);
  const [availableImages, setAvailableImages] = useState(SAMPLE_IMAGES);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMood, setSelectedMood] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [showCreateBoard, setShowCreateBoard] = useState(false);
  const [showColorPalette, setShowColorPalette] = useState(false);
  const [selectedPalette, setSelectedPalette] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [boardTitle, setBoardTitle] = useState("");
  const [boardDescription, setBoardDescription] = useState("");
  const [boardMood, setBoardMood] = useState("");
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0,
  );

  // Handle resize for responsive breakpoints
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Responsive breakpoints
  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  // Filter images based on search and mood
  const filteredImages = availableImages.filter((img) => {
    const matchesSearch =
      img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      img.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    const matchesMood = !selectedMood || img.tags.includes(selectedMood);
    return matchesSearch && matchesMood;
  });

  // Create new board
  const createBoard = (e) => {
    e?.preventDefault();
    if (!boardTitle) {
      setError("Please enter a board name");
      setTimeout(() => setError(""), 3000);
      return;
    }

    const newBoard = {
      id: Date.now(),
      title: boardTitle,
      description: boardDescription,
      mood: boardMood,
      items: [],
      createdAt: new Date().toISOString(),
      colorPalette: selectedPalette,
    };

    setBoards((prev) => [...prev, newBoard]);
    setCurrentBoard(newBoard);
    setBoardItems([]);
    setShowCreateBoard(false);
    setBoardTitle("");
    setBoardDescription("");
    setBoardMood("");
    setSelectedPalette(null);
    setSuccess("✅ Mood board created!");
    setTimeout(() => setSuccess(""), 3000);
  };

  // Add image to board
  const addToBoard = (image, e) => {
    e?.stopPropagation();
    if (!currentBoard) {
      setError("Please create or select a board first");
      setTimeout(() => setError(""), 3000);
      return;
    }

    if (boardItems.some((item) => item.id === image.id)) {
      setError("Image already in board");
      setTimeout(() => setError(""), 2000);
      return;
    }

    const newItem = {
      ...image,
      boardId: currentBoard.id,
      addedAt: new Date().toISOString(),
      position: boardItems.length,
    };

    setBoardItems((prev) => [...prev, newItem]);
    setBoards((prev) =>
      prev.map((board) =>
        board.id === currentBoard.id
          ? { ...board, items: [...board.items, newItem] }
          : board,
      ),
    );

    setSuccess("✅ Image added to board!");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Remove item from board
  const removeFromBoard = (itemId, e) => {
    e?.stopPropagation();
    setBoardItems((prev) => prev.filter((item) => item.id !== itemId));
    setSuccess("✅ Item removed from board");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Handle file upload with loading state
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setLoading(true);
    let loadedCount = 0;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newImage = {
          id: Date.now() + Math.random(),
          url: event.target.result,
          title: file.name,
          category: "uploaded",
          tags: ["custom"],
          uploaded: true,
        };
        setAvailableImages((prev) => [newImage, ...prev]);
        loadedCount++;
        if (loadedCount === files.length) {
          setLoading(false);
          setSuccess(`✅ ${files.length} image(s) uploaded!`);
          setTimeout(() => setSuccess(""), 3000);
        }
      };
      reader.onerror = () => {
        setLoading(false);
        setError("Failed to load image");
        setTimeout(() => setError(""), 3000);
      };
      reader.readAsDataURL(file);
    });
  };

  // Get AI suggestions based on board
  const getAISuggestions = useCallback(() => {
    if (boardItems.length === 0) return;

    setLoading(true);
    setShowAIAnalysis(true);

    setTimeout(() => {
      const suggestions = [
        "Based on your board, you might like earthy tones",
        "Your board shows a preference for minimalist styles",
        "These items would work well for casual occasions",
      ];
      setAiSuggestions(suggestions);
      setLoading(false);
    }, 2000);
  }, [boardItems]);

  useEffect(() => {
    getAISuggestions();
  }, [boardItems, getAISuggestions]);

  // Export board as image
  const exportBoard = () => {
    setSuccess("✅ Board exported as image!");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Share board
  const shareBoard = () => {
    if (currentBoard) {
      shareOutfit({ name: currentBoard.title, type: "board" });
    }
    setSuccess("🔗 Sharing options opened!");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Save board to collection
  const saveBoard = () => {
    if (currentBoard) {
      addToSaved({
        id: currentBoard.id,
        type: "board",
        title: currentBoard.title,
      });
    }
    setSuccess("✅ Board saved to collection!");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Check if board is saved
  const isBoardSaved = () => {
    return savedItems?.some((item) => item?.id === currentBoard?.id) || false;
  };

  return (
    <div
      className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <Navbar />

      <main className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8 max-w-7xl">
        {/* Header Section */}
        <SectionHeader
          title="Create Your Style Vision"
          subtitle="Collect images, colors, and ideas. Let AI analyze your style and suggest outfits."
          variant="featured"
          align="center"
          badge={{
            text: "MOOD BOARD",
            icon: Palette,
          }}
          gradient="from-pink-500 to-rose-500"
          className="mb-4 sm:mb-6"
        />

        {/* Toast Messages - Responsive positioning */}
        <AnimatePresence>
          {success && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-16 sm:top-20 right-2 sm:right-4 z-50 max-w-[calc(100%-1rem)] sm:max-w-sm"
            >
              <div className="bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg shadow-lg p-2 sm:p-3 flex items-center gap-2">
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
              key="error"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-16 sm:top-20 right-2 sm:right-4 z-50 max-w-[calc(100%-1rem)] sm:max-w-sm"
            >
              <ErrorFallback
                error={error}
                resetError={() => setError("")}
                variant="default"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Thinking Animation - Full screen overlay */}
        <AnimatePresence>
          {loading && (
            <AIThinkingAnimation
              messages={[
                "Analyzing your mood board...",
                "Finding style patterns...",
                "Generating recommendations...",
              ]}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            />
          )}
        </AnimatePresence>

        {/* Main Toolbar - Responsive layout */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sm:mb-6">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <select
              value={currentBoard?.id || ""}
              onChange={(e) => {
                const board = boards.find(
                  (b) => b.id === parseInt(e.target.value),
                );
                setCurrentBoard(board);
                setBoardItems(board?.items || []);
              }}
              className={`flex-1 sm:flex-none px-3 py-2 text-xs rounded-lg border ${
                isDark
                  ? "bg-gray-700 border-gray-600 text-white"
                  : "bg-white border-gray-200"
              } focus:border-pink-500 focus:outline-none min-w-[150px]`}
            >
              <option value="">Select a board</option>
              {boards.map((board) => (
                <option key={board.id} value={board.id}>
                  {board.title}
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowCreateBoard(true)}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-xs font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
            >
              <Plus size={14} />
              <span className="hidden sm:inline">New Board</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
            {currentBoard && (
              <Tooltip content={isBoardSaved() ? "Saved" : "Save Board"}>
                <button
                  onClick={saveBoard}
                  className={`p-2 rounded-lg border transition-all ${
                    isBoardSaved()
                      ? "bg-pink-500 text-white border-pink-500"
                      : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Bookmark
                    size={16}
                    className={isBoardSaved() ? "fill-white" : ""}
                  />
                </button>
              </Tooltip>
            )}

            <Tooltip content="Color Palette">
              <button
                onClick={() => setShowColorPalette(!showColorPalette)}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              >
                <Palette size={16} />
              </button>
            </Tooltip>

            <Tooltip content="Export Board">
              <button
                onClick={exportBoard}
                disabled={!currentBoard}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
              >
                <Download size={16} />
              </button>
            </Tooltip>

            <Tooltip content="Share Board">
              <button
                onClick={shareBoard}
                disabled={!currentBoard}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all disabled:opacity-50"
              >
                <Share2 size={16} />
              </button>
            </Tooltip>

            <Tooltip content="AI Analysis">
              <button
                onClick={() => setShowAIAnalysis(!showAIAnalysis)}
                className={`p-2 rounded-lg border transition-all ${
                  showAIAnalysis
                    ? "bg-pink-500 text-white border-pink-500"
                    : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <Sparkles size={16} />
              </button>
            </Tooltip>

            <div className="flex items-center gap-1 ml-2 border-l border-gray-200 dark:border-gray-700 pl-2">
              <Tooltip content="Grid View">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "grid"
                      ? "bg-pink-500 text-white"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <Grid size={16} />
                </button>
              </Tooltip>
              <Tooltip content="Board View">
                <button
                  onClick={() => setViewMode("board")}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === "board"
                      ? "bg-pink-500 text-white"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <LayoutGrid size={16} />
                </button>
              </Tooltip>
            </div>
          </div>
        </div>

        {/* Color Palette Panel - Responsive */}
        <AnimatePresence>
          {showColorPalette && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-4 sm:mb-6"
            >
              <div
                className={`p-3 sm:p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h3 className="text-sm font-semibold mb-3">Color Palettes</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
                  {COLOR_PALETTES.map((palette) => (
                    <button
                      key={palette.id}
                      onClick={() => setSelectedPalette(palette)}
                      className={`p-2 rounded-lg border-2 transition-all ${
                        selectedPalette?.id === palette.id
                          ? "border-pink-500"
                          : "border-transparent hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-1 sm:gap-2 mb-1">
                        <span className="text-base sm:text-lg">
                          {palette.emoji}
                        </span>
                        <span className="text-[10px] sm:text-xs">
                          {palette.name}
                        </span>
                      </div>
                      <div className="flex gap-0.5 sm:gap-1">
                        {palette.colors.map((color, idx) => (
                          <div
                            key={idx}
                            className="flex-1 h-3 sm:h-4 rounded"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Grid - Responsive */}
        <div
          className={`grid ${isMobile ? "grid-cols-1" : "lg:grid-cols-3"} gap-4 sm:gap-6`}
        >
          {/* Left Panel - Image Library */}
          <div className={isMobile ? "" : "lg:col-span-1"}>
            <div
              className={`p-3 sm:p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg ${!isMobile ? "sticky top-20" : ""}`}
            >
              <h2 className="text-sm font-semibold mb-3">Image Library</h2>

              <div className="space-y-2 mb-4">
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search images..."
                    className={`w-full pl-8 pr-3 py-2 text-xs rounded-lg border ${
                      isDark
                        ? "bg-gray-700 border-gray-600 text-white"
                        : "bg-white border-gray-200"
                    } focus:border-pink-500 focus:outline-none`}
                  />
                </div>

                {/* Mood Selector */}
                <MoodSelector
                  selectedMood={selectedMood}
                  onMoodSelect={setSelectedMood}
                />

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-xs hover:border-pink-500 hover:bg-pink-500/5 transition-all flex items-center justify-center gap-2"
                >
                  <Upload size={14} />
                  <span className="hidden sm:inline">Upload Images</span>
                  <span className="sm:hidden">Upload</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              {filteredImages.length === 0 ? (
                <EmptyState
                  title="No images found"
                  description="Try a different search or upload new images"
                  size="sm"
                />
              ) : (
                <div
                  className={`grid ${isMobile ? "grid-cols-3" : "grid-cols-2"} gap-2 max-h-[400px] sm:max-h-[600px] overflow-y-auto pr-1 scrollbar-thin`}
                >
                  {filteredImages.map((image) => (
                    <motion.div
                      key={image.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative group cursor-pointer"
                      onClick={(e) => addToBoard(image, e)}
                    >
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full aspect-square object-cover rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                        <Plus size={20} className="text-white" />
                      </div>
                      {image.uploaded && (
                        <span className="absolute top-1 left-1 text-[8px] px-1 py-0.5 bg-blue-500 text-white rounded">
                          New
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Mood Board */}
          <div className={isMobile ? "" : "lg:col-span-2"}>
            {currentBoard ? (
              <>
                <div
                  className={`p-3 sm:p-4 rounded-lg mb-4 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                    <div className="w-full sm:w-auto">
                      <h2 className="text-base sm:text-lg font-semibold">
                        {currentBoard.title}
                      </h2>
                      {currentBoard.description && (
                        <p className="text-xs text-gray-500 mt-1">
                          {currentBoard.description}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <p className="text-[10px] text-gray-500">
                          {boardItems.length} items
                        </p>
                        {currentBoard.mood && (
                          <span className="text-[8px] px-1.5 py-0.5 bg-pink-100 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 rounded-full">
                            {currentBoard.mood}
                          </span>
                        )}
                      </div>
                    </div>

                    {selectedPalette && (
                      <div className="flex gap-1">
                        {selectedPalette.colors.map((color, idx) => (
                          <Tooltip key={idx} content={selectedPalette.name}>
                            <div
                              className="w-4 h-4 rounded-full cursor-pointer hover:scale-110 transition-transform"
                              style={{ backgroundColor: color }}
                            />
                          </Tooltip>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  ref={boardRef}
                  className={`min-h-[300px] sm:min-h-[500px] p-3 sm:p-4 rounded-lg ${
                    isDark ? "bg-gray-800" : "bg-white"
                  } shadow-lg transition-all`}
                >
                  {boardItems.length === 0 ? (
                    <EmptyState
                      title="Your board is empty"
                      description="Click on images from the library to add them here"
                      icon={Palette}
                      size="sm"
                    />
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {boardItems.map((item) => (
                        <div key={item.id} className="relative group">
                          <img
                            src={item.url}
                            alt={item.title}
                            className="w-full aspect-square object-cover rounded-lg"
                          />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                            <button
                              onClick={(e) => removeFromBoard(item.id, e)}
                              className="p-1.5 bg-red-500 text-white rounded hover:bg-red-600"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <span className="absolute top-1 left-1 text-[8px] px-1 py-0.5 bg-black/50 text-white rounded">
                            {item.tags[0]}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* AI Suggestions Panel */}
                <AnimatePresence>
                  {showAIAnalysis && aiSuggestions.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      className={`mt-4 p-3 sm:p-4 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold flex items-center gap-1">
                          <Sparkles size={14} className="text-pink-500" />
                          AI Style Insights
                        </h3>
                      </div>

                      <AISuggestions
                        suggestions={aiSuggestions}
                        onSuggestionClick={(suggestion) => {
                          setSuccess(`✨ ${suggestion}`);
                          setTimeout(() => setSuccess(""), 2000);
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <EmptyState
                title="No Board Selected"
                description="Create a new board to get started"
                icon={Palette}
                actionLabel="Create New Board"
                onAction={() => setShowCreateBoard(true)}
                className={`h-[300px] sm:h-[600px] ${isMobile ? "p-8" : ""}`}
              />
            )}
          </div>
        </div>

        {/* Outfit Carousel - Responsive */}
        {currentBoard && boardItems.length > 0 && (
          <div className="mt-6 sm:mt-8">
            <h3 className="text-sm font-semibold mb-3 sm:mb-4">
              Recommended Outfits
            </h3>
            <OutfitCarousel
              outfits={[
                {
                  id: 1,
                  name: "Board Inspired Look",
                  items: boardItems
                    .slice(0, 3)
                    .map((item) => ({ image: item.url })),
                  matchScore: 95,
                },
                {
                  id: 2,
                  name: "Evening Elegance",
                  items: boardItems
                    .slice(0, 2)
                    .map((item) => ({ image: item.url })),
                  matchScore: 88,
                },
              ]}
              onOutfitClick={(outfit) => {
                setSuccess(`✨ ${outfit.name} selected!`);
                setTimeout(() => setSuccess(""), 2000);
              }}
            />
          </div>
        )}

        {/* Footer Spacer - Responsive */}
        <div className="h-4 sm:h-6 lg:h-8" />
      </main>

      {/* Create Board Modal - Responsive */}
      <AnimatePresence>
        {showCreateBoard && (
          <Modal
            isOpen={showCreateBoard}
            onClose={() => setShowCreateBoard(false)}
          >
            <form onSubmit={createBoard} className="p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-bold mb-4">
                Create New Mood Board
              </h2>

              <div className="space-y-3 sm:space-y-4">
                <div>
                  <label className="text-xs font-medium mb-1 block">
                    Board Name *
                  </label>
                  <input
                    type="text"
                    value={boardTitle}
                    onChange={(e) => setBoardTitle(e.target.value)}
                    placeholder="e.g., Summer Vibes"
                    className={`w-full p-2 text-sm rounded-lg border ${
                      isDark
                        ? "bg-gray-700 border-gray-600 text-white"
                        : "bg-white border-gray-200"
                    } focus:border-pink-500 focus:outline-none`}
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-medium mb-1 block">
                    Description (Optional)
                  </label>
                  <textarea
                    value={boardDescription}
                    onChange={(e) => setBoardDescription(e.target.value)}
                    rows={2}
                    placeholder="What's this board for?"
                    className={`w-full p-2 text-sm rounded-lg border ${
                      isDark
                        ? "bg-gray-700 border-gray-600 text-white"
                        : "bg-white border-gray-200"
                    } focus:border-pink-500 focus:outline-none`}
                  />
                </div>

                <div>
                  <label className="text-xs font-medium mb-1 block">
                    Mood / Theme
                  </label>
                  <MoodSelector
                    selectedMood={boardMood}
                    onMoodSelect={setBoardMood}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <button
                    type="submit"
                    className="w-full sm:flex-1 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-sm font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
                  >
                    Create Board
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateBoard(false)}
                    className="w-full sm:w-auto px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AIMoodBoard;
