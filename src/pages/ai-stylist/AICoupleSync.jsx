// // src/pages/ai-stylist/AICoupleSync.jsx
// import React, { useState, useEffect, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons
//   Users,
//   UserPlus,
//   UserMinus,
//   UserCheck,
//   UserX,
//   Heart,
//   HeartHandshake,
//   HeartOff,
//   PartyPopper,
//   Gift,
//   Sparkles,
//   Camera,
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
//   MessageCircle,
//   MessageSquare,
//   Send,
//   Phone,
//   Video,
//   Calendar,
//   Clock,
//   MapPin,
//   Globe,
//   Link,
//   QrCode,
//   Scan,
//   Wifi,
//   WifiOff,
//   Bluetooth,
//   BluetoothConnected,
//   BluetoothOff,
//   Smartphone,
//   Tablet,
//   Laptop,
//   Monitor,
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
//   Gem, // Added Gem as replacement for Diamond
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

// // Relationship types - FIXED: Replaced Diamond with Gem
// const RELATIONSHIP_TYPES = [
//   { id: "couple", label: "Couple", icon: Heart, color: "#ec4899", emoji: "💑" },
//   {
//     id: "married",
//     label: "Married",
//     icon: HeartHandshake,
//     color: "#8b5cf6",
//     emoji: "💒",
//   },
//   {
//     id: "engaged",
//     label: "Engaged",
//     icon: Gem, // Changed from Diamond to Gem
//     color: "#f59e0b",
//     emoji: "💍",
//   },
//   { id: "dating", label: "Dating", icon: Heart, color: "#ef4444", emoji: "💕" },
//   {
//     id: "friends",
//     label: "Friends",
//     icon: Users,
//     color: "#3b82f6",
//     emoji: "👥",
//   },
//   { id: "family", label: "Family", icon: Users, color: "#10b981", emoji: "👪" },
//   {
//     id: "wedding-party",
//     label: "Wedding Party",
//     icon: PartyPopper,
//     color: "#ec4899",
//     emoji: "🎉",
//   },
//   {
//     id: "work",
//     label: "Work Colleagues",
//     icon: Briefcase,
//     color: "#64748b",
//     emoji: "💼",
//   },
// ];

// // Sample couple profiles
// const SAMPLE_COUPLES = [
//   {
//     id: 1,
//     name: "Rahul & Priya",
//     type: "couple",
//     members: [
//       {
//         id: 101,
//         name: "Rahul",
//         age: 28,
//         style: "modern",
//         image:
//           "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
//       },
//       {
//         id: 102,
//         name: "Priya",
//         age: 26,
//         style: "ethnic",
//         image:
//           "https://images.unsplash.com/photo-1494790108755-27193f5e1d35?w=100",
//       },
//     ],
//     anniversary: "2023-12-15",
//     connectedSince: "2024-01-10",
//     outfits: 12,
//     upcomingEvents: [
//       { name: "Wedding Anniversary", date: "2024-12-15", type: "anniversary" },
//       { name: "Date Night", date: "2024-03-20", type: "date" },
//     ],
//   },
//   {
//     id: 2,
//     name: "Amit & Neha",
//     type: "married",
//     members: [
//       {
//         id: 201,
//         name: "Amit",
//         age: 32,
//         style: "formal",
//         image:
//           "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
//       },
//       {
//         id: 202,
//         name: "Neha",
//         age: 30,
//         style: "traditional",
//         image:
//           "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
//       },
//     ],
//     anniversary: "2019-02-14",
//     connectedSince: "2024-01-15",
//     outfits: 8,
//     upcomingEvents: [
//       { name: "5th Anniversary", date: "2024-02-14", type: "anniversary" },
//       { name: "Family Wedding", date: "2024-04-10", type: "wedding" },
//     ],
//   },
//   {
//     id: 3,
//     name: "Wedding Party - Sharma Wedding",
//     type: "wedding-party",
//     members: [
//       {
//         id: 301,
//         name: "Vikram",
//         role: "Groom",
//         image:
//           "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
//       },
//       {
//         id: 302,
//         name: "Anjali",
//         role: "Bride",
//         image:
//           "https://images.unsplash.com/photo-1494790108755-27193f5e1d35?w=100",
//       },
//       {
//         id: 303,
//         name: "Raj",
//         role: "Best Man",
//         image:
//           "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
//       },
//       {
//         id: 304,
//         name: "Pooja",
//         role: "Maid of Honor",
//         image:
//           "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
//       },
//     ],
//     weddingDate: "2024-05-20",
//     connectedSince: "2024-02-01",
//     outfits: 5,
//     upcomingEvents: [
//       { name: "Mehendi", date: "2024-05-18", type: "festival" },
//       { name: "Sangeet", date: "2024-05-19", type: "party" },
//       { name: "Wedding", date: "2024-05-20", type: "wedding" },
//     ],
//   },
// ];

