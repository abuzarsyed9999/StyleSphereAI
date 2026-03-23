// // src/pages/ai-stylist/AIOccasionPlanner.jsx
// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons
//   Calendar,
//   CalendarDays,
//   CalendarRange,
//   Clock,
//   MapPin,
//   Users,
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
//   Shirt,
//   Footprints,
//   Watch,
//   Gem,
//   Umbrella,
//   Coffee,
//   Award,
//   Zap,
//   Crown,
//   Medal,
//   Trophy,
//   Star,
//   TrendingUp,
//   Bell,
//   BellOff,
//   Settings,
//   RefreshCw,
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

// // Indian occasions and festivals
// const INDIAN_OCCASIONS = [
//   {
//     id: "wedding",
//     name: "Wedding",
//     icon: HeartHandshake,
//     color: "#ec4899",
//     bgColor: "rgba(236, 72, 153, 0.1)",
//     emoji: "💒",
//     description: "Guest, family, wedding party",
//     dressCode: "Traditional/Ethnic",
//     advanceDays: 30,
//     popular: true,
//   },
//   {
//     id: "festival",
//     name: "Festival",
//     icon: Flower2,
//     color: "#f59e0b",
//     bgColor: "rgba(245, 158, 11, 0.1)",
//     emoji: "🎪",
//     description: "Diwali, Eid, Holi, Pongal",
//     dressCode: "Festive/Traditional",
//     advanceDays: 15,
//     popular: true,
//   },
//   {
//     id: "party",
//     name: "Party",
//     icon: PartyPopper,
//     color: "#8b5cf6",
//     bgColor: "rgba(139, 92, 246, 0.1)",
//     emoji: "🎉",
//     description: "Night out, celebrations, clubs",
//     dressCode: "Party/Cocktail",
//     advanceDays: 7,
//     popular: true,
//   },
//   {
//     id: "date",
//     name: "Date Night",
//     icon: Heart,
//     color: "#ef4444",
//     bgColor: "rgba(239, 68, 68, 0.1)",
//     emoji: "💑",
//     description: "Romantic evening, dinner",
//     dressCode: "Smart Casual",
//     advanceDays: 3,
//     popular: true,
//   },
//   {
//     id: "interview",
//     name: "Interview",
//     icon: Briefcase,
//     color: "#3b82f6",
//     bgColor: "rgba(59, 130, 246, 0.1)",
//     emoji: "💼",
//     description: "Job interview, first impression",
//     dressCode: "Formal/Professional",
//     advanceDays: 5,
//     popular: true,
//   },
//   {
//     id: "office",
//     name: "Office Meeting",
//     icon: Users,
//     color: "#10b981",
//     bgColor: "rgba(16, 185, 129, 0.1)",
//     emoji: "🤝",
//     description: "Client meeting, presentation",
//     dressCode: "Business Formal",
//     advanceDays: 2,
//   },
//   {
//     id: "dinner",
//     name: "Dinner",
//     icon: Coffee,
//     color: "#f97316",
//     bgColor: "rgba(249, 115, 22, 0.1)",
//     emoji: "🍽️",
//     description: "Restaurant, fine dining",
//     dressCode: "Smart Casual",
//     advanceDays: 2,
//   },
//   {
//     id: "beach",
//     name: "Beach Day",
//     icon: Umbrella,
//     color: "#0ea5e9",
//     bgColor: "rgba(14, 165, 233, 0.1)",
//     emoji: "🏖️",
//     description: "Vacation, swimwear, resort",
//     dressCode: "Casual/Beachwear",
//     advanceDays: 5,
//   },
//   {
//     id: "travel",
//     name: "Travel",
//     icon: MapPin,
//     color: "#64748b",
//     bgColor: "rgba(100, 116, 139, 0.1)",
//     emoji: "✈️",
//     description: "Journey, road trip, airport",
//     dressCode: "Comfortable Travel",
//     advanceDays: 3,
//   },
//   {
//     id: "sports",
//     name: "Sports Event",
//     icon: Trophy,
//     color: "#f97316",
//     bgColor: "rgba(249, 115, 22, 0.1)",
//     emoji: "⚽",
//     description: "Match, game, outdoor",
//     dressCode: "Casual/Sporty",
//     advanceDays: 2,
//   },
//   {
//     id: "puja",
//     name: "Puja/Ceremony",
//     icon: Flower2,
//     color: "#d97706",
//     bgColor: "rgba(217, 119, 6, 0.1)",
//     emoji: "🛕",
//     description: "Religious ceremony",
//     dressCode: "Traditional",
//     advanceDays: 3,
//   },
//   {
//     id: "anniversary",
//     name: "Anniversary",
//     icon: Gift,
//     color: "#ec4899",
//     bgColor: "rgba(236, 72, 153, 0.1)",
//     emoji: "🎎",
//     description: "Celebration with partner",
//     dressCode: "Romantic/Formal",
//     advanceDays: 14,
//   },
//   {
//     id: "birthday",
//     name: "Birthday",
//     icon: Gift,
//     color: "#f43f5e",
//     bgColor: "rgba(244, 63, 94, 0.1)",
//     emoji: "🎂",
//     description: "Birthday celebration",
//     dressCode: "Party/Fun",
//     advanceDays: 7,
//   },
//   {
//     id: "reunion",
//     name: "Reunion",
//     icon: Users,
//     color: "#8b5cf6",
//     bgColor: "rgba(139, 92, 246, 0.1)",
//     emoji: "👥",
//     description: "Family/friends gathering",
//     dressCode: "Smart Casual",
//     advanceDays: 10,
//   },
// ];

// // Indian festivals with dates (2025)
// const INDIAN_FESTIVALS_2025 = [
//   {
//     id: "makar-sankranti",
//     name: "Makar Sankranti",
//     date: "2025-01-14",
//     occasion: "festival",
//     icon: "🪁",
//   },
//   {
//     id: "pongal",
//     name: "Pongal",
//     date: "2025-01-15",
//     occasion: "festival",
//     icon: "🌾",
//   },
//   {
//     id: "republic-day",
//     name: "Republic Day",
//     date: "2025-01-26",
//     occasion: "national",
//     icon: "🇮🇳",
//   },
//   {
//     id: "maha-shivratri",
//     name: "Maha Shivratri",
//     date: "2025-02-26",
//     occasion: "festival",
//     icon: "🕉️",
//   },
//   {
//     id: "holi",
//     name: "Holi",
//     date: "2025-03-14",
//     occasion: "festival",
//     icon: "🌈",
//   },
//   {
//     id: "ugadi",
//     name: "Ugadi",
//     date: "2025-03-30",
//     occasion: "festival",
//     icon: "🌼",
//   },
//   {
//     id: "ram-navami",
//     name: "Ram Navami",
//     date: "2025-04-06",
//     occasion: "festival",
//     icon: "🕉️",
//   },
//   {
//     id: "baisakhi",
//     name: "Baisakhi",
//     date: "2025-04-13",
//     occasion: "festival",
//     icon: "🌾",
//   },
//   {
//     id: "eid-ul-fitr",
//     name: "Eid-ul-Fitr",
//     date: "2025-04-10",
//     occasion: "festival",
//     icon: "🌙",
//   },
//   {
//     id: "buddha-purnima",
//     name: "Buddha Purnima",
//     date: "2025-05-05",
//     occasion: "festival",
//     icon: "🕉️",
//   },
//   {
//     id: "raksha-bandhan",
//     name: "Raksha Bandhan",
//     date: "2025-08-09",
//     occasion: "festival",
//     icon: "🎀",
//   },
//   {
//     id: "janmashtami",
//     name: "Janmashtami",
//     date: "2025-08-16",
//     occasion: "festival",
//     icon: "🕉️",
//   },
//   {
//     id: "ganesh-chaturthi",
//     name: "Ganesh Chaturthi",
//     date: "2025-08-27",
//     occasion: "festival",
//     icon: "🐘",
//   },
//   {
//     id: "onam",
//     name: "Onam",
//     date: "2025-09-05",
//     occasion: "festival",
//     icon: "🌼",
//   },
//   {
//     id: "navratri",
//     name: "Navratri",
//     date: "2025-09-22",
//     occasion: "festival",
//     icon: "💃",
//   },
//   {
//     id: "dussehra",
//     name: "Dussehra",
//     date: "2025-10-02",
//     occasion: "festival",
//     icon: "🏹",
//   },
//   {
//     id: "diwali",
//     name: "Diwali",
//     date: "2025-10-20",
//     occasion: "festival",
//     icon: "🪔",
//   },
//   {
//     id: "bhai-dooj",
//     name: "Bhai Dooj",
//     date: "2025-10-22",
//     occasion: "festival",
//     icon: "🎀",
//   },
//   {
//     id: "guru-nanak",
//     name: "Guru Nanak Jayanti",
//     date: "2025-11-05",
//     occasion: "festival",
//     icon: "🕉️",
//   },
//   {
//     id: "christmas",
//     name: "Christmas",
//     date: "2025-12-25",
//     occasion: "festival",
//     icon: "🎄",
//   },
// ];

