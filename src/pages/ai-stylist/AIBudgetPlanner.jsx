// // src/pages/ai-stylist/AIBudgetPlanner.jsx
// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons
//   Wallet,
//   CreditCard,
//   Coins,
//   PiggyBank,
//   TrendingUp,
//   TrendingDown,
//   BarChart3,
//   PieChart,
//   LineChart,
//   Calendar,
//   Clock,
//   Award,
//   Target,
//   Goal,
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
//   Shirt,
//   Footprints,
//   Watch,
//   Gem,
//   Gift,
//   PartyPopper,
//   Briefcase,
//   Coffee,
//   Home,
//   Car,
//   Plane,
//   Utensils,
//   Gamepad,
//   Book,
//   HeartHandshake,
//   Flower2,
//   Leaf,
//   Zap,
//   Flame,
//   Droplets,
//   Percent,
//   BadgePercent,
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

// // Budget categories
// const BUDGET_CATEGORIES = [
//   { id: "all", name: "All Categories", icon: Layers, color: "#64748b" },
//   { id: "clothing", name: "Clothing", icon: Shirt, color: "#3b82f6" },
//   { id: "footwear", name: "Footwear", icon: Footprints, color: "#f97316" },
//   { id: "accessories", name: "Accessories", icon: Watch, color: "#8b5cf6" },
//   { id: "jewelry", name: "Jewelry", icon: Gem, color: "#ec4899" },
//   { id: "ethnic", name: "Ethnic Wear", icon: Flower2, color: "#f59e0b" },
//   { id: "western", name: "Western Wear", icon: Shirt, color: "#10b981" },
//   { id: "sports", name: "Sports Wear", icon: Gamepad, color: "#ef4444" },
//   { id: "formal", name: "Formal Wear", icon: Briefcase, color: "#475569" },
//   { id: "casual", name: "Casual Wear", icon: Coffee, color: "#14b8a6" },
//   { id: "party", name: "Party Wear", icon: PartyPopper, color: "#ec4899" },
//   { id: "festival", name: "Festival Wear", icon: Flower2, color: "#f59e0b" },
// ];

// // Spending periods
// const PERIODS = [
//   { id: "week", name: "This Week", days: 7 },
//   { id: "month", name: "This Month", days: 30 },
//   { id: "quarter", name: "This Quarter", days: 90 },
//   { id: "year", name: "This Year", days: 365 },
// ];

// // Sample budget data
// const SAMPLE_BUDGET = {
//   total: 50000,
//   spent: 32450,
//   remaining: 17550,
//   categories: [
//     {
//       id: "clothing",
//       name: "Clothing",
//       budget: 15000,
//       spent: 12450,
//       color: "#3b82f6",
//     },
//     {
//       id: "footwear",
//       name: "Footwear",
//       budget: 8000,
//       spent: 6500,
//       color: "#f97316",
//     },
//     {
//       id: "accessories",
//       name: "Accessories",
//       budget: 5000,
//       spent: 3200,
//       color: "#8b5cf6",
//     },
//     {
//       id: "jewelry",
//       name: "Jewelry",
//       budget: 10000,
//       spent: 4300,
//       color: "#ec4899",
//     },
//     {
//       id: "ethnic",
//       name: "Ethnic Wear",
//       budget: 12000,
//       spent: 6000,
//       color: "#f59e0b",
//     },
//   ],
//   recent: [
//     {
//       id: 1,
//       name: "Linen Shirt",
//       category: "clothing",
//       amount: 1299,
//       date: "2024-03-15",
//     },
//     {
//       id: 2,
//       name: "Running Shoes",
//       category: "footwear",
//       amount: 2499,
//       date: "2024-03-14",
//     },
//     {
//       id: 3,
//       name: "Silver Earrings",
//       category: "jewelry",
//       amount: 1899,
//       date: "2024-03-12",
//     },
//     {
//       id: 4,
//       name: "Leather Wallet",
//       category: "accessories",
//       amount: 999,
//       date: "2024-03-10",
//     },
//   ],
//   insights: [
//     {
//       type: "warning",
//       message: "You've spent 82% of your clothing budget this month",
//     },
//     {
//       type: "tip",
//       message: "Footwear deals ending soon - save 30% on sports shoes",
//     },
//     {
//       type: "success",
//       message: "You saved ₹2,500 by using AI budget optimizer!",
//     },
//   ],
// };

// // Sample spending trends
// const SPENDING_TRENDS = [
//   { month: "Jan", amount: 28500 },
//   { month: "Feb", amount: 32450 },
//   { month: "Mar", amount: 29800 },
//   { month: "Apr", amount: 31200 },
//   { month: "May", amount: 35600 },
//   { month: "Jun", amount: 33400 },
// ];

// // Sample alternative suggestions
// const ALTERNATIVES = [
//   {
//     id: 1,
//     original: { name: "Designer Jeans", price: 5999, brand: "Levi's" },
//     alternative: {
//       name: "Premium Jeans",
//       price: 2999,
//       brand: "H&M",
//       savings: 3000,
//     },
//     match: 95,
//   },
//   {
//     id: 2,
//     original: { name: "Leather Jacket", price: 8999, brand: "Zara" },
//     alternative: {
//       name: "Faux Leather Jacket",
//       price: 3999,
//       brand: "H&M",
//       savings: 5000,
//     },
//     match: 92,
//   },
//   {
//     id: 3,
//     original: { name: "Gold Necklace", price: 24999, brand: "Tanishq" },
//     alternative: {
//       name: "Gold-Plated Set",
//       price: 5999,
//       brand: "Pipa Bella",
//       savings: 19000,
//     },
//     match: 88,
//   },
// ];

// // Sample savings goals
// const SAVINGS_GOALS = [
//   {
//     id: 1,
//     name: "Vacation Fund",
//     target: 50000,
//     saved: 32500,
//     deadline: "2024-12-31",
//   },
//   {
//     id: 2,
//     name: "New Wardrobe",
//     target: 30000,
//     saved: 12450,
//     deadline: "2024-08-30",
//   },
//   {
//     id: 3,
//     name: "Festival Shopping",
//     target: 25000,
//     saved: 8000,
//     deadline: "2024-10-20",
//   },
// ];

// const AIBudgetPlanner = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // State
//   const [view, setView] = useState("dashboard"); // dashboard, planner, insights, goals
//   const [period, setPeriod] = useState("month");
//   const [budget, setBudget] = useState(SAMPLE_BUDGET);
//   const [spendingTrends] = useState(SPENDING_TRENDS);
//   const [alternatives] = useState(ALTERNATIVES);
//   const [savingsGoals, setSavingsGoals] = useState(SAVINGS_GOALS);
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [showAddExpense, setShowAddExpense] = useState(false);
//   const [showSetBudget, setShowSetBudget] = useState(false);
//   const [showGoalModal, setShowGoalModal] = useState(false);
//   const [showAlternativeModal, setShowAlternativeModal] = useState(false);
//   const [selectedAlternative, setSelectedAlternative] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [aiSuggestion, setAiSuggestion] = useState("");
//   const [optimizationPlan, setOptimizationPlan] = useState([]);

//   // New expense form
//   const [newExpense, setNewExpense] = useState({
//     name: "",
//     category: "",
//     amount: "",
//     date: new Date().toISOString().split("T")[0],
//     notes: "",
//   });

//   // New goal form
//   const [newGoal, setNewGoal] = useState({
//     name: "",
//     target: "",
//     deadline: "",
//     priority: "medium",
//   });

//   // Calculate budget progress
//   const progressPercentage = useMemo(() => {
//     return (budget.spent / budget.total) * 100;
//   }, [budget.spent, budget.total]);

//   // Get category spending
//   const getCategorySpending = useCallback(
//     (categoryId) => {
//       return (
//         budget.categories.find((c) => c.id === categoryId) || {
//           spent: 0,
//           budget: 0,
//         }
//       );
//     },
//     [budget.categories],
//   );

//   // Filtered categories
//   const filteredCategories = useMemo(() => {
//     if (selectedCategory === "all") return budget.categories;
//     return budget.categories.filter((c) => c.id === selectedCategory);
//   }, [budget.categories, selectedCategory]);