// // Sample coordinated outfits
// const COORDINATED_OUTFITS = [
//   {
//     id: 1001,
//     name: "Romantic Date Night",
//     occasion: "date",
//     couple: "Rahul & Priya",
//     outfits: [
//       {
//         person: "Rahul",
//         items: [
//           {
//             name: "White Linen Shirt",
//             brand: "H&M",
//             price: 899,
//             image:
//               "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//           },
//           {
//             name: "Navy Chinos",
//             brand: "Zara",
//             price: 1299,
//             image:
//               "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//           },
//           {
//             name: "Brown Loafers",
//             brand: "Bata",
//             price: 1599,
//             image:
//               "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//           },
//         ],
//         total: 3797,
//       },
//       {
//         person: "Priya",
//         items: [
//           {
//             name: "Floral Midi Dress",
//             brand: "Zara",
//             price: 2499,
//             image:
//               "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//           },
//           {
//             name: "Heeled Sandals",
//             brand: "Bata",
//             price: 1299,
//             image:
//               "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//           },
//           {
//             name: "Clutch Purse",
//             brand: "Lavie",
//             price: 899,
//             image:
//               "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
//           },
//         ],
//         total: 4697,
//       },
//     ],
//     totalPrice: 8494,
//     matchScore: 98,
//     votes: 234,
//   },
//   {
//     id: 1002,
//     name: "Wedding Guest Elegance",
//     occasion: "wedding",
//     couple: "Amit & Neha",
//     outfits: [
//       {
//         person: "Amit",
//         items: [
//           {
//             name: "Maroon Kurta",
//             brand: "Manyavar",
//             price: 1999,
//             image:
//               "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//           },
//           {
//             name: "Churidar Pajama",
//             brand: "Manyavar",
//             price: 899,
//             image:
//               "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//           },
//           {
//             name: "Mojari",
//             brand: "Khadi",
//             price: 899,
//             image:
//               "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//           },
//         ],
//         total: 3797,
//       },
//       {
//         person: "Neha",
//         items: [
//           {
//             name: "Silk Saree",
//             brand: "Tanishq",
//             price: 5999,
//             image:
//               "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//           },
//           {
//             name: "Gold Necklace",
//             brand: "Tanishq",
//             price: 14999,
//             image:
//               "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//           },
//           {
//             name: "Embellished Heels",
//             brand: "Khussa",
//             price: 1899,
//             image:
//               "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//           },
//         ],
//         total: 22897,
//       },
//     ],
//     totalPrice: 26694,
//     matchScore: 96,
//     votes: 456,
//   },
//   {
//     id: 1003,
//     name: "Wedding Party Coordination",
//     occasion: "wedding",
//     couple: "Sharma Wedding Party",
//     outfits: [
//       {
//         person: "Vikram (Groom)",
//         items: [
//           {
//             name: "Designer Sherwani",
//             brand: "Manyavar",
//             price: 14999,
//             image:
//               "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//           },
//           {
//             name: "Churidar",
//             brand: "Manyavar",
//             price: 1299,
//             image:
//               "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//           },
//           {
//             name: "Pagri",
//             brand: "Manyavar",
//             price: 999,
//             image:
//               "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//           },
//         ],
//         total: 17297,
//       },
//       {
//         person: "Anjali (Bride)",
//         items: [
//           {
//             name: "Bridal Lehenga",
//             brand: "Sabyasachi",
//             price: 89999,
//             image:
//               "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//           },
//           {
//             name: "Diamond Set",
//             brand: "Tanishq",
//             price: 199999,
//             image:
//               "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//           },
//           {
//             name: "Wedding Heels",
//             brand: "Christian Louboutin",
//             price: 59999,
//             image:
//               "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//           },
//         ],
//         total: 349997,
//       },
//       {
//         person: "Raj (Best Man)",
//         items: [
//           {
//             name: "Black Sherwani",
//             brand: "Manyavar",
//             price: 8999,
//             image:
//               "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//           },
//           {
//             name: "Churidar",
//             brand: "Manyavar",
//             price: 899,
//             image:
//               "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//           },
//           {
//             name: "Formal Shoes",
//             brand: "Red Tape",
//             price: 2499,
//             image:
//               "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//           },
//         ],
//         total: 12397,
//       },
//       {
//         person: "Pooja (Maid of Honor)",
//         items: [
//           {
//             name: "Lehenga Choli",
//             brand: "Manyavar",
//             price: 15999,
//             image:
//               "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//           },
//           {
//             name: "Gold Set",
//             brand: "Tanishq",
//             price: 29999,
//             image:
//               "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//           },
//           {
//             name: "Heels",
//             brand: "Bata",
//             price: 1899,
//             image:
//               "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//           },
//         ],
//         total: 47897,
//       },
//     ],
//     totalPrice: 427588,
//     matchScore: 99,
//     votes: 789,
//   },
// ];

// const AICoupleSync = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // State
//   const [view, setView] = useState("dashboard"); // dashboard, connect, outfits, chat
//   const [selectedCouple, setSelectedCouple] = useState(null);
//   const [couples, setCouples] = useState(SAMPLE_COUPLES);
//   const [showConnectModal, setShowConnectModal] = useState(false);
//   const [connectMethod, setConnectMethod] = useState("qr"); // qr, code, link, search
//   const [connectionCode, setConnectionCode] = useState("");
//   const [qrValue, setQrValue] = useState("STYLESPHERE-CONNECT-123456");
//   const [searchQuery, setSearchQuery] = useState("");
//   const [pendingRequests, setPendingRequests] = useState([]);
//   const [coordinatedOutfits, setCoordinatedOutfits] =
//     useState(COORDINATED_OUTFITS);
//   const [selectedOutfit, setSelectedOutfit] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [chatMessages, setChatMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [chatPartner, setChatPartner] = useState(null);
//   const [showVoteModal, setShowVoteModal] = useState(false);
//   const [votingOutfit, setVotingOutfit] = useState(null);

//   // New connection form state
//   const [newConnection, setNewConnection] = useState({
//     name: "",
//     type: "couple",
//     email: "",
//     phone: "",
//   });

//   // Sample pending requests
//   useEffect(() => {
//     setPendingRequests([
//       {
//         id: 1001,
//         from: "Priya Sharma",
//         type: "couple",
//         time: "5 min ago",
//         image:
//           "https://images.unsplash.com/photo-1494790108755-27193f5e1d35?w=100",
//       },
//       {
//         id: 1002,
//         from: "Amit Patel",
//         type: "friend",
//         time: "1 hour ago",
//         image:
//           "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
//       },
//     ]);
//   }, []);

//   // Handle connect request
//   const handleConnect = () => {
//     if (connectMethod === "qr") {
//       // Simulate QR scan
//       setSuccess("✅ QR code scanned! Connection request sent");
//     } else if (connectMethod === "code") {
//       if (connectionCode === "STYLESPHERE-2024") {
//         setSuccess("✅ Connected successfully!");
//       } else {
//         setError("❌ Invalid connection code");
//       }
//     }
//     setTimeout(() => {
//       setSuccess("");
//       setError("");
//     }, 3000);
//   };

//   // Accept connection request
//   const acceptRequest = (requestId) => {
//     setPendingRequests(pendingRequests.filter((r) => r.id !== requestId));
//     setSuccess("✅ Connection request accepted!");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Decline connection request
//   const declineRequest = (requestId) => {
//     setPendingRequests(pendingRequests.filter((r) => r.id !== requestId));
//     setSuccess("❌ Request declined");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Generate coordinated outfits
//   const generateCoordinatedOutfits = (couple, occasion) => {
//     setLoading(true);
//     setSelectedCouple(couple);

//     // Simulate AI generation
//     setTimeout(() => {
//       const outfits = COORDINATED_OUTFITS.filter(
//         (o) => o.occasion === occasion && o.couple === couple.name,
//       );
//       setCoordinatedOutfits(outfits);
//       setLoading(false);
//       setSuccess("✨ AI generated coordinated outfits!");
//       setTimeout(() => setSuccess(""), 3000);
//     }, 2000);
//   };

//   // Vote on outfit
//   const voteOutfit = (outfit) => {
//     setVotingOutfit(outfit);
//     setShowVoteModal(true);
//   };

//   // Submit vote
//   const submitVote = (vote) => {
//     // Update outfit votes
//     setCoordinatedOutfits((prev) =>
//       prev.map((o) =>
//         o.id === votingOutfit.id
//           ? { ...o, votes: o.votes + (vote === "up" ? 1 : -1) }
//           : o,
//       ),
//     );
//     setShowVoteModal(false);
//     setSuccess("✅ Vote recorded!");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Send chat message
//   const sendMessage = () => {
//     if (!newMessage.trim()) return;

//     const message = {
//       id: Date.now(),
//       text: newMessage,
//       sender: user?.name || "You",
//       time: new Date().toLocaleTimeString(),
//       isMe: true,
//     };

//     setChatMessages([...chatMessages, message]);
//     setNewMessage("");