// // Sample wardrobe items
// const WARDROBE_ITEMS = [
//   {
//     id: 1,
//     name: "Maroon Silk Saree",
//     category: "ethnic",
//     occasion: ["wedding", "festival", "party"],
//     price: 5999,
//     image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//     lastWorn: "2024-02-15",
//     wearCount: 3,
//   },
//   {
//     id: 2,
//     name: "Navy Blue Suit",
//     category: "formal",
//     occasion: ["interview", "office", "wedding"],
//     price: 8999,
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     lastWorn: "2024-03-01",
//     wearCount: 8,
//   },
//   {
//     id: 3,
//     name: "White Linen Shirt",
//     category: "casual",
//     occasion: ["date", "dinner", "travel"],
//     price: 1299,
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//     lastWorn: "2024-03-10",
//     wearCount: 15,
//   },
//   {
//     id: 4,
//     name: "Black Party Dress",
//     category: "party",
//     occasion: ["party", "date", "anniversary"],
//     price: 3999,
//     image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//     lastWorn: "2024-02-28",
//     wearCount: 5,
//   },
//   {
//     id: 5,
//     name: "Gold Necklace Set",
//     category: "accessory",
//     occasion: ["wedding", "festival", "party"],
//     price: 14999,
//     image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
//     lastWorn: "2024-02-15",
//     wearCount: 2,
//   },
// ];

// // Sample outfit combinations
// const SAMPLE_OUTFITS = [
//   {
//     id: 101,
//     name: "Wedding Guest Elegance",
//     occasion: "wedding",
//     items: [1, 5], // Saree + Necklace
//     totalPrice: 20998,
//     image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
//   },
//   {
//     id: 102,
//     name: "Office Ready",
//     occasion: "interview",
//     items: [2], // Suit
//     totalPrice: 8999,
//     image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//   },
//   {
//     id: 103,
//     name: "Date Night Look",
//     occasion: "date",
//     items: [3, 4], // Shirt + Dress
//     totalPrice: 5298,
//     image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
//   },
// ];

// const AIOccasionPlanner = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // State
//   const [view, setView] = useState("calendar"); // calendar, planner, wardrobe
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [currentMonth, setCurrentMonth] = useState(new Date());
//   const [events, setEvents] = useState([]);
//   const [showAddEvent, setShowAddEvent] = useState(false);
//   const [editingEvent, setEditingEvent] = useState(null);
//   const [selectedOccasion, setSelectedOccasion] = useState(null);
//   const [generatedOutfits, setGeneratedOutfits] = useState([]);
//   const [savedOutfits, setSavedOutfits] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [notifications, setNotifications] = useState(true);
//   const [wardrobeItems] = useState(WARDROBE_ITEMS);
//   const [upcomingEvents, setUpcomingEvents] = useState([]);
//   const [wardrobeGaps, setWardrobeGaps] = useState([]);
//   const [showGapAnalysis, setShowGapAnalysis] = useState(false);

//   // New event form state
//   const [newEvent, setNewEvent] = useState({
//     name: "",
//     date: "",
//     time: "",
//     occasion: "",
//     location: "",
//     guests: "",
//     dressCode: "",
//     budget: "",
//     notes: "",
//     reminder: true,
//   });

//   // Initialize with some sample events
//   useEffect(() => {
//     const today = new Date();
//     const sampleEvents = [
//       {
//         id: 1,
//         name: "Cousin's Wedding",
//         date: "2025-04-15",
//         time: "19:00",
//         occasion: "wedding",
//         location: "Jaipur",
//         guests: "200+",
//         dressCode: "Traditional",
//         budget: 15000,
//         notes: "Sangeet night before",
//         reminder: true,
//         completed: false,
//       },
//       {
//         id: 2,
//         name: "Job Interview",
//         date: "2025-03-25",
//         time: "10:30",
//         occasion: "interview",
//         location: "Bangalore",
//         guests: "3 panelists",
//         dressCode: "Formal",
//         budget: 5000,
//         notes: "Tech company",
//         reminder: true,
//         completed: false,
//       },
//       {
//         id: 3,
//         name: "Diwali Party",
//         date: "2025-10-20",
//         time: "18:00",
//         occasion: "festival",
//         location: "Mumbai",
//         guests: "50",
//         dressCode: "Festive",
//         budget: 8000,
//         notes: "Office party",
//         reminder: true,
//         completed: false,
//       },
//       {
//         id: 4,
//         name: "Anniversary Dinner",
//         date: "2025-05-10",
//         time: "20:00",
//         occasion: "date",
//         location: "Sea View Restaurant",
//         guests: "2",
//         dressCode: "Smart Casual",
//         budget: 3000,
//         notes: "Book window table",
//         reminder: true,
//         completed: false,
//       },
//     ];
//     setEvents(sampleEvents);
//   }, []);

//   // Calculate upcoming events
//   useEffect(() => {
//     const today = new Date();
//     const upcoming = events
//       .filter((event) => new Date(event.date) >= today && !event.completed)
//       .sort((a, b) => new Date(a.date) - new Date(b.date))
//       .slice(0, 5);
//     setUpcomingEvents(upcoming);
//   }, [events]);

//   // Analyze wardrobe gaps based on upcoming events
//   useEffect(() => {
//     const gaps = [];
//     const eventTypes = [...new Set(upcomingEvents.map((e) => e.occasion))];

//     eventTypes.forEach((occasion) => {
//       const neededItems = wardrobeItems.filter((item) =>
//         item.occasion.includes(occasion),
//       );

//       if (neededItems.length === 0) {
//         gaps.push({
//           occasion,
//           missing: true,
//           suggestion: `No items for ${occasion} events`,
//           recommendedItems: ["Buy traditional wear", "Get accessories"],
//         });
//       }
//     });

//     setWardrobeGaps(gaps);
//   }, [upcomingEvents, wardrobeItems]);

//   // Generate AI outfits for an event
//   const generateOutfitsForEvent = (event) => {
//     setLoading(true);
//     setSelectedOccasion(event);

//     // Simulate AI generation
//     setTimeout(() => {
//       const outfits = SAMPLE_OUTFITS.filter(
//         (o) => o.occasion === event.occasion,
//       );
//       setGeneratedOutfits(outfits);
//       setLoading(false);
//     }, 1500);
//   };

//   // Add new event
//   const handleAddEvent = () => {
//     if (!newEvent.name || !newEvent.date || !newEvent.occasion) {
//       setError("Please fill in all required fields");
//       return;
//     }

//     const event = {
//       id: Date.now(),
//       ...newEvent,
//       completed: false,
//     };