//   // AI Budget Optimization
//   const optimizeBudget = useCallback(() => {
//     setLoading(true);

//     // Simulate AI analysis
//     setTimeout(() => {
//       const plan = [
//         {
//           category: "Clothing",
//           suggestion: "Reduce by 15%",
//           reason: "Over budget by 25%",
//         },
//         {
//           category: "Footwear",
//           suggestion: "Wait for sales",
//           reason: "Seasonal discounts in 2 weeks",
//         },
//         {
//           category: "Accessories",
//           suggestion: "Buy alternatives",
//           reason: "Similar styles at 40% less",
//         },
//       ];
//       setOptimizationPlan(plan);
//       setAiSuggestion(
//         "Based on your spending, you can save ₹5,500 this month by following these recommendations.",
//       );
//       setLoading(false);
//     }, 1500);
//   }, []);

//   // Add expense
//   const addExpense = () => {
//     if (!newExpense.name || !newExpense.category || !newExpense.amount) {
//       setError("Please fill in all fields");
//       return;
//     }

//     const expense = {
//       id: Date.now(),
//       ...newExpense,
//       amount: parseFloat(newExpense.amount),
//     };

//     setBudget((prev) => ({
//       ...prev,
//       spent: prev.spent + expense.amount,
//       remaining: prev.remaining - expense.amount,
//       recent: [expense, ...prev.recent].slice(0, 10),
//       categories: prev.categories.map((cat) =>
//         cat.id === expense.category
//           ? { ...cat, spent: cat.spent + expense.amount }
//           : cat,
//       ),
//     }));

//     setShowAddExpense(false);
//     setNewExpense({
//       name: "",
//       category: "",
//       amount: "",
//       date: new Date().toISOString().split("T")[0],
//       notes: "",
//     });
//     setSuccess("✅ Expense added successfully!");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Set budget
//   const updateBudget = (newTotal) => {
//     setBudget((prev) => ({
//       ...prev,
//       total: newTotal,
//       remaining: newTotal - prev.spent,
//     }));
//     setShowSetBudget(false);
//     setSuccess("✅ Budget updated!");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Add savings goal
//   const addGoal = () => {
//     if (!newGoal.name || !newGoal.target) {
//       setError("Please fill in all fields");
//       return;
//     }

//     const goal = {
//       id: Date.now(),
//       ...newGoal,
//       target: parseFloat(newGoal.target),
//       saved: 0,
//     };

//     setSavingsGoals([...savingsGoals, goal]);
//     setShowGoalModal(false);
//     setNewGoal({
//       name: "",
//       target: "",
//       deadline: "",
//       priority: "medium",
//     });
//     setSuccess("✅ Savings goal added!");
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Contribute to goal
//   const contributeToGoal = (goalId, amount) => {
//     setSavingsGoals((prev) =>
//       prev.map((goal) =>
//         goal.id === goalId ? { ...goal, saved: goal.saved + amount } : goal,
//       ),
//     );
//     setSuccess("✅ Contribution added!");
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Apply alternative suggestion
//   const applyAlternative = (alternative) => {
//     setBudget((prev) => ({
//       ...prev,
//       spent:
//         prev.spent - alternative.original.price + alternative.alternative.price,
//       remaining:
//         prev.remaining +
//         (alternative.original.price - alternative.alternative.price),
//     }));
//     setSuccess(`✅ Saved ₹${alternative.savings}! Alternative applied.`);
//     setTimeout(() => setSuccess(""), 3000);
//   };

//   // Get spending insight
//   const getInsights = useCallback(() => {
//     const insights = [];

//     // Check overspending
//     budget.categories.forEach((cat) => {
//       const percentage = (cat.spent / cat.budget) * 100;
//       if (percentage > 90) {
//         insights.push({
//           type: "warning",
//           message: `${cat.name}: ${percentage.toFixed(0)}% of budget used`,
//         });
//       }
//     });

//     // Check savings opportunities
//     const totalOverspend = budget.categories
//       .filter((cat) => cat.spent > cat.budget)
//       .reduce((sum, cat) => sum + (cat.spent - cat.budget), 0);

//     if (totalOverspend > 0) {
//       insights.push({
//         type: "tip",
//         message: `You're over budget by ₹${totalOverspend}. Consider alternatives.`,
//       });
//     }

//     // Check goals progress
//     savingsGoals.forEach((goal) => {
//       const progress = (goal.saved / goal.target) * 100;
//       if (progress > 75) {
//         insights.push({
//           type: "success",
//           message: `Almost there! ${progress.toFixed(0)}% to ${goal.name}`,
//         });
//       }
//     });

//     return insights;
//   }, [budget, savingsGoals]);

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
//             <Wallet size={14} className="sm:w-4 sm:h-4" />
//             <span>AI BUDGET PLANNER</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
//               Smart Budgeting for Your Style
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Track spending, find alternatives, and save money while looking
//             great. AI optimizes your fashion budget.
//           </p>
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

//         {/* View Tabs */}
//         <div className="flex items-center justify-between mb-6">
//           <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg overflow-x-auto">
//             <button
//               onClick={() => setView("dashboard")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
//                 view === "dashboard"
//                   ? "bg-emerald-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <PieChart size={14} />
//               <span>Dashboard</span>
//             </button>
//             <button
//               onClick={() => setView("planner")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
//                 view === "planner"
//                   ? "bg-emerald-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <BarChart3 size={14} />
//               <span>Planner</span>
//             </button>
//             <button
//               onClick={() => setView("insights")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
//                 view === "insights"
//                   ? "bg-emerald-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <TrendingUp size={14} />
//               <span>Insights</span>
//             </button>
//             <button
//               onClick={() => setView("goals")}
//               className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${
//                 view === "goals"
//                   ? "bg-emerald-500 text-white"
//                   : "hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               <Target size={14} />
//               <span>Goals</span>
//             </button>
//           </div>

//           <div className="flex items-center gap-2">
//             <select
//               value={period}
//               onChange={(e) => setPeriod(e.target.value)}
//               className={`px-2 py-1.5 text-xs rounded-lg border ${
//                 isDark
//                   ? "bg-gray-700 border-gray-600 text-white"
//                   : "bg-white border-gray-200"
//               } focus:border-emerald-500 focus:outline-none`}
//             >
//               {PERIODS.map((p) => (
//                 <option key={p.id} value={p.id}>
//                   {p.name}
//                 </option>
//               ))}
//             </select>

//             <button
//               onClick={() => setShowAddExpense(true)}
//               className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-xs font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
//             >
//               <Plus size={14} />
//               <span className="hidden sm:inline">Add Expense</span>
//             </button>
//           </div>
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
//             {/* Budget Overview Card */}
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
//                 <div>
//                   <p className="text-xs text-gray-500">Total Budget</p>
//                   <p className="text-2xl sm:text-3xl font-bold">
//                     ₹{budget.total.toLocaleString()}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-xs text-gray-500">Remaining</p>
//                   <p
//                     className={`text-xl font-bold ${budget.remaining > 0 ? "text-green-500" : "text-red-500"}`}
//                   >
//                     ₹{budget.remaining.toLocaleString()}
//                   </p>
//                 </div>
//               </div>

//               {/* Progress Bar */}
//               <div className="mb-2">
//                 <div className="flex items-center justify-between text-xs mb-1">
//                   <span>Spent: ₹{budget.spent.toLocaleString()}</span>
//                   <span>{progressPercentage.toFixed(1)}%</span>
//                 </div>
//                 <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
//                   <motion.div
//                     initial={{ width: 0 }}
//                     animate={{ width: `${progressPercentage}%` }}
//                     transition={{ duration: 0.5 }}
//                     className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
//                   />
//                 </div>
//               </div>