//     // Simulate reply
//     setTimeout(() => {
//       const reply = {
//         id: Date.now() + 1,
//         text: "That looks great! Let's go with that.",
//         sender: chatPartner?.name || "Partner",
//         time: new Date().toLocaleTimeString(),
//         isMe: false,
//       };
//       setChatMessages((prev) => [...prev, reply]);
//     }, 2000);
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
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <HeartHandshake size={14} className="sm:w-4 sm:h-4" />
//             <span>COUPLE & GROUP SYNC</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
//               Coordinate Outfits Together
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Connect with your partner, friends, or wedding party. AI creates
//             perfectly coordinated outfits that complement each other.
//           </p>
//         </motion.div>

//         {/* Toast Messages - FIXED: Added keys */}
//         <AnimatePresence>
//           {success && (
//             <motion.div
//               key="success-message"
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
//               key="error-message"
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

//         {/* View Tabs */}
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg overflow-x-auto">
//             <button
//               onClick={() => setView("dashboard")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
//                 view === "dashboard"
//                   ? "bg-pink-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <Heart size={14} />
//               <span>Dashboard</span>
//             </button>
//             <button
//               onClick={() => setView("connect")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
//                 view === "connect"
//                   ? "bg-pink-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <UserPlus size={14} />
//               <span>Connect</span>
//             </button>
//             <button
//               onClick={() => setView("outfits")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
//                 view === "outfits"
//                   ? "bg-pink-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <Sparkles size={14} />
//               <span>Coordinated Outfits</span>
//             </button>
//             <button
//               onClick={() => setView("chat")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
//                 view === "chat"
//                   ? "bg-pink-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <MessageCircle size={14} />
//               <span>Chat</span>
//             </button>
//           </div>

//           <button
//             onClick={() => setShowConnectModal(true)}
//             className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
//           >
//             <UserPlus size={14} />
//             <span className="hidden sm:inline">Connect New</span>
//             <span className="sm:hidden">Connect</span>
//           </button>
//         </div>

//         {/* Dashboard View */}
//         {view === "dashboard" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="space-y-6"
//           >
//             {/* Pending Requests */}
//             {pendingRequests.length > 0 && (
//               <div
//                 className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
//                   <UserPlus size={16} className="text-pink-500" />
//                   Pending Connection Requests
//                 </h2>

//                 <div className="space-y-3">
//                   {pendingRequests.map((request) => (
//                     <div
//                       key={request.id}
//                       className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700"
//                     >
//                       <div className="flex items-center gap-3">
//                         <img
//                           src={request.image}
//                           alt={request.from}
//                           className="w-8 h-8 rounded-full object-cover"
//                         />
//                         <div>
//                           <p className="text-xs font-medium">{request.from}</p>
//                           <p className="text-[10px] text-gray-500">
//                             Wants to connect • {request.time}
//                           </p>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <button
//                           onClick={() => acceptRequest(request.id)}
//                           className="p-1.5 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-all"
//                         >
//                           <CheckCircle size={14} />
//                         </button>
//                         <button
//                           onClick={() => declineRequest(request.id)}
//                           className="p-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all"
//                         >
//                           <X size={14} />
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Connected Couples/Groups */}
//             <div
//               className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">Your Connections</h2>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {couples.map((couple) => (
//                   <div
//                     key={couple.id}
//                     className={`p-4 rounded-lg border-2 ${
//                       isDark ? "border-gray-700" : "border-gray-200"
//                     } hover:border-pink-500 transition-all cursor-pointer`}
//                     onClick={() => setSelectedCouple(couple)}
//                   >
//                     {/* Couple/Group Header */}
//                     <div className="flex items-center justify-between mb-3">
//                       <div className="flex items-center gap-2">
//                         <div className="flex -space-x-2">
//                           {couple.members.slice(0, 3).map((member) => (
//                             <img
//                               key={member.id}
//                               src={member.image}
//                               alt={member.name}
//                               className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800"
//                             />
//                           ))}
//                           {couple.members.length > 3 && (
//                             <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-[8px] font-medium border-2 border-white dark:border-gray-800">
//                               +{couple.members.length - 3}
//                             </div>
//                           )}
//                         </div>
//                         <div>
//                           <h3 className="text-xs font-semibold">
//                             {couple.name}
//                           </h3>
//                           <p className="text-[10px] text-gray-500">
//                             {
//                               RELATIONSHIP_TYPES.find(
//                                 (t) => t.id === couple.type,
//                               )?.label
//                             }{" "}
//                             • Connected {couple.connectedSince}
//                           </p>
//                         </div>
//                       </div>
//                       <Heart size={14} className="text-pink-500" />
//                     </div>

//                     {/* Members List */}
//                     <div className="mb-3">
//                       <p className="text-[10px] font-medium text-gray-500 mb-1">
//                         Members
//                       </p>
//                       <div className="flex flex-wrap gap-2">
//                         {couple.members.map((member) => (
//                           <span
//                             key={member.id}
//                             className="text-[8px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
//                           >
//                             {member.name}{" "}
//                             {member.role ? `(${member.role})` : ""}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Upcoming Events */}
//                     {couple.upcomingEvents && (
//                       <div className="mb-3">
//                         <p className="text-[10px] font-medium text-gray-500 mb-1">
//                           Upcoming Events
//                         </p>
//                         <div className="flex flex-wrap gap-2">
//                           {couple.upcomingEvents.map((event, idx) => (
//                             <span
//                               key={idx}
//                               className="text-[8px] px-2 py-1 bg-pink-100 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 rounded-full"
//                             >
//                               {event.name}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     )}

//                     {/* Stats */}
//                     <div className="flex items-center justify-between text-[10px] text-gray-500">
//                       <span>{couple.outfits} coordinated outfits</span>
//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           generateCoordinatedOutfits(couple, "wedding");
//                         }}
//                         className="text-pink-500 hover:underline"
//                       >
//                         Generate Outfits →
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Connect View */}
//         {view === "connect" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="space-y-6"
//           >
//             {/* Connection Methods */}
//             <div
//               className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">
//                 Connect with Partner/Group
//               </h2>

//               {/* Method Tabs */}
//               <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
//                 {[
//                   { id: "qr", label: "QR Code", icon: QrCode },
//                   { id: "code", label: "Join Code", icon: Link },
//                   { id: "search", label: "Search", icon: Search },
//                 ].map((method) => {
//                   const Icon = method.icon;
//                   return (
//                     <button
//                       key={method.id}
//                       onClick={() => setConnectMethod(method.id)}
//                       className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
//                         connectMethod === method.id
//                           ? "bg-pink-500 text-white"
//                           : isDark
//                             ? "bg-gray-700 hover:bg-gray-600"
//                             : "bg-gray-100 hover:bg-gray-200"
//                       }`}
//                     >
//                       <Icon size={14} />
//                       {method.label}
//                     </button>
//                   );
//                 })}
//               </div>