//     setEvents([...events, event]);
//     setShowAddEvent(false);
//     setNewEvent({
//       name: "",
//       date: "",
//       time: "",
//       occasion: "",
//       location: "",
//       guests: "",
//       dressCode: "",
//       budget: "",
//       notes: "",
//       reminder: true,
//     });
//     setSuccess("✅ Event added to your calendar!");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Delete event
//   const deleteEvent = (eventId) => {
//     if (window.confirm("Delete this event?")) {
//       setEvents(events.filter((e) => e.id !== eventId));
//       setSuccess("✅ Event deleted");
//       setTimeout(() => setSuccess(""), 2000);
//     }
//   };

//   // Mark event as completed
//   const markCompleted = (eventId) => {
//     setEvents(
//       events.map((e) => (e.id === eventId ? { ...e, completed: true } : e)),
//     );
//     setSuccess("✅ Event marked as completed");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Save outfit for event
//   const saveOutfit = (outfit) => {
//     setSavedOutfits([...savedOutfits, outfit.id]);
//     setSuccess("✅ Outfit saved for this event!");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Get days in month
//   const getDaysInMonth = (date) => {
//     return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
//   };

//   // Get first day of month
//   const getFirstDayOfMonth = (date) => {
//     return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
//   };

//   // Check if date has events
//   const getEventsForDate = (date) => {
//     const dateStr = date.toISOString().split("T")[0];
//     return events.filter((e) => e.date === dateStr);
//   };

//   // Generate calendar days
//   const renderCalendar = () => {
//     const daysInMonth = getDaysInMonth(currentMonth);
//     const firstDay = getFirstDayOfMonth(currentMonth);
//     const days = [];

//     // Empty cells for days before month starts
//     for (let i = 0; i < firstDay; i++) {
//       days.push(<div key={`empty-${i}`} className="h-12 sm:h-16" />);
//     }

//     // Days of month
//     for (let d = 1; d <= daysInMonth; d++) {
//       const date = new Date(
//         currentMonth.getFullYear(),
//         currentMonth.getMonth(),
//         d,
//       );
//       const dateStr = date.toISOString().split("T")[0];
//       const dayEvents = events.filter((e) => e.date === dateStr);
//       const isToday = date.toDateString() === new Date().toDateString();

//       days.push(
//         <div
//           key={d}
//           className={`h-12 sm:h-16 p-1 rounded-lg border-2 transition-all cursor-pointer hover:border-purple-500 ${
//             isToday
//               ? "border-purple-500 bg-purple-500/10"
//               : dayEvents.length > 0
//                 ? isDark
//                   ? "border-purple-500/50 bg-purple-500/10"
//                   : "border-purple-300 bg-purple-50"
//                 : isDark
//                   ? "border-gray-700 hover:border-gray-600"
//                   : "border-gray-200 hover:border-gray-300"
//           }`}
//           onClick={() => {
//             setSelectedDate(date);
//             if (dayEvents.length > 0) {
//               setSelectedOccasion(dayEvents[0]);
//               generateOutfitsForEvent(dayEvents[0]);
//             }
//           }}
//         >
//           <div className="flex items-center justify-between">
//             <span
//               className={`text-xs sm:text-sm font-medium ${
//                 isToday ? "text-purple-500" : ""
//               }`}
//             >
//               {d}
//             </span>
//             {dayEvents.length > 0 && (
//               <span className="text-[8px] sm:text-[10px] px-1 py-0.5 bg-purple-500 text-white rounded-full">
//                 {dayEvents.length}
//               </span>
//             )}
//           </div>
//           {dayEvents.length > 0 && (
//             <div className="hidden sm:block text-[8px] truncate mt-1 text-gray-600 dark:text-gray-400">
//               {dayEvents[0].name}
//             </div>
//           )}
//         </div>,
//       );
//     }

//     return days;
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
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <CalendarDays size={14} className="sm:w-4 sm:h-4" />
//             <span>OCCASION WARDROBE PLANNER</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
//               Plan Your Perfect Outfits
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Add your upcoming events, and AI will plan complete outfits,
//             identify wardrobe gaps, and suggest what to buy.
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

//         {/* View Tabs */}
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
//             <button
//               onClick={() => setView("calendar")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 ${
//                 view === "calendar"
//                   ? "bg-purple-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <Calendar size={14} />
//               <span>Calendar</span>
//             </button>
//             <button
//               onClick={() => setView("planner")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 ${
//                 view === "planner"
//                   ? "bg-purple-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <CalendarRange size={14} />
//               <span>Planner</span>
//             </button>
//             <button
//               onClick={() => setView("wardrobe")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 ${
//                 view === "wardrobe"
//                   ? "bg-purple-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <Shirt size={14} />
//               <span>Wardrobe</span>
//             </button>
//           </div>

//           <button
//             onClick={() => setShowAddEvent(true)}
//             className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
//           >
//             <Plus size={14} />
//             <span className="hidden sm:inline">Add Event</span>
//             <span className="sm:hidden">Add</span>
//           </button>
//         </div>

//         {/* Calendar View */}
//         {view === "calendar" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//           >
//             {/* Month Navigation */}
//             <div className="flex items-center justify-between mb-4">
//               <button
//                 onClick={() =>
//                   setCurrentMonth(
//                     new Date(
//                       currentMonth.setMonth(currentMonth.getMonth() - 1),
//                     ),
//                   )
//                 }
//                 className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//               >
//                 <ArrowLeft size={16} />
//               </button>
//               <h2 className="text-sm sm:text-base font-semibold">
//                 {currentMonth.toLocaleString("default", {
//                   month: "long",
//                   year: "numeric",
//                 })}
//               </h2>
//               <button
//                 onClick={() =>
//                   setCurrentMonth(
//                     new Date(
//                       currentMonth.setMonth(currentMonth.getMonth() + 1),
//                     ),
//                   )
//                 }
//                 className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//               >
//                 <ArrowRight size={16} />
//               </button>
//             </div>

//             {/* Weekday Headers */}
//             <div className="grid grid-cols-7 gap-1 mb-2">
//               {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
//                 <div
//                   key={day}
//                   className="text-center text-xs font-medium text-gray-500"
//                 >
//                   {day}
//                 </div>
//               ))}
//             </div>

//             {/* Calendar Grid */}
//             <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>

//             {/* Legend */}
//             <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
//               <div className="flex items-center gap-2">
//                 <div className="w-3 h-3 rounded-full bg-purple-500" />
//                 <span className="text-xs">Today</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <div className="w-3 h-3 rounded-full bg-purple-300 dark:bg-purple-700" />
//                 <span className="text-xs">Has Events</span>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Planner View */}
//         {view === "planner" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="space-y-6"
//           >
//             {/* Upcoming Events */}
//             <div
//               className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">Upcoming Events</h2>