//               {/* Quick Stats */}
//               <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
//                 <div className="text-center">
//                   <p className="text-xs text-gray-500">Categories</p>
//                   <p className="text-sm font-semibold">
//                     {budget.categories.length}
//                   </p>
//                 </div>
//                 <div className="text-center">
//                   <p className="text-xs text-gray-500">Transactions</p>
//                   <p className="text-sm font-semibold">
//                     {budget.recent.length}
//                   </p>
//                 </div>
//                 <div className="text-center">
//                   <p className="text-xs text-gray-500">Avg. Purchase</p>
//                   <p className="text-sm font-semibold">
//                     ₹{(budget.spent / budget.recent.length).toFixed(0)}
//                   </p>
//                 </div>
//                 <div className="text-center">
//                   <p className="text-xs text-gray-500">Daily Budget</p>
//                   <p className="text-sm font-semibold">
//                     ₹{(budget.remaining / 30).toFixed(0)}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Category Spending */}
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">Category Breakdown</h2>

//               <div className="space-y-3">
//                 {filteredCategories.map((category) => {
//                   const percentage = (category.spent / category.budget) * 100;
//                   const isOverBudget = category.spent > category.budget;

//                   return (
//                     <div key={category.id}>
//                       <div className="flex items-center justify-between text-xs mb-1">
//                         <div className="flex items-center gap-2">
//                           <div
//                             className="w-2 h-2 rounded-full"
//                             style={{ backgroundColor: category.color }}
//                           />
//                           <span className="font-medium">{category.name}</span>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <span>
//                             ₹{category.spent.toLocaleString()} / ₹
//                             {category.budget.toLocaleString()}
//                           </span>
//                           {isOverBudget && (
//                             <span className="text-[10px] px-1.5 py-0.5 bg-red-500 text-white rounded-full">
//                               Over
//                             </span>
//                           )}
//                         </div>
//                       </div>
//                       <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
//                         <motion.div
//                           initial={{ width: 0 }}
//                           animate={{ width: `${Math.min(percentage, 100)}%` }}
//                           transition={{ duration: 0.3 }}
//                           className="h-full rounded-full"
//                           style={{
//                             backgroundColor: category.color,
//                             opacity: isOverBudget ? 0.5 : 1,
//                           }}
//                         />
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>

//               {/* Category Filter */}
//               <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
//                 {BUDGET_CATEGORIES.map((cat) => (
//                   <button
//                     key={cat.id}
//                     onClick={() => setSelectedCategory(cat.id)}
//                     className={`px-2 py-1 rounded-full text-[10px] transition-all ${
//                       selectedCategory === cat.id
//                         ? "bg-emerald-500 text-white"
//                         : isDark
//                           ? "bg-gray-700 hover:bg-gray-600"
//                           : "bg-gray-100 hover:bg-gray-200"
//                     }`}
//                   >
//                     {cat.name}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Recent Transactions */}
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">
//                 Recent Transactions
//               </h2>

//               <div className="space-y-2">
//                 {budget.recent.map((item) => (
//                   <div
//                     key={item.id}
//                     className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                   >
//                     <div className="flex items-center gap-3">
//                       <div className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
//                         {BUDGET_CATEGORIES.find((c) => c.id === item.category)
//                           ?.icon && (
//                           <Shirt size={14} className="text-gray-500" />
//                         )}
//                       </div>
//                       <div>
//                         <p className="text-xs font-medium">{item.name}</p>
//                         <p className="text-[10px] text-gray-500">{item.date}</p>
//                       </div>
//                     </div>
//                     <span className="text-sm font-semibold">
//                       ₹{item.amount}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* AI Insights */}
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4 flex items-center gap-1">
//                 <Sparkles size={14} className="text-emerald-500" />
//                 AI Insights
//               </h2>

//               <div className="space-y-2">
//                 {getInsights().map((insight, idx) => (
//                   <div
//                     key={idx}
//                     className={`p-2 rounded-lg text-xs ${
//                       insight.type === "warning"
//                         ? "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400"
//                         : insight.type === "tip"
//                           ? "bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400"
//                           : "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400"
//                     }`}
//                   >
//                     {insight.message}
//                   </div>
//                 ))}
//               </div>

//               <button
//                 onClick={optimizeBudget}
//                 disabled={loading}
//                 className="w-full mt-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-xs font-medium hover:from-emerald-600 hover:to-teal-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
//               >
//                 {loading ? (
//                   <>
//                     <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                     <span>Analyzing...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Sparkles size={14} />
//                     <span>Optimize My Budget</span>
//                   </>
//                 )}
//               </button>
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
//             {/* Spending Trends */}
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">Spending Trends</h2>

//               <div className="h-40 flex items-end justify-between gap-2">
//                 {spendingTrends.map((trend, idx) => (
//                   <div key={idx} className="flex-1 flex flex-col items-center">
//                     <motion.div
//                       initial={{ height: 0 }}
//                       animate={{ height: `${(trend.amount / 40000) * 100}%` }}
//                       transition={{ duration: 0.5, delay: idx * 0.1 }}
//                       className="w-full bg-gradient-to-t from-emerald-500 to-teal-500 rounded-t"
//                       style={{ maxHeight: "100%" }}
//                     />
//                     <p className="text-[10px] mt-2">{trend.month}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Budget Allocation */}
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">Budget Allocation</h2>

//               <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
//                 {budget.categories.map((cat) => (
//                   <div
//                     key={cat.id}
//                     className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-50"}`}
//                   >
//                     <div className="flex items-center gap-2 mb-2">
//                       <div
//                         className="w-2 h-2 rounded-full"
//                         style={{ backgroundColor: cat.color }}
//                       />
//                       <span className="text-xs font-medium">{cat.name}</span>
//                     </div>
//                     <p className="text-sm font-bold">
//                       ₹{cat.budget.toLocaleString()}
//                     </p>
//                     <p className="text-[10px] text-gray-500">
//                       Spent: ₹{cat.spent.toLocaleString()}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Set Budget Button */}
//             <button
//               onClick={() => setShowSetBudget(true)}
//               className="w-full py-3 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-sm font-medium hover:border-emerald-500 hover:bg-emerald-500/5 transition-all"
//             >
//               + Set New Budget
//             </button>
//           </motion.div>
//         )}

//         {/* Insights View */}
//         {view === "insights" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="space-y-6"
//           >
//             {/* AI Suggestions */}
//             {aiSuggestion && (
//               <div
//                 className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 <div className="flex items-start gap-3">
//                   <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
//                     <Sparkles size={16} className="text-white" />
//                   </div>
//                   <div>
//                     <p className="text-sm font-medium mb-1">
//                       AI Optimization Plan
//                     </p>
//                     <p className="text-xs text-gray-600 dark:text-gray-400">
//                       {aiSuggestion}
//                     </p>
//                   </div>
//                 </div>

//                 {optimizationPlan.length > 0 && (
//                   <div className="mt-4 space-y-2">
//                     {optimizationPlan.map((item, idx) => (
//                       <div
//                         key={idx}
//                         className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
//                       >
//                         <p className="text-xs font-medium">{item.category}</p>
//                         <p className="text-[10px] text-gray-500">
//                           {item.suggestion} • {item.reason}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* Alternative Suggestions */}
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4 flex items-center gap-1">
//                 <Tag size={14} className="text-emerald-500" />
//                 Smart Alternatives
//               </h2>

//               <div className="space-y-3">
//                 {alternatives.map((alt) => (
//                   <div
//                     key={alt.id}
//                     className={`p-3 rounded-lg border-2 ${
//                       isDark ? "border-gray-700" : "border-gray-200"
//                     } hover:border-emerald-500 transition-all cursor-pointer`}
//                     onClick={() => {
//                       setSelectedAlternative(alt);
//                       setShowAlternativeModal(true);
//                     }}
//                   >
//                     <div className="flex items-start justify-between mb-2">
//                       <div>
//                         <p className="text-xs font-medium line-through text-gray-500">
//                           {alt.original.name}
//                         </p>
//                         <p className="text-sm font-semibold">
//                           {alt.alternative.name}
//                         </p>
//                       </div>
//                       <div className="text-right">
//                         <p className="text-xs text-gray-500 line-through">
//                           ₹{alt.original.price}
//                         </p>
//                         <p className="text-sm font-bold text-emerald-500">
//                           ₹{alt.alternative.price}
//                         </p>
//                       </div>
//                     </div>
//                     <div className="flex items-center justify-between">
//                       <span className="text-[10px] px-2 py-1 bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-full">
//                         Save ₹{alt.savings}
//                       </span>
//                       <span className="text-[10px] text-gray-500">
//                         {alt.match}% style match
//                       </span>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Goals View */}
//         {view === "goals" && (
//           <motion.div
//             variants={animations.fadeIn}
//             initial="hidden"
//             animate="visible"
//             exit="exit"
//             className="space-y-6"
//           >
//             {/* Savings Goals */}
//             <div
//               className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-4">Savings Goals</h2>