//               {/* QR Code Method */}
//               {connectMethod === "qr" && (
//                 <div className="text-center">
//                   <div
//                     className={`inline-block p-4 rounded-xl ${isDark ? "bg-gray-700" : "bg-gray-100"} mb-4`}
//                   >
//                     <div className="w-48 h-48 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center">
//                       <QrCode
//                         size={120}
//                         className="text-gray-900 dark:text-white"
//                       />
//                     </div>
//                   </div>
//                   <p className="text-xs text-gray-500 mb-4">
//                     Ask your partner to scan this QR code from their StyleSphere
//                     app
//                   </p>
//                   <button
//                     onClick={handleConnect}
//                     className="px-4 py-2 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-all"
//                   >
//                     I've Scanned
//                   </button>
//                 </div>
//               )}

//               {/* Join Code Method */}
//               {connectMethod === "code" && (
//                 <div className="space-y-4">
//                   <div>
//                     <label className="text-xs font-medium mb-1 block">
//                       Enter Connection Code
//                     </label>
//                     <input
//                       type="text"
//                       value={connectionCode}
//                       onChange={(e) => setConnectionCode(e.target.value)}
//                       placeholder="e.g., STYLESPHERE-2024"
//                       className={`w-full p-2 text-xs rounded-lg border ${
//                         isDark
//                           ? "bg-gray-700 border-gray-600 text-white"
//                           : "bg-white border-gray-200"
//                       } focus:border-pink-500 focus:outline-none`}
//                     />
//                   </div>
//                   <p className="text-xs text-gray-500">
//                     Ask your partner for their unique connection code
//                   </p>
//                   <button
//                     onClick={handleConnect}
//                     className="w-full py-2 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-all"
//                   >
//                     Connect
//                   </button>
//                 </div>
//               )}

//               {/* Search Method */}
//               {connectMethod === "search" && (
//                 <div className="space-y-4">
//                   <div>
//                     <label className="text-xs font-medium mb-1 block">
//                       Search by Email or Phone
//                     </label>
//                     <input
//                       type="text"
//                       value={searchQuery}
//                       onChange={(e) => setSearchQuery(e.target.value)}
//                       placeholder="Enter email or phone number"
//                       className={`w-full p-2 text-xs rounded-lg border ${
//                         isDark
//                           ? "bg-gray-700 border-gray-600 text-white"
//                           : "bg-white border-gray-200"
//                       } focus:border-pink-500 focus:outline-none`}
//                     />
//                   </div>
//                   <p className="text-xs text-gray-500">
//                     Search for users already on StyleSphere
//                   </p>
//                   <button
//                     onClick={() => setSuccess("🔍 Search feature coming soon!")}
//                     className="w-full py-2 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-all"
//                   >
//                     Search
//                   </button>
//                 </div>
//               )}
//             </div>

//             {/* Create New Connection */}
//             <div
//               className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">
//                 Create New Connection
//               </h2>

//               <div className="space-y-4">
//                 {/* Connection Name */}
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Connection Name
//                   </label>
//                   <input
//                     type="text"
//                     value={newConnection.name}
//                     onChange={(e) =>
//                       setNewConnection({
//                         ...newConnection,
//                         name: e.target.value,
//                       })
//                     }
//                     placeholder="e.g., Our Couple, Wedding Party"
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-pink-500 focus:outline-none`}
//                   />
//                 </div>

//                 {/* Relationship Type */}
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Relationship Type
//                   </label>
//                   <select
//                     value={newConnection.type}
//                     onChange={(e) =>
//                       setNewConnection({
//                         ...newConnection,
//                         type: e.target.value,
//                       })
//                     }
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-pink-500 focus:outline-none`}
//                   >
//                     {RELATIONSHIP_TYPES.map((type) => (
//                       <option key={type.id} value={type.id}>
//                         {type.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Email/Phone */}
//                 <div className="grid grid-cols-2 gap-2">
//                   <div>
//                     <label className="text-xs font-medium mb-1 block">
//                       Email
//                     </label>
//                     <input
//                       type="email"
//                       value={newConnection.email}
//                       onChange={(e) =>
//                         setNewConnection({
//                           ...newConnection,
//                           email: e.target.value,
//                         })
//                       }
//                       placeholder="partner@email.com"
//                       className={`w-full p-2 text-xs rounded-lg border ${
//                         isDark
//                           ? "bg-gray-700 border-gray-600 text-white"
//                           : "bg-white border-gray-200"
//                       } focus:border-pink-500 focus:outline-none`}
//                     />
//                   </div>
//                   <div>
//                     <label className="text-xs font-medium mb-1 block">
//                       Phone
//                     </label>
//                     <input
//                       type="tel"
//                       value={newConnection.phone}
//                       onChange={(e) =>
//                         setNewConnection({
//                           ...newConnection,
//                           phone: e.target.value,
//                         })
//                       }
//                       placeholder="98765 43210"
//                       className={`w-full p-2 text-xs rounded-lg border ${
//                         isDark
//                           ? "bg-gray-700 border-gray-600 text-white"
//                           : "bg-white border-gray-200"
//                       } focus:border-pink-500 focus:outline-none`}
//                     />
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => {
//                     setSuccess(
//                       "✅ Invitation sent! They'll receive a notification",
//                     );
//                     setTimeout(() => setSuccess(""), 3000);
//                   }}
//                   className="w-full py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-xs font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
//                 >
//                   Send Invitation
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Coordinated Outfits View */}
//         {view === "outfits" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="space-y-6"
//           >
//             {/* Outfit Gallery */}
//             <div
//               className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">
//                 Coordinated Outfits Gallery
//               </h2>

//               <div className="space-y-6">
//                 {coordinatedOutfits.map((outfit) => (
//                   <div
//                     key={outfit.id}
//                     className={`p-4 rounded-lg border-2 ${
//                       isDark ? "border-gray-700" : "border-gray-200"
//                     } hover:border-pink-500 transition-all`}
//                   >
//                     {/* Outfit Header */}
//                     <div className="flex items-start justify-between mb-4">
//                       <div>
//                         <h3 className="text-sm font-semibold">{outfit.name}</h3>
//                         <p className="text-xs text-gray-500">
//                           {outfit.couple} • {outfit.occasion}
//                         </p>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <button
//                           onClick={() => voteOutfit(outfit)}
//                           className="flex items-center gap-1 px-2 py-1 bg-pink-100 dark:bg-pink-900/20 rounded-lg"
//                         >
//                           <Heart size={12} className="text-pink-500" />
//                           <span className="text-xs">{outfit.votes}</span>
//                         </button>
//                         <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
//                           <Share2 size={14} />
//                         </button>
//                       </div>
//                     </div>