//               {upcomingEvents.length === 0 ? (
//                 <div className="text-center py-8">
//                   <Calendar size={32} className="mx-auto text-gray-400 mb-2" />
//                   <p className="text-sm text-gray-500">No upcoming events</p>
//                   <button
//                     onClick={() => setShowAddEvent(true)}
//                     className="mt-2 text-purple-500 text-sm hover:underline"
//                   >
//                     Add your first event
//                   </button>
//                 </div>
//               ) : (
//                 <div className="space-y-3">
//                   {upcomingEvents.map((event) => (
//                     <div
//                       key={event.id}
//                       className={`p-3 rounded-lg border-2 ${
//                         isDark ? "border-gray-700" : "border-gray-200"
//                       } hover:border-purple-500 transition-all cursor-pointer`}
//                       onClick={() => {
//                         setSelectedOccasion(event);
//                         generateOutfitsForEvent(event);
//                       }}
//                     >
//                       <div className="flex items-start justify-between">
//                         <div className="flex items-start gap-3">
//                           <div
//                             className={`p-2 rounded-lg`}
//                             style={{
//                               backgroundColor: INDIAN_OCCASIONS.find(
//                                 (o) => o.id === event.occasion,
//                               )?.bgColor,
//                             }}
//                           >
//                             {(() => {
//                               const occasionIcon = INDIAN_OCCASIONS.find(
//                                 (o) => o.id === event.occasion,
//                               )?.icon;
//                               const IconComponent = occasionIcon || Calendar;
//                               return (
//                                 <IconComponent
//                                   size={16}
//                                   style={{
//                                     color: INDIAN_OCCASIONS.find(
//                                       (o) => o.id === event.occasion,
//                                     )?.color,
//                                   }}
//                                 />
//                               );
//                             })()}
//                           </div>
//                           <div>
//                             <h3 className="text-sm font-semibold">
//                               {event.name}
//                             </h3>
//                             <p className="text-xs text-gray-500">
//                               {new Date(event.date).toLocaleDateString(
//                                 "en-IN",
//                                 {
//                                   day: "numeric",
//                                   month: "short",
//                                   year: "numeric",
//                                 },
//                               )}{" "}
//                               at {event.time}
//                             </p>
//                             <p className="text-xs text-gray-500 mt-1">
//                               {event.location}
//                             </p>
//                           </div>
//                         </div>
//                         <div className="flex items-center gap-1">
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               markCompleted(event.id);
//                             }}
//                             className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                             title="Mark as completed"
//                           >
//                             <CheckCircle size={12} className="text-green-500" />
//                           </button>
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               deleteEvent(event.id);
//                             }}
//                             className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                           >
//                             <Trash2 size={12} className="text-red-500" />
//                           </button>
//                         </div>
//                       </div>

//                       {/* Dress Code & Budget */}
//                       <div className="flex flex-wrap gap-2 mt-2">
//                         <span className="text-[10px] px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full">
//                           {event.dressCode}
//                         </span>
//                         <span className="text-[10px] px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full">
//                           Budget: ₹{event.budget}
//                         </span>
//                         <span className="text-[10px] px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full">
//                           {event.guests} guests
//                         </span>
//                       </div>

//                       {/* Days left */}
//                       <div className="mt-2 text-[10px] text-gray-500">
//                         {Math.ceil(
//                           (new Date(event.date) - new Date()) /
//                             (1000 * 60 * 60 * 24),
//                         )}{" "}
//                         days left
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Wardrobe Gap Analysis */}
//             {wardrobeGaps.length > 0 && (
//               <div
//                 className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 <div className="flex items-center justify-between mb-4">
//                   <h2 className="text-sm font-semibold">Wardrobe Gaps</h2>
//                   <button
//                     onClick={() => setShowGapAnalysis(!showGapAnalysis)}
//                     className="text-xs text-purple-500 hover:underline"
//                   >
//                     {showGapAnalysis ? "Hide" : "Show"} details
//                   </button>
//                 </div>

//                 <AnimatePresence>
//                   {showGapAnalysis && (
//                     <motion.div
//                       initial={{ opacity: 0, height: 0 }}
//                       animate={{ opacity: 1, height: "auto" }}
//                       exit={{ opacity: 0, height: 0 }}
//                       className="space-y-3"
//                     >
//                       {wardrobeGaps.map((gap, index) => (
//                         <div
//                           key={index}
//                           className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
//                         >
//                           <p className="text-xs font-medium text-yellow-700 dark:text-yellow-400 mb-1">
//                             Missing items for {gap.occasion}
//                           </p>
//                           <p className="text-[10px] text-gray-600 dark:text-gray-400 mb-2">
//                             {gap.suggestion}
//                           </p>
//                           <div className="flex gap-2">
//                             {gap.recommendedItems.map((item, i) => (
//                               <span
//                                 key={i}
//                                 className="text-[8px] px-2 py-1 bg-white dark:bg-gray-700 rounded-full"
//                               >
//                                 {item}
//                               </span>
//                             ))}
//                           </div>
//                         </div>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             )}

//             {/* Generated Outfits */}
//             {selectedOccasion && generatedOutfits.length > 0 && (
//               <div
//                 className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 <h2 className="text-sm font-semibold mb-4">
//                   AI Outfits for {selectedOccasion.name}
//                 </h2>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   {generatedOutfits.map((outfit) => (
//                     <div
//                       key={outfit.id}
//                       className={`p-3 rounded-lg border-2 ${
//                         isDark ? "border-gray-700" : "border-gray-200"
//                       } hover:border-purple-500 transition-all`}
//                     >
//                       <div className="flex gap-3">
//                         <div
//                           className="w-16 h-16 rounded-lg bg-cover bg-center flex-shrink-0"
//                           style={{ backgroundImage: `url(${outfit.image})` }}
//                         />
//                         <div className="flex-1">
//                           <h3 className="text-xs font-semibold">
//                             {outfit.name}
//                           </h3>
//                           <p className="text-[10px] text-gray-500 mt-1">
//                             {outfit.items.length} items • ₹{outfit.totalPrice}
//                           </p>
//                           <div className="flex gap-2 mt-2">
//                             <button
//                               onClick={() => saveOutfit(outfit)}
//                               className="text-[8px] px-2 py-1 bg-purple-500 text-white rounded hover:bg-purple-600 transition-all"
//                             >
//                               Save Outfit
//                             </button>
//                             <button className="text-[8px] px-2 py-1 border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
//                               View Details
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </motion.div>
//         )}

//         {/* Wardrobe View */}
//         {view === "wardrobe" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className={`rounded-xl p-4 sm:p-6 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//           >
//             <h2 className="text-sm font-semibold mb-4">
//               Your Occasion-Ready Items
//             </h2>

//             <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
//               {wardrobeItems.map((item) => (
//                 <div
//                   key={item.id}
//                   className={`p-3 rounded-lg border-2 ${
//                     isDark ? "border-gray-700" : "border-gray-200"
//                   } hover:border-purple-500 transition-all`}
//                 >
//                   <div
//                     className="h-20 bg-cover bg-center rounded-lg mb-2"
//                     style={{ backgroundImage: `url(${item.image})` }}
//                   />
//                   <h3 className="text-xs font-semibold truncate">
//                     {item.name}
//                   </h3>
//                   <p className="text-[10px] text-gray-500">₹{item.price}</p>
//                   <div className="flex flex-wrap gap-1 mt-1">
//                     {item.occasion.slice(0, 2).map((occ) => (
//                       <span
//                         key={occ}
//                         className="text-[8px] px-1 py-0.5 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded"
//                       >
//                         {occ}
//                       </span>
//                     ))}
//                   </div>
//                   <p className="text-[8px] text-gray-500 mt-1">
//                     Last worn: {item.lastWorn}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </motion.div>
//         )}

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       {/* Add Event Modal */}
//       <AnimatePresence>
//         {showAddEvent && (
//           <Modal isOpen={showAddEvent} onClose={() => setShowAddEvent(false)}>
//             <h2 className="text-lg font-bold mb-4">Add New Event</h2>

//             <div className="space-y-4">
//               {/* Event Name */}
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Event Name *
//                 </label>
//                 <input
//                   type="text"
//                   value={newEvent.name}
//                   onChange={(e) =>
//                     setNewEvent({ ...newEvent, name: e.target.value })
//                   }
//                   placeholder="e.g., Cousin's Wedding"
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-purple-500 focus:outline-none`}
//                 />
//               </div>

//               {/* Date and Time */}
//               <div className="grid grid-cols-2 gap-2">
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Date *
//                   </label>
//                   <input
//                     type="date"
//                     value={newEvent.date}
//                     onChange={(e) =>
//                       setNewEvent({ ...newEvent, date: e.target.value })
//                     }
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-purple-500 focus:outline-none`}
//                   />
//                 </div>
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">Time</label>
//                   <input
//                     type="time"
//                     value={newEvent.time}
//                     onChange={(e) =>
//                       setNewEvent({ ...newEvent, time: e.target.value })
//                     }
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-purple-500 focus:outline-none`}
//                   />
//                 </div>
//               </div>

//               {/* Occasion Type */}
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Occasion Type *
//                 </label>
//                 <select
//                   value={newEvent.occasion}
//                   onChange={(e) =>
//                     setNewEvent({ ...newEvent, occasion: e.target.value })
//                   }
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-purple-500 focus:outline-none`}
//                 >
//                   <option value="">Select occasion</option>
//                   {INDIAN_OCCASIONS.map((occ) => (
//                     <option key={occ.id} value={occ.id}>
//                       {occ.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Location and Guests */}
//               <div className="grid grid-cols-2 gap-2">
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Location
//                   </label>
//                   <input
//                     type="text"
//                     value={newEvent.location}
//                     onChange={(e) =>
//                       setNewEvent({ ...newEvent, location: e.target.value })
//                     }
//                     placeholder="City/Venue"
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-purple-500 focus:outline-none`}
//                   />
//                 </div>
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Guests
//                   </label>
//                   <input
//                     type="text"
//                     value={newEvent.guests}
//                     onChange={(e) =>
//                       setNewEvent({ ...newEvent, guests: e.target.value })
//                     }
//                     placeholder="e.g., 50"
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-purple-500 focus:outline-none`}
//                   />
//                 </div>
//               </div>