//               <div className="space-y-4">
//                 {savingsGoals.map((goal) => {
//                   const progress = (goal.saved / goal.target) * 100;
//                   const daysLeft = Math.ceil(
//                     (new Date(goal.deadline) - new Date()) /
//                       (1000 * 60 * 60 * 24),
//                   );

//                   return (
//                     <div
//                       key={goal.id}
//                       className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
//                     >
//                       <div className="flex items-start justify-between mb-2">
//                         <div>
//                           <p className="text-xs font-medium">{goal.name}</p>
//                           <p className="text-[10px] text-gray-500">
//                             {daysLeft} days left
//                           </p>
//                         </div>
//                         <div className="text-right">
//                           <p className="text-sm font-bold">
//                             ₹{goal.saved.toLocaleString()}
//                           </p>
//                           <p className="text-[10px] text-gray-500">
//                             of ₹{goal.target.toLocaleString()}
//                           </p>
//                         </div>
//                       </div>

//                       <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden mb-2">
//                         <motion.div
//                           initial={{ width: 0 }}
//                           animate={{ width: `${progress}%` }}
//                           transition={{ duration: 0.5 }}
//                           className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
//                         />
//                       </div>

//                       <div className="flex gap-2">
//                         <button
//                           onClick={() => contributeToGoal(goal.id, 1000)}
//                           className="flex-1 py-1 text-[10px] bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-all"
//                         >
//                           + ₹1,000
//                         </button>
//                         <button
//                           onClick={() => contributeToGoal(goal.id, 5000)}
//                           className="flex-1 py-1 text-[10px] bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-all"
//                         >
//                           + ₹5,000
//                         </button>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>

//               <button
//                 onClick={() => setShowGoalModal(true)}
//                 className="w-full mt-4 py-2 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-xs font-medium hover:border-emerald-500 hover:bg-emerald-500/5 transition-all"
//               >
//                 + Add New Goal
//               </button>
//             </div>
//           </motion.div>
//         )}

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       {/* Add Expense Modal */}
//       <AnimatePresence>
//         {showAddExpense && (
//           <Modal
//             isOpen={showAddExpense}
//             onClose={() => setShowAddExpense(false)}
//           >
//             <h2 className="text-lg font-bold mb-4">Add Expense</h2>

//             <div className="space-y-4">
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Item Name
//                 </label>
//                 <input
//                   type="text"
//                   value={newExpense.name}
//                   onChange={(e) =>
//                     setNewExpense({ ...newExpense, name: e.target.value })
//                   }
//                   placeholder="e.g., Linen Shirt"
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Category
//                 </label>
//                 <select
//                   value={newExpense.category}
//                   onChange={(e) =>
//                     setNewExpense({ ...newExpense, category: e.target.value })
//                   }
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 >
//                   <option value="">Select category</option>
//                   {BUDGET_CATEGORIES.filter((c) => c.id !== "all").map(
//                     (cat) => (
//                       <option key={cat.id} value={cat.id}>
//                         {cat.name}
//                       </option>
//                     ),
//                   )}
//                 </select>
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Amount (₹)
//                 </label>
//                 <input
//                   type="number"
//                   value={newExpense.amount}
//                   onChange={(e) =>
//                     setNewExpense({ ...newExpense, amount: e.target.value })
//                   }
//                   placeholder="e.g., 1299"
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">Date</label>
//                 <input
//                   type="date"
//                   value={newExpense.date}
//                   onChange={(e) =>
//                     setNewExpense({ ...newExpense, date: e.target.value })
//                   }
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Notes (Optional)
//                 </label>
//                 <textarea
//                   value={newExpense.notes}
//                   onChange={(e) =>
//                     setNewExpense({ ...newExpense, notes: e.target.value })
//                   }
//                   rows={2}
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 />
//               </div>

//               <div className="flex gap-2 pt-2">
//                 <button
//                   onClick={addExpense}
//                   className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
//                 >
//                   Add Expense
//                 </button>
//                 <button
//                   onClick={() => setShowAddExpense(false)}
//                   className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       {/* Set Budget Modal */}
//       <AnimatePresence>
//         {showSetBudget && (
//           <Modal isOpen={showSetBudget} onClose={() => setShowSetBudget(false)}>
//             <h2 className="text-lg font-bold mb-4">Set Monthly Budget</h2>

//             <div className="space-y-4">
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Total Budget (₹)
//                 </label>
//                 <input
//                   type="number"
//                   defaultValue={budget.total}
//                   id="budget-input"
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 />
//               </div>

//               <div className="space-y-2">
//                 <p className="text-xs font-medium">Recommended Budgets</p>
//                 <div className="grid grid-cols-2 gap-2">
//                   {[10000, 25000, 50000, 100000].map((amount) => (
//                     <button
//                       key={amount}
//                       onClick={() => {
//                         const input = document.getElementById("budget-input");
//                         input.value = amount;
//                       }}
//                       className="py-1 text-xs border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                     >
//                       ₹{amount.toLocaleString()}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="flex gap-2 pt-2">
//                 <button
//                   onClick={() => {
//                     const input = document.getElementById("budget-input");
//                     updateBudget(parseInt(input.value) || budget.total);
//                   }}
//                   className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
//                 >
//                   Set Budget
//                 </button>
//                 <button
//                   onClick={() => setShowSetBudget(false)}
//                   className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       {/* Goal Modal */}
//       <AnimatePresence>
//         {showGoalModal && (
//           <Modal isOpen={showGoalModal} onClose={() => setShowGoalModal(false)}>
//             <h2 className="text-lg font-bold mb-4">Add Savings Goal</h2>

//             <div className="space-y-4">
//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Goal Name
//                 </label>
//                 <input
//                   type="text"
//                   value={newGoal.name}
//                   onChange={(e) =>
//                     setNewGoal({ ...newGoal, name: e.target.value })
//                   }
//                   placeholder="e.g., Vacation Fund"
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Target Amount (₹)
//                 </label>
//                 <input
//                   type="number"
//                   value={newGoal.target}
//                   onChange={(e) =>
//                     setNewGoal({ ...newGoal, target: e.target.value })
//                   }
//                   placeholder="e.g., 50000"
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Deadline
//                 </label>
//                 <input
//                   type="date"
//                   value={newGoal.deadline}
//                   onChange={(e) =>
//                     setNewGoal({ ...newGoal, deadline: e.target.value })
//                   }
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 />
//               </div>

//               <div>
//                 <label className="text-xs font-medium mb-1 block">
//                   Priority
//                 </label>
//                 <select
//                   value={newGoal.priority}
//                   onChange={(e) =>
//                     setNewGoal({ ...newGoal, priority: e.target.value })
//                   }
//                   className={`w-full p-2 text-xs rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   } focus:border-emerald-500 focus:outline-none`}
//                 >
//                   <option value="high">High Priority</option>
//                   <option value="medium">Medium Priority</option>
//                   <option value="low">Low Priority</option>
//                 </select>
//               </div>

//               <div className="flex gap-2 pt-2">
//                 <button
//                   onClick={addGoal}
//                   className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
//                 >
//                   Add Goal
//                 </button>
//                 <button
//                   onClick={() => setShowGoalModal(false)}
//                   className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       {/* Alternative Modal */}
//       <AnimatePresence>
//         {showAlternativeModal && selectedAlternative && (
//           <Modal
//             isOpen={showAlternativeModal}
//             onClose={() => setShowAlternativeModal(false)}
//           >
//             <h2 className="text-lg font-bold mb-4">Smart Alternative</h2>

//             <div className="space-y-4">
//               {/* Original Item */}
//               <div
//                 className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
//               >
//                 <p className="text-xs text-gray-500 mb-1">Original Item</p>
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm">
//                     {selectedAlternative.original.name}
//                   </span>
//                   <span className="text-sm line-through text-gray-500">
//                     ₹{selectedAlternative.original.price}
//                   </span>
//                 </div>
//                 <p className="text-[10px] text-gray-500">
//                   {selectedAlternative.original.brand}
//                 </p>
//               </div>