//                     {/* Outfits Grid */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                       {outfit.outfits.map((personOutfit, idx) => (
//                         <div
//                           key={idx}
//                           className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
//                         >
//                           <p className="text-xs font-medium mb-2">
//                             {personOutfit.person}
//                           </p>
//                           <div className="space-y-2">
//                             {personOutfit.items.map((item, itemIdx) => (
//                               <div
//                                 key={itemIdx}
//                                 className="flex items-center gap-2"
//                               >
//                                 <div
//                                   className="w-8 h-8 rounded bg-cover bg-center flex-shrink-0"
//                                   style={{
//                                     backgroundImage: `url(${item.image})`,
//                                   }}
//                                 />
//                                 <div className="flex-1 min-w-0">
//                                   <p className="text-[10px] font-medium truncate">
//                                     {item.name}
//                                   </p>
//                                   <p className="text-[8px] text-gray-500">
//                                     {item.brand}
//                                   </p>
//                                 </div>
//                                 <span className="text-[10px] font-bold text-pink-500">
//                                   ₹{item.price}
//                                 </span>
//                               </div>
//                             ))}
//                           </div>
//                           <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
//                             <p className="text-[10px] font-medium text-right">
//                               Total: ₹{personOutfit.total}
//                             </p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Total Price & Match Score */}
//                     <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
//                       <div className="flex items-center gap-4">
//                         <div>
//                           <p className="text-xs text-gray-500">Total Bundle</p>
//                           <p className="text-sm font-bold">
//                             ₹{outfit.totalPrice.toLocaleString()}
//                           </p>
//                         </div>
//                         <div>
//                           <p className="text-xs text-gray-500">
//                             AI Match Score
//                           </p>
//                           <p className="text-sm font-bold text-green-500">
//                             {outfit.matchScore}%
//                           </p>
//                         </div>
//                       </div>
//                       <button className="px-4 py-2 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-all">
//                         Buy All Looks
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Chat View */}
//         {view === "chat" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//           >
//             {/* Chat Header */}
//             <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
//               <div className="flex -space-x-2">
//                 {couples[0]?.members.slice(0, 2).map((member) => (
//                   <img
//                     key={member.id}
//                     src={member.image}
//                     alt={member.name}
//                     className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800"
//                   />
//                 ))}
//               </div>
//               <div>
//                 <h3 className="text-sm font-semibold">{couples[0]?.name}</h3>
//                 <p className="text-[10px] text-gray-500">3 members • Online</p>
//               </div>
//             </div>

//             {/* Chat Messages */}
//             <div className="h-96 overflow-y-auto mb-4 space-y-3">
//               {chatMessages.map((message) => (
//                 <div
//                   key={message.id}
//                   className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}
//                 >
//                   <div
//                     className={`max-w-[70%] p-2 rounded-lg ${
//                       message.isMe
//                         ? "bg-pink-500 text-white"
//                         : isDark
//                           ? "bg-gray-700"
//                           : "bg-gray-100"
//                     }`}
//                   >
//                     {!message.isMe && (
//                       <p className="text-[8px] font-medium mb-1 opacity-70">
//                         {message.sender}
//                       </p>
//                     )}
//                     <p className="text-xs">{message.text}</p>
//                     <p className="text-[8px] mt-1 opacity-70 text-right">
//                       {message.time}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Chat Input */}
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 value={newMessage}
//                 onChange={(e) => setNewMessage(e.target.value)}
//                 onKeyPress={(e) => e.key === "Enter" && sendMessage()}
//                 placeholder="Type your message..."
//                 className={`flex-1 p-2 text-xs rounded-lg border ${
//                   isDark
//                     ? "bg-gray-700 border-gray-600 text-white"
//                     : "bg-white border-gray-200"
//                 } focus:border-pink-500 focus:outline-none`}
//               />
//               <button
//                 onClick={sendMessage}
//                 className="p-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-all"
//               >
//                 <Send size={16} />
//               </button>
//             </div>
//           </motion.div>
//         )}

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       {/* Vote Modal */}
//       <AnimatePresence>
//         {showVoteModal && votingOutfit && (
//           <Modal isOpen={showVoteModal} onClose={() => setShowVoteModal(false)}>
//             <div className="text-center">
//               <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center">
//                 <Heart size={24} className="text-white" />
//               </div>

//               <h2 className="text-lg font-bold mb-2">Vote for this Outfit</h2>
//               <p className="text-xs text-gray-500 mb-4">{votingOutfit.name}</p>

//               <div className="flex gap-3 mb-4">
//                 <button
//                   onClick={() => submitVote("up")}
//                   className="flex-1 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all flex items-center justify-center gap-2"
//                 >
//                   <Heart size={16} />
//                   <span>Love it!</span>
//                 </button>
//                 <button
//                   onClick={() => submitVote("down")}
//                   className="flex-1 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all flex items-center justify-center gap-2"
//                 >
//                   <HeartOff size={16} />
//                   <span>Not for me</span>
//                 </button>
//               </div>

//               <button
//                 onClick={() => setShowVoteModal(false)}
//                 className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
//               >
//                 Maybe later
//               </button>
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       <Footer />
//     </div>
//   );
// };