//               {/* Dress Code and Budget */}
//               <div className="grid grid-cols-2 gap-2">
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Dress Code
//                   </label>
//                   <input
//                     type="text"
//                     value={newEvent.dressCode}
//                     onChange={(e) =>
//                       setNewEvent({ ...newEvent, dressCode: e.target.value })
//                     }
//                     placeholder="e.g., Traditional"
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-purple-500 focus:outline-none`}
//                   />
//                 </div>
//                 <div>
//                   <label className="text-xs font-medium mb-1 block">
//                     Budget (₹)
//                   </label>
//                   <input
//                     type="number"
//                     value={newEvent.budget}
//                     onChange={(e) =>
//                       setNewEvent({ ...newEvent, budget: e.target.value })
//                     }
//                     placeholder="e.g., 5000"
//                     className={`w-full p-2 text-xs rounded-lg border ${
//                       isDark
//                         ? "bg-gray-700 border-gray-600 text-white"
//                         : "bg-white border-gray-200"
//                     } focus:border-purple-500 focus:outline-none`}
//                   />
//                 </div>
//               </div>

//               {/* Notes */}
//               <div>
//                 <label className="text-xs font-medium mb-1 block">Notes</label>
//                 <textarea
//                   value={newEvent.notes}
//                   onChange={(e) =>
//                     setNewEvent({ ...newEvent, notes: e.target.value })
//                   }
//                   rows={2}
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-purple-500 focus:outline-none`}
//                 />
//               </div>

//               {/* Reminder */}
//               <label className="flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   checked={newEvent.reminder}
//                   onChange={(e) =>
//                     setNewEvent({ ...newEvent, reminder: e.target.checked })
//                   }
//                   className="rounded border-gray-300 text-purple-500 focus:ring-purple-500"
//                 />
//                 <span className="text-xs">Set reminder for this event</span>
//               </label>

//               {/* Actions */}
//               <div className="flex gap-2 pt-2">
//                 <button
//                   onClick={handleAddEvent}
//                   className="flex-1 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
//                 >
//                   Add Event
//                 </button>
//                 <button
//                   onClick={() => setShowAddEvent(false)}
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

// export default AIOccasionPlanner;
// src/pages/ai-stylist/AIOccasionPlanner.jsx
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// Icons
import {
  Calendar,
  CalendarDays,
  CalendarRange,
  Clock,
  MapPin,
  Users,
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
  Sun,
  Moon,
  Cloud,
  CloudRain,
  Wind,
  Thermometer,
  Briefcase,
  HeartHandshake,
  PartyPopper,
  Flower2,
  Leaf,
  Shirt,
  Footprints,
  Watch,
  Gem,
  Umbrella,
  Coffee,
  Award,
  Zap,
  Crown,
  Medal,
  Trophy,
  Star,
  TrendingUp,
  Bell,
  BellOff,
  Settings,
  RefreshCw,
} from "lucide-react";

// ==================== COMMON COMPONENTS - FIXED PATHS ====================
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
// import SectionHeader from "../../components/common/SectionHeader";

// --
// import FilterBar from "../../components/common/FilterBar";
// import LoadingSkeleton from "../../components/common/LoadingSkeleton";
// import EmptyState from "../../components/common/EmptyState";
// import ErrorFallback from "../../components/common/ErrorFallback";
// import BackButton from "../../components/common/BackButton";
// import Modal from "../../components/common/Modal";
// import Tooltip from "../../components/common/Tooltip";
// import ProgressIndicator from "../../components/common/ProgressIndicator";
// import Pagination from "../../components/common/Pagination";
// import SortDropdown from "../../components/common/SortDropdown";
import SectionHeader from "./components/common/SectionHeader";
import FilterBar from "./components/common/FilterBar";
import LoadingSkeleton from "./components/common/LoadingSkeleton";
import EmptyState from "./components/common/EmptyState";
import ErrorFallback from "./components/common/ErrorFallback";
import BackButton from "./components/common/BackButton";
import Tooltip from "./components/common/Tooltip";
import ProgressIndicator from "./components/common/ProgressIndicator";
import Pagination from "./components/common/Pagination";
import SortDropdown from "./components/common/SortDropdown";
import Modal from "./components/common/Modal";
// ==================== CORE COMPONENTS - FIXED PATHS ====================
import OccasionSelector from "./components/core/OccasionSelector";
import FestivalSelector from "./components/core/FestivalSelector";
import WeatherWidget from "./components/core/WeatherWidget";
import MoodSelector from "./components/core/MoodSelector";

// ==================== CALENDAR COMPONENTS - FIXED PATHS ====================
import OccasionCalendar from "./components/calendar/OccasionCalendar";
import EventForm from "./components/calendar/EventForm";
import DailyOutfitCard from "./components/calendar/DailyOutfitCard";
import WeekPlanner from "./components/calendar/WeekPlanner";
import WeatherForecast from "./components/calendar/WeatherForecast";

// ==================== OUTFIT COMPONENTS - FIXED PATHS ====================
import OutfitDisplay from "./components/outfit/OutfitDisplay";
import OutfitCard from "./components/outfit/OutfitCard";
import OutfitActions from "./components/outfit/OutfitActions";
import OutfitRating from "./components/outfit/OutfitRating";
import ItemCard from "./components/outfit/ItemCard";

// ==================== AI COMPONENTS - FIXED PATHS ====================
import AISuggestions from "./components/ai/AISuggestions";
import AIRecommendationBadge from "./components/ai/AIRecommendationBadge";
import StyleExplanation from "./components/ai/StyleExplanation";
import AIThinkingAnimation from "./components/ai/AIThinkingAnimation";

// ==================== SOCIAL COMPONENTS - FIXED PATHS ====================
import ShareOutfit from "./components/social/ShareOutfit";
import SaveCollection from "./components/social/SaveCollection";

// ==================== HOOKS & CONTEXT - FIXED PATHS ====================
// import useWeather from "../../hooks/useWeather";
// import useFestival from "../../hooks/useFestival";
// import useOutfitGenerator from "../../hooks/useAIOutfit";
// import { useWardrobe } from "../../context/WardrobeContext";
// import { useAIOutfit as useAIOutfitContext } from "../../context/AIOutfitContext";
// ==================== HOOKS & CONTEXT - FIXED PATHS ====================
// Local to ai-stylist feature:
import useWeather from "./hooks/useWeather";
import useFestival from "./hooks/useFestival";
import useOutfitGenerator from "./hooks/useAIOutfit";
import { useWardrobe } from "./context/WardrobeContext";
import { useAIOutfit as useAIOutfitContext } from "./context/AIOutfitContext";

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

// Indian occasions and festivals
const INDIAN_OCCASIONS = [
  {
    id: "wedding",
    name: "Wedding",
    icon: HeartHandshake,
    color: "#ec4899",
    bgColor: "rgba(236,72,153,0.1)",
    emoji: "💒",
    dressCode: "Traditional/Ethnic",
    advanceDays: 30,
  },
  {
    id: "festival",
    name: "Festival",
    icon: Flower2,
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.1)",
    emoji: "🎪",
    dressCode: "Festive/Traditional",
    advanceDays: 15,
  },
  {
    id: "party",
    name: "Party",
    icon: PartyPopper,
    color: "#8b5cf6",
    bgColor: "rgba(139,92,246,0.1)",
    emoji: "🎉",
    dressCode: "Party/Cocktail",
    advanceDays: 7,
  },
  {
    id: "date",
    name: "Date Night",
    icon: Heart,
    color: "#ef4444",
    bgColor: "rgba(239,68,68,0.1)",
    emoji: "💑",
    dressCode: "Smart Casual",
    advanceDays: 3,
  },
  {
    id: "interview",
    name: "Interview",
    icon: Briefcase,
    color: "#3b82f6",
    bgColor: "rgba(59,130,246,0.1)",
    emoji: "💼",
    dressCode: "Formal/Professional",
    advanceDays: 5,
  },
  {
    id: "office",
    name: "Office Meeting",
    icon: Users,
    color: "#10b981",
    bgColor: "rgba(16,185,129,0.1)",
    emoji: "🤝",
    dressCode: "Business Formal",
    advanceDays: 2,
  },
  {
    id: "dinner",
    name: "Dinner",
    icon: Coffee,
    color: "#f97316",
    bgColor: "rgba(249,115,22,0.1)",
    emoji: "🍽️",
    dressCode: "Smart Casual",
    advanceDays: 2,
  },
  {
    id: "beach",
    name: "Beach Day",
    icon: Umbrella,
    color: "#0ea5e9",
    bgColor: "rgba(14,165,233,0.1)",
    emoji: "🏖️",
    dressCode: "Casual/Beachwear",
    advanceDays: 5,
  },
  {
    id: "travel",
    name: "Travel",
    icon: MapPin,
    color: "#64748b",
    bgColor: "rgba(100,116,139,0.1)",
    emoji: "✈️",
    dressCode: "Comfortable Travel",
    advanceDays: 3,
  },
  {
    id: "sports",
    name: "Sports Event",
    icon: Trophy,
    color: "#f97316",
    bgColor: "rgba(249,115,22,0.1)",
    emoji: "⚽",
    dressCode: "Casual/Sporty",
    advanceDays: 2,
  },
  {
    id: "puja",
    name: "Puja/Ceremony",
    icon: Flower2,
    color: "#d97706",
    bgColor: "rgba(217,119,6,0.1)",
    emoji: "🛕",
    dressCode: "Traditional",
    advanceDays: 3,
  },
  {
    id: "anniversary",
    name: "Anniversary",
    icon: Gift,
    color: "#ec4899",
    bgColor: "rgba(236,72,153,0.1)",
    emoji: "🎎",
    dressCode: "Romantic/Formal",
    advanceDays: 14,
  },
  {
    id: "birthday",
    name: "Birthday",
    icon: Gift,
    color: "#f43f5e",
    bgColor: "rgba(244,63,94,0.1)",
    emoji: "🎂",
    dressCode: "Party/Fun",
    advanceDays: 7,
  },
  {
    id: "reunion",
    name: "Reunion",
    icon: Users,
    color: "#8b5cf6",
    bgColor: "rgba(139,92,246,0.1)",
    emoji: "👥",
    dressCode: "Smart Casual",
    advanceDays: 10,
  },
];

// Sample wardrobe items
const WARDROBE_ITEMS = [
  {
    id: 1,
    name: "Maroon Silk Saree",
    category: "ethnic",
    occasion: ["wedding", "festival", "party"],
    price: 5999,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
    lastWorn: "2024-02-15",
    wearCount: 3,
  },
  {
    id: 2,
    name: "Navy Blue Suit",
    category: "formal",
    occasion: ["interview", "office", "wedding"],
    price: 8999,
    image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    lastWorn: "2024-03-01",
    wearCount: 8,
  },
  {
    id: 3,
    name: "White Linen Shirt",
    category: "casual",
    occasion: ["date", "dinner", "travel"],
    price: 1299,
    image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
    lastWorn: "2024-03-10",
    wearCount: 15,
  },
  {
    id: 4,
    name: "Black Party Dress",
    category: "party",
    occasion: ["party", "date", "anniversary"],
    price: 3999,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
    lastWorn: "2024-02-28",
    wearCount: 5,
  },
  {
    id: 5,
    name: "Gold Necklace Set",
    category: "accessory",
    occasion: ["wedding", "festival", "party"],
    price: 14999,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500",
    lastWorn: "2024-02-15",
    wearCount: 2,
  },
];

// Sample outfits
const SAMPLE_OUTFITS = [
  {
    id: 101,
    name: "Wedding Guest Elegance",
    occasion: "wedding",
    items: [1, 5],
    totalPrice: 20998,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500",
  },
  {
    id: 102,
    name: "Office Ready",
    occasion: "interview",
    items: [2],
    totalPrice: 8999,
    image: "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
  },
  {
    id: 103,
    name: "Date Night Look",
    occasion: "date",
    items: [3, 4],
    totalPrice: 5298,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500",
  },
];

const AIOccasionPlanner = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // Hooks and context
  const wardrobeContext = useWardrobe() || {};
  const { items: wardrobeItems = WARDROBE_ITEMS, addToSaved = () => {} } =
    wardrobeContext;
  const weatherHook = useWeather() || {};
  const { weatherData, fetchWeather } = weatherHook;
  const festivalHook = useFestival() || {};
  const { currentFestival, upcomingFestivals } = festivalHook;
  const outfitGenerator = useOutfitGenerator() || {};
  const { generateOutfit, isGenerating } = outfitGenerator;
  const aiOutfitContext = useAIOutfitContext() || {};
  const { outfits: aiOutfits = [] } = aiOutfitContext;

  // State
  const [view, setView] = useState("calendar");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  const [generatedOutfits, setGeneratedOutfits] = useState([]);
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [wardrobeGaps, setWardrobeGaps] = useState([]);
  const [showGapAnalysis, setShowGapAnalysis] = useState(false);

  // Filters & sorting
  const [filters, setFilters] = useState({ occasion: "all", month: "all" });
  const [sortBy, setSortBy] = useState("date");

  // New event form
  const [newEvent, setNewEvent] = useState({
    name: "",
    date: "",
    time: "",
    occasion: "",
    location: "",
    guests: "",
    dressCode: "",
    budget: "",
    notes: "",
    reminder: true,
  });

  // Sample events
  useEffect(() => {
    const sampleEvents = [
      {
        id: 1,
        name: "Cousin's Wedding",
        date: "2025-04-15",
        time: "19:00",
        occasion: "wedding",
        location: "Jaipur",
        guests: "200+",
        dressCode: "Traditional",
        budget: 15000,
        notes: "Sangeet night before",
        reminder: true,
        completed: false,
      },
      {
        id: 2,
        name: "Job Interview",
        date: "2025-03-25",
        time: "10:30",
        occasion: "interview",
        location: "Bangalore",
        guests: "3 panelists",
        dressCode: "Formal",
        budget: 5000,
        notes: "Tech company",
        reminder: true,
        completed: false,
      },
      {
        id: 3,
        name: "Diwali Party",
        date: "2025-10-20",
        time: "18:00",
        occasion: "festival",
        location: "Mumbai",
        guests: "50",
        dressCode: "Festive",
        budget: 8000,
        notes: "Office party",
        reminder: true,
        completed: false,
      },
      {
        id: 4,
        name: "Anniversary Dinner",
        date: "2025-05-10",
        time: "20:00",
        occasion: "date",
        location: "Sea View Restaurant",
        guests: "2",
        dressCode: "Smart Casual",
        budget: 3000,
        notes: "Book window table",
        reminder: true,
        completed: false,
      },
    ];
    setEvents(sampleEvents);
  }, []);

  // Upcoming events
  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const upcoming = events
      .filter((e) => !e.completed && new Date(e.date) >= today)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 5);
    setUpcomingEvents(upcoming);
  }, [events]);

  // Wardrobe gaps
  useEffect(() => {
    const gaps = [];
    const eventTypes = [...new Set(upcomingEvents.map((e) => e.occasion))];
    eventTypes.forEach((occasion) => {
      const needed = wardrobeItems.filter((item) =>
        item.occasion?.includes(occasion),
      );
      if (needed.length === 0) {
        gaps.push({
          occasion,
          missing: true,
          suggestion: `No items for ${occasion} events`,
          recommendedItems: ["Buy traditional wear", "Get accessories"],
        });
      }
    });
    setWardrobeGaps(gaps);
  }, [upcomingEvents, wardrobeItems]);

  // Generate outfits
  const generateOutfitsForEvent = (event) => {
    setLoading(true);
    setSelectedOccasion(event);
    setTimeout(() => {
      const outfits = SAMPLE_OUTFITS.filter(
        (o) => o.occasion === event.occasion,
      );
      setGeneratedOutfits(outfits);
      setLoading(false);
    }, 1500);
  };

  // Add event
  const handleAddEvent = () => {
    if (!newEvent.name || !newEvent.date || !newEvent.occasion) {
      setError("Please fill all required fields");
      setTimeout(() => setError(""), 3000);
      return;
    }
    const event = { id: Date.now(), ...newEvent, completed: false };
    setEvents([...events, event]);
    setShowAddEvent(false);
    setNewEvent({
      name: "",
      date: "",
      time: "",
      occasion: "",
      location: "",
      guests: "",
      dressCode: "",
      budget: "",
      notes: "",
      reminder: true,
    });
    setSuccess("✅ Event added!");
    setTimeout(() => setSuccess(""), 3000);
  };

  // Delete event
  const deleteEvent = (id, e) => {
    e?.stopPropagation();
    if (window.confirm("Delete this event?")) {
      setEvents(events.filter((e) => e.id !== id));
      setSuccess("✅ Event deleted");
      setTimeout(() => setSuccess(""), 2000);
    }
  };

  // Mark completed
  const markCompleted = (id, e) => {
    e?.stopPropagation();
    setEvents(events.map((e) => (e.id === id ? { ...e, completed: true } : e)));
    setSuccess("✅ Event completed");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Save outfit
  const saveOutfit = (outfit) => {
    setSavedOutfits([...savedOutfits, outfit.id]);
    setSuccess("✅ Outfit saved!");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Calendar helpers
  const getDaysInMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) =>
    new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split("T")[0];
    return events.filter((e) => e.date === dateStr);
  };

  return (
    <div
      className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
        {/* Header */}
        <SectionHeader
          title="Plan Your Perfect Outfits"
          subtitle="Add your upcoming events, and AI will plan complete outfits, identify wardrobe gaps, and suggest what to buy."
          variant="featured"
          align="center"
          badge={{ text: "OCCASION WARDROBE PLANNER", icon: CalendarDays }}
          gradient="from-purple-500 to-pink-500"
          className="mb-6"
        />

        {/* Back button */}
        <BackButton
          onClick={() => window.history.back()}
          label="Back"
          className="mb-4"
        />

        {/* Toasts */}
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
              <ErrorFallback
                error={error}
                resetError={() => setError("")}
                variant="default"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading */}
        <AnimatePresence>
          {loading && (
            <AIThinkingAnimation
              isThinking={true}
              messages={[
                "Analyzing event...",
                "Finding perfect outfits...",
                "Matching wardrobe...",
              ]}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            />
          )}
        </AnimatePresence>

        {/* Festival banner */}
        {currentFestival && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-3 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-lg border border-orange-500/20 flex items-center gap-2"
          >
            <Flower2 className="w-4 h-4 text-orange-500" />
            <span className="text-xs sm:text-sm font-medium">
              {currentFestival.name} is coming! Plan your festive outfits. 🎉
            </span>
          </motion.div>
        )}

        {/* View Tabs + Add button */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            <button
              onClick={() => setView("calendar")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 ${
                view === "calendar"
                  ? "bg-purple-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <Calendar size={14} />
              Calendar
            </button>
            <button
              onClick={() => setView("planner")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 ${
                view === "planner"
                  ? "bg-purple-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <CalendarRange size={14} />
              Planner
            </button>
            <button
              onClick={() => setView("wardrobe")}
              className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 ${
                view === "wardrobe"
                  ? "bg-purple-500 text-white"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <Shirt size={14} />
              Wardrobe
            </button>
          </div>
          <button
            onClick={() => setShowAddEvent(true)}
            className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-xs sm:text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <Plus size={14} />
            Add Event
          </button>
        </div>

        {/* ===== CALENDAR VIEW ===== */}
        {view === "calendar" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`rounded-xl p-4 sm:p-6 ${
              isDark ? "bg-gray-800" : "bg-white"
            } shadow-lg`}
          >
            {/* Month nav */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.setMonth(currentMonth.getMonth() - 1),
                    ),
                  )
                }
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <ArrowLeft size={16} />
              </button>
              <h2 className="text-sm sm:text-base font-semibold">
                {currentMonth.toLocaleString("default", {
                  month: "long",
                  year: "numeric",
                })}
              </h2>
              <button
                onClick={() =>
                  setCurrentMonth(
                    new Date(
                      currentMonth.setMonth(currentMonth.getMonth() + 1),
                    ),
                  )
                }
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-gray-500"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {(() => {
                const daysInMonth = getDaysInMonth(currentMonth);
                const firstDay = getFirstDayOfMonth(currentMonth);
                const days = [];
                for (let i = 0; i < firstDay; i++)
                  days.push(
                    <div key={`empty-${i}`} className="h-12 sm:h-16" />,
                  );
                for (let d = 1; d <= daysInMonth; d++) {
                  const date = new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth(),
                    d,
                  );
                  const dateStr = date.toISOString().split("T")[0];
                  const dayEvents = events.filter((e) => e.date === dateStr);
                  const isToday =
                    date.toDateString() === new Date().toDateString();
                  days.push(
                    <div
                      key={d}
                      className={`h-12 sm:h-16 p-1 rounded-lg border-2 transition-all cursor-pointer hover:border-purple-500 ${
                        isToday
                          ? "border-purple-500 bg-purple-500/10"
                          : dayEvents.length > 0
                            ? isDark
                              ? "border-purple-500/50 bg-purple-500/10"
                              : "border-purple-300 bg-purple-50"
                            : isDark
                              ? "border-gray-700 hover:border-gray-600"
                              : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => {
                        setSelectedDate(date);
                        if (dayEvents.length > 0) {
                          setSelectedOccasion(dayEvents[0]);
                          generateOutfitsForEvent(dayEvents[0]);
                        }
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs sm:text-sm font-medium ${
                            isToday ? "text-purple-500" : ""
                          }`}
                        >
                          {d}
                        </span>
                        {dayEvents.length > 0 && (
                          <span className="text-[8px] sm:text-[10px] px-1 py-0.5 bg-purple-500 text-white rounded-full">
                            {dayEvents.length}
                          </span>
                        )}
                      </div>
                      {dayEvents.length > 0 && (
                        <div className="hidden sm:block text-[8px] truncate mt-1 text-gray-600 dark:text-gray-400">
                          {dayEvents[0].name}
                        </div>
                      )}
                    </div>,
                  );
                }
                return days;
              })()}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500" />
                <span className="text-xs">Today</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-300 dark:bg-purple-700" />
                <span className="text-xs">Has Events</span>
              </div>
            </div>

            {/* Weather widget */}
            {selectedDate && (
              <WeatherWidget
                value={weatherData}
                city="Mumbai"
                onCityChange={() => {}}
                weatherData={weatherData}
                loading={false}
                className="mt-4"
              />
            )}
          </motion.div>
        )}

        {/* ===== PLANNER VIEW ===== */}
        {view === "planner" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            {/* Upcoming Events */}
            <div
              className={`rounded-xl p-4 sm:p-6 ${
                isDark ? "bg-gray-800" : "bg-white"
              } shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-4">Upcoming Events</h2>
              {upcomingEvents.length === 0 ? (
                <EmptyState
                  title="No upcoming events"
                  description="Add your first event to get started"
                  icon={Calendar}
                  actionLabel="Add Event"
                  onAction={() => setShowAddEvent(true)}
                />
              ) : (
                <div className="space-y-3">
                  {upcomingEvents.map((event) => {
                    const occ =
                      INDIAN_OCCASIONS.find((o) => o.id === event.occasion) ||
                      {};
                    const IconComp = occ.icon || Calendar;
                    return (
                      <div
                        key={event.id}
                        className={`p-3 rounded-lg border-2 ${
                          isDark ? "border-gray-700" : "border-gray-200"
                        } hover:border-purple-500 transition-all cursor-pointer`}
                        onClick={() => {
                          setSelectedOccasion(event);
                          generateOutfitsForEvent(event);
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <div
                              className="p-2 rounded-lg"
                              style={{ backgroundColor: occ.bgColor }}
                            >
                              <IconComp
                                size={16}
                                style={{ color: occ.color }}
                              />
                            </div>
                            <div>
                              <h3 className="text-sm font-semibold">
                                {event.name}
                              </h3>
                              <p className="text-xs text-gray-500">
                                {new Date(event.date).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  },
                                )}{" "}
                                at {event.time}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                {event.location}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={(e) => markCompleted(event.id, e)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                              <CheckCircle
                                size={12}
                                className="text-green-500"
                              />
                            </button>
                            <button
                              onClick={(e) => deleteEvent(event.id, e)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                              <Trash2 size={12} className="text-red-500" />
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-[10px] px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full">
                            {event.dressCode}
                          </span>
                          <span className="text-[10px] px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full">
                            ₹{event.budget}
                          </span>
                          <span className="text-[10px] px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full">
                            {event.guests} guests
                          </span>
                        </div>
                        <div className="mt-2 text-[10px] text-gray-500">
                          {Math.ceil(
                            (new Date(event.date) - new Date()) /
                              (1000 * 60 * 60 * 24),
                          )}{" "}
                          days left
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Filters and sort */}
            <div
              className={`rounded-xl p-4 ${
                isDark ? "bg-gray-800" : "bg-white"
              } shadow-lg`}
            >
              <FilterBar
                filters={[
                  {
                    id: "occasion",
                    label: "Occasion",
                    type: "select",
                    options: [
                      { id: "all", label: "All" },
                      ...INDIAN_OCCASIONS.map((o) => ({
                        id: o.id,
                        label: o.name,
                      })),
                    ],
                  },
                ]}
                activeFilters={filters}
                onFilterChange={(key, val) =>
                  setFilters((prev) => ({ ...prev, [key]: val }))
                }
              />
              <SortDropdown
                options={[
                  { id: "date", label: "Date" },
                  { id: "name", label: "Name" },
                ]}
                value={sortBy}
                onChange={setSortBy}
                className="mt-2"
              />
            </div>

            {/* Wardrobe Gaps */}
            {wardrobeGaps.length > 0 && (
              <div
                className={`rounded-xl p-4 sm:p-6 ${
                  isDark ? "bg-gray-800" : "bg-white"
                } shadow-lg`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold">Wardrobe Gaps</h2>
                  <button
                    onClick={() => setShowGapAnalysis(!showGapAnalysis)}
                    className="text-xs text-purple-500 hover:underline"
                  >
                    {showGapAnalysis ? "Hide" : "Show"} details
                  </button>
                </div>
                <AnimatePresence>
                  {showGapAnalysis && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3"
                    >
                      {wardrobeGaps.map((gap, i) => (
                        <div
                          key={i}
                          className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
                        >
                          <p className="text-xs font-medium text-yellow-700 dark:text-yellow-400 mb-1">
                            Missing items for {gap.occasion}
                          </p>
                          <p className="text-[10px] text-gray-600 dark:text-gray-400 mb-2">
                            {gap.suggestion}
                          </p>
                          <div className="flex gap-2">
                            {gap.recommendedItems.map((item, idx) => (
                              <span
                                key={idx}
                                className="text-[8px] px-2 py-1 bg-white dark:bg-gray-700 rounded-full"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Generated Outfits */}
            {selectedOccasion && generatedOutfits.length > 0 && (
              <div
                className={`rounded-xl p-4 sm:p-6 ${
                  isDark ? "bg-gray-800" : "bg-white"
                } shadow-lg`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold">
                    AI Outfits for {selectedOccasion.name}
                  </h2>
                  <AIRecommendationBadge score={95} size="sm" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {generatedOutfits.map((outfit) => (
                    <OutfitCard
                      key={outfit.id}
                      outfit={outfit}
                      onSave={() => saveOutfit(outfit)}
                      onShare={() => {}}
                      onLike={() => {}}
                      showMatchScore={true}
                    >
                      {/* Using OutfitActions inside card */}
                      <OutfitActions
                        outfit={outfit}
                        onSave={() => saveOutfit(outfit)}
                        onShare={() => {}}
                        onLike={() => {}}
                        layout="horizontal"
                        size="sm"
                      />
                    </OutfitCard>
                  ))}
                </div>
                {/* StyleExplanation and AISuggestions */}
                <StyleExplanation
                  outfit={{ items: generatedOutfits }}
                  preferences={{}}
                  className="mt-4"
                />
                <AISuggestions
                  suggestions={[
                    "Add accessories",
                    "Try gold jewelry",
                    "Nude heels work well",
                  ]}
                  onSuggestionClick={(s) => {
                    setSuccess(`✨ ${s}`);
                    setTimeout(() => setSuccess(""), 2000);
                  }}
                  className="mt-4"
                />
                {/* Social share/save */}
                <div className="flex gap-2 mt-4">
                  <ShareOutfit
                    outfit={selectedOccasion}
                    onShare={() => setSuccess("Shared!")}
                    isOpen={false}
                  />
                  <SaveCollection
                    item={selectedOccasion}
                    onSave={() => setSuccess("Saved!")}
                    isSaved={false}
                    isOpen={false}
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* ===== WARDROBE VIEW ===== */}
        {view === "wardrobe" && (
          <motion.div
            variants={animations.fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`rounded-xl p-4 sm:p-6 ${
              isDark ? "bg-gray-800" : "bg-white"
            } shadow-lg`}
          >
            <h2 className="text-sm font-semibold mb-4">
              Your Occasion-Ready Items
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {wardrobeItems.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  onAddToCart={() => {}}
                  onQuickView={() => {}}
                  size="sm"
                >
                  <OutfitRating
                    outfitId={item.id}
                    initialRating={4.5}
                    totalRatings={10}
                  />
                </ItemCard>
              ))}
            </div>
          </motion.div>
        )}

        {/* Pagination and Progress */}
        <Pagination
          currentPage={1}
          totalPages={5}
          onPageChange={() => {}}
          className="mt-6"
        />
        <ProgressIndicator
          steps={[{ label: "Plan" }, { label: "Shop" }, { label: "Wear" }]}
          currentStep={1}
          className="mt-4"
        />
      </main>

      {/* ✅ FIXED MODAL: EventForm with proper props */}
      <AnimatePresence>
        {showAddEvent && (
          <Modal isOpen={showAddEvent} onClose={() => setShowAddEvent(false)}>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-md mx-auto">
              <EventForm
                event={newEvent}
                onSubmit={handleAddEvent}
                onCancel={() => setShowAddEvent(false)}
                isOpen={showAddEvent}
              />
            </div>
          </Modal>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AIOccasionPlanner;