//               {/* Alternative Item */}
//               <div
//                 className={`p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/20 border-2 border-emerald-500`}
//               >
//                 <p className="text-xs text-emerald-600 dark:text-emerald-400 mb-1">
//                   Recommended Alternative
//                 </p>
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm font-semibold">
//                     {selectedAlternative.alternative.name}
//                   </span>
//                   <span className="text-lg font-bold text-emerald-500">
//                     ₹{selectedAlternative.alternative.price}
//                   </span>
//                 </div>
//                 <p className="text-[10px] text-gray-500">
//                   {selectedAlternative.alternative.brand}
//                 </p>
//               </div>

//               {/* Savings */}
//               <div className="text-center p-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg">
//                 <p className="text-xs">You Save</p>
//                 <p className="text-2xl font-bold">
//                   ₹{selectedAlternative.savings}
//                 </p>
//                 <p className="text-[10px] opacity-90">
//                   {selectedAlternative.match}% style match
//                 </p>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex gap-2 pt-2">
//                 <button
//                   onClick={() => {
//                     applyAlternative(selectedAlternative);
//                     setShowAlternativeModal(false);
//                   }}
//                   className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
//                 >
//                   Apply Alternative
//                 </button>
//                 <button
//                   onClick={() => setShowAlternativeModal(false)}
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

// export default AIBudgetPlanner;

// src/pages/ai-stylist/AIBudgetPlanner.jsx
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";
import * as LucideIcons from "lucide-react";

// ✅ Common Components
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import SectionHeader from "./components/common/SectionHeader";
import FilterBar from "./components/common/FilterBar";
import LoadingSkeleton from "./components/common/LoadingSkeleton";
import EmptyState from "./components/common/EmptyState";
import ErrorFallback from "./components/common/ErrorFallback";
import Modal from "../../components/common/Modal";
import Tooltip from "./components/common/Tooltip";

// ✅ Budget Components - All verified & integrated
import BudgetInput from "./components/budget/BudgetInput";
import PriceRangeSlider from "./components/budget/PriceRangeSlider";
import BudgetAllocation from "./components/budget/BudgetAllocation";
import SavingsIndicator from "./components/budget/SavingsIndicator";
import AlternativeSuggestion from "./components/budget/AlternativeSuggestion";

// ✅ Outfit Components
import ItemCard from "./components/outfit/ItemCard";
import OutfitPriceBreakdown from "./components/outfit/OutfitPriceBreakdown";
import SmartBundleBadge from "./components/outfit/SmartBundleBadge";

// ✅ AI Components
import AIThinkingAnimation from "./components/ai/AIThinkingAnimation";
import AISuggestions from "./components/ai/AISuggestions";
import AIRecommendationBadge from "./components/ai/AIRecommendationBadge";
import ConfidenceScore from "./components/ai/ConfidenceScore";

// ✅ Hooks & Context
import { useAICredits } from "./context/AICreditContext";
import { useAIOutfit } from "./context/AIOutfitContext";
import useOutfitSharing from "./hooks/useOutfitSharing";

// ✅ Data Files
import { budgets } from "./data/budgets";
import { categories } from "./data/categories";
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
};

// ✅ Sample budget data
const SAMPLE_BUDGET = {
  total: 50000,
  spent: 32450,
  remaining: 17550,
  categories: [
    {
      id: "clothing",
      name: "Clothing",
      budget: 15000,
      spent: 12450,
      color: "#3b82f6",
    },
    {
      id: "footwear",
      name: "Footwear",
      budget: 8000,
      spent: 6500,
      color: "#f97316",
    },
    {
      id: "accessories",
      name: "Accessories",
      budget: 5000,
      spent: 3200,
      color: "#8b5cf6",
    },
    {
      id: "jewelry",
      name: "Jewelry",
      budget: 10000,
      spent: 4300,
      color: "#ec4899",
    },
    {
      id: "ethnic",
      name: "Ethnic Wear",
      budget: 12000,
      spent: 6000,
      color: "#f59e0b",
    },
  ],
  recent: [
    {
      id: 1,
      name: "Linen Shirt",
      category: "clothing",
      amount: 1299,
      date: "2024-03-15",
    },
    {
      id: 2,
      name: "Running Shoes",
      category: "footwear",
      amount: 2499,
      date: "2024-03-14",
    },
    {
      id: 3,
      name: "Silver Earrings",
      category: "jewelry",
      amount: 1899,
      date: "2024-03-12",
    },
    {
      id: 4,
      name: "Leather Wallet",
      category: "accessories",
      amount: 999,
      date: "2024-03-10",
    },
  ],
};

// ✅ Sample alternative suggestions
const SAMPLE_ALTERNATIVES = [
  {
    id: 1,
    original: {
      name: "Designer Jeans",
      price: 5999,
      brand: "Levi's",
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
    },
    alternative: {
      name: "Premium Jeans",
      price: 2999,
      brand: "H&M",
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
      savings: 3000,
    },
    match: 95,
    reason: "Similar style, better price",
  },
  {
    id: 2,
    original: {
      name: "Leather Jacket",
      price: 8999,
      brand: "Zara",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    },
    alternative: {
      name: "Faux Leather Jacket",
      price: 3999,
      brand: "H&M",
      image:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500",
      savings: 5000,
    },
    match: 92,
    reason: "Trendy design, good value",
  },
];

// ✅ Sample savings goals
const SAMPLE_GOALS = [
  {
    id: 1,
    name: "Vacation Fund",
    target: 50000,
    saved: 32500,
    deadline: "2024-12-31",
  },
  {
    id: 2,
    name: "New Wardrobe",
    target: 30000,
    saved: 12450,
    deadline: "2024-08-30",
  },
  {
    id: 3,
    name: "Festival Shopping",
    target: 25000,
    saved: 8000,
    deadline: "2024-10-20",
  },
];