// export default AICoupleSync;
// src/pages/ai-stylist/AICoupleSync.jsx
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// ✅ Icons - All valid Lucide React icons
import {
  Users,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX,
  Heart,
  HeartHandshake,
  HeartOff,
  PartyPopper,
  Gift,
  Sparkles,
  Camera,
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
  MessageCircle,
  MessageSquare,
  Send,
  Phone,
  Video,
  Calendar,
  Clock,
  MapPin,
  Globe,
  Link,
  QrCode,
  Scan,
  Wifi,
  WifiOff,
  Bluetooth,
  BluetoothConnected,
  BluetoothOff,
  Smartphone,
  Tablet,
  Laptop,
  Monitor,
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
  Gem,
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

// ✅ Relationship types - FIXED: Using Gem instead of Diamond
const RELATIONSHIP_TYPES = [
  { id: "couple", label: "Couple", icon: Heart, color: "#ec4899", emoji: "💑" },
  {
    id: "married",
    label: "Married",
    icon: HeartHandshake,
    color: "#8b5cf6",
    emoji: "💒",
  },
  {
    id: "engaged",
    label: "Engaged",
    icon: Gem,
    color: "#f59e0b",
    emoji: "💍",
  },
  { id: "dating", label: "Dating", icon: Heart, color: "#ef4444", emoji: "💕" },
  {
    id: "friends",
    label: "Friends",
    icon: Users,
    color: "#3b82f6",
    emoji: "👥",
  },
  { id: "family", label: "Family", icon: Users, color: "#10b981", emoji: "👪" },
  {
    id: "wedding-party",
    label: "Wedding Party",
    icon: PartyPopper,
    color: "#ec4899",
    emoji: "🎉",
  },
  {
    id: "work",
    label: "Work Colleagues",
    icon: Briefcase,
    color: "#64748b",
    emoji: "💼",
  },
];

// ✅ Sample couple profiles
const SAMPLE_COUPLES = [
  {
    id: 1,
    name: "Rahul & Priya",
    type: "couple",
    members: [
      {
        id: 101,
        name: "Rahul",
        age: 28,
        style: "modern",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      },
      {
        id: 102,
        name: "Priya",
        age: 26,
        style: "ethnic",
        image:
          "https://images.unsplash.com/photo-1494790108755-27193f5e1d35?w=100",
      },
    ],
    anniversary: "2023-12-15",
    connectedSince: "2024-01-10",
    outfits: 12,
    upcomingEvents: [
      { name: "Wedding Anniversary", date: "2024-12-15", type: "anniversary" },
      { name: "Date Night", date: "2024-03-20", type: "date" },
    ],
  },
  {
    id: 2,
    name: "Amit & Neha",
    type: "married",
    members: [
      {
        id: 201,
        name: "Amit",
        age: 32,
        style: "formal",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      },
      {
        id: 202,
        name: "Neha",
        age: 30,
        style: "traditional",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      },
    ],
    anniversary: "2019-02-14",
    connectedSince: "2024-01-15",
    outfits: 8,
    upcomingEvents: [
      { name: "5th Anniversary", date: "2024-02-14", type: "anniversary" },
      { name: "Family Wedding", date: "2024-04-10", type: "wedding" },
    ],
  },
  {
    id: 3,
    name: "Wedding Party - Sharma Wedding",
    type: "wedding-party",
    members: [
      {
        id: 301,
        name: "Vikram",
        role: "Groom",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      },
      {
        id: 302,
        name: "Anjali",
        role: "Bride",
        image:
          "https://images.unsplash.com/photo-1494790108755-27193f5e1d35?w=100",
      },
      {
        id: 303,
        name: "Raj",
        role: "Best Man",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      },
      {
        id: 304,
        name: "Pooja",
        role: "Maid of Honor",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      },
    ],
    weddingDate: "2024-05-20",
    connectedSince: "2024-02-01",
    outfits: 5,
    upcomingEvents: [
      { name: "Mehendi", date: "2024-05-18", type: "festival" },
      { name: "Sangeet", date: "2024-05-19", type: "party" },
      { name: "Wedding", date: "2024-05-20", type: "wedding" },
    ],
  },
];

// ✅ Sample coordinated outfits
const COORDINATED_OUTFITS = [
  {
    id: 1001,
    name: "Romantic Date Night",
    occasion: "date",
    couple: "Rahul & Priya",
    outfits: [
      {
        person: "Rahul",
        items: [
          {
            name: "White Linen Shirt",
            brand: "H&M",
            price: 899,
            image:
              "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
          },
          {
            name: "Navy Chinos",
            brand: "Zara",
            price: 1299,
            image:
              "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
          },
          {
            name: "Brown Loafers",
            brand: "Bata",
            price: 1599,
            image:
              "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
          },
        ],
        total: 3797,
      },
      {
        person: "Priya",
        items: [
          {
            name: "Floral Midi Dress",
            brand: "Zara",
            price: 2499,
            image:
              "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
          },
          {
            name: "Heeled Sandals",
            brand: "Bata",
            price: 1299,
            image:
              "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
          },
          {
            name: "Clutch Purse",
            brand: "Lavie",
            price: 899,
            image:
              "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
          },
        ],
        total: 4697,
      },
    ],
    totalPrice: 8494,
    matchScore: 98,
    votes: 234,
  },
  {
    id: 1002,
    name: "Wedding Guest Elegance",
    occasion: "wedding",
    couple: "Amit & Neha",
    outfits: [
      {
        person: "Amit",
        items: [
          {
            name: "Maroon Kurta",
            brand: "Manyavar",
            price: 1999,
            image:
              "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
          },
          {
            name: "Churidar Pajama",
            brand: "Manyavar",
            price: 899,
            image:
              "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
          },
          {
            name: "Mojari",
            brand: "Khadi",
            price: 899,
            image:
              "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
          },
        ],
        total: 3797,
      },
      {
        person: "Neha",
        items: [
          {
            name: "Silk Saree",
            brand: "Tanishq",
            price: 5999,
            image:
              "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
          },
          {
            name: "Gold Necklace",
            brand: "Tanishq",
            price: 14999,
            image:
              "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
          },
          {
            name: "Embellished Heels",
            brand: "Khussa",
            price: 1899,
            image:
              "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
          },
        ],
        total: 22897,
      },
    ],
    totalPrice: 26694,
    matchScore: 96,
    votes: 456,
  },
];

const AICoupleSync = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // ✅ State
  const [view, setView] = useState("dashboard");
  const [selectedCouple, setSelectedCouple] = useState(null);
  const [couples, setCouples] = useState(SAMPLE_COUPLES);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [connectMethod, setConnectMethod] = useState("qr");
  const [connectionCode, setConnectionCode] = useState("");
  const [qrValue, setQrValue] = useState("STYLESPHERE-CONNECT-123456");
  const [searchQuery, setSearchQuery] = useState("");
  const [pendingRequests, setPendingRequests] = useState([]);
  const [coordinatedOutfits, setCoordinatedOutfits] =
    useState(COORDINATED_OUTFITS);
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [chatPartner, setChatPartner] = useState(null);
  const [showVoteModal, setShowVoteModal] = useState(false);
  const [votingOutfit, setVotingOutfit] = useState(null);
  const [newConnection, setNewConnection] = useState({
    name: "",
    type: "couple",
    email: "",
    phone: "",
  });

  // ✅ Sample pending requests
  useEffect(() => {
    setPendingRequests([
      {
        id: 1001,
        from: "Priya Sharma",
        type: "couple",
        time: "5 min ago",
        image:
          "https://images.unsplash.com/photo-1494790108755-27193f5e1d35?w=100",
      },
      {
        id: 1002,
        from: "Amit Patel",
        type: "friend",
        time: "1 hour ago",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      },
    ]);
  }, []);

  // ✅ Handle connect request
  const handleConnect = () => {
    if (connectMethod === "qr") {
      setSuccess("✅ QR code scanned! Connection request sent");
    } else if (connectMethod === "code") {
      if (connectionCode === "STYLESPHERE-2024") {
        setSuccess("✅ Connected successfully!");
      } else {
        setError("❌ Invalid connection code");
      }
    }
    setTimeout(() => {
      setSuccess("");
      setError("");
    }, 3000);
  };

  // ✅ Accept connection request
  const acceptRequest = (requestId) => {
    setPendingRequests(pendingRequests.filter((r) => r.id !== requestId));
    setSuccess("✅ Connection request accepted!");
    setTimeout(() => setSuccess(""), 3000);
  };

  // ✅ Decline connection request
  const declineRequest = (requestId) => {
    setPendingRequests(pendingRequests.filter((r) => r.id !== requestId));
    setSuccess("❌ Request declined");
    setTimeout(() => setSuccess(""), 3000);
  };

  // ✅ Generate coordinated outfits
  const generateCoordinatedOutfits = (couple, occasion) => {
    setLoading(true);
    setSelectedCouple(couple);
    setTimeout(() => {
      const outfits = COORDINATED_OUTFITS.filter(
        (o) => o.occasion === occasion && o.couple === couple.name,
      );
      setCoordinatedOutfits(outfits.length > 0 ? outfits : COORDINATED_OUTFITS);
      setLoading(false);
      setSuccess("✨ AI generated coordinated outfits!");
      setTimeout(() => setSuccess(""), 3000);
    }, 2000);
  };

  // ✅ Vote on outfit
  const voteOutfit = (outfit) => {
    setVotingOutfit(outfit);
    setShowVoteModal(true);
  };

  // ✅ Submit vote
  const submitVote = (vote) => {
    setCoordinatedOutfits((prev) =>
      prev.map((o) =>
        o.id === votingOutfit.id
          ? { ...o, votes: o.votes + (vote === "up" ? 1 : -1) }
          : o,
      ),
    );
    setShowVoteModal(false);
    setSuccess("✅ Vote recorded!");
    setTimeout(() => setSuccess(""), 2000);
  };

  // ✅ Send chat message
  const sendMessage = () => {
    if (!newMessage.trim()) return;
    const message = {
      id: Date.now(),
      text: newMessage,
      sender: user?.name || "You",
      time: new Date().toLocaleTimeString(),
      isMe: true,
    };
    setChatMessages([...chatMessages, message]);
    setNewMessage("");
    setTimeout(() => {
      const reply = {
        id: Date.now() + 1,
        text: "That looks great! Let's go with that.",
        sender: chatPartner?.name || "Partner",
        time: new Date().toLocaleTimeString(),
        isMe: false,
      };
      setChatMessages((prev) => [...prev, reply]);
    }, 2000);
  };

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
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            <HeartHandshake size={14} className="sm:w-4 sm:h-4" />
            <span>COUPLE & GROUP SYNC</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
            <span className="bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
              Coordinate Outfits Together
            </span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
            Connect with your partner, friends, or wedding party. AI creates
            perfectly coordinated outfits that complement each other.
          </p>
        </motion.div>

        {/* ✅ Toast Messages */}
        <AnimatePresence>
          {success && (
            <motion.div
              key="success-message"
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
              key="error-message"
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

        {/* ✅ View Tabs */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg overflow-x-auto">
            <button
              onClick={() => setView("dashboard")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
                view === "dashboard"
                  ? "bg-pink-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <Heart size={14} />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setView("connect")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
                view === "connect"
                  ? "bg-pink-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <UserPlus size={14} />
              <span>Connect</span>
            </button>
            <button
              onClick={() => setView("outfits")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
                view === "outfits"
                  ? "bg-pink-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <Sparkles size={14} />
              <span>Coordinated Outfits</span>
            </button>
            <button
              onClick={() => setView("chat")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
                view === "chat"
                  ? "bg-pink-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <MessageCircle size={14} />
              <span>Chat</span>
            </button>
          </div>
          <button
            onClick={() => setShowConnectModal(true)}
            className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
          >
            <UserPlus size={14} />
            <span className="hidden sm:inline">Connect New</span>
            <span className="sm:hidden">Connect</span>
          </button>
        </div>

        {/* ✅ Dashboard View */}
        {view === "dashboard" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            {/* Pending Requests */}
            {pendingRequests.length > 0 && (
              <div
                className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <UserPlus size={16} className="text-pink-500" />
                  Pending Connection Requests
                </h2>
                <div className="space-y-3">
                  {pendingRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={request.image}
                          alt={request.from}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-xs font-medium">{request.from}</p>
                          <p className="text-[10px] text-gray-500">
                            Wants to connect • {request.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => acceptRequest(request.id)}
                          className="p-1.5 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-all"
                        >
                          <CheckCircle size={14} />
                        </button>
                        <button
                          onClick={() => declineRequest(request.id)}
                          className="p-1.5 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Connected Couples/Groups */}
            <div
              className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-4">Your Connections</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {couples.map((couple) => (
                  <div
                    key={couple.id}
                    className={`p-4 rounded-lg border-2 ${isDark ? "border-gray-700" : "border-gray-200"} hover:border-pink-500 transition-all cursor-pointer`}
                    onClick={() => setSelectedCouple(couple)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {couple.members.slice(0, 3).map((member) => (
                            <img
                              key={member.id}
                              src={member.image}
                              alt={member.name}
                              className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800"
                            />
                          ))}
                          {couple.members.length > 3 && (
                            <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-[8px] font-medium border-2 border-white dark:border-gray-800">
                              +{couple.members.length - 3}
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="text-xs font-semibold">
                            {couple.name}
                          </h3>
                          <p className="text-[10px] text-gray-500">
                            {
                              RELATIONSHIP_TYPES.find(
                                (t) => t.id === couple.type,
                              )?.label
                            }{" "}
                            • Connected {couple.connectedSince}
                          </p>
                        </div>
                      </div>
                      <Heart size={14} className="text-pink-500" />
                    </div>
                    <div className="mb-3">
                      <p className="text-[10px] font-medium text-gray-500 mb-1">
                        Members
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {couple.members.map((member) => (
                          <span
                            key={member.id}
                            className="text-[8px] px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                          >
                            {member.name}{" "}
                            {member.role ? `(${member.role})` : ""}
                          </span>
                        ))}
                      </div>
                    </div>
                    {couple.upcomingEvents && (
                      <div className="mb-3">
                        <p className="text-[10px] font-medium text-gray-500 mb-1">
                          Upcoming Events
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {couple.upcomingEvents.map((event, idx) => (
                            <span
                              key={idx}
                              className="text-[8px] px-2 py-1 bg-pink-100 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 rounded-full"
                            >
                              {event.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[10px] text-gray-500">
                      <span>{couple.outfits} coordinated outfits</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          generateCoordinatedOutfits(couple, "wedding");
                        }}
                        className="text-pink-500 hover:underline"
                      >
                        Generate Outfits →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ✅ Connect View */}
        {view === "connect" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            <div
              className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-4">
                Connect with Partner/Group
              </h2>
              <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
                {[
                  { id: "qr", label: "QR Code", icon: QrCode },
                  { id: "code", label: "Join Code", icon: Link },
                  { id: "search", label: "Search", icon: Search },
                ].map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setConnectMethod(method.id)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                        connectMethod === method.id
                          ? "bg-pink-500 text-white"
                          : isDark
                            ? "bg-gray-700 hover:bg-gray-600"
                            : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      <Icon size={14} />
                      {method.label}
                    </button>
                  );
                })}
              </div>
              {connectMethod === "qr" && (
                <div className="text-center">
                  <div
                    className={`inline-block p-4 rounded-xl ${isDark ? "bg-gray-700" : "bg-gray-100"} mb-4`}
                  >
                    <div className="w-48 h-48 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <QrCode
                        size={120}
                        className="text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">
                    Ask your partner to scan this QR code from their StyleSphere
                    app
                  </p>
                  <button
                    onClick={handleConnect}
                    className="px-4 py-2 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-all"
                  >
                    I've Scanned
                  </button>
                </div>
              )}
              {connectMethod === "code" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium mb-1 block">
                      Enter Connection Code
                    </label>
                    <input
                      type="text"
                      value={connectionCode}
                      onChange={(e) => setConnectionCode(e.target.value)}
                      placeholder="e.g., STYLESPHERE-2024"
                      className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-pink-500 focus:outline-none`}
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Ask your partner for their unique connection code
                  </p>
                  <button
                    onClick={handleConnect}
                    className="w-full py-2 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-all"
                  >
                    Connect
                  </button>
                </div>
              )}
              {connectMethod === "search" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium mb-1 block">
                      Search by Email or Phone
                    </label>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Enter email or phone number"
                      className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-pink-500 focus:outline-none`}
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    Search for users already on StyleSphere
                  </p>
                  <button
                    onClick={() => setSuccess("🔍 Search feature coming soon!")}
                    className="w-full py-2 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-all"
                  >
                    Search
                  </button>
                </div>
              )}
            </div>

            <div
              className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-4">
                Create New Connection
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium mb-1 block">
                    Connection Name
                  </label>
                  <input
                    type="text"
                    value={newConnection.name}
                    onChange={(e) =>
                      setNewConnection({
                        ...newConnection,
                        name: e.target.value,
                      })
                    }
                    placeholder="e.g., Our Couple, Wedding Party"
                    className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-pink-500 focus:outline-none`}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium mb-1 block">
                    Relationship Type
                  </label>
                  <select
                    value={newConnection.type}
                    onChange={(e) =>
                      setNewConnection({
                        ...newConnection,
                        type: e.target.value,
                      })
                    }
                    className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-pink-500 focus:outline-none`}
                  >
                    {RELATIONSHIP_TYPES.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-medium mb-1 block">
                      Email
                    </label>
                    <input
                      type="email"
                      value={newConnection.email}
                      onChange={(e) =>
                        setNewConnection({
                          ...newConnection,
                          email: e.target.value,
                        })
                      }
                      placeholder="partner@email.com"
                      className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-pink-500 focus:outline-none`}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium mb-1 block">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={newConnection.phone}
                      onChange={(e) =>
                        setNewConnection({
                          ...newConnection,
                          phone: e.target.value,
                        })
                      }
                      placeholder="98765 43210"
                      className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-pink-500 focus:outline-none`}
                    />
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSuccess(
                      "✅ Invitation sent! They'll receive a notification",
                    );
                    setTimeout(() => setSuccess(""), 3000);
                  }}
                  className="w-full py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-xs font-medium hover:from-pink-600 hover:to-rose-600 transition-all"
                >
                  Send Invitation
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ✅ Coordinated Outfits View */}
        {view === "outfits" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            <div
              className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-4">
                Coordinated Outfits Gallery
              </h2>
              <div className="space-y-6">
                {coordinatedOutfits.map((outfit) => (
                  <div
                    key={outfit.id}
                    className={`p-4 rounded-lg border-2 ${isDark ? "border-gray-700" : "border-gray-200"} hover:border-pink-500 transition-all`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-sm font-semibold">{outfit.name}</h3>
                        <p className="text-xs text-gray-500">
                          {outfit.couple} • {outfit.occasion}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => voteOutfit(outfit)}
                          className="flex items-center gap-1 px-2 py-1 bg-pink-100 dark:bg-pink-900/20 rounded-lg"
                        >
                          <Heart size={12} className="text-pink-500" />
                          <span className="text-xs">{outfit.votes}</span>
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                          <Share2 size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {outfit.outfits.map((personOutfit, idx) => (
                        <div
                          key={idx}
                          className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
                        >
                          <p className="text-xs font-medium mb-2">
                            {personOutfit.person}
                          </p>
                          <div className="space-y-2">
                            {personOutfit.items.map((item, itemIdx) => (
                              <div
                                key={itemIdx}
                                className="flex items-center gap-2"
                              >
                                <div
                                  className="w-8 h-8 rounded bg-cover bg-center flex-shrink-0"
                                  style={{
                                    backgroundImage: `url(${item.image})`,
                                  }}
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="text-[10px] font-medium truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-[8px] text-gray-500">
                                    {item.brand}
                                  </p>
                                </div>
                                <span className="text-[10px] font-bold text-pink-500">
                                  ₹{item.price}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                            <p className="text-[10px] font-medium text-right">
                              Total: ₹{personOutfit.total}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="text-xs text-gray-500">Total Bundle</p>
                          <p className="text-sm font-bold">
                            ₹{outfit.totalPrice.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">
                            AI Match Score
                          </p>
                          <p className="text-sm font-bold text-green-500">
                            {outfit.matchScore}%
                          </p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-pink-500 text-white rounded-lg text-xs font-medium hover:bg-pink-600 transition-all">
                        Buy All Looks
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ✅ Chat View */}
        {view === "chat" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
          >
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex -space-x-2">
                {couples[0]?.members.slice(0, 2).map((member) => (
                  <img
                    key={member.id}
                    src={member.image}
                    alt={member.name}
                    className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800"
                  />
                ))}
              </div>
              <div>
                <h3 className="text-sm font-semibold">{couples[0]?.name}</h3>
                <p className="text-[10px] text-gray-500">3 members • Online</p>
              </div>
            </div>
            <div className="h-96 overflow-y-auto mb-4 space-y-3">
              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[70%] p-2 rounded-lg ${
                      message.isMe
                        ? "bg-pink-500 text-white"
                        : isDark
                          ? "bg-gray-700"
                          : "bg-gray-100"
                    }`}
                  >
                    {!message.isMe && (
                      <p className="text-[8px] font-medium mb-1 opacity-70">
                        {message.sender}
                      </p>
                    )}
                    <p className="text-xs">{message.text}</p>
                    <p className="text-[8px] mt-1 opacity-70 text-right">
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type your message..."
                className={`flex-1 p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-pink-500 focus:outline-none`}
              />
              <button
                onClick={sendMessage}
                className="p-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-all"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}

        {/* ✅ Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      {/* ✅ Vote Modal */}
      <AnimatePresence>
        {showVoteModal && votingOutfit && (
          <Modal isOpen={showVoteModal} onClose={() => setShowVoteModal(false)}>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center">
                <Heart size={24} className="text-white" />
              </div>
              <h2 className="text-lg font-bold mb-2">Vote for this Outfit</h2>
              <p className="text-xs text-gray-500 mb-4">{votingOutfit.name}</p>
              <div className="flex gap-3 mb-4">
                <button
                  onClick={() => submitVote("up")}
                  className="flex-1 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all flex items-center justify-center gap-2"
                >
                  <Heart size={16} />
                  <span>Love it!</span>
                </button>
                <button
                  onClick={() => submitVote("down")}
                  className="flex-1 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all flex items-center justify-center gap-2"
                >
                  <HeartOff size={16} />
                  <span>Not for me</span>
                </button>
              </div>
              <button
                onClick={() => setShowVoteModal(false)}
                className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                Maybe later
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AICoupleSync;