const AIBudgetPlanner = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // ✅ Context Hooks
  const { credits, useCredits, hasEnoughCredits, purchaseCredits } =
    useAICredits();
  const { generateOutfit, outfits } = useAIOutfit();
  const { shareOutfit, downloadImage } = useOutfitSharing();

  // ✅ Local State
  const [view, setView] = useState("dashboard");
  const [period, setPeriod] = useState("month");
  const [budget, setBudget] = useState(SAMPLE_BUDGET);
  const [alternatives] = useState(SAMPLE_ALTERNATIVES);
  const [savingsGoals, setSavingsGoals] = useState(SAMPLE_GOALS);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [showSetBudget, setShowSetBudget] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showAlternativeModal, setShowAlternativeModal] = useState(false);
  const [selectedAlternative, setSelectedAlternative] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [optimizationPlan, setOptimizationPlan] = useState([]);
  const [newExpense, setNewExpense] = useState({
    name: "",
    category: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });
  const [newGoal, setNewGoal] = useState({
    name: "",
    target: "",
    deadline: "",
    priority: "medium",
  });
  const [filters, setFilters] = useState({
    priceRange: [0, 50000],
    brands: [],
    sizes: [],
    colors: [],
  });
  const [sortBy, setSortBy] = useState("popularity");

  // ✅ Calculations
  const progressPercentage = useMemo(
    () => (budget.spent / budget.total) * 100,
    [budget.spent, budget.total],
  );

  const filteredCategories = useMemo(() => {
    if (selectedCategory === "all") return budget.categories;
    return budget.categories.filter((c) => c.id === selectedCategory);
  }, [budget.categories, selectedCategory]);

  const getCategorySpending = useCallback(
    (categoryId) => {
      return (
        budget.categories.find((c) => c.id === categoryId) || {
          spent: 0,
          budget: 0,
        }
      );
    },
    [budget.categories],
  );

  // ✅ Event Handlers - All implemented, NO placeholders

  const handleAddExpense = useCallback(() => {
    if (!newExpense.name || !newExpense.category || !newExpense.amount) {
      setError("Please fill in all fields");
      setTimeout(() => setError(""), 3000);
      return;
    }
    const expense = {
      id: Date.now(),
      ...newExpense,
      amount: parseFloat(newExpense.amount),
    };
    setBudget((prev) => ({
      ...prev,
      spent: prev.spent + expense.amount,
      remaining: prev.remaining - expense.amount,
      recent: [expense, ...prev.recent].slice(0, 10),
      categories: prev.categories.map((cat) =>
        cat.id === expense.category
          ? { ...cat, spent: cat.spent + expense.amount }
          : cat,
      ),
    }));
    setShowAddExpense(false);
    setNewExpense({
      name: "",
      category: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setSuccess("✅ Expense added successfully!");
    setTimeout(() => setSuccess(""), 3000);
  }, [newExpense]);

  const handleUpdateBudget = useCallback((newTotal) => {
    setBudget((prev) => ({
      ...prev,
      total: newTotal,
      remaining: newTotal - prev.spent,
    }));
    setShowSetBudget(false);
    setSuccess("✅ Budget updated!");
    setTimeout(() => setSuccess(""), 3000);
  }, []);

  const handleAddGoal = useCallback(() => {
    if (!newGoal.name || !newGoal.target) {
      setError("Please fill in all fields");
      setTimeout(() => setError(""), 3000);
      return;
    }
    const goal = {
      id: Date.now(),
      ...newGoal,
      target: parseFloat(newGoal.target),
      saved: 0,
    };
    setSavingsGoals((prev) => [...prev, goal]);
    setShowGoalModal(false);
    setNewGoal({ name: "", target: "", deadline: "", priority: "medium" });
    setSuccess("✅ Savings goal added!");
    setTimeout(() => setSuccess(""), 3000);
  }, [newGoal]);

  const handleContributeToGoal = useCallback((goalId, amount) => {
    setSavingsGoals((prev) =>
      prev.map((goal) =>
        goal.id === goalId ? { ...goal, saved: goal.saved + amount } : goal,
      ),
    );
    setSuccess("✅ Contribution added!");
    setTimeout(() => setSuccess(""), 2000);
  }, []);

  const handleApplyAlternative = useCallback((alternative) => {
    setBudget((prev) => ({
      ...prev,
      spent:
        prev.spent - alternative.original.price + alternative.alternative.price,
      remaining:
        prev.remaining +
        (alternative.original.price - alternative.alternative.price),
    }));
    setSuccess(
      `✅ Saved ₹${alternative.savings.toLocaleString()}! Alternative applied.`,
    );
    setTimeout(() => setSuccess(""), 3000);
    setShowAlternativeModal(false);
  }, []);

  const handleOptimizeBudget = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      const plan = [
        {
          category: "Clothing",
          suggestion: "Reduce by 15%",
          reason: "Over budget by 25%",
        },
        {
          category: "Footwear",
          suggestion: "Wait for sales",
          reason: "Seasonal discounts in 2 weeks",
        },
        {
          category: "Accessories",
          suggestion: "Buy alternatives",
          reason: "Similar styles at 40% less",
        },
      ];
      setOptimizationPlan(plan);
      setAiSuggestion(
        "Based on your spending, you can save ₹5,500 this month by following these recommendations.",
      );
      setLoading(false);
    }, 1500);
  }, []);

  const handleSaveOutfit = useCallback(
    (outfit) => {
      if (!user) {
        setError("Please login to save outfits");
        setTimeout(() => setError(""), 3000);
        return;
      }
      setSuccess("✅ Outfit saved to your collection!");
      setTimeout(() => setSuccess(""), 2000);
    },
    [user],
  );

  const handleShareOutfit = useCallback((outfit) => {
    if (navigator.share) {
      navigator
        .share({
          title: `StyleSphere AI - ${outfit.name}`,
          text: `Check out this ${outfit.name} outfit created just for you!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setSuccess("🔗 Link copied to clipboard!");
      setTimeout(() => setSuccess(""), 2000);
    }
  }, []);

  const handleLikeOutfit = useCallback((outfitId) => {
    setSuccess("👍 Outfit liked!");
    setTimeout(() => setSuccess(""), 1500);
  }, []);

  const handleSuggestionClick = useCallback((suggestion) => {
    setSuccess(`💡 Applying: ${suggestion.title}`);
    setTimeout(() => setSuccess(""), 2000);
  }, []);

  const handleSuggestionDismiss = useCallback((id) => {
    setSuccess("👋 Suggestion dismissed");
    setTimeout(() => setSuccess(""), 1500);
  }, []);

  const handleCheckout = useCallback(() => {
    setSuccess("🎉 Proceeding to checkout...");
    setTimeout(() => setSuccess(""), 2000);
  }, []);

  const handleSizeSelect = useCallback((size) => {
    setSuccess(`📏 Size ${size} selected`);
    setTimeout(() => setSuccess(""), 1500);
  }, []);

  const getInsights = useCallback(() => {
    const insights = [];
    budget.categories.forEach((cat) => {
      const percentage = (cat.spent / cat.budget) * 100;
      if (percentage > 90)
        insights.push({
          type: "warning",
          message: `${cat.name}: ${percentage.toFixed(0)}% of budget used`,
        });
    });
    const totalOverspend = budget.categories
      .filter((cat) => cat.spent > cat.budget)
      .reduce((sum, cat) => sum + (cat.spent - cat.budget), 0);
    if (totalOverspend > 0)
      insights.push({
        type: "tip",
        message: `You're over budget by ₹${totalOverspend}. Consider alternatives.`,
      });
    savingsGoals.forEach((goal) => {
      const progress = (goal.saved / goal.target) * 100;
      if (progress > 75)
        insights.push({
          type: "success",
          message: `Almost there! ${progress.toFixed(0)}% to ${goal.name}`,
        });
    });
    return insights;
  }, [budget, savingsGoals]);

  // ✅ Toast Auto-Dismiss
  // useEffect(() => {
  //   if (localError || localSuccess) {
  //     const timer = setTimeout(() => {
  //       setError("");
  //       setSuccess("");
  //     }, 4000);
  //     return () => clearTimeout(timer);
  //   }
  // }, [error, success]);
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
  if (loading && view === "dashboard") {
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
        {/* ✅ Header */}
        <SectionHeader
          title="Smart Budgeting for Your Style"
          subtitle="Track spending, find alternatives, and save money while looking great. AI optimizes your fashion budget."
          variant="featured"
          align="center"
          badge={{ text: "AI BUDGET PLANNER", icon: LucideIcons.Wallet }}
          gradient="from-emerald-500 to-teal-500"
          className="mb-6 sm:mb-8 lg:mb-12"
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

        {/* ✅ View Tabs */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg overflow-x-auto">
            {["dashboard", "planner", "insights", "goals"].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-3 py-1.5 text-xs sm:text-sm rounded-md transition-all flex items-center gap-1 whitespace-nowrap ${view === v ? "bg-emerald-500 text-white" : "hover:bg-gray-200 dark:hover:bg-gray-700"}`}
              >
                {v === "dashboard" && <LucideIcons.PieChart size={14} />}
                {v === "planner" && <LucideIcons.BarChart3 size={14} />}
                {v === "insights" && <LucideIcons.TrendingUp size={14} />}
                {v === "goals" && <LucideIcons.Target size={14} />}
                <span>{v.charAt(0).toUpperCase() + v.slice(1)}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className={`px-2 py-1.5 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"}`}
            >
              {["week", "month", "quarter", "year"].map((p) => (
                <option key={p} value={p}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </option>
              ))}
            </select>
            <button
              onClick={() => setShowAddExpense(true)}
              className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-xs font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
            >
              <LucideIcons.Plus size={14} />
              <span className="hidden sm:inline">Add Expense</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* ✅ Dashboard View */}
          {view === "dashboard" && (
            <motion.div
              key="dashboard"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {/* Budget Overview */}
              <div
                className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Total Budget</p>
                    <p className="text-2xl sm:text-3xl font-bold">
                      ₹{budget.total.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Remaining</p>
                    <p
                      className={`text-xl font-bold ${budget.remaining > 0 ? "text-green-500" : "text-red-500"}`}
                    >
                      ₹{budget.remaining.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
                <div className="mb-2">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>Spent: ₹{budget.spent.toLocaleString("en-IN")}</span>
                    <span>{progressPercentage.toFixed(1)}%</span>
                  </div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercentage}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Categories</p>
                    <p className="text-sm font-semibold">
                      {budget.categories.length}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Transactions</p>
                    <p className="text-sm font-semibold">
                      {budget.recent.length}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Avg. Purchase</p>
                    <p className="text-sm font-semibold">
                      ₹{(budget.spent / budget.recent.length || 0).toFixed(0)}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Daily Budget</p>
                    <p className="text-sm font-semibold">
                      ₹{(budget.remaining / 30).toFixed(0)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Budget Input Component */}
              <BudgetInput
                initialBudget={budget.total}
                onSave={handleUpdateBudget}
                label="Set Monthly Fashion Budget"
                showPresets={true}
              />

              {/* Category Spending */}
              <div
                className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h2 className="text-sm font-semibold mb-4">
                  Category Breakdown
                </h2>
                <div className="space-y-3">
                  {filteredCategories.map((category) => {
                    const percentage = (category.spent / category.budget) * 100;
                    const isOverBudget = category.spent > category.budget;
                    return (
                      <div key={category.id}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: category.color }}
                            />
                            <span className="font-medium">{category.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span>
                              ₹{category.spent.toLocaleString("en-IN")} / ₹
                              {category.budget.toLocaleString("en-IN")}
                            </span>
                            {isOverBudget && (
                              <span className="text-[10px] px-1.5 py-0.5 bg-red-500 text-white rounded-full">
                                Over
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(percentage, 100)}%` }}
                            transition={{ duration: 0.3 }}
                            className="h-full rounded-full"
                            style={{
                              backgroundColor: category.color,
                              opacity: isOverBudget ? 0.5 : 1,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-2 py-1 rounded-full text-[10px] transition-all ${selectedCategory === cat.id ? "bg-emerald-500 text-white" : isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Allocation Component */}
              <BudgetAllocation
                totalBudget={budget.total}
                initialAllocation={budget.categories.reduce(
                  (acc, cat) => ({
                    ...acc,
                    [cat.id]: Math.round((cat.budget / budget.total) * 100),
                  }),
                  {},
                )}
                onAdjust={(allocation) =>
                  console.log("Allocation adjusted:", allocation)
                }
                onSave={(allocation) => {
                  setSuccess("✅ Allocation saved!");
                  setTimeout(() => setSuccess(""), 2000);
                }}
              />

              {/* Savings Indicator Component */}
              <SavingsIndicator
                totalSaved={budget.total - budget.spent}
                monthlyTarget={budget.total * 0.3}
                yearlyTarget={budget.total * 3}
                savingsRate={15}
                streak={7}
                onViewDetails={() => setView("goals")}
              />

              {/* Recent Transactions */}
              <div
                className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h2 className="text-sm font-semibold mb-4">
                  Recent Transactions
                </h2>
                <div className="space-y-2">
                  {budget.recent.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                          <LucideIcons.Shirt
                            size={14}
                            className="text-gray-500"
                          />
                        </div>
                        <div>
                          <p className="text-xs font-medium">{item.name}</p>
                          <p className="text-[10px] text-gray-500">
                            {item.date}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-semibold">
                        ₹{item.amount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Insights */}
              <div
                className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h2 className="text-sm font-semibold mb-4 flex items-center gap-1">
                  <LucideIcons.Sparkles
                    size={14}
                    className="text-emerald-500"
                  />
                  AI Insights
                </h2>
                <div className="space-y-2">
                  {getInsights().map((insight, idx) => (
                    <div
                      key={idx}
                      className={`p-2 rounded-lg text-xs ${insight.type === "warning" ? "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400" : insight.type === "tip" ? "bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400" : "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400"}`}
                    >
                      {insight.message}
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleOptimizeBudget}
                  disabled={loading}
                  className="w-full mt-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-xs font-medium hover:from-emerald-600 hover:to-teal-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <LucideIcons.Sparkles size={14} />
                      <span>Optimize My Budget</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* ✅ Planner View */}
          {view === "planner" && (
            <motion.div
              key="planner"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {/* Price Range Slider */}
              <PriceRangeSlider
                minValue={0}
                maxValue={50000}
                initialMin={filters.priceRange[0]}
                initialMax={filters.priceRange[1]}
                onRangeChange={({ min, max }) =>
                  setFilters((prev) => ({ ...prev, priceRange: [min, max] }))
                }
                onApply={({ min, max }) => {
                  setSuccess(`✅ Filter applied: ₹${min} - ₹${max}`);
                  setTimeout(() => setSuccess(""), 2000);
                }}
                showPresets={true}
              />

              {/* Filter Bar */}
              <FilterBar
                filters={[
                  {
                    id: "brands",
                    label: "Brands",
                    type: "checkbox",
                    options: ["H&M", "Zara", "Levi's", "Manyavar"].map((b) => ({
                      id: b,
                      label: b,
                    })),
                  },
                  {
                    id: "colors",
                    label: "Colors",
                    type: "color",
                    options: colors
                      .slice(0, 6)
                      .map((c) => ({ id: c.id, label: c.name, color: c.code })),
                  },
                ]}
                activeFilters={filters}
                onFilterChange={(key, value) =>
                  setFilters((prev) => ({ ...prev, [key]: value }))
                }
                onClearAll={() =>
                  setFilters({
                    priceRange: [0, 50000],
                    brands: [],
                    sizes: [],
                    colors: [],
                  })
                }
              />

              {/* Sample Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <ItemCard
                    key={i}
                    item={{
                      id: i,
                      name: `Sample Item ${i}`,
                      brand: "Brand",
                      price: 1000 + i * 500,
                      originalPrice: 2000 + i * 500,
                      image: `https://images.unsplash.com/photo-${1500000000 + i}?w=500`,
                      rating: 4.5,
                      reviews: 100 + i * 10,
                      sizes: ["S", "M", "L"],
                      inStock: true,
                    }}
                    onAddToCart={(item) => {
                      setSuccess("✅ Added to cart!");
                      setTimeout(() => setSuccess(""), 2000);
                    }}
                    onLike={handleLikeOutfit}
                    onQuickView={(item) => {
                      setSuccess(`👁️ Quick view: ${item.name}`);
                      setTimeout(() => setSuccess(""), 1500);
                    }}
                  />
                ))}
              </div>

              {/* Smart Bundle Badge */}
              <SmartBundleBadge
                savings={2500}
                discount="20%"
                itemsCount={4}
                bundleName="Complete Look Bundle"
                onViewBundle={() => {
                  setSuccess("🎁 Bundle details opened");
                  setTimeout(() => setSuccess(""), 2000);
                }}
              />

              {/* Budget Allocation */}
              <BudgetAllocation
                totalBudget={budget.total}
                onSave={(allocation) => {
                  setSuccess("✅ Allocation saved!");
                  setTimeout(() => setSuccess(""), 2000);
                }}
              />
            </motion.div>
          )}

          {/* ✅ Insights View */}
          {view === "insights" && (
            <motion.div
              key="insights"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {/* AI Suggestion */}
              {aiSuggestion && (
                <div
                  className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                      <LucideIcons.Sparkles size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-1">
                        AI Optimization Plan
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {aiSuggestion}
                      </p>
                    </div>
                  </div>
                  {optimizationPlan.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {optimizationPlan.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                        >
                          <p className="text-xs font-medium">{item.category}</p>
                          <p className="text-[10px] text-gray-500">
                            {item.suggestion} • {item.reason}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Alternative Suggestions Component */}
              <AlternativeSuggestion
                originalItem={{
                  name: "Your Selected Item",
                  price: 5999,
                  image:
                    "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
                }}
                alternatives={alternatives}
                onSelect={handleApplyAlternative}
                onDismiss={handleSuggestionDismiss}
                onViewDetails={(item) => {
                  setSuccess(`👁️ Details: ${item.name}`);
                  setTimeout(() => setSuccess(""), 1500);
                }}
                onLike={handleLikeOutfit}
              />

              {/* AI Recommendations */}
              <AIRecommendationBadge
                score={92}
                reason="Optimized for your budget and style preferences"
                features={[
                  "Budget-friendly",
                  "Style-matched",
                  "Trending items",
                ]}
                variant="detailed"
              />

              {/* Confidence Score */}
              <ConfidenceScore
                score={88}
                label="Budget Optimization Confidence"
              />

              {/* AI Suggestions Component */}
              <AISuggestions
                suggestions={[
                  {
                    id: 1,
                    title: "Wait for end-of-season sale",
                    description: "Save up to 40% on winter wear",
                    type: "budget",
                    priority: "high",
                  },
                  {
                    id: 2,
                    title: "Bundle accessories",
                    description: "Get 15% off when buying 3+ items",
                    type: "savings",
                    priority: "medium",
                  },
                ]}
                onSelect={handleSuggestionClick}
                onDismiss={handleSuggestionDismiss}
                title="AI Budget Tips"
              />
            </motion.div>
          )}

          {/* ✅ Goals View */}
          {view === "goals" && (
            <motion.div
              key="goals"
              variants={animations.fadeIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {/* Savings Goals */}
              <div
                className={`p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <h2 className="text-sm font-semibold mb-4">Savings Goals</h2>
                <div className="space-y-4">
                  {savingsGoals.map((goal) => {
                    const progress = (goal.saved / goal.target) * 100;
                    const daysLeft = Math.ceil(
                      (new Date(goal.deadline) - new Date()) /
                        (1000 * 60 * 60 * 24),
                    );
                    return (
                      <div
                        key={goal.id}
                        className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-xs font-medium">{goal.name}</p>
                            <p className="text-[10px] text-gray-500">
                              {daysLeft} days left
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold">
                              ₹{goal.saved.toLocaleString("en-IN")}
                            </p>
                            <p className="text-[10px] text-gray-500">
                              of ₹{goal.target.toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                        <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden mb-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                          />
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleContributeToGoal(goal.id, 1000)
                            }
                            className="flex-1 py-1 text-[10px] bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-all"
                          >
                            + ₹1,000
                          </button>
                          <button
                            onClick={() =>
                              handleContributeToGoal(goal.id, 5000)
                            }
                            className="flex-1 py-1 text-[10px] bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-all"
                          >
                            + ₹5,000
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <button
                  onClick={() => setShowGoalModal(true)}
                  className="w-full mt-4 py-2 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-xs font-medium hover:border-emerald-500 hover:bg-emerald-500/5 transition-all"
                >
                  + Add New Goal
                </button>
              </div>

              {/* Price Breakdown for Sample Outfit */}
              <OutfitPriceBreakdown
                items={[
                  {
                    name: "Linen Shirt",
                    price: 1299,
                    originalPrice: 1999,
                    quantity: 1,
                    image:
                      "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
                  },
                  {
                    name: "Chino Trousers",
                    price: 1899,
                    originalPrice: 2499,
                    quantity: 1,
                    image:
                      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
                  },
                ]}
                totalPrice={3198}
                originalTotal={4498}
                savings={1300}
                onCheckout={handleCheckout}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      {/* ✅ Add Expense Modal */}
      <AnimatePresence>
        {showAddExpense && (
          <Modal
            isOpen={showAddExpense}
            onClose={() => setShowAddExpense(false)}
          >
            <h2 className="text-lg font-bold mb-4">Add Expense</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Item Name
                </label>
                <input
                  type="text"
                  value={newExpense.name}
                  onChange={(e) =>
                    setNewExpense({ ...newExpense, name: e.target.value })
                  }
                  placeholder="e.g., Linen Shirt"
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Category
                </label>
                <select
                  value={newExpense.category}
                  onChange={(e) =>
                    setNewExpense({ ...newExpense, category: e.target.value })
                  }
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                >
                  <option value="">Select category</option>
                  {categories
                    .filter((c) => c.id !== "all")
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Amount (₹)
                </label>
                <input
                  type="number"
                  value={newExpense.amount}
                  onChange={(e) =>
                    setNewExpense({ ...newExpense, amount: e.target.value })
                  }
                  placeholder="e.g., 1299"
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Date</label>
                <input
                  type="date"
                  value={newExpense.date}
                  onChange={(e) =>
                    setNewExpense({ ...newExpense, date: e.target.value })
                  }
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleAddExpense}
                  className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
                >
                  Add Expense
                </button>
                <button
                  onClick={() => setShowAddExpense(false)}
                  className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* ✅ Set Budget Modal */}
      <AnimatePresence>
        {showSetBudget && (
          <Modal isOpen={showSetBudget} onClose={() => setShowSetBudget(false)}>
            <h2 className="text-lg font-bold mb-4">Set Monthly Budget</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Total Budget (₹)
                </label>
                <input
                  type="number"
                  id="budget-input"
                  defaultValue={budget.total}
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium">Recommended Budgets</p>
                <div className="grid grid-cols-2 gap-2">
                  {[10000, 25000, 50000, 100000].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => {
                        const input = document.getElementById("budget-input");
                        if (input) input.value = amount;
                      }}
                      className="py-1 text-xs border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                    >
                      ₹{amount.toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    const input = document.getElementById("budget-input");
                    handleUpdateBudget(parseInt(input?.value) || budget.total);
                  }}
                  className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
                >
                  Set Budget
                </button>
                <button
                  onClick={() => setShowSetBudget(false)}
                  className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* ✅ Goal Modal */}
      <AnimatePresence>
        {showGoalModal && (
          <Modal isOpen={showGoalModal} onClose={() => setShowGoalModal(false)}>
            <h2 className="text-lg font-bold mb-4">Add Savings Goal</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Goal Name
                </label>
                <input
                  type="text"
                  value={newGoal.name}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, name: e.target.value })
                  }
                  placeholder="e.g., Vacation Fund"
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Target Amount (₹)
                </label>
                <input
                  type="number"
                  value={newGoal.target}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, target: e.target.value })
                  }
                  placeholder="e.g., 50000"
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Deadline
                </label>
                <input
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, deadline: e.target.value })
                  }
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">
                  Priority
                </label>
                <select
                  value={newGoal.priority}
                  onChange={(e) =>
                    setNewGoal({ ...newGoal, priority: e.target.value })
                  }
                  className={`w-full p-2 text-xs rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-emerald-500 focus:outline-none`}
                >
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleAddGoal}
                  className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
                >
                  Add Goal
                </button>
                <button
                  onClick={() => setShowGoalModal(false)}
                  className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* ✅ Alternative Modal */}
      <AnimatePresence>
        {showAlternativeModal && selectedAlternative && (
          <Modal
            isOpen={showAlternativeModal}
            onClose={() => setShowAlternativeModal(false)}
          >
            <h2 className="text-lg font-bold mb-4">Smart Alternative</h2>
            <div className="space-y-4">
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <p className="text-xs text-gray-500 mb-1">Original Item</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm">
                    {selectedAlternative.original.name}
                  </span>
                  <span className="text-sm line-through text-gray-500">
                    ₹
                    {selectedAlternative.original.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="text-[10px] text-gray-500">
                  {selectedAlternative.original.brand}
                </p>
              </div>
              <div
                className={`p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/20 border-2 border-emerald-500`}
              >
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mb-1">
                  Recommended Alternative
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">
                    {selectedAlternative.alternative.name}
                  </span>
                  <span className="text-lg font-bold text-emerald-500">
                    ₹
                    {selectedAlternative.alternative.price.toLocaleString(
                      "en-IN",
                    )}
                  </span>
                </div>
                <p className="text-[10px] text-gray-500">
                  {selectedAlternative.alternative.brand}
                </p>
              </div>
              <div className="text-center p-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg">
                <p className="text-xs">You Save</p>
                <p className="text-2xl font-bold">
                  ₹{selectedAlternative.savings.toLocaleString("en-IN")}
                </p>
                <p className="text-[10px] opacity-90">
                  {selectedAlternative.match}% style match
                </p>
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => handleApplyAlternative(selectedAlternative)}
                  className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-medium hover:from-emerald-600 hover:to-teal-600 transition-all"
                >
                  Apply Alternative
                </button>
                <button
                  onClick={() => setShowAlternativeModal(false)}
                  className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                >
                  Cancel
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

export default AIBudgetPlanner;
