// // src/components/common/Navbar.jsx
// import { useState, useEffect, useRef } from "react";
// import { useTheme } from "../../context/ThemeContext";
// import { useCart } from "../../hooks/useCart";
// import { useWishlist } from "../../hooks/useWishlist";

// // ─── DATA ─────────────────────────────────────────────────────────────────────
// const NAV_CATEGORIES = [
//   {
//     label: "Fashion",
//     icon: "👗",
//     sub: [
//       "Men's Clothing",
//       "Women's Clothing",
//       "Kids Wear",
//       "Ethnic Wear",
//       "Activewear",
//       "Footwear",
//       "Accessories",
//       "Bags & Wallets",
//     ],
//   },
//   {
//     label: "Electronics",
//     icon: "📱",
//     sub: [
//       "Smartphones",
//       "Laptops",
//       "Tablets",
//       "Cameras",
//       "Audio",
//       "Smart Watches",
//       "Gaming",
//       "Accessories",
//     ],
//   },
//   {
//     label: "Home & Kitchen",
//     icon: "🏠",
//     sub: [
//       "Furniture",
//       "Bedding",
//       "Kitchen Tools",
//       "Decor",
//       "Lighting",
//       "Storage",
//       "Bath",
//       "Garden",
//     ],
//   },
//   {
//     label: "Beauty",
//     icon: "✨",
//     sub: [
//       "Skincare",
//       "Makeup",
//       "Haircare",
//       "Fragrances",
//       "Men's Grooming",
//       "Nail Care",
//       "Wellness",
//       "Organic",
//     ],
//   },
//   {
//     label: "Sports",
//     icon: "⚽",
//     sub: [
//       "Fitness",
//       "Cricket",
//       "Football",
//       "Yoga",
//       "Cycling",
//       "Swimming",
//       "Running",
//       "Camping",
//     ],
//   },
//   {
//     label: "Outfit AI",
//     icon: "🤖",
//     sub: [
//       "AI Generator",
//       "Virtual Try-On",
//       "Style Quiz",
//       "Trend Reports",
//       "Wardrobe Manager",
//     ],
//     badge: "NEW",
//   },
// ];

// const SEARCH_SUGGESTIONS = [
//   "Summer Dress Collection",
//   "Nike Running Shoes",
//   "iPhone 16 Pro",
//   "Formal Blazer Men",
//   "Ethnic Kurta Set",
//   "Wireless Earbuds",
//   "Skincare Routine Kit",
//   "Gaming Laptop",
// ];

// const TICKER_ITEMS = [
//   { text: "FREE DELIVERY on orders above ₹499", icon: "🚚" },
//   { text: "SS25 Collection — Now Live", icon: "✨" },
//   { text: "AI Outfit Generator — Try It Free", icon: "🤖" },
//   { text: "Use code STYLE30 — Extra 30% Off", icon: "🏷️" },
//   { text: "Express Delivery in 2 Hours", icon: "⚡" },
//   { text: "New Arrivals Every Monday", icon: "🆕" },
// ];

// const LOCATION_OPTIONS = [
//   "Mumbai",
//   "Delhi",
//   "Bangalore",
//   "Chennai",
//   "Hyderabad",
//   "Pune",
//   "Kolkata",
// ];

// // ─── MINI CART DATA ───────────────────────────────────────────────────────────
// const CART_ITEMS_DEFAULT = [
//   {
//     id: 1,
//     name: "Floral Maxi Dress",
//     brand: "Zara",
//     price: 2499,
//     originalPrice: 4999,
//     qty: 1,
//     img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=80&h=80&fit=crop",
//   },
//   {
//     id: 2,
//     name: "Slim Fit Blazer",
//     brand: "H&M",
//     price: 3199,
//     originalPrice: 5999,
//     qty: 1,
//     img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=80&h=80&fit=crop",
//   },
//   {
//     id: 3,
//     name: "Classic White Sneakers",
//     brand: "Nike",
//     price: 4999,
//     originalPrice: 7999,
//     qty: 2,
//     img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop",
//   },
// ];

// // ─── ICONS ────────────────────────────────────────────────────────────────────
// const Icon = {
//   Search: () => (
//     <svg
//       width="16"
//       height="16"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <circle cx="11" cy="11" r="8" />
//       <path d="m21 21-4.35-4.35" />
//     </svg>
//   ),
//   Cart: () => (
//     <svg
//       width="18"
//       height="18"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//       <line x1="3" y1="6" x2="21" y2="6" />
//       <path d="M16 10a4 4 0 0 1-8 0" />
//     </svg>
//   ),
//   Heart: ({ filled }) => (
//     <svg
//       width="17"
//       height="17"
//       fill={filled ? "currentColor" : "none"}
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//     </svg>
//   ),
//   User: () => (
//     <svg
//       width="17"
//       height="17"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
//       <circle cx="12" cy="7" r="4" />
//     </svg>
//   ),
//   Bell: () => (
//     <svg
//       width="17"
//       height="17"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
//       <path d="M13.73 21a2 2 0 0 1-3.46 0" />
//     </svg>
//   ),
//   MapPin: () => (
//     <svg
//       width="13"
//       height="13"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
//       <circle cx="12" cy="10" r="3" />
//     </svg>
//   ),
//   ChevronDown: () => (
//     <svg
//       width="11"
//       height="11"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2.5"
//       viewBox="0 0 24 24"
//     >
//       <polyline points="6 9 12 15 18 9" />
//     </svg>
//   ),
//   ChevronRight: () => (
//     <svg
//       width="12"
//       height="12"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <polyline points="9 18 15 12 9 6" />
//     </svg>
//   ),
//   X: () => (
//     <svg
//       width="14"
//       height="14"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2.5"
//       viewBox="0 0 24 24"
//     >
//       <line x1="18" y1="6" x2="6" y2="18" />
//       <line x1="6" y1="6" x2="18" y2="18" />
//     </svg>
//   ),
//   Menu: () => (
//     <svg
//       width="20"
//       height="20"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <line x1="3" y1="6" x2="21" y2="6" />
//       <line x1="3" y1="12" x2="21" y2="12" />
//       <line x1="3" y1="18" x2="21" y2="18" />
//     </svg>
//   ),
//   TrendingUp: () => (
//     <svg
//       width="13"
//       height="13"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
//       <polyline points="17 6 23 6 23 12" />
//     </svg>
//   ),
//   Sun: () => (
//     <svg
//       width="16"
//       height="16"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <circle cx="12" cy="12" r="5" />
//       <line x1="12" y1="1" x2="12" y2="3" />
//       <line x1="12" y1="21" x2="12" y2="23" />
//       <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
//       <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
//       <line x1="1" y1="12" x2="3" y2="12" />
//       <line x1="21" y1="12" x2="23" y2="12" />
//       <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
//       <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
//     </svg>
//   ),
//   Moon: () => (
//     <svg
//       width="15"
//       height="15"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
//     </svg>
//   ),
// };

// // ─── COMPONENT ────────────────────────────────────────────────────────────────
// export default function Navbar() {
//   const { isDark, toggleTheme } = useTheme();
//   const { count: cartCount, openDrawer: openCartDrawer } = useCart();
//   const { count: wishlistCount } = useWishlist();

//   const [scrolled, setScrolled] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchFocused, setSearchFocused] = useState(false);
//   const [searchCategory, setSearchCategory] = useState("All");
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [notifOpen, setNotifOpen] = useState(false);
//   const [userOpen, setUserOpen] = useState(false);
//   const [activeHoverCat, setActiveHoverCat] = useState(null);
//   const [locationOpen, setLocationOpen] = useState(false);
//   const [selectedLocation, setSelectedLocation] = useState("Mumbai");
//   const [tickerIdx, setTickerIdx] = useState(0);
//   const [notifCount] = useState(3);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
//   const [cartItems, setCartItems] = useState(CART_ITEMS_DEFAULT);

//   const searchRef = useRef(null);
//   const cartRef = useRef(null);
//   const notifRef = useRef(null);
//   const userRef = useRef(null);

//   // Cart calculations
//   const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
//   const savings = cartItems.reduce(
//     (s, i) => s + (i.originalPrice - i.price) * i.qty,
//     0,
//   );

//   const updateQty = (id, delta) => {
//     setCartItems((prev) =>
//       prev
//         .map((item) =>
//           item.id === id
//             ? { ...item, qty: Math.max(0, item.qty + delta) }
//             : item,
//         )
//         .filter((item) => item.qty > 0),
//     );
//   };

//   // Scroll detection
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Ticker rotation
//   useEffect(() => {
//     const t = setInterval(
//       () => setTickerIdx((p) => (p + 1) % TICKER_ITEMS.length),
//       3500,
//     );
//     return () => clearInterval(t);
//   }, []);

//   // Close dropdowns on outside click
//   useEffect(() => {
//     const handler = (e) => {
//       if (cartRef.current && !cartRef.current.contains(e.target))
//         setCartOpen(false);
//       if (notifRef.current && !notifRef.current.contains(e.target))
//         setNotifOpen(false);
//       if (userRef.current && !userRef.current.contains(e.target))
//         setUserOpen(false);
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   // ESC key
//   useEffect(() => {
//     const handler = (e) => {
//       if (e.key === "Escape") {
//         setCartOpen(false);
//         setNotifOpen(false);
//         setUserOpen(false);
//         setDrawerOpen(false);
//         setSearchFocused(false);
//         setMobileSearchOpen(false);
//       }
//     };
//     window.addEventListener("keydown", handler);
//     return () => window.removeEventListener("keydown", handler);
//   }, []);

//   // Theme-based colors
//   const D = isDark;
//   const bg = D ? "#0f0f0f" : "#ffffff";
//   const bg2 = D ? "#1a1a1a" : "#f8f7f5";
//   const bg3 = D ? "#242424" : "#f0eeeb";
//   const border = D ? "#2d2d2d" : "#e8e6e2";
//   const border2 = D ? "#383838" : "#d4d2ce";
//   const ink = D ? "#f0f0f0" : "#1a1a1a";
//   const ink2 = D ? "#a0a0a0" : "#555";
//   const ink3 = D ? "#666" : "#999";
//   const accent = "#e85d04";
//   const accentHover = "#d44e00";
//   const accentBg = D ? "rgba(232,93,4,0.1)" : "rgba(232,93,4,0.06)";
//   const green = "#16a34a";
//   const shadow = D
//     ? "0 8px 32px rgba(0,0,0,0.6)"
//     : "0 8px 32px rgba(0,0,0,0.12)";

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,600&display=swap');

//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//         body { font-family: 'Plus Jakarta Sans', sans-serif; background: ${bg}; color: ${ink}; transition: background 0.3s, color 0.3s; }

//         .ss-btn { border: none; cursor: pointer; background: none; font-family: inherit; }

//         @keyframes tickerFadeUp {
//           0%   { opacity: 0; transform: translateY(8px); }
//           15%  { opacity: 1; transform: translateY(0); }
//           85%  { opacity: 1; transform: translateY(0); }
//           100% { opacity: 0; transform: translateY(-8px); }
//         }
//         .ticker-item { animation: tickerFadeUp 3.5s ease-in-out; }

//         .search-input:focus { outline: none; }
//         .search-bar { border: 2px solid ${border2}; transition: border-color 0.2s, box-shadow 0.2s; }
//         .search-bar:focus-within { border-color: ${accent} !important; box-shadow: 0 0 0 3px ${accentBg}; }

//         .dd-enter { animation: ddEnter 0.18s cubic-bezier(0.16,1,0.3,1); }
//         @keyframes ddEnter {
//           from { opacity: 0; transform: translateY(-6px) scale(0.97); }
//           to   { opacity: 1; transform: translateY(0) scale(1); }
//         }

//         .nav-cat-btn { position: relative; }
//         .nav-cat-btn::after {
//           content: '';
//           position: absolute;
//           bottom: -2px; left: 50%;
//           transform: translateX(-50%);
//           width: 0; height: 2px;
//           background: ${accent};
//           transition: width 0.25s ease;
//           border-radius: 2px;
//         }
//         .nav-cat-btn:hover::after { width: 80%; }

//         .cart-item { transition: background 0.2s; }
//         .cart-item:hover { background: ${bg2}; border-radius: 8px; }

//         @keyframes slideDown {
//           from { opacity: 0; transform: translateY(-100%); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .mobile-search-open { animation: slideDown 0.25s ease; }

//         ::-webkit-scrollbar { width: 4px; }
//         ::-webkit-scrollbar-track { background: ${bg2}; }
//         ::-webkit-scrollbar-thumb { background: ${border2}; border-radius: 2px; }

//         @keyframes badgePulse {
//           0%, 100% { transform: scale(1); }
//           50%       { transform: scale(1.15); }
//         }
//         .badge-pulse { animation: badgePulse 2s ease-in-out infinite; }

//         @media (max-width: 1100px) { .hide-1100 { display: none !important; } }
//         @media (max-width: 860px)  { .hide-860  { display: none !important; } .show-860 { display: flex !important; } }
//         @media (max-width: 600px)  { .hide-600  { display: none !important; } }
//       `}</style>

//       {/* Ticker */}
//       <div
//         style={{
//           background: D ? "#1a0a00" : "#fff4ec",
//           borderBottom: `1px solid ${D ? "#2d1800" : "#fddcca"}`,
//           padding: "7px 16px",
//           overflow: "hidden",
//           position: "relative",
//         }}
//       >
//         <div
//           style={{
//             maxWidth: 1320,
//             margin: "0 auto",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             gap: 10,
//           }}
//         >
//           <span
//             style={{
//               fontSize: "0.62rem",
//               fontWeight: 700,
//               letterSpacing: "0.15em",
//               textTransform: "uppercase",
//               color: accent,
//             }}
//           >
//             TODAY
//           </span>
//           <div style={{ width: 1, height: 12, background: `${accent}40` }} />
//           <div
//             style={{
//               overflow: "hidden",
//               height: 18,
//               flex: 1,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             <div
//               key={tickerIdx}
//               className="ticker-item"
//               style={{ display: "flex", alignItems: "center", gap: 8 }}
//             >
//               <span style={{ fontSize: "0.9rem" }}>
//                 {TICKER_ITEMS[tickerIdx].icon}
//               </span>
//               <span
//                 style={{
//                   fontSize: "0.68rem",
//                   fontWeight: 500,
//                   letterSpacing: "0.05em",
//                   color: D ? "#e8a87c" : "#7c3915",
//                 }}
//               >
//                 {TICKER_ITEMS[tickerIdx].text}
//               </span>
//             </div>
//           </div>
//           <button
//             onClick={toggleTheme}
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 5,
//               padding: "3px 10px",
//               borderRadius: 20,
//               border: `1px solid ${D ? "#2d1800" : "#fddcca"}`,
//               background: D ? "#2a1200" : "#fff",
//               cursor: "pointer",
//               color: ink2,
//               fontSize: "0.62rem",
//               fontWeight: 500,
//             }}
//           >
//             {D ? <Icon.Sun /> : <Icon.Moon />}
//             <span className="hide-600">{D ? "Light" : "Dark"}</span>
//           </button>
//         </div>
//       </div>

//       {/* Main Nav */}
//       <nav
//         style={{
//           position: "sticky",
//           top: 0,
//           zIndex: 900,
//           background: scrolled
//             ? D
//               ? "rgba(15,15,15,0.97)"
//               : "rgba(255,255,255,0.97)"
//             : bg,
//           backdropFilter: scrolled ? "blur(20px)" : "none",
//           borderBottom: `1px solid ${border}`,
//           boxShadow: scrolled ? shadow : "none",
//           transition: "all 0.3s ease",
//         }}
//       >
//         <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 20px" }}>
//           {/* Row 1 */}
//           <div
//             style={{
//               height: 64,
//               display: "flex",
//               alignItems: "center",
//               gap: 12,
//             }}
//           >
//             {/* Logo */}
//             <a
//               href="/"
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 8,
//                 textDecoration: "none",
//                 flexShrink: 0,
//                 marginRight: 4,
//               }}
//             >
//               <div
//                 style={{
//                   width: 34,
//                   height: 34,
//                   background: `linear-gradient(135deg, ${accent}, #c1440e)`,
//                   borderRadius: 8,
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   boxShadow: `0 4px 12px ${accent}40`,
//                 }}
//               >
//                 <span
//                   style={{
//                     fontFamily: "'Fraunces',serif",
//                     fontSize: "1.2rem",
//                     color: "#fff",
//                     fontStyle: "italic",
//                     lineHeight: 1,
//                   }}
//                 >
//                   S
//                 </span>
//               </div>
//               <div className="hide-600">
//                 <div
//                   style={{
//                     fontFamily: "'Fraunces',serif",
//                     fontSize: "1.1rem",
//                     color: ink,
//                     letterSpacing: "0.02em",
//                     lineHeight: 1,
//                   }}
//                 >
//                   StyleSphere
//                 </div>
//                 <div
//                   style={{
//                     fontSize: "0.46rem",
//                     fontWeight: 500,
//                     letterSpacing: "0.28em",
//                     textTransform: "uppercase",
//                     color: ink3,
//                     lineHeight: 1,
//                     marginTop: 2,
//                   }}
//                 >
//                   AI Fashion
//                 </div>
//               </div>
//             </a>

//             {/* Location Picker */}
//             <div className="hide-860" style={{ position: "relative" }}>
//               <button
//                 onClick={() => setLocationOpen(!locationOpen)}
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 4,
//                   padding: "5px 10px",
//                   borderRadius: 6,
//                   border: `1px solid ${border}`,
//                   background: bg2,
//                   cursor: "pointer",
//                   color: ink2,
//                   fontSize: "0.68rem",
//                   fontFamily: "inherit",
//                   whiteSpace: "nowrap",
//                   transition: "all 0.2s",
//                 }}
//                 onMouseEnter={(e) =>
//                   (e.currentTarget.style.borderColor = accent)
//                 }
//                 onMouseLeave={(e) =>
//                   (e.currentTarget.style.borderColor = border)
//                 }
//               >
//                 <Icon.MapPin />
//                 <div style={{ textAlign: "left" }}>
//                   <div
//                     style={{ fontSize: "0.52rem", color: ink3, lineHeight: 1 }}
//                   >
//                     Deliver to
//                   </div>
//                   <div
//                     style={{
//                       fontSize: "0.68rem",
//                       fontWeight: 600,
//                       color: ink,
//                       lineHeight: 1.3,
//                     }}
//                   >
//                     {selectedLocation}
//                   </div>
//                 </div>
//                 <Icon.ChevronDown />
//               </button>
//               {locationOpen && (
//                 <div
//                   className="dd-enter"
//                   style={{
//                     position: "absolute",
//                     top: "calc(100% + 8px)",
//                     left: 0,
//                     background: bg,
//                     border: `1px solid ${border}`,
//                     borderRadius: 10,
//                     padding: 6,
//                     minWidth: 150,
//                     boxShadow: shadow,
//                     zIndex: 200,
//                   }}
//                 >
//                   {LOCATION_OPTIONS.map((loc) => (
//                     <button
//                       key={loc}
//                       onClick={() => {
//                         setSelectedLocation(loc);
//                         setLocationOpen(false);
//                       }}
//                       style={{
//                         display: "block",
//                         width: "100%",
//                         padding: "8px 12px",
//                         textAlign: "left",
//                         background:
//                           loc === selectedLocation ? accentBg : "transparent",
//                         border: "none",
//                         borderRadius: 6,
//                         cursor: "pointer",
//                         fontSize: "0.72rem",
//                         color: loc === selectedLocation ? accent : ink2,
//                         fontWeight: loc === selectedLocation ? 600 : 400,
//                         fontFamily: "inherit",
//                         transition: "all 0.15s",
//                       }}
//                       onMouseEnter={(e) => {
//                         if (loc !== selectedLocation)
//                           e.currentTarget.style.background = bg3;
//                       }}
//                       onMouseLeave={(e) => {
//                         if (loc !== selectedLocation)
//                           e.currentTarget.style.background = "transparent";
//                       }}
//                     >
//                       {loc === selectedLocation ? "📍 " : ""}
//                       {loc}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Search Bar */}
//             <div style={{ flex: 1, maxWidth: 620 }} className="hide-860">
//               <div
//                 className="search-bar"
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   borderRadius: 10,
//                   background: bg,
//                   overflow: "hidden",
//                 }}
//               >
//                 <div style={{ position: "relative" }}>
//                   <select
//                     value={searchCategory}
//                     onChange={(e) => setSearchCategory(e.target.value)}
//                     style={{
//                       padding: "0 28px 0 10px",
//                       height: 42,
//                       border: "none",
//                       borderRight: `1px solid ${border}`,
//                       background: bg2,
//                       color: ink2,
//                       fontSize: "0.68rem",
//                       fontWeight: 500,
//                       cursor: "pointer",
//                       fontFamily: "inherit",
//                       outline: "none",
//                       appearance: "none",
//                       WebkitAppearance: "none",
//                       borderRadius: 0,
//                       minWidth: 80,
//                     }}
//                   >
//                     <option>All</option>
//                     {NAV_CATEGORIES.map((c) => (
//                       <option key={c.label}>{c.label}</option>
//                     ))}
//                   </select>
//                   <div
//                     style={{
//                       position: "absolute",
//                       right: 8,
//                       top: "50%",
//                       transform: "translateY(-50%)",
//                       pointerEvents: "none",
//                       color: ink3,
//                     }}
//                   >
//                     <Icon.ChevronDown />
//                   </div>
//                 </div>

//                 <div style={{ flex: 1, position: "relative" }}>
//                   <input
//                     ref={searchRef}
//                     type="text"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     onFocus={() => setSearchFocused(true)}
//                     onBlur={() =>
//                       setTimeout(() => setSearchFocused(false), 150)
//                     }
//                     placeholder="Search outfits, brands, styles..."
//                     className="search-input"
//                     style={{
//                       width: "100%",
//                       height: 42,
//                       border: "none",
//                       padding: "0 12px",
//                       fontSize: "0.8rem",
//                       color: ink,
//                       background: "transparent",
//                       fontFamily: "inherit",
//                     }}
//                   />
//                   {searchFocused && (
//                     <div
//                       className="dd-enter"
//                       style={{
//                         position: "absolute",
//                         top: "calc(100% + 10px)",
//                         left: 0,
//                         right: 0,
//                         background: bg,
//                         border: `1px solid ${border}`,
//                         borderRadius: 10,
//                         overflow: "hidden",
//                         boxShadow: shadow,
//                         zIndex: 300,
//                       }}
//                     >
//                       <div
//                         style={{
//                           padding: "10px 14px 6px",
//                           fontSize: "0.6rem",
//                           fontWeight: 600,
//                           letterSpacing: "0.1em",
//                           textTransform: "uppercase",
//                           color: ink3,
//                         }}
//                       >
//                         {searchQuery ? "Results" : "Trending Searches"}
//                       </div>
//                       {SEARCH_SUGGESTIONS.filter(
//                         (s) =>
//                           !searchQuery ||
//                           s.toLowerCase().includes(searchQuery.toLowerCase()),
//                       )
//                         .slice(0, 6)
//                         .map((s) => (
//                           <button
//                             key={s}
//                             onMouseDown={() => {
//                               setSearchQuery(s);
//                               setSearchFocused(false);
//                             }}
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 10,
//                               width: "100%",
//                               padding: "9px 14px",
//                               border: "none",
//                               background: "transparent",
//                               cursor: "pointer",
//                               textAlign: "left",
//                               transition: "background 0.15s",
//                               fontFamily: "inherit",
//                             }}
//                             onMouseEnter={(e) =>
//                               (e.currentTarget.style.background = bg2)
//                             }
//                             onMouseLeave={(e) =>
//                               (e.currentTarget.style.background = "transparent")
//                             }
//                           >
//                             <span style={{ color: ink3 }}>
//                               <Icon.TrendingUp />
//                             </span>
//                             <span style={{ fontSize: "0.78rem", color: ink }}>
//                               {s}
//                             </span>
//                           </button>
//                         ))}
//                       {searchQuery && (
//                         <div
//                           style={{
//                             padding: "8px 14px 10px",
//                             borderTop: `1px solid ${border}`,
//                           }}
//                         >
//                           <button
//                             onMouseDown={() => setSearchFocused(false)}
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 8,
//                               background: accentBg,
//                               border: `1px solid ${accent}30`,
//                               borderRadius: 6,
//                               padding: "7px 12px",
//                               cursor: "pointer",
//                               color: accent,
//                               fontSize: "0.72rem",
//                               fontWeight: 600,
//                               fontFamily: "inherit",
//                             }}
//                           >
//                             <Icon.Search /> Search for "{searchQuery}"
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 <button
//                   style={{
//                     width: 46,
//                     height: 42,
//                     background: accent,
//                     border: "none",
//                     cursor: "pointer",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     color: "#fff",
//                     borderRadius: "0 8px 8px 0",
//                     transition: "background 0.2s",
//                     flexShrink: 0,
//                   }}
//                   onMouseEnter={(e) =>
//                     (e.currentTarget.style.background = accentHover)
//                   }
//                   onMouseLeave={(e) =>
//                     (e.currentTarget.style.background = accent)
//                   }
//                 >
//                   <Icon.Search />
//                 </button>
//               </div>
//             </div>

//             {/* Right Actions */}
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 4,
//                 marginLeft: "auto",
//               }}
//             >
//               {/* Mobile search toggle */}
//               <button
//                 className="ss-btn show-860"
//                 onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
//                 style={{
//                   display: "none",
//                   width: 38,
//                   height: 38,
//                   borderRadius: 8,
//                   background: bg2,
//                   border: `1px solid ${border}`,
//                   color: ink2,
//                   alignItems: "center",
//                   justifyContent: "center",
//                   transition: "all 0.2s",
//                 }}
//               >
//                 <Icon.Search />
//               </button>

//               {/* Notifications */}
//               <div style={{ position: "relative" }} ref={notifRef}>
//                 <button
//                   onClick={() => {
//                     setNotifOpen(!notifOpen);
//                     setCartOpen(false);
//                     setUserOpen(false);
//                   }}
//                   style={{
//                     width: 38,
//                     height: 38,
//                     borderRadius: 8,
//                     background: notifOpen ? bg3 : "transparent",
//                     border: `1px solid ${notifOpen ? border2 : "transparent"}`,
//                     cursor: "pointer",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     color: notifOpen ? ink : ink2,
//                     position: "relative",
//                     transition: "all 0.2s",
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.background = bg3;
//                     e.currentTarget.style.borderColor = border;
//                   }}
//                   onMouseLeave={(e) => {
//                     if (!notifOpen) {
//                       e.currentTarget.style.background = "transparent";
//                       e.currentTarget.style.borderColor = "transparent";
//                     }
//                   }}
//                 >
//                   <Icon.Bell />
//                   {notifCount > 0 && (
//                     <span
//                       className="badge-pulse"
//                       style={{
//                         position: "absolute",
//                         top: 4,
//                         right: 4,
//                         width: 16,
//                         height: 16,
//                         borderRadius: "50%",
//                         background: "#dc2626",
//                         color: "#fff",
//                         fontSize: "0.5rem",
//                         fontWeight: 700,
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         border: `2px solid ${bg}`,
//                       }}
//                     >
//                       {notifCount}
//                     </span>
//                   )}
//                 </button>
//                 {notifOpen && (
//                   <div
//                     className="dd-enter"
//                     style={{
//                       position: "absolute",
//                       top: "calc(100% + 10px)",
//                       right: 0,
//                       width: 320,
//                       background: bg,
//                       border: `1px solid ${border}`,
//                       borderRadius: 12,
//                       boxShadow: shadow,
//                       zIndex: 300,
//                       overflow: "hidden",
//                     }}
//                   >
//                     <div
//                       style={{
//                         padding: "14px 16px 10px",
//                         borderBottom: `1px solid ${border}`,
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "center",
//                       }}
//                     >
//                       <span
//                         style={{
//                           fontWeight: 700,
//                           fontSize: "0.82rem",
//                           color: ink,
//                         }}
//                       >
//                         Notifications
//                       </span>
//                       <button
//                         style={{
//                           fontSize: "0.62rem",
//                           color: accent,
//                           background: "none",
//                           border: "none",
//                           cursor: "pointer",
//                           fontWeight: 600,
//                           fontFamily: "inherit",
//                         }}
//                       >
//                         Mark all read
//                       </button>
//                     </div>
//                     {[
//                       {
//                         icon: "📦",
//                         title: "Order Shipped",
//                         desc: "Your Floral Dress is on its way!",
//                         time: "2 min ago",
//                         unread: true,
//                       },
//                       {
//                         icon: "🏷️",
//                         title: "Flash Sale Started",
//                         desc: "Up to 70% off on Fashion",
//                         time: "1 hr ago",
//                         unread: true,
//                       },
//                       {
//                         icon: "❤️",
//                         title: "Wishlist item on sale",
//                         desc: "Slim Fit Blazer is now 40% off",
//                         time: "3 hr ago",
//                         unread: true,
//                       },
//                       {
//                         icon: "⭐",
//                         title: "Rate your recent order",
//                         desc: "How was your Nike sneakers?",
//                         time: "Yesterday",
//                         unread: false,
//                       },
//                     ].map((n, i) => (
//                       <div
//                         key={i}
//                         style={{
//                           display: "flex",
//                           gap: 12,
//                           padding: "12px 16px",
//                           background: n.unread
//                             ? D
//                               ? "rgba(232,93,4,0.04)"
//                               : "rgba(232,93,4,0.02)"
//                             : "transparent",
//                           borderBottom: `1px solid ${border}`,
//                           cursor: "pointer",
//                           transition: "background 0.2s",
//                         }}
//                         onMouseEnter={(e) =>
//                           (e.currentTarget.style.background = bg2)
//                         }
//                         onMouseLeave={(e) =>
//                           (e.currentTarget.style.background = n.unread
//                             ? D
//                               ? "rgba(232,93,4,0.04)"
//                               : "rgba(232,93,4,0.02)"
//                             : "transparent")
//                         }
//                       >
//                         <div
//                           style={{
//                             width: 36,
//                             height: 36,
//                             borderRadius: 8,
//                             background: bg3,
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             fontSize: "1rem",
//                             flexShrink: 0,
//                           }}
//                         >
//                           {n.icon}
//                         </div>
//                         <div style={{ flex: 1, minWidth: 0 }}>
//                           <div
//                             style={{
//                               display: "flex",
//                               justifyContent: "space-between",
//                               alignItems: "flex-start",
//                               gap: 4,
//                             }}
//                           >
//                             <span
//                               style={{
//                                 fontSize: "0.74rem",
//                                 fontWeight: n.unread ? 600 : 500,
//                                 color: ink,
//                               }}
//                             >
//                               {n.title}
//                             </span>
//                             {n.unread && (
//                               <span
//                                 style={{
//                                   width: 7,
//                                   height: 7,
//                                   borderRadius: "50%",
//                                   background: accent,
//                                   flexShrink: 0,
//                                   marginTop: 3,
//                                 }}
//                               />
//                             )}
//                           </div>
//                           <div
//                             style={{
//                               fontSize: "0.68rem",
//                               color: ink2,
//                               marginTop: 2,
//                               whiteSpace: "nowrap",
//                               overflow: "hidden",
//                               textOverflow: "ellipsis",
//                             }}
//                           >
//                             {n.desc}
//                           </div>
//                           <div
//                             style={{
//                               fontSize: "0.6rem",
//                               color: ink3,
//                               marginTop: 3,
//                             }}
//                           >
//                             {n.time}
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                     <div style={{ padding: "10px 16px" }}>
//                       <button
//                         style={{
//                           width: "100%",
//                           padding: "9px",
//                           background: bg2,
//                           border: `1px solid ${border}`,
//                           borderRadius: 7,
//                           cursor: "pointer",
//                           fontSize: "0.72rem",
//                           color: ink2,
//                           fontFamily: "inherit",
//                           fontWeight: 500,
//                           transition: "all 0.2s",
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.background = bg3;
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.background = bg2;
//                         }}
//                       >
//                         View all notifications
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Wishlist */}
//               <button
//                 className="hide-600 ss-btn"
//                 onClick={() => (window.location.href = "/wishlist")}
//                 style={{
//                   width: 38,
//                   height: 38,
//                   borderRadius: 8,
//                   background: "transparent",
//                   border: "1px solid transparent",
//                   cursor: "pointer",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   color: ink2,
//                   position: "relative",
//                   transition: "all 0.2s",
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.background = bg3;
//                   e.currentTarget.style.borderColor = border;
//                   e.currentTarget.style.color = "#dc2626";
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.background = "transparent";
//                   e.currentTarget.style.borderColor = "transparent";
//                   e.currentTarget.style.color = ink2;
//                 }}
//               >
//                 <Icon.Heart filled={wishlistCount > 0} />
//                 {wishlistCount > 0 && (
//                   <span
//                     style={{
//                       position: "absolute",
//                       top: 4,
//                       right: 4,
//                       width: 16,
//                       height: 16,
//                       borderRadius: "50%",
//                       background: "#dc2626",
//                       color: "#fff",
//                       fontSize: "0.5rem",
//                       fontWeight: 700,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       border: `2px solid ${bg}`,
//                     }}
//                   >
//                     {wishlistCount}
//                   </span>
//                 )}
//               </button>

//               {/* Cart */}
//               <div style={{ position: "relative" }} ref={cartRef}>
//                 <button
//                   onClick={() => {
//                     setCartOpen(!cartOpen);
//                     setNotifOpen(false);
//                     setUserOpen(false);
//                   }}
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: 6,
//                     padding: "0 12px",
//                     height: 38,
//                     borderRadius: 8,
//                     background: cartOpen ? bg3 : accent,
//                     border: `1px solid ${cartOpen ? border2 : "transparent"}`,
//                     cursor: "pointer",
//                     color: cartOpen ? ink2 : "#fff",
//                     transition: "all 0.2s",
//                     flexShrink: 0,
//                   }}
//                   onMouseEnter={(e) => {
//                     if (!cartOpen)
//                       e.currentTarget.style.background = accentHover;
//                   }}
//                   onMouseLeave={(e) => {
//                     if (!cartOpen) e.currentTarget.style.background = accent;
//                   }}
//                 >
//                   <div style={{ position: "relative" }}>
//                     <Icon.Cart />
//                     {cartCount > 0 && (
//                       <span
//                         style={{
//                           position: "absolute",
//                           top: -6,
//                           right: -6,
//                           width: 16,
//                           height: 16,
//                           borderRadius: "50%",
//                           background: cartOpen ? accent : "#fff",
//                           color: cartOpen ? "#fff" : accent,
//                           fontSize: "0.5rem",
//                           fontWeight: 700,
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                         }}
//                       >
//                         {cartCount}
//                       </span>
//                     )}
//                   </div>
//                   <span
//                     className="hide-1100"
//                     style={{ fontSize: "0.72rem", fontWeight: 600 }}
//                   >
//                     Cart
//                   </span>
//                 </button>

//                 {/* Mini Cart Dropdown */}
//                 {cartOpen && (
//                   <div
//                     className="dd-enter"
//                     style={{
//                       position: "absolute",
//                       top: "calc(100% + 10px)",
//                       right: 0,
//                       width: 360,
//                       background: bg,
//                       border: `1px solid ${border}`,
//                       borderRadius: 14,
//                       boxShadow: shadow,
//                       zIndex: 300,
//                       overflow: "hidden",
//                     }}
//                   >
//                     <div
//                       style={{
//                         padding: "14px 16px 10px",
//                         borderBottom: `1px solid ${border}`,
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "center",
//                       }}
//                     >
//                       <span
//                         style={{
//                           fontWeight: 700,
//                           fontSize: "0.82rem",
//                           color: ink,
//                         }}
//                       >
//                         My Cart ({cartCount} items)
//                       </span>
//                       <span
//                         style={{
//                           fontSize: "0.7rem",
//                           color: green,
//                           fontWeight: 600,
//                         }}
//                       >
//                         Save ₹{savings.toLocaleString("en-IN")}
//                       </span>
//                     </div>

//                     <div
//                       style={{
//                         maxHeight: 280,
//                         overflowY: "auto",
//                         padding: "8px 12px",
//                       }}
//                     >
//                       {cartItems.length === 0 ? (
//                         <div
//                           style={{ padding: "32px 16px", textAlign: "center" }}
//                         >
//                           <div style={{ fontSize: "2rem", marginBottom: 8 }}>
//                             🛒
//                           </div>
//                           <div style={{ fontSize: "0.78rem", color: ink2 }}>
//                             Your cart is empty
//                           </div>
//                         </div>
//                       ) : (
//                         cartItems.map((item) => (
//                           <div
//                             key={item.id}
//                             className="cart-item"
//                             style={{
//                               display: "flex",
//                               gap: 10,
//                               padding: "8px 4px",
//                               borderBottom: `1px solid ${border}`,
//                             }}
//                           >
//                             <img
//                               src={item.img}
//                               alt={item.name}
//                               style={{
//                                 width: 56,
//                                 height: 56,
//                                 borderRadius: 8,
//                                 objectFit: "cover",
//                                 flexShrink: 0,
//                                 background: bg3,
//                               }}
//                             />
//                             <div style={{ flex: 1, minWidth: 0 }}>
//                               <div
//                                 style={{
//                                   fontSize: "0.73rem",
//                                   fontWeight: 600,
//                                   color: ink,
//                                   whiteSpace: "nowrap",
//                                   overflow: "hidden",
//                                   textOverflow: "ellipsis",
//                                 }}
//                               >
//                                 {item.name}
//                               </div>
//                               <div
//                                 style={{
//                                   fontSize: "0.62rem",
//                                   color: ink3,
//                                   marginTop: 1,
//                                 }}
//                               >
//                                 {item.brand}
//                               </div>
//                               <div
//                                 style={{
//                                   display: "flex",
//                                   alignItems: "center",
//                                   gap: 6,
//                                   marginTop: 4,
//                                 }}
//                               >
//                                 <span
//                                   style={{
//                                     fontSize: "0.8rem",
//                                     fontWeight: 700,
//                                     color: ink,
//                                   }}
//                                 >
//                                   ₹{item.price.toLocaleString("en-IN")}
//                                 </span>
//                                 <span
//                                   style={{
//                                     fontSize: "0.65rem",
//                                     color: ink3,
//                                     textDecoration: "line-through",
//                                   }}
//                                 >
//                                   ₹{item.originalPrice.toLocaleString("en-IN")}
//                                 </span>
//                                 <span
//                                   style={{
//                                     fontSize: "0.6rem",
//                                     color: green,
//                                     fontWeight: 600,
//                                   }}
//                                 >
//                                   {Math.round(
//                                     (1 - item.price / item.originalPrice) * 100,
//                                   )}
//                                   % off
//                                 </span>
//                               </div>
//                             </div>
//                             <div
//                               style={{
//                                 display: "flex",
//                                 flexDirection: "column",
//                                 alignItems: "flex-end",
//                                 gap: 6,
//                               }}
//                             >
//                               <button
//                                 onClick={() => updateQty(item.id, -item.qty)}
//                                 style={{
//                                   color: ink3,
//                                   background: "none",
//                                   border: "none",
//                                   cursor: "pointer",
//                                   padding: 2,
//                                   borderRadius: 4,
//                                   transition: "color 0.2s",
//                                 }}
//                                 onMouseEnter={(e) =>
//                                   (e.currentTarget.style.color = "#dc2626")
//                                 }
//                                 onMouseLeave={(e) =>
//                                   (e.currentTarget.style.color = ink3)
//                                 }
//                               >
//                                 <Icon.X />
//                               </button>
//                               <div
//                                 style={{
//                                   display: "flex",
//                                   alignItems: "center",
//                                   gap: 1,
//                                   border: `1px solid ${border}`,
//                                   borderRadius: 6,
//                                   overflow: "hidden",
//                                 }}
//                               >
//                                 <button
//                                   onClick={() => updateQty(item.id, -1)}
//                                   style={{
//                                     width: 22,
//                                     height: 22,
//                                     background: bg2,
//                                     border: "none",
//                                     cursor: "pointer",
//                                     fontSize: "0.85rem",
//                                     color: ink,
//                                     display: "flex",
//                                     alignItems: "center",
//                                     justifyContent: "center",
//                                     fontWeight: 700,
//                                     transition: "background 0.15s",
//                                   }}
//                                   onMouseEnter={(e) =>
//                                     (e.currentTarget.style.background = bg3)
//                                   }
//                                   onMouseLeave={(e) =>
//                                     (e.currentTarget.style.background = bg2)
//                                   }
//                                 >
//                                   −
//                                 </button>
//                                 <span
//                                   style={{
//                                     width: 24,
//                                     textAlign: "center",
//                                     fontSize: "0.72rem",
//                                     fontWeight: 600,
//                                     color: ink,
//                                   }}
//                                 >
//                                   {item.qty}
//                                 </span>
//                                 <button
//                                   onClick={() => updateQty(item.id, 1)}
//                                   style={{
//                                     width: 22,
//                                     height: 22,
//                                     background: bg2,
//                                     border: "none",
//                                     cursor: "pointer",
//                                     fontSize: "0.85rem",
//                                     color: ink,
//                                     display: "flex",
//                                     alignItems: "center",
//                                     justifyContent: "center",
//                                     fontWeight: 700,
//                                     transition: "background 0.15s",
//                                   }}
//                                   onMouseEnter={(e) =>
//                                     (e.currentTarget.style.background = bg3)
//                                   }
//                                   onMouseLeave={(e) =>
//                                     (e.currentTarget.style.background = bg2)
//                                   }
//                                 >
//                                   +
//                                 </button>
//                               </div>
//                             </div>
//                           </div>
//                         ))
//                       )}
//                     </div>

//                     {cartItems.length > 0 && (
//                       <div
//                         style={{
//                           padding: "12px 16px",
//                           borderTop: `1px solid ${border}`,
//                         }}
//                       >
//                         <div
//                           style={{
//                             display: "flex",
//                             justifyContent: "space-between",
//                             marginBottom: 4,
//                           }}
//                         >
//                           <span style={{ fontSize: "0.72rem", color: ink2 }}>
//                             Subtotal ({cartCount} items)
//                           </span>
//                           <span
//                             style={{
//                               fontSize: "0.72rem",
//                               fontWeight: 700,
//                               color: ink,
//                             }}
//                           >
//                             ₹{cartTotal.toLocaleString("en-IN")}
//                           </span>
//                         </div>
//                         <div
//                           style={{
//                             display: "flex",
//                             justifyContent: "space-between",
//                             marginBottom: 12,
//                           }}
//                         >
//                           <span style={{ fontSize: "0.68rem", color: green }}>
//                             Total Savings
//                           </span>
//                           <span
//                             style={{
//                               fontSize: "0.68rem",
//                               fontWeight: 600,
//                               color: green,
//                             }}
//                           >
//                             −₹{savings.toLocaleString("en-IN")}
//                           </span>
//                         </div>
//                         <a
//                           href="/checkout"
//                           style={{
//                             display: "block",
//                             width: "100%",
//                             padding: "11px",
//                             background: accent,
//                             color: "#fff",
//                             textAlign: "center",
//                             textDecoration: "none",
//                             borderRadius: 8,
//                             fontSize: "0.76rem",
//                             fontWeight: 700,
//                             letterSpacing: "0.03em",
//                             transition: "background 0.2s",
//                             fontFamily: "inherit",
//                           }}
//                           onMouseEnter={(e) =>
//                             (e.currentTarget.style.background = accentHover)
//                           }
//                           onMouseLeave={(e) =>
//                             (e.currentTarget.style.background = accent)
//                           }
//                         >
//                           Proceed to Checkout →
//                         </a>
//                         <a
//                           href="/cart"
//                           style={{
//                             display: "block",
//                             textAlign: "center",
//                             marginTop: 8,
//                             fontSize: "0.68rem",
//                             color: ink2,
//                             textDecoration: "none",
//                             transition: "color 0.2s",
//                           }}
//                           onMouseEnter={(e) =>
//                             (e.currentTarget.style.color = accent)
//                           }
//                           onMouseLeave={(e) =>
//                             (e.currentTarget.style.color = ink2)
//                           }
//                         >
//                           View full cart
//                         </a>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* User */}
//               <div style={{ position: "relative" }} ref={userRef}>
//                 <button
//                   onClick={() => {
//                     setUserOpen(!userOpen);
//                     setCartOpen(false);
//                     setNotifOpen(false);
//                   }}
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: 6,
//                     padding: "0 10px",
//                     height: 38,
//                     borderRadius: 8,
//                     background: userOpen ? bg3 : "transparent",
//                     border: `1px solid ${userOpen ? border2 : "transparent"}`,
//                     cursor: "pointer",
//                     color: userOpen ? ink : ink2,
//                     transition: "all 0.2s",
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.background = bg3;
//                     e.currentTarget.style.borderColor = border;
//                   }}
//                   onMouseLeave={(e) => {
//                     if (!userOpen) {
//                       e.currentTarget.style.background = "transparent";
//                       e.currentTarget.style.borderColor = "transparent";
//                     }
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: 26,
//                       height: 26,
//                       borderRadius: "50%",
//                       background: isLoggedIn ? accent : bg3,
//                       border: `2px solid ${isLoggedIn ? accent : border}`,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       color: isLoggedIn ? "#fff" : ink3,
//                       overflow: "hidden",
//                       flexShrink: 0,
//                     }}
//                   >
//                     {isLoggedIn ? (
//                       <span style={{ fontSize: "0.7rem", fontWeight: 700 }}>
//                         AS
//                       </span>
//                     ) : (
//                       <Icon.User />
//                     )}
//                   </div>
//                   <div className="hide-1100" style={{ textAlign: "left" }}>
//                     <div
//                       style={{
//                         fontSize: "0.52rem",
//                         color: ink3,
//                         lineHeight: 1,
//                       }}
//                     >
//                       {isLoggedIn ? "Welcome back" : "Hello, sign in"}
//                     </div>
//                     <div
//                       style={{
//                         fontSize: "0.7rem",
//                         fontWeight: 600,
//                         color: ink,
//                         lineHeight: 1.3,
//                       }}
//                     >
//                       {isLoggedIn ? "My Account" : "Account"}
//                     </div>
//                   </div>
//                   <span className="hide-1100">
//                     <Icon.ChevronDown />
//                   </span>
//                 </button>

//                 {userOpen && (
//                   <div
//                     className="dd-enter"
//                     style={{
//                       position: "absolute",
//                       top: "calc(100% + 10px)",
//                       right: 0,
//                       width: 240,
//                       background: bg,
//                       border: `1px solid ${border}`,
//                       borderRadius: 12,
//                       boxShadow: shadow,
//                       zIndex: 300,
//                       overflow: "hidden",
//                     }}
//                   >
//                     {!isLoggedIn ? (
//                       <div style={{ padding: 16 }}>
//                         <p
//                           style={{
//                             fontSize: "0.72rem",
//                             color: ink2,
//                             marginBottom: 12,
//                             lineHeight: 1.5,
//                           }}
//                         >
//                           Sign in for the best experience — orders, wishlist, AI
//                           features & more.
//                         </p>
//                         <button
//                           onClick={() => setIsLoggedIn(true)}
//                           style={{
//                             width: "100%",
//                             padding: "10px",
//                             background: accent,
//                             color: "#fff",
//                             border: "none",
//                             borderRadius: 8,
//                             cursor: "pointer",
//                             fontSize: "0.74rem",
//                             fontWeight: 700,
//                             fontFamily: "inherit",
//                             marginBottom: 8,
//                             transition: "background 0.2s",
//                           }}
//                           onMouseEnter={(e) =>
//                             (e.currentTarget.style.background = accentHover)
//                           }
//                           onMouseLeave={(e) =>
//                             (e.currentTarget.style.background = accent)
//                           }
//                         >
//                           Sign In
//                         </button>
//                         <button
//                           style={{
//                             width: "100%",
//                             padding: "9px",
//                             background: "transparent",
//                             color: ink2,
//                             border: `1px solid ${border}`,
//                             borderRadius: 8,
//                             cursor: "pointer",
//                             fontSize: "0.72rem",
//                             fontFamily: "inherit",
//                             transition: "all 0.2s",
//                           }}
//                         >
//                           Create Account
//                         </button>
//                         <div
//                           style={{
//                             borderTop: `1px solid ${border}`,
//                             marginTop: 12,
//                             paddingTop: 12,
//                           }}
//                         >
//                           {[
//                             { icon: "📦", label: "Track Order" },
//                             { icon: "💬", label: "Customer Support" },
//                           ].map(({ icon, label }) => (
//                             <button
//                               key={label}
//                               style={{
//                                 display: "flex",
//                                 alignItems: "center",
//                                 gap: 8,
//                                 width: "100%",
//                                 padding: "8px 4px",
//                                 background: "none",
//                                 border: "none",
//                                 cursor: "pointer",
//                                 fontSize: "0.72rem",
//                                 color: ink2,
//                                 fontFamily: "inherit",
//                                 borderRadius: 6,
//                                 transition: "all 0.15s",
//                               }}
//                               onMouseEnter={(e) => {
//                                 e.currentTarget.style.background = bg2;
//                                 e.currentTarget.style.color = ink;
//                                 e.currentTarget.style.paddingLeft = "8px";
//                               }}
//                               onMouseLeave={(e) => {
//                                 e.currentTarget.style.background = "none";
//                                 e.currentTarget.style.color = ink2;
//                                 e.currentTarget.style.paddingLeft = "4px";
//                               }}
//                             >
//                               <span>{icon}</span>
//                               {label}
//                             </button>
//                           ))}
//                         </div>
//                       </div>
//                     ) : (
//                       <div>
//                         <div
//                           style={{
//                             padding: "14px 16px",
//                             background: `linear-gradient(135deg, ${D ? "#1a0a00" : "#fff4ec"}, ${D ? "#0f0f0f" : "#fff"})`,
//                             borderBottom: `1px solid ${border}`,
//                           }}
//                         >
//                           <div
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 10,
//                             }}
//                           >
//                             <div
//                               style={{
//                                 width: 38,
//                                 height: 38,
//                                 borderRadius: "50%",
//                                 background: accent,
//                                 display: "flex",
//                                 alignItems: "center",
//                                 justifyContent: "center",
//                                 color: "#fff",
//                                 fontWeight: 700,
//                                 fontSize: "0.82rem",
//                               }}
//                             >
//                               AS
//                             </div>
//                             <div>
//                               <div
//                                 style={{
//                                   fontSize: "0.78rem",
//                                   fontWeight: 700,
//                                   color: ink,
//                                 }}
//                               >
//                                 Arjun Singh
//                               </div>
//                               <div style={{ fontSize: "0.62rem", color: ink3 }}>
//                                 arjun@email.com
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                         {[
//                           { icon: "📦", label: "My Orders" },
//                           { icon: "❤️", label: "Wishlist" },
//                           { icon: "👤", label: "Profile" },
//                           { icon: "🤖", label: "AI Outfit Generator" },
//                           { icon: "💳", label: "Payment Methods" },
//                           { icon: "📍", label: "Addresses" },
//                         ].map(({ icon, label }) => (
//                           <button
//                             key={label}
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 10,
//                               width: "100%",
//                               padding: "10px 16px",
//                               background: "none",
//                               border: "none",
//                               borderBottom: `1px solid ${border}`,
//                               cursor: "pointer",
//                               fontSize: "0.74rem",
//                               color: ink2,
//                               fontFamily: "inherit",
//                               transition: "all 0.15s",
//                               textAlign: "left",
//                             }}
//                             onMouseEnter={(e) => {
//                               e.currentTarget.style.background = bg2;
//                               e.currentTarget.style.color = ink;
//                               e.currentTarget.style.paddingLeft = "22px";
//                             }}
//                             onMouseLeave={(e) => {
//                               e.currentTarget.style.background = "none";
//                               e.currentTarget.style.color = ink2;
//                               e.currentTarget.style.paddingLeft = "16px";
//                             }}
//                           >
//                             <span>{icon}</span>
//                             {label}
//                           </button>
//                         ))}
//                         <button
//                           onClick={() => setIsLoggedIn(false)}
//                           style={{
//                             display: "block",
//                             width: "100%",
//                             padding: "10px 16px",
//                             background: "none",
//                             border: "none",
//                             cursor: "pointer",
//                             fontSize: "0.72rem",
//                             color: "#dc2626",
//                             fontFamily: "inherit",
//                             textAlign: "left",
//                             transition: "background 0.15s",
//                           }}
//                           onMouseEnter={(e) =>
//                             (e.currentTarget.style.background = "#fee2e2")
//                           }
//                           onMouseLeave={(e) =>
//                             (e.currentTarget.style.background = "none")
//                           }
//                         >
//                           🚪 Sign Out
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* Burger */}
//               <button
//                 className="show-860 ss-btn"
//                 onClick={() => setDrawerOpen(!drawerOpen)}
//                 style={{
//                   display: "none",
//                   width: 38,
//                   height: 38,
//                   borderRadius: 8,
//                   background: bg2,
//                   border: `1px solid ${border}`,
//                   color: ink,
//                   alignItems: "center",
//                   justifyContent: "center",
//                   cursor: "pointer",
//                 }}
//               >
//                 <Icon.Menu />
//               </button>
//             </div>
//           </div>

//           {/* Row 2 - Category Nav */}
//           <div
//             className="hide-860"
//             style={{
//               borderTop: `1px solid ${border}`,
//               display: "flex",
//               alignItems: "center",
//               height: 42,
//               gap: 0,
//               overflowX: "auto",
//             }}
//           >
//             {NAV_CATEGORIES.map((cat) => (
//               <div
//                 key={cat.label}
//                 style={{ position: "relative" }}
//                 onMouseEnter={() => setActiveHoverCat(cat.label)}
//                 onMouseLeave={() => setActiveHoverCat(null)}
//               >
//                 <button
//                   className="nav-cat-btn ss-btn"
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: 5,
//                     padding: "0 14px",
//                     height: 42,
//                     fontSize: "0.72rem",
//                     fontWeight: activeHoverCat === cat.label ? 700 : 500,
//                     color: activeHoverCat === cat.label ? accent : ink2,
//                     letterSpacing: "0.02em",
//                     whiteSpace: "nowrap",
//                     borderRadius: 0,
//                     transition: "all 0.2s",
//                     cursor: "pointer",
//                   }}
//                 >
//                   <span style={{ fontSize: "0.85rem" }}>{cat.icon}</span>
//                   {cat.label}
//                   {cat.badge && (
//                     <span
//                       style={{
//                         padding: "1px 6px",
//                         background: accent,
//                         color: "#fff",
//                         borderRadius: 20,
//                         fontSize: "0.52rem",
//                         fontWeight: 700,
//                         letterSpacing: "0.05em",
//                       }}
//                     >
//                       {cat.badge}
//                     </span>
//                   )}
//                   <span
//                     style={{
//                       opacity: 0.6,
//                       transition: "transform 0.2s",
//                       transform:
//                         activeHoverCat === cat.label
//                           ? "rotate(180deg)"
//                           : "rotate(0deg)",
//                     }}
//                   >
//                     <Icon.ChevronDown />
//                   </span>
//                 </button>

//                 {activeHoverCat === cat.label && (
//                   <div
//                     className="dd-enter"
//                     style={{
//                       position: "absolute",
//                       top: "100%",
//                       left: 0,
//                       minWidth: 240,
//                       background: bg,
//                       border: `1px solid ${border}`,
//                       borderRadius: "0 10px 10px 10px",
//                       boxShadow: shadow,
//                       zIndex: 200,
//                       padding: "8px 0",
//                       overflow: "hidden",
//                     }}
//                   >
//                     <div
//                       style={{
//                         padding: "10px 16px 6px",
//                         fontSize: "0.6rem",
//                         fontWeight: 700,
//                         letterSpacing: "0.15em",
//                         textTransform: "uppercase",
//                         color: accent,
//                         borderBottom: `1px solid ${border}`,
//                         marginBottom: 4,
//                       }}
//                     >
//                       {cat.icon} {cat.label}
//                     </div>
//                     {cat.sub.map((sub) => (
//                       <a
//                         key={sub}
//                         href={`/${cat.label.toLowerCase()}/${sub
//                           .toLowerCase()
//                           .replace(/\s+/g, "-")}`}
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "space-between",
//                           padding: "9px 16px",
//                           textDecoration: "none",
//                           color: ink2,
//                           fontSize: "0.76rem",
//                           transition: "all 0.15s",
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.background = accentBg;
//                           e.currentTarget.style.color = accent;
//                           e.currentTarget.style.paddingLeft = "22px";
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.background = "transparent";
//                           e.currentTarget.style.color = ink2;
//                           e.currentTarget.style.paddingLeft = "16px";
//                         }}
//                       >
//                         {sub}
//                         <span style={{ opacity: 0.4 }}>
//                           <Icon.ChevronRight />
//                         </span>
//                       </a>
//                     ))}
//                     <div
//                       style={{
//                         padding: "8px 16px",
//                         borderTop: `1px solid ${border}`,
//                         marginTop: 4,
//                       }}
//                     >
//                       <a
//                         href={`/${cat.label.toLowerCase()}`}
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           gap: 6,
//                           color: accent,
//                           textDecoration: "none",
//                           fontSize: "0.68rem",
//                           fontWeight: 600,
//                           transition: "gap 0.2s",
//                         }}
//                         onMouseEnter={(e) =>
//                           (e.currentTarget.style.gap = "10px")
//                         }
//                         onMouseLeave={(e) =>
//                           (e.currentTarget.style.gap = "6px")
//                         }
//                       >
//                         View all {cat.label} <Icon.ChevronRight />
//                       </a>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}

//             <div style={{ flex: 1 }} />

//             {[
//               { label: "🔥 Sale", href: "/sale", color: "#dc2626" },
//               { label: "⚡ New Arrivals", href: "/new", color: "#1d4ed8" },
//               { label: "🤖 AI Try-On", href: "/try-on", color: accent },
//             ].map(({ label, href, color }) => (
//               <a
//                 key={label}
//                 href={href}
//                 style={{
//                   padding: "0 12px",
//                   height: 42,
//                   display: "flex",
//                   alignItems: "center",
//                   fontSize: "0.7rem",
//                   fontWeight: 700,
//                   color,
//                   textDecoration: "none",
//                   whiteSpace: "nowrap",
//                   letterSpacing: "0.02em",
//                   transition: "opacity 0.2s",
//                 }}
//                 onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
//                 onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
//               >
//                 {label}
//               </a>
//             ))}
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Search Bar */}
//       {mobileSearchOpen && (
//         <div
//           className="mobile-search-open"
//           style={{
//             position: "sticky",
//             top: 64,
//             zIndex: 800,
//             background: bg,
//             borderBottom: `1px solid ${border}`,
//             padding: "10px 16px",
//             display: "block",
//           }}
//         >
//           <div
//             className="search-bar"
//             style={{
//               display: "flex",
//               alignItems: "center",
//               borderRadius: 10,
//               background: bg,
//               overflow: "hidden",
//               border: `2px solid ${border2}`,
//             }}
//           >
//             <div
//               style={{
//                 padding: "0 12px",
//                 color: ink3,
//                 display: "flex",
//                 alignItems: "center",
//               }}
//             >
//               <Icon.Search />
//             </div>
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search outfits, brands..."
//               className="search-input"
//               style={{
//                 flex: 1,
//                 height: 42,
//                 border: "none",
//                 fontSize: "0.82rem",
//                 color: ink,
//                 background: "transparent",
//                 fontFamily: "inherit",
//               }}
//               autoFocus
//             />
//             <button
//               onClick={() => setMobileSearchOpen(false)}
//               style={{
//                 padding: "0 12px",
//                 background: "none",
//                 border: "none",
//                 cursor: "pointer",
//                 color: ink3,
//               }}
//             >
//               <Icon.X />
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Mobile Drawer Overlay */}
//       <div
//         onClick={() => setDrawerOpen(false)}
//         style={{
//           position: "fixed",
//           inset: 0,
//           background: "rgba(0,0,0,0.5)",
//           zIndex: 1000,
//           opacity: drawerOpen ? 1 : 0,
//           pointerEvents: drawerOpen ? "all" : "none",
//           transition: "opacity 0.3s",
//         }}
//       />

//       {/* Mobile Drawer */}
//       <div
//         style={{
//           position: "fixed",
//           top: 0,
//           left: drawerOpen ? 0 : "-100%",
//           width: "min(320px, 88vw)",
//           height: "100dvh",
//           background: bg,
//           borderRight: `1px solid ${border}`,
//           zIndex: 1100,
//           transition: "left 0.4s cubic-bezier(0.16,1,0.3,1)",
//           display: "flex",
//           flexDirection: "column",
//           overflowY: "auto",
//         }}
//       >
//         <div
//           style={{
//             padding: "18px 20px",
//             borderBottom: `1px solid ${border}`,
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             background: `linear-gradient(135deg, ${D ? "#1a0a00" : "#fff4ec"}, ${bg})`,
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//             <div
//               style={{
//                 width: 30,
//                 height: 30,
//                 background: `linear-gradient(135deg, ${accent}, #c1440e)`,
//                 borderRadius: 7,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <span
//                 style={{
//                   fontFamily: "'Fraunces',serif",
//                   fontSize: "1rem",
//                   color: "#fff",
//                   fontStyle: "italic",
//                 }}
//               >
//                 S
//               </span>
//             </div>
//             <span
//               style={{
//                 fontFamily: "'Fraunces',serif",
//                 fontSize: "1rem",
//                 color: ink,
//               }}
//             >
//               StyleSphere
//             </span>
//           </div>
//           <button
//             onClick={() => setDrawerOpen(false)}
//             style={{
//               width: 34,
//               height: 34,
//               borderRadius: 7,
//               background: bg3,
//               border: `1px solid ${border}`,
//               cursor: "pointer",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               color: ink2,
//             }}
//           >
//             <Icon.X />
//           </button>
//         </div>

//         <div
//           style={{
//             padding: "10px 20px",
//             background: accentBg,
//             borderBottom: `1px solid ${border}`,
//             display: "flex",
//             alignItems: "center",
//             gap: 8,
//           }}
//         >
//           <span style={{ fontSize: "0.8rem" }}>🏷️</span>
//           <span style={{ fontSize: "0.68rem", color: accent, fontWeight: 600 }}>
//             Use STYLE30 for 30% extra off
//           </span>
//         </div>

//         <div style={{ padding: "8px 0", borderBottom: `1px solid ${border}` }}>
//           <div
//             style={{
//               padding: "8px 20px",
//               fontSize: "0.58rem",
//               fontWeight: 700,
//               letterSpacing: "0.15em",
//               textTransform: "uppercase",
//               color: ink3,
//             }}
//           >
//             Categories
//           </div>
//           {NAV_CATEGORIES.map((cat) => (
//             <a
//               key={cat.label}
//               href={`/${cat.label.toLowerCase()}`}
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 padding: "11px 20px",
//                 textDecoration: "none",
//                 color: ink,
//                 fontSize: "0.8rem",
//                 borderBottom: `1px solid ${border}`,
//                 transition: "all 0.2s",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.background = bg2;
//                 e.currentTarget.style.paddingLeft = "28px";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.background = "transparent";
//                 e.currentTarget.style.paddingLeft = "20px";
//               }}
//             >
//               <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
//                 <span style={{ fontSize: "1rem" }}>{cat.icon}</span>
//                 <span style={{ fontWeight: 500 }}>{cat.label}</span>
//                 {cat.badge && (
//                   <span
//                     style={{
//                       padding: "1px 6px",
//                       background: accent,
//                       color: "#fff",
//                       borderRadius: 10,
//                       fontSize: "0.52rem",
//                       fontWeight: 700,
//                     }}
//                   >
//                     {cat.badge}
//                   </span>
//                 )}
//               </span>
//               <Icon.ChevronRight />
//             </a>
//           ))}
//         </div>

//         <div
//           style={{
//             padding: "12px 20px",
//             display: "flex",
//             gap: 8,
//             flexWrap: "wrap",
//             borderBottom: `1px solid ${border}`,
//           }}
//         >
//           {[
//             { label: "🔥 Sale", href: "/sale" },
//             { label: "⚡ New In", href: "/new" },
//             { label: "📦 Track Order", href: "/orders" },
//           ].map(({ label, href }) => (
//             <a
//               key={label}
//               href={href}
//               style={{
//                 padding: "6px 12px",
//                 background: bg2,
//                 border: `1px solid ${border}`,
//                 borderRadius: 20,
//                 fontSize: "0.68rem",
//                 color: ink2,
//                 textDecoration: "none",
//                 fontWeight: 500,
//                 transition: "all 0.2s",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.borderColor = accent;
//                 e.currentTarget.style.color = accent;
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.borderColor = border;
//                 e.currentTarget.style.color = ink2;
//               }}
//             >
//               {label}
//             </a>
//           ))}
//         </div>

//         <div
//           style={{
//             padding: "16px 20px 32px",
//             marginTop: "auto",
//             display: "flex",
//             flexDirection: "column",
//             gap: 8,
//           }}
//         >
//           <button
//             onClick={() => setIsLoggedIn(!isLoggedIn)}
//             style={{
//               width: "100%",
//               padding: 11,
//               background: accent,
//               color: "#fff",
//               border: "none",
//               borderRadius: 9,
//               cursor: "pointer",
//               fontSize: "0.76rem",
//               fontWeight: 700,
//               fontFamily: "inherit",
//               transition: "background 0.2s",
//             }}
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.background = accentHover)
//             }
//             onMouseLeave={(e) => (e.currentTarget.style.background = accent)}
//           >
//             {isLoggedIn ? "My Account" : "Sign In / Register"}
//           </button>
//           <button
//             onClick={toggleTheme}
//             style={{
//               width: "100%",
//               padding: 10,
//               background: bg2,
//               color: ink2,
//               border: `1px solid ${border}`,
//               borderRadius: 9,
//               cursor: "pointer",
//               fontSize: "0.72rem",
//               fontFamily: "inherit",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: 8,
//               transition: "all 0.2s",
//             }}
//           >
//             {isDark ? (
//               <>
//                 <Icon.Sun /> Switch to Light Mode
//               </>
//             ) : (
//               <>
//                 <Icon.Moon /> Switch to Dark Mode
//               </>
//             )}
//           </button>
//         </div>
//       </div>

//       <div style={{ height: scrolled ? 106 : 106 }} />
//     </>
//   );
// }
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// // src/components/common/Navbar.jsx
// import { useState, useEffect, useRef, useMemo } from "react";
// import { useTheme } from "../../context/ThemeContext";
// // import { useCart } from "../../context/CartContext";
// // import { useWishlist } from "../../context/WishlistContext";
// import { useCart } from "../../context/CartContext";
// import { useWishlist } from "../../context/WishlistContext";
// import CartDrawer from "../cart/CartDrawer";

// // ─── DATA ─────────────────────────────────────────────────────────────────────
// const NAV_CATEGORIES = [
//   {
//     label: "Fashion",
//     icon: "👗",
//     sub: [
//       "Men's Clothing",
//       "Women's Clothing",
//       "Kids Wear",
//       "Ethnic Wear",
//       "Activewear",
//       "Footwear",
//       "Accessories",
//       "Bags & Wallets",
//     ],
//   },
//   {
//     label: "Electronics",
//     icon: "📱",
//     sub: [
//       "Smartphones",
//       "Laptops",
//       "Tablets",
//       "Cameras",
//       "Audio",
//       "Smart Watches",
//       "Gaming",
//       "Accessories",
//     ],
//   },
//   {
//     label: "Home & Kitchen",
//     icon: "🏠",
//     sub: [
//       "Furniture",
//       "Bedding",
//       "Kitchen Tools",
//       "Decor",
//       "Lighting",
//       "Storage",
//       "Bath",
//       "Garden",
//     ],
//   },
//   {
//     label: "Beauty",
//     icon: "✨",
//     sub: [
//       "Skincare",
//       "Makeup",
//       "Haircare",
//       "Fragrances",
//       "Men's Grooming",
//       "Nail Care",
//       "Wellness",
//       "Organic",
//     ],
//   },
//   {
//     label: "Sports",
//     icon: "⚽",
//     sub: [
//       "Fitness",
//       "Cricket",
//       "Football",
//       "Yoga",
//       "Cycling",
//       "Swimming",
//       "Running",
//       "Camping",
//     ],
//   },
//   {
//     label: "Outfit AI",
//     icon: "🤖",
//     sub: [
//       "AI Generator",
//       "Virtual Try-On",
//       "Style Quiz",
//       "Trend Reports",
//       "Wardrobe Manager",
//     ],
//     badge: "NEW",
//   },
// ];

// const SEARCH_SUGGESTIONS = [
//   "Summer Dress Collection",
//   "Nike Running Shoes",
//   "iPhone 16 Pro",
//   "Formal Blazer Men",
//   "Ethnic Kurta Set",
//   "Wireless Earbuds",
//   "Skincare Routine Kit",
//   "Gaming Laptop",
// ];

// const TICKER_ITEMS = [
//   { text: "FREE DELIVERY on orders above ₹499", icon: "🚚" },
//   { text: "SS25 Collection — Now Live", icon: "✨" },
//   { text: "AI Outfit Generator — Try It Free", icon: "🤖" },
//   { text: "Use code STYLE30 — Extra 30% Off", icon: "🏷️" },
//   { text: "Express Delivery in 2 Hours", icon: "⚡" },
//   { text: "New Arrivals Every Monday", icon: "🆕" },
// ];

// const LOCATION_OPTIONS = [
//   "Mumbai",
//   "Delhi",
//   "Bangalore",
//   "Chennai",
//   "Hyderabad",
//   "Pune",
//   "Kolkata",
// ];

// // ─── ICONS ────────────────────────────────────────────────────────────────────
// const Icon = {
//   Search: () => (
//     <svg
//       width="16"
//       height="16"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <circle cx="11" cy="11" r="8" />
//       <path d="m21 21-4.35-4.35" />
//     </svg>
//   ),
//   Cart: () => (
//     <svg
//       width="18"
//       height="18"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//       <line x1="3" y1="6" x2="21" y2="6" />
//       <path d="M16 10a4 4 0 0 1-8 0" />
//     </svg>
//   ),
//   Heart: ({ filled }) => (
//     <svg
//       width="17"
//       height="17"
//       fill={filled ? "currentColor" : "none"}
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//     </svg>
//   ),
//   User: () => (
//     <svg
//       width="17"
//       height="17"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
//       <circle cx="12" cy="7" r="4" />
//     </svg>
//   ),
//   Bell: () => (
//     <svg
//       width="17"
//       height="17"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
//       <path d="M13.73 21a2 2 0 0 1-3.46 0" />
//     </svg>
//   ),
//   MapPin: () => (
//     <svg
//       width="13"
//       height="13"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
//       <circle cx="12" cy="10" r="3" />
//     </svg>
//   ),
//   ChevronDown: () => (
//     <svg
//       width="11"
//       height="11"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2.5"
//       viewBox="0 0 24 24"
//     >
//       <polyline points="6 9 12 15 18 9" />
//     </svg>
//   ),
//   ChevronRight: () => (
//     <svg
//       width="12"
//       height="12"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <polyline points="9 18 15 12 9 6" />
//     </svg>
//   ),
//   X: () => (
//     <svg
//       width="14"
//       height="14"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2.5"
//       viewBox="0 0 24 24"
//     >
//       <line x1="18" y1="6" x2="6" y2="18" />
//       <line x1="6" y1="6" x2="18" y2="18" />
//     </svg>
//   ),
//   Menu: () => (
//     <svg
//       width="20"
//       height="20"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <line x1="3" y1="6" x2="21" y2="6" />
//       <line x1="3" y1="12" x2="21" y2="12" />
//       <line x1="3" y1="18" x2="21" y2="18" />
//     </svg>
//   ),
//   TrendingUp: () => (
//     <svg
//       width="13"
//       height="13"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
//       <polyline points="17 6 23 6 23 12" />
//     </svg>
//   ),
//   Sun: () => (
//     <svg
//       width="16"
//       height="16"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <circle cx="12" cy="12" r="5" />
//       <line x1="12" y1="1" x2="12" y2="3" />
//       <line x1="12" y1="21" x2="12" y2="23" />
//       <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
//       <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
//       <line x1="1" y1="12" x2="3" y2="12" />
//       <line x1="21" y1="12" x2="23" y2="12" />
//       <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
//       <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
//     </svg>
//   ),
//   Moon: () => (
//     <svg
//       width="15"
//       height="15"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       viewBox="0 0 24 24"
//     >
//       <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
//     </svg>
//   ),
// };

// // ─── COMPONENT ────────────────────────────────────────────────────────────────
// export default function Navbar() {
//   const { isDark, toggleTheme } = useTheme();

//   // ✅ FIXED: Import from Context (not hooks)
//   const {
//     cartItems = [],
//     itemCount: cartCount = 0,
//     total: cartTotal = 0,
//     subtotal = 0,
//     openCart,
//     removeFromCart,
//     updateQuantity,
//   } = useCart();

//   const { wishlistCount = 0, toggleWishlist, isInWishlist } = useWishlist();

//   const [scrolled, setScrolled] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchFocused, setSearchFocused] = useState(false);
//   const [searchCategory, setSearchCategory] = useState("All");
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [notifOpen, setNotifOpen] = useState(false);
//   const [userOpen, setUserOpen] = useState(false);
//   const [activeHoverCat, setActiveHoverCat] = useState(null);
//   const [locationOpen, setLocationOpen] = useState(false);
//   const [selectedLocation, setSelectedLocation] = useState("Mumbai");
//   const [tickerIdx, setTickerIdx] = useState(0);
//   const [notifCount] = useState(3);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
//   const [prevCartCount, setPrevCartCount] = useState(0);
//   const [isPulsing, setIsPulsing] = useState(false);

//   const searchRef = useRef(null);
//   const cartRef = useRef(null);
//   const notifRef = useRef(null);
//   const userRef = useRef(null);

//   // ✅ FIXED: Safe calculations with useMemo (prevents reduce error)
//   const savings = useMemo(() => {
//     if (!cartItems || !Array.isArray(cartItems)) return 0;
//     return cartItems.reduce(
//       (s, i) =>
//         s +
//         ((i.originalPrice || i.price * 1.5) - (i.price || 0)) *
//           (i.quantity || i.qty || 1),
//       0,
//     );
//   }, [cartItems]);

//   // ✅ FIXED: Update quantity using Context function
//   const updateQty = (id, variant, delta) => {
//     const item = cartItems?.find((i) => i.id === id);
//     if (item && updateQuantity) {
//       const newQty = Math.max(0, (item.quantity || item.qty || 1) + delta);
//       if (newQty === 0) {
//         removeFromCart?.(id, variant || item.variant || {});
//       } else {
//         updateQuantity(id, variant || item.variant || {}, newQty);
//       }
//     }
//   };

//   // Scroll detection
//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // Ticker rotation
//   useEffect(() => {
//     const t = setInterval(
//       () => setTickerIdx((p) => (p + 1) % TICKER_ITEMS.length),
//       3500,
//     );
//     return () => clearInterval(t);
//   }, []);

//   // Cart badge pulse animation
//   useEffect(() => {
//     if (cartCount > prevCartCount && cartCount > 0) {
//       setIsPulsing(true);
//       setTimeout(() => setIsPulsing(false), 1000);
//     }
//     setPrevCartCount(cartCount);
//   }, [cartCount, prevCartCount]);

//   // Close dropdowns on outside click
//   useEffect(() => {
//     const handler = (e) => {
//       if (cartRef.current && !cartRef.current.contains(e.target))
//         setCartOpen(false);
//       if (notifRef.current && !notifRef.current.contains(e.target))
//         setNotifOpen(false);
//       if (userRef.current && !userRef.current.contains(e.target))
//         setUserOpen(false);
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   // ESC key
//   useEffect(() => {
//     const handler = (e) => {
//       if (e.key === "Escape") {
//         setCartOpen(false);
//         setNotifOpen(false);
//         setUserOpen(false);
//         setDrawerOpen(false);
//         setSearchFocused(false);
//         setMobileSearchOpen(false);
//       }
//     };
//     window.addEventListener("keydown", handler);
//     return () => window.removeEventListener("keydown", handler);
//   }, []);

//   // Theme-based colors
//   const D = isDark;
//   const bg = D ? "#0f0f0f" : "#ffffff";
//   const bg2 = D ? "#1a1a1a" : "#f8f7f5";
//   const bg3 = D ? "#242424" : "#f0eeeb";
//   const border = D ? "#2d2d2d" : "#e8e6e2";
//   const border2 = D ? "#383838" : "#d4d2ce";
//   const ink = D ? "#f0f0f0" : "#1a1a1a";
//   const ink2 = D ? "#a0a0a0" : "#555";
//   const ink3 = D ? "#666" : "#999";
//   const accent = "#e85d04";
//   const accentHover = "#d44e00";
//   const accentBg = D ? "rgba(232,93,4,0.1)" : "rgba(232,93,4,0.06)";
//   const green = "#16a34a";
//   const shadow = D
//     ? "0 8px 32px rgba(0,0,0,0.6)"
//     : "0 8px 32px rgba(0,0,0,0.12)";

//   return (
//     <>
//       {/* ✅ FIXED: CartDrawer Component Integrated */}
//       <CartDrawer />

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,600&display=swap');
//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
//         body { font-family: 'Plus Jakarta Sans', sans-serif; background: ${bg}; color: ${ink}; transition: background 0.3s, color 0.3s; }
//         .ss-btn { border: none; cursor: pointer; background: none; font-family: inherit; }
//         @keyframes tickerFadeUp {
//           0%   { opacity: 0; transform: translateY(8px); }
//           15%  { opacity: 1; transform: translateY(0); }
//           85%  { opacity: 1; transform: translateY(0); }
//           100% { opacity: 0; transform: translateY(-8px); }
//         }
//         .ticker-item { animation: tickerFadeUp 3.5s ease-in-out; }
//         .search-input:focus { outline: none; }
//         .search-bar { border: 2px solid ${border2}; transition: border-color 0.2s, box-shadow 0.2s; }
//         .search-bar:focus-within { border-color: ${accent} !important; box-shadow: 0 0 0 3px ${accentBg}; }
//         .dd-enter { animation: ddEnter 0.18s cubic-bezier(0.16,1,0.3,1); }
//         @keyframes ddEnter {
//           from { opacity: 0; transform: translateY(-6px) scale(0.97); }
//           to   { opacity: 1; transform: translateY(0) scale(1); }
//         }
//         .nav-cat-btn { position: relative; }
//         .nav-cat-btn::after {
//           content: '';
//           position: absolute;
//           bottom: -2px; left: 50%;
//           transform: translateX(-50%);
//           width: 0; height: 2px;
//           background: ${accent};
//           transition: width 0.25s ease;
//           border-radius: 2px;
//         }
//         .nav-cat-btn:hover::after { width: 80%; }
//         .cart-item { transition: background 0.2s; }
//         .cart-item:hover { background: ${bg2}; border-radius: 8px; }
//         @keyframes slideDown {
//           from { opacity: 0; transform: translateY(-100%); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         .mobile-search-open { animation: slideDown 0.25s ease; }
//         ::-webkit-scrollbar { width: 4px; }
//         ::-webkit-scrollbar-track { background: ${bg2}; }
//         ::-webkit-scrollbar-thumb { background: ${border2}; border-radius: 2px; }
//         @keyframes badgePulse {
//           0%, 100% { transform: scale(1); }
//           50%       { transform: scale(1.15); }
//         }
//         .badge-pulse { animation: badgePulse 2s ease-in-out infinite; }
//         @media (max-width: 1100px) { .hide-1100 { display: none !important; } }
//         @media (max-width: 860px)  { .hide-860  { display: none !important; } .show-860 { display: flex !important; } }
//         @media (max-width: 600px)  { .hide-600  { display: none !important; } }
//       `}</style>

//       {/* Ticker */}
//       <div
//         style={{
//           background: D ? "#1a0a00" : "#fff4ec",
//           borderBottom: `1px solid ${D ? "#2d1800" : "#fddcca"}`,
//           padding: "7px 16px",
//           overflow: "hidden",
//           position: "relative",
//         }}
//       >
//         <div
//           style={{
//             maxWidth: 1320,
//             margin: "0 auto",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             gap: 10,
//           }}
//         >
//           <span
//             style={{
//               fontSize: "0.62rem",
//               fontWeight: 700,
//               letterSpacing: "0.15em",
//               textTransform: "uppercase",
//               color: accent,
//             }}
//           >
//             TODAY
//           </span>
//           <div style={{ width: 1, height: 12, background: `${accent}40` }} />
//           <div
//             style={{
//               overflow: "hidden",
//               height: 18,
//               flex: 1,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//             }}
//           >
//             <div
//               key={tickerIdx}
//               className="ticker-item"
//               style={{ display: "flex", alignItems: "center", gap: 8 }}
//             >
//               <span style={{ fontSize: "0.9rem" }}>
//                 {TICKER_ITEMS[tickerIdx].icon}
//               </span>
//               <span
//                 style={{
//                   fontSize: "0.68rem",
//                   fontWeight: 500,
//                   letterSpacing: "0.05em",
//                   color: D ? "#e8a87c" : "#7c3915",
//                 }}
//               >
//                 {TICKER_ITEMS[tickerIdx].text}
//               </span>
//             </div>
//           </div>
//           <button
//             onClick={toggleTheme}
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 5,
//               padding: "3px 10px",
//               borderRadius: 20,
//               border: `1px solid ${D ? "#2d1800" : "#fddcca"}`,
//               background: D ? "#2a1200" : "#fff",
//               cursor: "pointer",
//               color: ink2,
//               fontSize: "0.62rem",
//               fontWeight: 500,
//             }}
//           >
//             {D ? <Icon.Sun /> : <Icon.Moon />}
//             <span className="hide-600">{D ? "Light" : "Dark"}</span>
//           </button>
//         </div>
//       </div>

//       {/* Main Nav */}
//       <nav
//         style={{
//           position: "sticky",
//           top: 0,
//           zIndex: 900,
//           background: scrolled
//             ? D
//               ? "rgba(15,15,15,0.97)"
//               : "rgba(255,255,255,0.97)"
//             : bg,
//           backdropFilter: scrolled ? "blur(20px)" : "none",
//           borderBottom: `1px solid ${border}`,
//           boxShadow: scrolled ? shadow : "none",
//           transition: "all 0.3s ease",
//         }}
//       >
//         <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 20px" }}>
//           {/* Row 1 */}
//           <div
//             style={{
//               height: 64,
//               display: "flex",
//               alignItems: "center",
//               gap: 12,
//             }}
//           >
//             {/* Logo */}
//             <a
//               href="/"
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 8,
//                 textDecoration: "none",
//                 flexShrink: 0,
//                 marginRight: 4,
//               }}
//             >
//               <div
//                 style={{
//                   width: 34,
//                   height: 34,
//                   background: `linear-gradient(135deg, ${accent}, #c1440e)`,
//                   borderRadius: 8,
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   boxShadow: `0 4px 12px ${accent}40`,
//                 }}
//               >
//                 <span
//                   style={{
//                     fontFamily: "'Fraunces',serif",
//                     fontSize: "1.2rem",
//                     color: "#fff",
//                     fontStyle: "italic",
//                     lineHeight: 1,
//                   }}
//                 >
//                   S
//                 </span>
//               </div>
//               <div className="hide-600">
//                 <div
//                   style={{
//                     fontFamily: "'Fraunces',serif",
//                     fontSize: "1.1rem",
//                     color: ink,
//                     letterSpacing: "0.02em",
//                     lineHeight: 1,
//                   }}
//                 >
//                   StyleSphere
//                 </div>
//                 <div
//                   style={{
//                     fontSize: "0.46rem",
//                     fontWeight: 500,
//                     letterSpacing: "0.28em",
//                     textTransform: "uppercase",
//                     color: ink3,
//                     lineHeight: 1,
//                     marginTop: 2,
//                   }}
//                 >
//                   AI Fashion
//                 </div>
//               </div>
//             </a>

//             {/* Location Picker */}
//             <div className="hide-860" style={{ position: "relative" }}>
//               <button
//                 onClick={() => setLocationOpen(!locationOpen)}
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   gap: 4,
//                   padding: "5px 10px",
//                   borderRadius: 6,
//                   border: `1px solid ${border}`,
//                   background: bg2,
//                   cursor: "pointer",
//                   color: ink2,
//                   fontSize: "0.68rem",
//                   fontFamily: "inherit",
//                   whiteSpace: "nowrap",
//                   transition: "all 0.2s",
//                 }}
//                 onMouseEnter={(e) =>
//                   (e.currentTarget.style.borderColor = accent)
//                 }
//                 onMouseLeave={(e) =>
//                   (e.currentTarget.style.borderColor = border)
//                 }
//               >
//                 <Icon.MapPin />
//                 <div style={{ textAlign: "left" }}>
//                   <div
//                     style={{ fontSize: "0.52rem", color: ink3, lineHeight: 1 }}
//                   >
//                     Deliver to
//                   </div>
//                   <div
//                     style={{
//                       fontSize: "0.68rem",
//                       fontWeight: 600,
//                       color: ink,
//                       lineHeight: 1.3,
//                     }}
//                   >
//                     {selectedLocation}
//                   </div>
//                 </div>
//                 <Icon.ChevronDown />
//               </button>
//               {locationOpen && (
//                 <div
//                   className="dd-enter"
//                   style={{
//                     position: "absolute",
//                     top: "calc(100% + 8px)",
//                     left: 0,
//                     background: bg,
//                     border: `1px solid ${border}`,
//                     borderRadius: 10,
//                     padding: 6,
//                     minWidth: 150,
//                     boxShadow: shadow,
//                     zIndex: 200,
//                   }}
//                 >
//                   {LOCATION_OPTIONS.map((loc) => (
//                     <button
//                       key={loc}
//                       onClick={() => {
//                         setSelectedLocation(loc);
//                         setLocationOpen(false);
//                       }}
//                       style={{
//                         display: "block",
//                         width: "100%",
//                         padding: "8px 12px",
//                         textAlign: "left",
//                         background:
//                           loc === selectedLocation ? accentBg : "transparent",
//                         border: "none",
//                         borderRadius: 6,
//                         cursor: "pointer",
//                         fontSize: "0.72rem",
//                         color: loc === selectedLocation ? accent : ink2,
//                         fontWeight: loc === selectedLocation ? 600 : 400,
//                         fontFamily: "inherit",
//                         transition: "all 0.15s",
//                       }}
//                       onMouseEnter={(e) => {
//                         if (loc !== selectedLocation)
//                           e.currentTarget.style.background = bg3;
//                       }}
//                       onMouseLeave={(e) => {
//                         if (loc !== selectedLocation)
//                           e.currentTarget.style.background = "transparent";
//                       }}
//                     >
//                       {loc === selectedLocation ? "📍 " : ""}
//                       {loc}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Search Bar */}
//             <div style={{ flex: 1, maxWidth: 620 }} className="hide-860">
//               <div
//                 className="search-bar"
//                 style={{
//                   display: "flex",
//                   alignItems: "center",
//                   borderRadius: 10,
//                   background: bg,
//                   overflow: "hidden",
//                 }}
//               >
//                 <div style={{ position: "relative" }}>
//                   <select
//                     value={searchCategory}
//                     onChange={(e) => setSearchCategory(e.target.value)}
//                     style={{
//                       padding: "0 28px 0 10px",
//                       height: 42,
//                       border: "none",
//                       borderRight: `1px solid ${border}`,
//                       background: bg2,
//                       color: ink2,
//                       fontSize: "0.68rem",
//                       fontWeight: 500,
//                       cursor: "pointer",
//                       fontFamily: "inherit",
//                       outline: "none",
//                       appearance: "none",
//                       WebkitAppearance: "none",
//                       borderRadius: 0,
//                       minWidth: 80,
//                     }}
//                   >
//                     <option>All</option>
//                     {NAV_CATEGORIES.map((c) => (
//                       <option key={c.label}>{c.label}</option>
//                     ))}
//                   </select>
//                   <div
//                     style={{
//                       position: "absolute",
//                       right: 8,
//                       top: "50%",
//                       transform: "translateY(-50%)",
//                       pointerEvents: "none",
//                       color: ink3,
//                     }}
//                   >
//                     <Icon.ChevronDown />
//                   </div>
//                 </div>
//                 <div style={{ flex: 1, position: "relative" }}>
//                   <input
//                     ref={searchRef}
//                     type="text"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     onFocus={() => setSearchFocused(true)}
//                     onBlur={() =>
//                       setTimeout(() => setSearchFocused(false), 150)
//                     }
//                     placeholder="Search outfits, brands, styles..."
//                     className="search-input"
//                     style={{
//                       width: "100%",
//                       height: 42,
//                       border: "none",
//                       padding: "0 12px",
//                       fontSize: "0.8rem",
//                       color: ink,
//                       background: "transparent",
//                       fontFamily: "inherit",
//                     }}
//                   />
//                   {searchFocused && (
//                     <div
//                       className="dd-enter"
//                       style={{
//                         position: "absolute",
//                         top: "calc(100% + 10px)",
//                         left: 0,
//                         right: 0,
//                         background: bg,
//                         border: `1px solid ${border}`,
//                         borderRadius: 10,
//                         overflow: "hidden",
//                         boxShadow: shadow,
//                         zIndex: 300,
//                       }}
//                     >
//                       <div
//                         style={{
//                           padding: "10px 14px 6px",
//                           fontSize: "0.6rem",
//                           fontWeight: 600,
//                           letterSpacing: "0.1em",
//                           textTransform: "uppercase",
//                           color: ink3,
//                         }}
//                       >
//                         {searchQuery ? "Results" : "Trending Searches"}
//                       </div>
//                       {SEARCH_SUGGESTIONS.filter(
//                         (s) =>
//                           !searchQuery ||
//                           s.toLowerCase().includes(searchQuery.toLowerCase()),
//                       )
//                         .slice(0, 6)
//                         .map((s) => (
//                           <button
//                             key={s}
//                             onMouseDown={() => {
//                               setSearchQuery(s);
//                               setSearchFocused(false);
//                             }}
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 10,
//                               width: "100%",
//                               padding: "9px 14px",
//                               border: "none",
//                               background: "transparent",
//                               cursor: "pointer",
//                               textAlign: "left",
//                               transition: "background 0.15s",
//                               fontFamily: "inherit",
//                             }}
//                             onMouseEnter={(e) =>
//                               (e.currentTarget.style.background = bg2)
//                             }
//                             onMouseLeave={(e) =>
//                               (e.currentTarget.style.background = "transparent")
//                             }
//                           >
//                             <span style={{ color: ink3 }}>
//                               <Icon.TrendingUp />
//                             </span>
//                             <span style={{ fontSize: "0.78rem", color: ink }}>
//                               {s}
//                             </span>
//                           </button>
//                         ))}
//                       {searchQuery && (
//                         <div
//                           style={{
//                             padding: "8px 14px 10px",
//                             borderTop: `1px solid ${border}`,
//                           }}
//                         >
//                           <button
//                             onMouseDown={() => setSearchFocused(false)}
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 8,
//                               background: accentBg,
//                               border: `1px solid ${accent}30`,
//                               borderRadius: 6,
//                               padding: "7px 12px",
//                               cursor: "pointer",
//                               color: accent,
//                               fontSize: "0.72rem",
//                               fontWeight: 600,
//                               fontFamily: "inherit",
//                             }}
//                           >
//                             <Icon.Search /> Search for "{searchQuery}"
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>
//                 <button
//                   style={{
//                     width: 46,
//                     height: 42,
//                     background: accent,
//                     border: "none",
//                     cursor: "pointer",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     color: "#fff",
//                     borderRadius: "0 8px 8px 0",
//                     transition: "background 0.2s",
//                     flexShrink: 0,
//                   }}
//                   onMouseEnter={(e) =>
//                     (e.currentTarget.style.background = accentHover)
//                   }
//                   onMouseLeave={(e) =>
//                     (e.currentTarget.style.background = accent)
//                   }
//                 >
//                   <Icon.Search />
//                 </button>
//               </div>
//             </div>

//             {/* Right Actions */}
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 4,
//                 marginLeft: "auto",
//               }}
//             >
//               {/* Mobile search toggle */}
//               <button
//                 className="ss-btn show-860"
//                 onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
//                 style={{
//                   display: "none",
//                   width: 38,
//                   height: 38,
//                   borderRadius: 8,
//                   background: bg2,
//                   border: `1px solid ${border}`,
//                   color: ink2,
//                   alignItems: "center",
//                   justifyContent: "center",
//                   transition: "all 0.2s",
//                 }}
//               >
//                 <Icon.Search />
//               </button>

//               {/* Notifications */}
//               <div style={{ position: "relative" }} ref={notifRef}>
//                 <button
//                   onClick={() => {
//                     setNotifOpen(!notifOpen);
//                     setCartOpen(false);
//                     setUserOpen(false);
//                   }}
//                   style={{
//                     width: 38,
//                     height: 38,
//                     borderRadius: 8,
//                     background: notifOpen ? bg3 : "transparent",
//                     border: `1px solid ${notifOpen ? border2 : "transparent"}`,
//                     cursor: "pointer",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     color: notifOpen ? ink : ink2,
//                     position: "relative",
//                     transition: "all 0.2s",
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.background = bg3;
//                     e.currentTarget.style.borderColor = border;
//                   }}
//                   onMouseLeave={(e) => {
//                     if (!notifOpen) {
//                       e.currentTarget.style.background = "transparent";
//                       e.currentTarget.style.borderColor = "transparent";
//                     }
//                   }}
//                 >
//                   <Icon.Bell />
//                   {notifCount > 0 && (
//                     <span
//                       className="badge-pulse"
//                       style={{
//                         position: "absolute",
//                         top: 4,
//                         right: 4,
//                         width: 16,
//                         height: 16,
//                         borderRadius: "50%",
//                         background: "#dc2626",
//                         color: "#fff",
//                         fontSize: "0.5rem",
//                         fontWeight: 700,
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         border: `2px solid ${bg}`,
//                       }}
//                     >
//                       {notifCount}
//                     </span>
//                   )}
//                 </button>
//                 {notifOpen && (
//                   <div
//                     className="dd-enter"
//                     style={{
//                       position: "absolute",
//                       top: "calc(100% + 10px)",
//                       right: 0,
//                       width: 320,
//                       background: bg,
//                       border: `1px solid ${border}`,
//                       borderRadius: 12,
//                       boxShadow: shadow,
//                       zIndex: 300,
//                       overflow: "hidden",
//                     }}
//                   >
//                     <div
//                       style={{
//                         padding: "14px 16px 10px",
//                         borderBottom: `1px solid ${border}`,
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "center",
//                       }}
//                     >
//                       <span
//                         style={{
//                           fontWeight: 700,
//                           fontSize: "0.82rem",
//                           color: ink,
//                         }}
//                       >
//                         Notifications
//                       </span>
//                       <button
//                         style={{
//                           fontSize: "0.62rem",
//                           color: accent,
//                           background: "none",
//                           border: "none",
//                           cursor: "pointer",
//                           fontWeight: 600,
//                           fontFamily: "inherit",
//                         }}
//                       >
//                         Mark all read
//                       </button>
//                     </div>
//                     {[
//                       {
//                         icon: "📦",
//                         title: "Order Shipped",
//                         desc: "Your Floral Dress is on its way!",
//                         time: "2 min ago",
//                         unread: true,
//                       },
//                       {
//                         icon: "🏷️",
//                         title: "Flash Sale Started",
//                         desc: "Up to 70% off on Fashion",
//                         time: "1 hr ago",
//                         unread: true,
//                       },
//                       {
//                         icon: "❤️",
//                         title: "Wishlist item on sale",
//                         desc: "Slim Fit Blazer is now 40% off",
//                         time: "3 hr ago",
//                         unread: true,
//                       },
//                       {
//                         icon: "⭐",
//                         title: "Rate your recent order",
//                         desc: "How was your Nike sneakers?",
//                         time: "Yesterday",
//                         unread: false,
//                       },
//                     ].map((n, i) => (
//                       <div
//                         key={i}
//                         style={{
//                           display: "flex",
//                           gap: 12,
//                           padding: "12px 16px",
//                           background: n.unread
//                             ? D
//                               ? "rgba(232,93,4,0.04)"
//                               : "rgba(232,93,4,0.02)"
//                             : "transparent",
//                           borderBottom: `1px solid ${border}`,
//                           cursor: "pointer",
//                           transition: "background 0.2s",
//                         }}
//                         onMouseEnter={(e) =>
//                           (e.currentTarget.style.background = bg2)
//                         }
//                         onMouseLeave={(e) =>
//                           (e.currentTarget.style.background = n.unread
//                             ? D
//                               ? "rgba(232,93,4,0.04)"
//                               : "rgba(232,93,4,0.02)"
//                             : "transparent")
//                         }
//                       >
//                         <div
//                           style={{
//                             width: 36,
//                             height: 36,
//                             borderRadius: 8,
//                             background: bg3,
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             fontSize: "1rem",
//                             flexShrink: 0,
//                           }}
//                         >
//                           {n.icon}
//                         </div>
//                         <div style={{ flex: 1, minWidth: 0 }}>
//                           <div
//                             style={{
//                               display: "flex",
//                               justifyContent: "space-between",
//                               alignItems: "flex-start",
//                               gap: 4,
//                             }}
//                           >
//                             <span
//                               style={{
//                                 fontSize: "0.74rem",
//                                 fontWeight: n.unread ? 600 : 500,
//                                 color: ink,
//                               }}
//                             >
//                               {n.title}
//                             </span>
//                             {n.unread && (
//                               <span
//                                 style={{
//                                   width: 7,
//                                   height: 7,
//                                   borderRadius: "50%",
//                                   background: accent,
//                                   flexShrink: 0,
//                                   marginTop: 3,
//                                 }}
//                               />
//                             )}
//                           </div>
//                           <div
//                             style={{
//                               fontSize: "0.68rem",
//                               color: ink2,
//                               marginTop: 2,
//                               whiteSpace: "nowrap",
//                               overflow: "hidden",
//                               textOverflow: "ellipsis",
//                             }}
//                           >
//                             {n.desc}
//                           </div>
//                           <div
//                             style={{
//                               fontSize: "0.6rem",
//                               color: ink3,
//                               marginTop: 3,
//                             }}
//                           >
//                             {n.time}
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                     <div style={{ padding: "10px 16px" }}>
//                       <button
//                         style={{
//                           width: "100%",
//                           padding: "9px",
//                           background: bg2,
//                           border: `1px solid ${border}`,
//                           borderRadius: 7,
//                           cursor: "pointer",
//                           fontSize: "0.72rem",
//                           color: ink2,
//                           fontFamily: "inherit",
//                           fontWeight: 500,
//                           transition: "all 0.2s",
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.background = bg3;
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.background = bg2;
//                         }}
//                       >
//                         View all notifications
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* Wishlist */}
//               <button
//                 className="hide-600 ss-btn"
//                 onClick={() => (window.location.href = "/wishlist")}
//                 style={{
//                   width: 38,
//                   height: 38,
//                   borderRadius: 8,
//                   background: "transparent",
//                   border: "1px solid transparent",
//                   cursor: "pointer",
//                   display: "flex",
//                   alignItems: "center",
//                   justifyContent: "center",
//                   color: ink2,
//                   position: "relative",
//                   transition: "all 0.2s",
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.background = bg3;
//                   e.currentTarget.style.borderColor = border;
//                   e.currentTarget.style.color = "#dc2626";
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.background = "transparent";
//                   e.currentTarget.style.borderColor = "transparent";
//                   e.currentTarget.style.color = ink2;
//                 }}
//               >
//                 <Icon.Heart filled={wishlistCount > 0} />
//                 {wishlistCount > 0 && (
//                   <span
//                     style={{
//                       position: "absolute",
//                       top: 4,
//                       right: 4,
//                       width: 16,
//                       height: 16,
//                       borderRadius: "50%",
//                       background: "#dc2626",
//                       color: "#fff",
//                       fontSize: "0.5rem",
//                       fontWeight: 700,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       border: `2px solid ${bg}`,
//                     }}
//                   >
//                     {wishlistCount}
//                   </span>
//                 )}
//               </button>

//               {/* Cart */}
//               <div style={{ position: "relative" }} ref={cartRef}>
//                 <button
//                   onClick={() => {
//                     setCartOpen(!cartOpen);
//                     setNotifOpen(false);
//                     setUserOpen(false);
//                   }}
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: 6,
//                     padding: "0 12px",
//                     height: 38,
//                     borderRadius: 8,
//                     background: cartOpen ? bg3 : accent,
//                     border: `1px solid ${cartOpen ? border2 : "transparent"}`,
//                     cursor: "pointer",
//                     color: cartOpen ? ink2 : "#fff",
//                     transition: "all 0.2s",
//                     flexShrink: 0,
//                   }}
//                   onMouseEnter={(e) => {
//                     if (!cartOpen)
//                       e.currentTarget.style.background = accentHover;
//                   }}
//                   onMouseLeave={(e) => {
//                     if (!cartOpen) e.currentTarget.style.background = accent;
//                   }}
//                 >
//                   <div style={{ position: "relative" }}>
//                     <Icon.Cart />
//                     {cartCount > 0 && (
//                       <span
//                         className={isPulsing ? "badge-pulse" : ""}
//                         style={{
//                           position: "absolute",
//                           top: -6,
//                           right: -6,
//                           width: 16,
//                           height: 16,
//                           borderRadius: "50%",
//                           background: cartOpen ? accent : "#fff",
//                           color: cartOpen ? "#fff" : accent,
//                           fontSize: "0.5rem",
//                           fontWeight: 700,
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "center",
//                         }}
//                       >
//                         {cartCount}
//                       </span>
//                     )}
//                   </div>
//                   <span
//                     className="hide-1100"
//                     style={{ fontSize: "0.72rem", fontWeight: 600 }}
//                   >
//                     Cart
//                   </span>
//                 </button>

//                 {/* Mini Cart Dropdown */}
//                 {cartOpen && (
//                   <div
//                     className="dd-enter"
//                     style={{
//                       position: "absolute",
//                       top: "calc(100% + 10px)",
//                       right: 0,
//                       width: 360,
//                       background: bg,
//                       border: `1px solid ${border}`,
//                       borderRadius: 14,
//                       boxShadow: shadow,
//                       zIndex: 300,
//                       overflow: "hidden",
//                     }}
//                   >
//                     <div
//                       style={{
//                         padding: "14px 16px 10px",
//                         borderBottom: `1px solid ${border}`,
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "center",
//                       }}
//                     >
//                       <span
//                         style={{
//                           fontWeight: 700,
//                           fontSize: "0.82rem",
//                           color: ink,
//                         }}
//                       >
//                         My Cart ({cartCount} items)
//                       </span>
//                       <span
//                         style={{
//                           fontSize: "0.7rem",
//                           color: green,
//                           fontWeight: 600,
//                         }}
//                       >
//                         Save ₹{savings.toLocaleString("en-IN")}
//                       </span>
//                     </div>
//                     <div
//                       style={{
//                         maxHeight: 280,
//                         overflowY: "auto",
//                         padding: "8px 12px",
//                       }}
//                     >
//                       {cartItems.length === 0 ? (
//                         <div
//                           style={{ padding: "32px 16px", textAlign: "center" }}
//                         >
//                           <div style={{ fontSize: "2rem", marginBottom: 8 }}>
//                             🛒
//                           </div>
//                           <div style={{ fontSize: "0.78rem", color: ink2 }}>
//                             Your cart is empty
//                           </div>
//                         </div>
//                       ) : (
//                         cartItems.map((item) => (
//                           <div
//                             key={`${item.id}-${item.variant?.size}-${item.variant?.color}`}
//                             className="cart-item"
//                             style={{
//                               display: "flex",
//                               gap: 10,
//                               padding: "8px 4px",
//                               borderBottom: `1px solid ${border}`,
//                             }}
//                           >
//                             <img
//                               src={
//                                 item.image ||
//                                 item.img ||
//                                 "/placeholder-product.jpg"
//                               }
//                               alt={item.title || item.name}
//                               style={{
//                                 width: 56,
//                                 height: 56,
//                                 borderRadius: 8,
//                                 objectFit: "cover",
//                                 flexShrink: 0,
//                                 background: bg3,
//                               }}
//                             />
//                             <div style={{ flex: 1, minWidth: 0 }}>
//                               <div
//                                 style={{
//                                   fontSize: "0.73rem",
//                                   fontWeight: 600,
//                                   color: ink,
//                                   whiteSpace: "nowrap",
//                                   overflow: "hidden",
//                                   textOverflow: "ellipsis",
//                                 }}
//                               >
//                                 {item.title || item.name}
//                               </div>
//                               <div
//                                 style={{
//                                   fontSize: "0.62rem",
//                                   color: ink3,
//                                   marginTop: 1,
//                                 }}
//                               >
//                                 {item.brand || "StyleSphere"}
//                               </div>
//                               <div
//                                 style={{
//                                   display: "flex",
//                                   alignItems: "center",
//                                   gap: 6,
//                                   marginTop: 4,
//                                 }}
//                               >
//                                 <span
//                                   style={{
//                                     fontSize: "0.8rem",
//                                     fontWeight: 700,
//                                     color: ink,
//                                   }}
//                                 >
//                                   ₹{(item.price || 0).toLocaleString("en-IN")}
//                                 </span>
//                                 {item.originalPrice && (
//                                   <>
//                                     <span
//                                       style={{
//                                         fontSize: "0.65rem",
//                                         color: ink3,
//                                         textDecoration: "line-through",
//                                       }}
//                                     >
//                                       ₹
//                                       {item.originalPrice.toLocaleString(
//                                         "en-IN",
//                                       )}
//                                     </span>
//                                     <span
//                                       style={{
//                                         fontSize: "0.6rem",
//                                         color: green,
//                                         fontWeight: 600,
//                                       }}
//                                     >
//                                       {Math.round(
//                                         (1 - item.price / item.originalPrice) *
//                                           100,
//                                       )}
//                                       % off
//                                     </span>
//                                   </>
//                                 )}
//                               </div>
//                             </div>
//                             <div
//                               style={{
//                                 display: "flex",
//                                 flexDirection: "column",
//                                 alignItems: "flex-end",
//                                 gap: 6,
//                               }}
//                             >
//                               <button
//                                 onClick={() =>
//                                   removeFromCart?.(item.id, item.variant || {})
//                                 }
//                                 style={{
//                                   color: ink3,
//                                   background: "none",
//                                   border: "none",
//                                   cursor: "pointer",
//                                   padding: 2,
//                                   borderRadius: 4,
//                                   transition: "color 0.2s",
//                                 }}
//                                 onMouseEnter={(e) =>
//                                   (e.currentTarget.style.color = "#dc2626")
//                                 }
//                                 onMouseLeave={(e) =>
//                                   (e.currentTarget.style.color = ink3)
//                                 }
//                               >
//                                 <Icon.X />
//                               </button>
//                               <div
//                                 style={{
//                                   display: "flex",
//                                   alignItems: "center",
//                                   gap: 1,
//                                   border: `1px solid ${border}`,
//                                   borderRadius: 6,
//                                   overflow: "hidden",
//                                 }}
//                               >
//                                 <button
//                                   onClick={() =>
//                                     updateQty(item.id, item.variant || {}, -1)
//                                   }
//                                   style={{
//                                     width: 22,
//                                     height: 22,
//                                     background: bg2,
//                                     border: "none",
//                                     cursor: "pointer",
//                                     fontSize: "0.85rem",
//                                     color: ink,
//                                     display: "flex",
//                                     alignItems: "center",
//                                     justifyContent: "center",
//                                     fontWeight: 700,
//                                     transition: "background 0.15s",
//                                   }}
//                                   onMouseEnter={(e) =>
//                                     (e.currentTarget.style.background = bg3)
//                                   }
//                                   onMouseLeave={(e) =>
//                                     (e.currentTarget.style.background = bg2)
//                                   }
//                                 >
//                                   −
//                                 </button>
//                                 <span
//                                   style={{
//                                     width: 24,
//                                     textAlign: "center",
//                                     fontSize: "0.72rem",
//                                     fontWeight: 600,
//                                     color: ink,
//                                   }}
//                                 >
//                                   {item.quantity || item.qty}
//                                 </span>
//                                 <button
//                                   onClick={() =>
//                                     updateQty(item.id, item.variant || {}, 1)
//                                   }
//                                   style={{
//                                     width: 22,
//                                     height: 22,
//                                     background: bg2,
//                                     border: "none",
//                                     cursor: "pointer",
//                                     fontSize: "0.85rem",
//                                     color: ink,
//                                     display: "flex",
//                                     alignItems: "center",
//                                     justifyContent: "center",
//                                     fontWeight: 700,
//                                     transition: "background 0.15s",
//                                   }}
//                                   onMouseEnter={(e) =>
//                                     (e.currentTarget.style.background = bg3)
//                                   }
//                                   onMouseLeave={(e) =>
//                                     (e.currentTarget.style.background = bg2)
//                                   }
//                                 >
//                                   +
//                                 </button>
//                               </div>
//                             </div>
//                           </div>
//                         ))
//                       )}
//                     </div>
//                     {cartItems.length > 0 && (
//                       <div
//                         style={{
//                           padding: "12px 16px",
//                           borderTop: `1px solid ${border}`,
//                         }}
//                       >
//                         <div
//                           style={{
//                             display: "flex",
//                             justifyContent: "space-between",
//                             marginBottom: 4,
//                           }}
//                         >
//                           <span style={{ fontSize: "0.72rem", color: ink2 }}>
//                             Subtotal ({cartCount} items)
//                           </span>
//                           <span
//                             style={{
//                               fontSize: "0.72rem",
//                               fontWeight: 700,
//                               color: ink,
//                             }}
//                           >
//                             ₹{cartTotal.toLocaleString("en-IN")}
//                           </span>
//                         </div>
//                         <div
//                           style={{
//                             display: "flex",
//                             justifyContent: "space-between",
//                             marginBottom: 12,
//                           }}
//                         >
//                           <span style={{ fontSize: "0.68rem", color: green }}>
//                             Total Savings
//                           </span>
//                           <span
//                             style={{
//                               fontSize: "0.68rem",
//                               fontWeight: 600,
//                               color: green,
//                             }}
//                           >
//                             −₹{savings.toLocaleString("en-IN")}
//                           </span>
//                         </div>
//                         <button
//                           onClick={() => {
//                             setCartOpen(false);
//                             openCart(); // Opens full CartDrawer
//                           }}
//                           style={{
//                             display: "block",
//                             width: "100%",
//                             padding: "11px",
//                             background: accent,
//                             color: "#fff",
//                             textAlign: "center",
//                             textDecoration: "none",
//                             borderRadius: 8,
//                             fontSize: "0.76rem",
//                             fontWeight: 700,
//                             letterSpacing: "0.03em",
//                             transition: "background 0.2s",
//                             fontFamily: "inherit",
//                             border: "none",
//                             cursor: "pointer",
//                           }}
//                           onMouseEnter={(e) =>
//                             (e.currentTarget.style.background = accentHover)
//                           }
//                           onMouseLeave={(e) =>
//                             (e.currentTarget.style.background = accent)
//                           }
//                         >
//                           View Full Cart →
//                         </button>
//                         <button
//                           onClick={() => {
//                             setCartOpen(false);
//                             openCart(); // Opens full CartDrawer for checkout
//                           }}
//                           style={{
//                             display: "block",
//                             width: "100%",
//                             marginTop: 8,
//                             padding: "11px",
//                             background: green,
//                             color: "#fff",
//                             textAlign: "center",
//                             textDecoration: "none",
//                             borderRadius: 8,
//                             fontSize: "0.76rem",
//                             fontWeight: 700,
//                             letterSpacing: "0.03em",
//                             transition: "background 0.2s",
//                             fontFamily: "inherit",
//                             border: "none",
//                             cursor: "pointer",
//                           }}
//                           onMouseEnter={(e) =>
//                             (e.currentTarget.style.background = "#15803d")
//                           }
//                           onMouseLeave={(e) =>
//                             (e.currentTarget.style.background = green)
//                           }
//                         >
//                           Proceed to Checkout →
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* User */}
//               <div style={{ position: "relative" }} ref={userRef}>
//                 <button
//                   onClick={() => {
//                     setUserOpen(!userOpen);
//                     setCartOpen(false);
//                     setNotifOpen(false);
//                   }}
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: 6,
//                     padding: "0 10px",
//                     height: 38,
//                     borderRadius: 8,
//                     background: userOpen ? bg3 : "transparent",
//                     border: `1px solid ${userOpen ? border2 : "transparent"}`,
//                     cursor: "pointer",
//                     color: userOpen ? ink : ink2,
//                     transition: "all 0.2s",
//                   }}
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.background = bg3;
//                     e.currentTarget.style.borderColor = border;
//                   }}
//                   onMouseLeave={(e) => {
//                     if (!userOpen) {
//                       e.currentTarget.style.background = "transparent";
//                       e.currentTarget.style.borderColor = "transparent";
//                     }
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: 26,
//                       height: 26,
//                       borderRadius: "50%",
//                       background: isLoggedIn ? accent : bg3,
//                       border: `2px solid ${isLoggedIn ? accent : border}`,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       color: isLoggedIn ? "#fff" : ink3,
//                       overflow: "hidden",
//                       flexShrink: 0,
//                     }}
//                   >
//                     {isLoggedIn ? (
//                       <span style={{ fontSize: "0.7rem", fontWeight: 700 }}>
//                         AS
//                       </span>
//                     ) : (
//                       <Icon.User />
//                     )}
//                   </div>
//                   <div className="hide-1100" style={{ textAlign: "left" }}>
//                     <div
//                       style={{
//                         fontSize: "0.52rem",
//                         color: ink3,
//                         lineHeight: 1,
//                       }}
//                     >
//                       {isLoggedIn ? "Welcome back" : "Hello, sign in"}
//                     </div>
//                     <div
//                       style={{
//                         fontSize: "0.7rem",
//                         fontWeight: 600,
//                         color: ink,
//                         lineHeight: 1.3,
//                       }}
//                     >
//                       {isLoggedIn ? "My Account" : "Account"}
//                     </div>
//                   </div>
//                   <span className="hide-1100">
//                     <Icon.ChevronDown />
//                   </span>
//                 </button>
//                 {userOpen && (
//                   <div
//                     className="dd-enter"
//                     style={{
//                       position: "absolute",
//                       top: "calc(100% + 10px)",
//                       right: 0,
//                       width: 240,
//                       background: bg,
//                       border: `1px solid ${border}`,
//                       borderRadius: 12,
//                       boxShadow: shadow,
//                       zIndex: 300,
//                       overflow: "hidden",
//                     }}
//                   >
//                     {!isLoggedIn ? (
//                       <div style={{ padding: 16 }}>
//                         <p
//                           style={{
//                             fontSize: "0.72rem",
//                             color: ink2,
//                             marginBottom: 12,
//                             lineHeight: 1.5,
//                           }}
//                         >
//                           Sign in for the best experience — orders, wishlist, AI
//                           features & more.
//                         </p>
//                         <button
//                           onClick={() => setIsLoggedIn(true)}
//                           style={{
//                             width: "100%",
//                             padding: "10px",
//                             background: accent,
//                             color: "#fff",
//                             border: "none",
//                             borderRadius: 8,
//                             cursor: "pointer",
//                             fontSize: "0.74rem",
//                             fontWeight: 700,
//                             fontFamily: "inherit",
//                             marginBottom: 8,
//                             transition: "background 0.2s",
//                           }}
//                           onMouseEnter={(e) =>
//                             (e.currentTarget.style.background = accentHover)
//                           }
//                           onMouseLeave={(e) =>
//                             (e.currentTarget.style.background = accent)
//                           }
//                         >
//                           Sign In
//                         </button>
//                         <button
//                           style={{
//                             width: "100%",
//                             padding: "9px",
//                             background: "transparent",
//                             color: ink2,
//                             border: `1px solid ${border}`,
//                             borderRadius: 8,
//                             cursor: "pointer",
//                             fontSize: "0.72rem",
//                             fontFamily: "inherit",
//                             transition: "all 0.2s",
//                           }}
//                         >
//                           Create Account
//                         </button>
//                         <div
//                           style={{
//                             borderTop: `1px solid ${border}`,
//                             marginTop: 12,
//                             paddingTop: 12,
//                           }}
//                         >
//                           {[
//                             { icon: "📦", label: "Track Order" },
//                             { icon: "💬", label: "Customer Support" },
//                           ].map(({ icon, label }) => (
//                             <button
//                               key={label}
//                               style={{
//                                 display: "flex",
//                                 alignItems: "center",
//                                 gap: 8,
//                                 width: "100%",
//                                 padding: "8px 4px",
//                                 background: "none",
//                                 border: "none",
//                                 cursor: "pointer",
//                                 fontSize: "0.72rem",
//                                 color: ink2,
//                                 fontFamily: "inherit",
//                                 borderRadius: 6,
//                                 transition: "all 0.15s",
//                               }}
//                               onMouseEnter={(e) => {
//                                 e.currentTarget.style.background = bg2;
//                                 e.currentTarget.style.color = ink;
//                                 e.currentTarget.style.paddingLeft = "8px";
//                               }}
//                               onMouseLeave={(e) => {
//                                 e.currentTarget.style.background = "none";
//                                 e.currentTarget.style.color = ink2;
//                                 e.currentTarget.style.paddingLeft = "4px";
//                               }}
//                             >
//                               <span>{icon}</span>
//                               {label}
//                             </button>
//                           ))}
//                         </div>
//                       </div>
//                     ) : (
//                       <div>
//                         <div
//                           style={{
//                             padding: "14px 16px",
//                             background: `linear-gradient(135deg, ${D ? "#1a0a00" : "#fff4ec"}, ${D ? "#0f0f0f" : "#fff"})`,
//                             borderBottom: `1px solid ${border}`,
//                           }}
//                         >
//                           <div
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 10,
//                             }}
//                           >
//                             <div
//                               style={{
//                                 width: 38,
//                                 height: 38,
//                                 borderRadius: "50%",
//                                 background: accent,
//                                 display: "flex",
//                                 alignItems: "center",
//                                 justifyContent: "center",
//                                 color: "#fff",
//                                 fontWeight: 700,
//                                 fontSize: "0.82rem",
//                               }}
//                             >
//                               AS
//                             </div>
//                             <div>
//                               <div
//                                 style={{
//                                   fontSize: "0.78rem",
//                                   fontWeight: 700,
//                                   color: ink,
//                                 }}
//                               >
//                                 Arjun Singh
//                               </div>
//                               <div style={{ fontSize: "0.62rem", color: ink3 }}>
//                                 arjun@email.com
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                         {[
//                           { icon: "📦", label: "My Orders" },
//                           { icon: "❤️", label: "Wishlist" },
//                           { icon: "👤", label: "Profile" },
//                           { icon: "🤖", label: "AI Outfit Generator" },
//                           { icon: "💳", label: "Payment Methods" },
//                           { icon: "📍", label: "Addresses" },
//                         ].map(({ icon, label }) => (
//                           <button
//                             key={label}
//                             style={{
//                               display: "flex",
//                               alignItems: "center",
//                               gap: 10,
//                               width: "100%",
//                               padding: "10px 16px",
//                               background: "none",
//                               border: "none",
//                               borderBottom: `1px solid ${border}`,
//                               cursor: "pointer",
//                               fontSize: "0.74rem",
//                               color: ink2,
//                               fontFamily: "inherit",
//                               transition: "all 0.15s",
//                               textAlign: "left",
//                             }}
//                             onMouseEnter={(e) => {
//                               e.currentTarget.style.background = bg2;
//                               e.currentTarget.style.color = ink;
//                               e.currentTarget.style.paddingLeft = "22px";
//                             }}
//                             onMouseLeave={(e) => {
//                               e.currentTarget.style.background = "none";
//                               e.currentTarget.style.color = ink2;
//                               e.currentTarget.style.paddingLeft = "16px";
//                             }}
//                           >
//                             <span>{icon}</span>
//                             {label}
//                           </button>
//                         ))}
//                         <button
//                           onClick={() => setIsLoggedIn(false)}
//                           style={{
//                             display: "block",
//                             width: "100%",
//                             padding: "10px 16px",
//                             background: "none",
//                             border: "none",
//                             cursor: "pointer",
//                             fontSize: "0.72rem",
//                             color: "#dc2626",
//                             fontFamily: "inherit",
//                             textAlign: "left",
//                             transition: "background 0.15s",
//                           }}
//                           onMouseEnter={(e) =>
//                             (e.currentTarget.style.background = "#fee2e2")
//                           }
//                           onMouseLeave={(e) =>
//                             (e.currentTarget.style.background = "none")
//                           }
//                         >
//                           🚪 Sign Out
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* Burger */}
//               <button
//                 className="show-860 ss-btn"
//                 onClick={() => setDrawerOpen(!drawerOpen)}
//                 style={{
//                   display: "none",
//                   width: 38,
//                   height: 38,
//                   borderRadius: 8,
//                   background: bg2,
//                   border: `1px solid ${border}`,
//                   color: ink,
//                   alignItems: "center",
//                   justifyContent: "center",
//                   cursor: "pointer",
//                 }}
//               >
//                 <Icon.Menu />
//               </button>
//             </div>
//           </div>

//           {/* Row 2 - Category Nav */}
//           <div
//             className="hide-860"
//             style={{
//               borderTop: `1px solid ${border}`,
//               display: "flex",
//               alignItems: "center",
//               height: 42,
//               gap: 0,
//               overflowX: "auto",
//             }}
//           >
//             {NAV_CATEGORIES.map((cat) => (
//               <div key={cat.label} style={{ position: "relative" }}>
//                 <button
//                   className="nav-cat-btn ss-btn"
//                   onMouseEnter={() => setActiveHoverCat(cat.label)}
//                   onMouseLeave={() => setActiveHoverCat(null)}
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     gap: 5,
//                     padding: "0 14px",
//                     height: 42,
//                     fontSize: "0.72rem",
//                     fontWeight: activeHoverCat === cat.label ? 700 : 500,
//                     color: activeHoverCat === cat.label ? accent : ink2,
//                     letterSpacing: "0.02em",
//                     whiteSpace: "nowrap",
//                     borderRadius: 0,
//                     transition: "all 0.2s",
//                     cursor: "pointer",
//                   }}
//                 >
//                   <span style={{ fontSize: "0.85rem" }}>{cat.icon}</span>
//                   {cat.label}
//                   {cat.badge && (
//                     <span
//                       style={{
//                         padding: "1px 6px",
//                         background: accent,
//                         color: "#fff",
//                         borderRadius: 20,
//                         fontSize: "0.52rem",
//                         fontWeight: 700,
//                         letterSpacing: "0.05em",
//                       }}
//                     >
//                       {cat.badge}
//                     </span>
//                   )}
//                   <span
//                     style={{
//                       opacity: 0.6,
//                       transition: "transform 0.2s",
//                       transform:
//                         activeHoverCat === cat.label
//                           ? "rotate(180deg)"
//                           : "rotate(0deg)",
//                     }}
//                   >
//                     <Icon.ChevronDown />
//                   </span>
//                 </button>
//                 {activeHoverCat === cat.label && (
//                   <div
//                     className="dd-enter"
//                     style={{
//                       position: "absolute",
//                       top: "100%",
//                       left: 0,
//                       minWidth: 240,
//                       background: bg,
//                       border: `1px solid ${border}`,
//                       borderRadius: "0 10px 10px 10px",
//                       boxShadow: shadow,
//                       zIndex: 200,
//                       padding: "8px 0",
//                       overflow: "hidden",
//                     }}
//                   >
//                     <div
//                       style={{
//                         padding: "10px 16px 6px",
//                         fontSize: "0.6rem",
//                         fontWeight: 700,
//                         letterSpacing: "0.15em",
//                         textTransform: "uppercase",
//                         color: accent,
//                         borderBottom: `1px solid ${border}`,
//                         marginBottom: 4,
//                       }}
//                     >
//                       {cat.icon} {cat.label}
//                     </div>
//                     {cat.sub.map((sub) => (
//                       <a
//                         key={sub}
//                         href={`/${cat.label.toLowerCase()}/${sub.toLowerCase().replace(/\s+/g, "-")}`}
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           justifyContent: "space-between",
//                           padding: "9px 16px",
//                           textDecoration: "none",
//                           color: ink2,
//                           fontSize: "0.76rem",
//                           transition: "all 0.15s",
//                         }}
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.background = accentBg;
//                           e.currentTarget.style.color = accent;
//                           e.currentTarget.style.paddingLeft = "22px";
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.background = "transparent";
//                           e.currentTarget.style.color = ink2;
//                           e.currentTarget.style.paddingLeft = "16px";
//                         }}
//                       >
//                         {sub}
//                         <span style={{ opacity: 0.4 }}>
//                           <Icon.ChevronRight />
//                         </span>
//                       </a>
//                     ))}
//                     <div
//                       style={{
//                         padding: "8px 16px",
//                         borderTop: `1px solid ${border}`,
//                         marginTop: 4,
//                       }}
//                     >
//                       <a
//                         href={`/${cat.label.toLowerCase()}`}
//                         style={{
//                           display: "flex",
//                           alignItems: "center",
//                           gap: 6,
//                           color: accent,
//                           textDecoration: "none",
//                           fontSize: "0.68rem",
//                           fontWeight: 600,
//                           transition: "gap 0.2s",
//                         }}
//                         onMouseEnter={(e) =>
//                           (e.currentTarget.style.gap = "10px")
//                         }
//                         onMouseLeave={(e) =>
//                           (e.currentTarget.style.gap = "6px")
//                         }
//                       >
//                         View all {cat.label} <Icon.ChevronRight />
//                       </a>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}
//             <div style={{ flex: 1 }} />
//             {[
//               { label: "🔥 Sale", href: "/sale", color: "#dc2626" },
//               { label: "⚡ New Arrivals", href: "/new", color: "#1d4ed8" },
//               { label: "🤖 AI Try-On", href: "/try-on", color: accent },
//             ].map(({ label, href, color }) => (
//               <a
//                 key={label}
//                 href={href}
//                 style={{
//                   padding: "0 12px",
//                   height: 42,
//                   display: "flex",
//                   alignItems: "center",
//                   fontSize: "0.7rem",
//                   fontWeight: 700,
//                   color,
//                   textDecoration: "none",
//                   whiteSpace: "nowrap",
//                   letterSpacing: "0.02em",
//                   transition: "opacity 0.2s",
//                 }}
//                 onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
//                 onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
//               >
//                 {label}
//               </a>
//             ))}
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Search Bar */}
//       {mobileSearchOpen && (
//         <div
//           className="mobile-search-open"
//           style={{
//             position: "sticky",
//             top: 64,
//             zIndex: 800,
//             background: bg,
//             borderBottom: `1px solid ${border}`,
//             padding: "10px 16px",
//             display: "block",
//           }}
//         >
//           <div
//             className="search-bar"
//             style={{
//               display: "flex",
//               alignItems: "center",
//               borderRadius: 10,
//               background: bg,
//               overflow: "hidden",
//               border: `2px solid ${border2}`,
//             }}
//           >
//             <div
//               style={{
//                 padding: "0 12px",
//                 color: ink3,
//                 display: "flex",
//                 alignItems: "center",
//               }}
//             >
//               <Icon.Search />
//             </div>
//             <input
//               type="text"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               placeholder="Search outfits, brands..."
//               className="search-input"
//               style={{
//                 flex: 1,
//                 height: 42,
//                 border: "none",
//                 fontSize: "0.82rem",
//                 color: ink,
//                 background: "transparent",
//                 fontFamily: "inherit",
//               }}
//               autoFocus
//             />
//             <button
//               onClick={() => setMobileSearchOpen(false)}
//               style={{
//                 padding: "0 12px",
//                 background: "none",
//                 border: "none",
//                 cursor: "pointer",
//                 color: ink3,
//               }}
//             >
//               <Icon.X />
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Mobile Drawer Overlay */}
//       <div
//         onClick={() => setDrawerOpen(false)}
//         style={{
//           position: "fixed",
//           inset: 0,
//           background: "rgba(0,0,0,0.5)",
//           zIndex: 1000,
//           opacity: drawerOpen ? 1 : 0,
//           pointerEvents: drawerOpen ? "all" : "none",
//           transition: "opacity 0.3s",
//         }}
//       />

//       {/* Mobile Drawer */}
//       <div
//         style={{
//           position: "fixed",
//           top: 0,
//           left: drawerOpen ? 0 : "-100%",
//           width: "min(320px, 88vw)",
//           height: "100dvh",
//           background: bg,
//           borderRight: `1px solid ${border}`,
//           zIndex: 1100,
//           transition: "left 0.4s cubic-bezier(0.16,1,0.3,1)",
//           display: "flex",
//           flexDirection: "column",
//           overflowY: "auto",
//         }}
//       >
//         <div
//           style={{
//             padding: "18px 20px",
//             borderBottom: `1px solid ${border}`,
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             background: `linear-gradient(135deg, ${D ? "#1a0a00" : "#fff4ec"}, ${bg})`,
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
//             <div
//               style={{
//                 width: 30,
//                 height: 30,
//                 background: `linear-gradient(135deg, ${accent}, #c1440e)`,
//                 borderRadius: 7,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//               }}
//             >
//               <span
//                 style={{
//                   fontFamily: "'Fraunces',serif",
//                   fontSize: "1rem",
//                   color: "#fff",
//                   fontStyle: "italic",
//                 }}
//               >
//                 S
//               </span>
//             </div>
//             <span
//               style={{
//                 fontFamily: "'Fraunces',serif",
//                 fontSize: "1rem",
//                 color: ink,
//               }}
//             >
//               StyleSphere
//             </span>
//           </div>
//           <button
//             onClick={() => setDrawerOpen(false)}
//             style={{
//               width: 34,
//               height: 34,
//               borderRadius: 7,
//               background: bg3,
//               border: `1px solid ${border}`,
//               cursor: "pointer",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               color: ink2,
//             }}
//           >
//             <Icon.X />
//           </button>
//         </div>
//         <div
//           style={{
//             padding: "10px 20px",
//             background: accentBg,
//             borderBottom: `1px solid ${border}`,
//             display: "flex",
//             alignItems: "center",
//             gap: 8,
//           }}
//         >
//           <span style={{ fontSize: "0.8rem" }}>🏷️</span>
//           <span style={{ fontSize: "0.68rem", color: accent, fontWeight: 600 }}>
//             Use STYLE30 for 30% extra off
//           </span>
//         </div>
//         <div style={{ padding: "8px 0", borderBottom: `1px solid ${border}` }}>
//           <div
//             style={{
//               padding: "8px 20px",
//               fontSize: "0.58rem",
//               fontWeight: 700,
//               letterSpacing: "0.15em",
//               textTransform: "uppercase",
//               color: ink3,
//             }}
//           >
//             Categories
//           </div>
//           {NAV_CATEGORIES.map((cat) => (
//             <a
//               key={cat.label}
//               href={`/${cat.label.toLowerCase()}`}
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 padding: "11px 20px",
//                 textDecoration: "none",
//                 color: ink,
//                 fontSize: "0.8rem",
//                 borderBottom: `1px solid ${border}`,
//                 transition: "all 0.2s",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.background = bg2;
//                 e.currentTarget.style.paddingLeft = "28px";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.background = "transparent";
//                 e.currentTarget.style.paddingLeft = "20px";
//               }}
//             >
//               <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
//                 <span style={{ fontSize: "1rem" }}>{cat.icon}</span>
//                 <span style={{ fontWeight: 500 }}>{cat.label}</span>
//                 {cat.badge && (
//                   <span
//                     style={{
//                       padding: "1px 6px",
//                       background: accent,
//                       color: "#fff",
//                       borderRadius: 10,
//                       fontSize: "0.52rem",
//                       fontWeight: 700,
//                     }}
//                   >
//                     {cat.badge}
//                   </span>
//                 )}
//               </span>
//               <Icon.ChevronRight />
//             </a>
//           ))}
//         </div>
//         <div
//           style={{
//             padding: "12px 20px",
//             display: "flex",
//             gap: 8,
//             flexWrap: "wrap",
//             borderBottom: `1px solid ${border}`,
//           }}
//         >
//           {[
//             { label: "🔥 Sale", href: "/sale" },
//             { label: "⚡ New In", href: "/new" },
//             { label: "📦 Track Order", href: "/orders" },
//           ].map(({ label, href }) => (
//             <a
//               key={label}
//               href={href}
//               style={{
//                 padding: "6px 12px",
//                 background: bg2,
//                 border: `1px solid ${border}`,
//                 borderRadius: 20,
//                 fontSize: "0.68rem",
//                 color: ink2,
//                 textDecoration: "none",
//                 fontWeight: 500,
//                 transition: "all 0.2s",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.borderColor = accent;
//                 e.currentTarget.style.color = accent;
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.borderColor = border;
//                 e.currentTarget.style.color = ink2;
//               }}
//             >
//               {label}
//             </a>
//           ))}
//         </div>
//         <div
//           style={{
//             padding: "16px 20px 32px",
//             marginTop: "auto",
//             display: "flex",
//             flexDirection: "column",
//             gap: 8,
//           }}
//         >
//           <button
//             onClick={() => setIsLoggedIn(!isLoggedIn)}
//             style={{
//               width: "100%",
//               padding: 11,
//               background: accent,
//               color: "#fff",
//               border: "none",
//               borderRadius: 9,
//               cursor: "pointer",
//               fontSize: "0.76rem",
//               fontWeight: 700,
//               fontFamily: "inherit",
//               transition: "background 0.2s",
//             }}
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.background = accentHover)
//             }
//             onMouseLeave={(e) => (e.currentTarget.style.background = accent)}
//           >
//             {isLoggedIn ? "My Account" : "Sign In / Register"}
//           </button>
//           <button
//             onClick={toggleTheme}
//             style={{
//               width: "100%",
//               padding: 10,
//               background: bg2,
//               color: ink2,
//               border: `1px solid ${border}`,
//               borderRadius: 9,
//               cursor: "pointer",
//               fontSize: "0.72rem",
//               fontFamily: "inherit",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: 8,
//               transition: "all 0.2s",
//             }}
//           >
//             {isDark ? (
//               <>
//                 <Icon.Sun /> Switch to Light Mode
//               </>
//             ) : (
//               <>
//                 <Icon.Moon /> Switch to Dark Mode
//               </>
//             )}
//           </button>
//         </div>
//       </div>
//       <div style={{ height: scrolled ? 106 : 106 }} />
//     </>
//   );
// }
// src/components/common/Navbar.jsx
import { useState, useEffect, useRef, useMemo } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useNavigate } from "react-router-dom"; // <-- added for navigation
import CartDrawer from "../cart/CartDrawer";
import NotificationBell from "../ux/notifications/NotificationBell";

// ─── DATA (same as before) ──────────────────────────────────────────────────
const NAV_CATEGORIES = [
  {
    label: "Fashion",
    icon: "👗",
    sub: [
      "Men's Clothing",
      "Women's Clothing",
      "Kids Wear",
      "Ethnic Wear",
      "Activewear",
      "Footwear",
      "Accessories",
      "Bags & Wallets",
    ],
  },
  {
    label: "Electronics",
    icon: "📱",
    sub: [
      "Smartphones",
      "Laptops",
      "Tablets",
      "Cameras",
      "Audio",
      "Smart Watches",
      "Gaming",
      "Accessories",
    ],
  },
  {
    label: "Home & Kitchen",
    icon: "🏠",
    sub: [
      "Furniture",
      "Bedding",
      "Kitchen Tools",
      "Decor",
      "Lighting",
      "Storage",
      "Bath",
      "Garden",
    ],
  },
  {
    label: "Beauty",
    icon: "✨",
    sub: [
      "Skincare",
      "Makeup",
      "Haircare",
      "Fragrances",
      "Men's Grooming",
      "Nail Care",
      "Wellness",
      "Organic",
    ],
  },
  {
    label: "Sports",
    icon: "⚽",
    sub: [
      "Fitness",
      "Cricket",
      "Football",
      "Yoga",
      "Cycling",
      "Swimming",
      "Running",
      "Camping",
    ],
  },
  {
    label: "Outfit AI",
    icon: "🤖",
    sub: [
      "AI Generator",
      "Virtual Try-On",
      "Style Quiz",
      "Trend Reports",
      "Wardrobe Manager",
    ],
    badge: "NEW",
  },
];

const SEARCH_SUGGESTIONS = [
  "Summer Dress Collection",
  "Nike Running Shoes",
  "iPhone 16 Pro",
  "Formal Blazer Men",
  "Ethnic Kurta Set",
  "Wireless Earbuds",
  "Skincare Routine Kit",
  "Gaming Laptop",
];

const TICKER_ITEMS = [
  { text: "FREE DELIVERY on orders above ₹499", icon: "🚚" },
  { text: "SS25 Collection — Now Live", icon: "✨" },
  { text: "AI Outfit Generator — Try It Free", icon: "🤖" },
  { text: "Use code STYLE30 — Extra 30% Off", icon: "🏷️" },
  { text: "Express Delivery in 2 Hours", icon: "⚡" },
  { text: "New Arrivals Every Monday", icon: "🆕" },
];

const LOCATION_OPTIONS = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Kolkata",
];

// ─── ICONS (same) ──────────────────────────────────────────────────────────
const Icon = {
  Search: () => (
    <svg
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  ),
  Cart: () => (
    <svg
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
  Heart: ({ filled }) => (
    <svg
      width="17"
      height="17"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  User: () => (
    <svg
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Bell: () => (
    <svg
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  ),
  MapPin: () => (
    <svg
      width="13"
      height="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  ChevronDown: () => (
    <svg
      width="11"
      height="11"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  ChevronRight: () => (
    <svg
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  X: () => (
    <svg
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Menu: () => (
    <svg
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  TrendingUp: () => (
    <svg
      width="13"
      height="13"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  Sun: () => (
    <svg
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  ),
  Moon: () => (
    <svg
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  ),
};

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────
export default function Navbar() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const {
    cartItems = [],
    itemCount: cartCount = 0,
    total: cartTotal = 0,
    removeFromCart,
    updateQuantity,
    openCart,
  } = useCart();
  const { wishlistCount = 0 } = useWishlist();

  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchCategory, setSearchCategory] = useState("All");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [activeHoverCat, setActiveHoverCat] = useState(null);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Mumbai");
  const [tickerIdx, setTickerIdx] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [prevCartCount, setPrevCartCount] = useState(0);
  const [isPulsing, setIsPulsing] = useState(false);

  const cartRef = useRef(null);
  const userRef = useRef(null);
  const searchRef = useRef(null);

  // calculate savings
  const savings = useMemo(() => {
    if (!cartItems || !Array.isArray(cartItems)) return 0;
    return cartItems.reduce(
      (s, i) =>
        s +
        ((i.originalPrice || i.price * 1.5) - (i.price || 0)) *
          (i.quantity || i.qty || 1),
      0,
    );
  }, [cartItems]);

  const updateQty = (id, variant, delta) => {
    const item = cartItems?.find((i) => i.id === id);
    if (item && updateQuantity) {
      const newQty = Math.max(0, (item.quantity || item.qty || 1) + delta);
      if (newQty === 0) {
        removeFromCart?.(id, variant || item.variant || {});
      } else {
        updateQuantity(id, variant || item.variant || {}, newQty);
      }
    }
  };

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ticker rotation
  useEffect(() => {
    const t = setInterval(
      () => setTickerIdx((p) => (p + 1) % TICKER_ITEMS.length),
      3500,
    );
    return () => clearInterval(t);
  }, []);

  // Cart badge pulse animation
  useEffect(() => {
    if (cartCount > prevCartCount && cartCount > 0) {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 1000);
    }
    setPrevCartCount(cartCount);
  }, [cartCount, prevCartCount]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (cartRef.current && !cartRef.current.contains(e.target))
        setCartOpen(false);
      if (userRef.current && !userRef.current.contains(e.target))
        setUserOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ESC key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setUserOpen(false);
        setDrawerOpen(false);
        setSearchFocused(false);
        setMobileSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Search submit
  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchFocused(false);
      setMobileSearchOpen(false);
    }
  };

  // Theme-based colors
  const D = isDark;
  const bg = D ? "#0f0f0f" : "#ffffff";
  const bg2 = D ? "#1a1a1a" : "#f8f7f5";
  const bg3 = D ? "#242424" : "#f0eeeb";
  const border = D ? "#2d2d2d" : "#e8e6e2";
  const border2 = D ? "#383838" : "#d4d2ce";
  const ink = D ? "#f0f0f0" : "#1a1a1a";
  const ink2 = D ? "#a0a0a0" : "#555";
  const ink3 = D ? "#666" : "#999";
  const accent = "#e85d04";
  const accentHover = "#d44e00";
  const accentBg = D ? "rgba(232,93,4,0.1)" : "rgba(232,93,4,0.06)";
  const green = "#16a34a";
  const shadow = D
    ? "0 8px 32px rgba(0,0,0,0.6)"
    : "0 8px 32px rgba(0,0,0,0.12)";

  return (
    <>
      <CartDrawer />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; background: ${bg}; color: ${ink}; transition: background 0.3s, color 0.3s; }
        .ss-btn { border: none; cursor: pointer; background: none; font-family: inherit; }
        @keyframes tickerFadeUp {
          0%   { opacity: 0; transform: translateY(8px); }
          15%  { opacity: 1; transform: translateY(0); }
          85%  { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-8px); }
        }
        .ticker-item { animation: tickerFadeUp 3.5s ease-in-out; }
        .search-input:focus { outline: none; }
        .search-bar { border: 2px solid ${border2}; transition: border-color 0.2s, box-shadow 0.2s; }
        .search-bar:focus-within { border-color: ${accent} !important; box-shadow: 0 0 0 3px ${accentBg}; }
        .dd-enter { animation: ddEnter 0.18s cubic-bezier(0.16,1,0.3,1); }
        @keyframes ddEnter {
          from { opacity: 0; transform: translateY(-6px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .nav-cat-btn { position: relative; }
        .nav-cat-btn::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 50%;
          transform: translateX(-50%);
          width: 0; height: 2px;
          background: ${accent};
          transition: width 0.25s ease;
          border-radius: 2px;
        }
        .nav-cat-btn:hover::after { width: 80%; }
        .cart-item { transition: background 0.2s; }
        .cart-item:hover { background: ${bg2}; border-radius: 8px; }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-100%); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .mobile-search-open { animation: slideDown 0.25s ease; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${bg2}; }
        ::-webkit-scrollbar-thumb { background: ${border2}; border-radius: 2px; }
        @keyframes badgePulse {
          0%, 100% { transform: scale(1); }
          50%       { transform: scale(1.15); }
        }
        .badge-pulse { animation: badgePulse 2s ease-in-out infinite; }
        @media (max-width: 1100px) { .hide-1100 { display: none !important; } }
        @media (max-width: 860px)  { .hide-860  { display: none !important; } .show-860 { display: flex !important; } }
        @media (max-width: 600px)  { .hide-600  { display: none !important; } }
      `}</style>

      {/* Ticker */}
      <div
        style={{
          background: D ? "#1a0a00" : "#fff4ec",
          borderBottom: `1px solid ${D ? "#2d1800" : "#fddcca"}`,
          padding: "7px 16px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: accent,
            }}
          >
            TODAY
          </span>
          <div style={{ width: 1, height: 12, background: `${accent}40` }} />
          <div
            style={{
              overflow: "hidden",
              height: 18,
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              key={tickerIdx}
              className="ticker-item"
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              <span style={{ fontSize: "0.9rem" }}>
                {TICKER_ITEMS[tickerIdx].icon}
              </span>
              <span
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                  color: D ? "#e8a87c" : "#7c3915",
                }}
              >
                {TICKER_ITEMS[tickerIdx].text}
              </span>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              padding: "3px 10px",
              borderRadius: 20,
              border: `1px solid ${D ? "#2d1800" : "#fddcca"}`,
              background: D ? "#2a1200" : "#fff",
              cursor: "pointer",
              color: ink2,
              fontSize: "0.62rem",
              fontWeight: 500,
            }}
          >
            {D ? <Icon.Sun /> : <Icon.Moon />}
            <span className="hide-600">{D ? "Light" : "Dark"}</span>
          </button>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 900,
          background: scrolled
            ? D
              ? "rgba(15,15,15,0.97)"
              : "rgba(255,255,255,0.97)"
            : bg,
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: `1px solid ${border}`,
          boxShadow: scrolled ? shadow : "none",
          transition: "all 0.3s ease",
        }}
      >
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 20px" }}>
          {/* Row 1 */}
          <div
            style={{
              height: 64,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* Logo */}
            <a
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
                flexShrink: 0,
                marginRight: 4,
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  background: `linear-gradient(135deg, ${accent}, #c1440e)`,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: `0 4px 12px ${accent}40`,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Fraunces',serif",
                    fontSize: "1.2rem",
                    color: "#fff",
                    fontStyle: "italic",
                    lineHeight: 1,
                  }}
                >
                  S
                </span>
              </div>
              <div className="hide-600">
                <div
                  style={{
                    fontFamily: "'Fraunces',serif",
                    fontSize: "1.1rem",
                    color: ink,
                    letterSpacing: "0.02em",
                    lineHeight: 1,
                  }}
                >
                  StyleSphere
                </div>
                <div
                  style={{
                    fontSize: "0.46rem",
                    fontWeight: 500,
                    letterSpacing: "0.28em",
                    textTransform: "uppercase",
                    color: ink3,
                    lineHeight: 1,
                    marginTop: 2,
                  }}
                >
                  AI Fashion
                </div>
              </div>
            </a>

            {/* Location Picker */}
            <div className="hide-860" style={{ position: "relative" }}>
              <button
                onClick={() => setLocationOpen(!locationOpen)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "5px 10px",
                  borderRadius: 6,
                  border: `1px solid ${border}`,
                  background: bg2,
                  cursor: "pointer",
                  color: ink2,
                  fontSize: "0.68rem",
                  fontFamily: "inherit",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = accent)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = border)
                }
              >
                <Icon.MapPin />
                <div style={{ textAlign: "left" }}>
                  <div
                    style={{ fontSize: "0.52rem", color: ink3, lineHeight: 1 }}
                  >
                    Deliver to
                  </div>
                  <div
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      color: ink,
                      lineHeight: 1.3,
                    }}
                  >
                    {selectedLocation}
                  </div>
                </div>
                <Icon.ChevronDown />
              </button>
              {locationOpen && (
                <div
                  className="dd-enter"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    left: 0,
                    background: bg,
                    border: `1px solid ${border}`,
                    borderRadius: 10,
                    padding: 6,
                    minWidth: 150,
                    boxShadow: shadow,
                    zIndex: 200,
                  }}
                >
                  {LOCATION_OPTIONS.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => {
                        setSelectedLocation(loc);
                        setLocationOpen(false);
                      }}
                      style={{
                        display: "block",
                        width: "100%",
                        padding: "8px 12px",
                        textAlign: "left",
                        background:
                          loc === selectedLocation ? accentBg : "transparent",
                        border: "none",
                        borderRadius: 6,
                        cursor: "pointer",
                        fontSize: "0.72rem",
                        color: loc === selectedLocation ? accent : ink2,
                        fontWeight: loc === selectedLocation ? 600 : 400,
                        fontFamily: "inherit",
                        transition: "all 0.15s",
                      }}
                      onMouseEnter={(e) => {
                        if (loc !== selectedLocation)
                          e.currentTarget.style.background = bg3;
                      }}
                      onMouseLeave={(e) => {
                        if (loc !== selectedLocation)
                          e.currentTarget.style.background = "transparent";
                      }}
                    >
                      {loc === selectedLocation ? "📍 " : ""}
                      {loc}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Bar */}
            <div style={{ flex: 1, maxWidth: 620 }} className="hide-860">
              <div
                className="search-bar"
                style={{
                  display: "flex",
                  alignItems: "center",
                  borderRadius: 10,
                  background: bg,
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "relative" }}>
                  <select
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    style={{
                      padding: "0 28px 0 10px",
                      height: 42,
                      border: "none",
                      borderRight: `1px solid ${border}`,
                      background: bg2,
                      color: ink2,
                      fontSize: "0.68rem",
                      fontWeight: 500,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      outline: "none",
                      appearance: "none",
                      WebkitAppearance: "none",
                      borderRadius: 0,
                      minWidth: 80,
                    }}
                  >
                    <option>All</option>
                    {NAV_CATEGORIES.map((c) => (
                      <option key={c.label}>{c.label}</option>
                    ))}
                  </select>
                  <div
                    style={{
                      position: "absolute",
                      right: 8,
                      top: "50%",
                      transform: "translateY(-50%)",
                      pointerEvents: "none",
                      color: ink3,
                    }}
                  >
                    <Icon.ChevronDown />
                  </div>
                </div>
                <div style={{ flex: 1, position: "relative" }}>
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() =>
                      setTimeout(() => setSearchFocused(false), 150)
                    }
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Search outfits, brands, styles..."
                    className="search-input"
                    style={{
                      width: "100%",
                      height: 42,
                      border: "none",
                      padding: "0 12px",
                      fontSize: "0.8rem",
                      color: ink,
                      background: "transparent",
                      fontFamily: "inherit",
                    }}
                  />
                  {searchFocused && (
                    <div
                      className="dd-enter"
                      style={{
                        position: "absolute",
                        top: "calc(100% + 10px)",
                        left: 0,
                        right: 0,
                        background: bg,
                        border: `1px solid ${border}`,
                        borderRadius: 10,
                        overflow: "hidden",
                        boxShadow: shadow,
                        zIndex: 300,
                      }}
                    >
                      <div
                        style={{
                          padding: "10px 14px 6px",
                          fontSize: "0.6rem",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: ink3,
                        }}
                      >
                        {searchQuery ? "Results" : "Trending Searches"}
                      </div>
                      {SEARCH_SUGGESTIONS.filter(
                        (s) =>
                          !searchQuery ||
                          s.toLowerCase().includes(searchQuery.toLowerCase()),
                      )
                        .slice(0, 6)
                        .map((s) => (
                          <button
                            key={s}
                            onMouseDown={() => {
                              setSearchQuery(s);
                              handleSearch();
                            }}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                              width: "100%",
                              padding: "9px 14px",
                              border: "none",
                              background: "transparent",
                              cursor: "pointer",
                              textAlign: "left",
                              transition: "background 0.15s",
                              fontFamily: "inherit",
                            }}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.background = bg2)
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background = "transparent")
                            }
                          >
                            <span style={{ color: ink3 }}>
                              <Icon.TrendingUp />
                            </span>
                            <span style={{ fontSize: "0.78rem", color: ink }}>
                              {s}
                            </span>
                          </button>
                        ))}
                      {searchQuery && (
                        <div
                          style={{
                            padding: "8px 14px 10px",
                            borderTop: `1px solid ${border}`,
                          }}
                        >
                          <button
                            onMouseDown={handleSearch}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              background: accentBg,
                              border: `1px solid ${accent}30`,
                              borderRadius: 6,
                              padding: "7px 12px",
                              cursor: "pointer",
                              color: accent,
                              fontSize: "0.72rem",
                              fontWeight: 600,
                              fontFamily: "inherit",
                            }}
                          >
                            <Icon.Search /> Search for "{searchQuery}"
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <button
                  onClick={handleSearch}
                  style={{
                    width: 46,
                    height: 42,
                    background: accent,
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    borderRadius: "0 8px 8px 0",
                    transition: "background 0.2s",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = accentHover)
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = accent)
                  }
                >
                  <Icon.Search />
                </button>
              </div>
            </div>

            {/* Right Actions */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                marginLeft: "auto",
              }}
            >
              {/* Mobile search toggle */}
              <button
                className="ss-btn show-860"
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                style={{
                  display: "none",
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  background: bg2,
                  border: `1px solid ${border}`,
                  color: ink2,
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.2s",
                }}
              >
                <Icon.Search />
              </button>

              {/* Notification Bell */}
              <NotificationBell />

              {/* Wishlist */}
              <button
                className="hide-600 ss-btn"
                onClick={() => navigate("/wishlist")}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  background: "transparent",
                  border: "1px solid transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: ink2,
                  position: "relative",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = bg3;
                  e.currentTarget.style.borderColor = border;
                  e.currentTarget.style.color = "#dc2626";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "transparent";
                  e.currentTarget.style.color = ink2;
                }}
              >
                <Icon.Heart filled={wishlistCount > 0} />
                {wishlistCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: "#dc2626",
                      color: "#fff",
                      fontSize: "0.5rem",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: `2px solid ${bg}`,
                    }}
                  >
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart */}
              <div style={{ position: "relative" }} ref={cartRef}>
                <button
                  onClick={() => {
                    setCartOpen(!cartOpen);
                    setUserOpen(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "0 12px",
                    height: 38,
                    borderRadius: 8,
                    background: cartOpen ? bg3 : accent,
                    border: `1px solid ${cartOpen ? border2 : "transparent"}`,
                    cursor: "pointer",
                    color: cartOpen ? ink2 : "#fff",
                    transition: "all 0.2s",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => {
                    if (!cartOpen)
                      e.currentTarget.style.background = accentHover;
                  }}
                  onMouseLeave={(e) => {
                    if (!cartOpen) e.currentTarget.style.background = accent;
                  }}
                >
                  <div style={{ position: "relative" }}>
                    <Icon.Cart />
                    {cartCount > 0 && (
                      <span
                        className={isPulsing ? "badge-pulse" : ""}
                        style={{
                          position: "absolute",
                          top: -6,
                          right: -6,
                          width: 16,
                          height: 16,
                          borderRadius: "50%",
                          background: cartOpen ? accent : "#fff",
                          color: cartOpen ? "#fff" : accent,
                          fontSize: "0.5rem",
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {cartCount}
                      </span>
                    )}
                  </div>
                  <span
                    className="hide-1100"
                    style={{ fontSize: "0.72rem", fontWeight: 600 }}
                  >
                    Cart
                  </span>
                </button>

                {/* Mini Cart Dropdown (unchanged) */}
                {cartOpen && (
                  <div
                    className="dd-enter"
                    style={{
                      position: "absolute",
                      top: "calc(100% + 10px)",
                      right: 0,
                      width: 360,
                      background: bg,
                      border: `1px solid ${border}`,
                      borderRadius: 14,
                      boxShadow: shadow,
                      zIndex: 300,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        padding: "14px 16px 10px",
                        borderBottom: `1px solid ${border}`,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: "0.82rem",
                          color: ink,
                        }}
                      >
                        My Cart ({cartCount} items)
                      </span>
                      <span
                        style={{
                          fontSize: "0.7rem",
                          color: green,
                          fontWeight: 600,
                        }}
                      >
                        Save ₹{savings.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div
                      style={{
                        maxHeight: 280,
                        overflowY: "auto",
                        padding: "8px 12px",
                      }}
                    >
                      {cartItems.length === 0 ? (
                        <div
                          style={{ padding: "32px 16px", textAlign: "center" }}
                        >
                          <div style={{ fontSize: "2rem", marginBottom: 8 }}>
                            🛒
                          </div>
                          <div style={{ fontSize: "0.78rem", color: ink2 }}>
                            Your cart is empty
                          </div>
                        </div>
                      ) : (
                        cartItems.map((item) => (
                          <div
                            key={`${item.id}-${item.variant?.size}-${item.variant?.color}`}
                            className="cart-item"
                            style={{
                              display: "flex",
                              gap: 10,
                              padding: "8px 4px",
                              borderBottom: `1px solid ${border}`,
                            }}
                          >
                            <img
                              src={
                                item.image ||
                                item.img ||
                                "/placeholder-product.jpg"
                              }
                              alt={item.title || item.name}
                              style={{
                                width: 56,
                                height: 56,
                                borderRadius: 8,
                                objectFit: "cover",
                                flexShrink: 0,
                                background: bg3,
                              }}
                            />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div
                                style={{
                                  fontSize: "0.73rem",
                                  fontWeight: 600,
                                  color: ink,
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                }}
                              >
                                {item.title || item.name}
                              </div>
                              <div
                                style={{
                                  fontSize: "0.62rem",
                                  color: ink3,
                                  marginTop: 1,
                                }}
                              >
                                {item.brand || "StyleSphere"}
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 6,
                                  marginTop: 4,
                                }}
                              >
                                <span
                                  style={{
                                    fontSize: "0.8rem",
                                    fontWeight: 700,
                                    color: ink,
                                  }}
                                >
                                  ₹{(item.price || 0).toLocaleString("en-IN")}
                                </span>
                                {item.originalPrice && (
                                  <>
                                    <span
                                      style={{
                                        fontSize: "0.65rem",
                                        color: ink3,
                                        textDecoration: "line-through",
                                      }}
                                    >
                                      ₹
                                      {item.originalPrice.toLocaleString(
                                        "en-IN",
                                      )}
                                    </span>
                                    <span
                                      style={{
                                        fontSize: "0.6rem",
                                        color: green,
                                        fontWeight: 600,
                                      }}
                                    >
                                      {Math.round(
                                        (1 - item.price / item.originalPrice) *
                                          100,
                                      )}
                                      % off
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-end",
                                gap: 6,
                              }}
                            >
                              <button
                                onClick={() =>
                                  removeFromCart?.(item.id, item.variant || {})
                                }
                                style={{
                                  color: ink3,
                                  background: "none",
                                  border: "none",
                                  cursor: "pointer",
                                  padding: 2,
                                  borderRadius: 4,
                                  transition: "color 0.2s",
                                }}
                                onMouseEnter={(e) =>
                                  (e.currentTarget.style.color = "#dc2626")
                                }
                                onMouseLeave={(e) =>
                                  (e.currentTarget.style.color = ink3)
                                }
                              >
                                <Icon.X />
                              </button>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                  border: `1px solid ${border}`,
                                  borderRadius: 6,
                                  overflow: "hidden",
                                }}
                              >
                                <button
                                  onClick={() =>
                                    updateQty(item.id, item.variant || {}, -1)
                                  }
                                  style={{
                                    width: 22,
                                    height: 22,
                                    background: bg2,
                                    border: "none",
                                    cursor: "pointer",
                                    fontSize: "0.85rem",
                                    color: ink,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontWeight: 700,
                                    transition: "background 0.15s",
                                  }}
                                  onMouseEnter={(e) =>
                                    (e.currentTarget.style.background = bg3)
                                  }
                                  onMouseLeave={(e) =>
                                    (e.currentTarget.style.background = bg2)
                                  }
                                >
                                  −
                                </button>
                                <span
                                  style={{
                                    width: 24,
                                    textAlign: "center",
                                    fontSize: "0.72rem",
                                    fontWeight: 600,
                                    color: ink,
                                  }}
                                >
                                  {item.quantity || item.qty}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQty(item.id, item.variant || {}, 1)
                                  }
                                  style={{
                                    width: 22,
                                    height: 22,
                                    background: bg2,
                                    border: "none",
                                    cursor: "pointer",
                                    fontSize: "0.85rem",
                                    color: ink,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontWeight: 700,
                                    transition: "background 0.15s",
                                  }}
                                  onMouseEnter={(e) =>
                                    (e.currentTarget.style.background = bg3)
                                  }
                                  onMouseLeave={(e) =>
                                    (e.currentTarget.style.background = bg2)
                                  }
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    {cartItems.length > 0 && (
                      <div
                        style={{
                          padding: "12px 16px",
                          borderTop: `1px solid ${border}`,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: 4,
                          }}
                        >
                          <span style={{ fontSize: "0.72rem", color: ink2 }}>
                            Subtotal ({cartCount} items)
                          </span>
                          <span
                            style={{
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              color: ink,
                            }}
                          >
                            ₹{cartTotal.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginBottom: 12,
                          }}
                        >
                          <span style={{ fontSize: "0.68rem", color: green }}>
                            Total Savings
                          </span>
                          <span
                            style={{
                              fontSize: "0.68rem",
                              fontWeight: 600,
                              color: green,
                            }}
                          >
                            −₹{savings.toLocaleString("en-IN")}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setCartOpen(false);
                            openCart();
                          }}
                          style={{
                            display: "block",
                            width: "100%",
                            padding: "11px",
                            background: accent,
                            color: "#fff",
                            textAlign: "center",
                            textDecoration: "none",
                            borderRadius: 8,
                            fontSize: "0.76rem",
                            fontWeight: 700,
                            letterSpacing: "0.03em",
                            transition: "background 0.2s",
                            fontFamily: "inherit",
                            border: "none",
                            cursor: "pointer",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = accentHover)
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = accent)
                          }
                        >
                          View Full Cart →
                        </button>
                        <button
                          onClick={() => {
                            setCartOpen(false);
                            openCart();
                          }}
                          style={{
                            display: "block",
                            width: "100%",
                            marginTop: 8,
                            padding: "11px",
                            background: green,
                            color: "#fff",
                            textAlign: "center",
                            textDecoration: "none",
                            borderRadius: 8,
                            fontSize: "0.76rem",
                            fontWeight: 700,
                            letterSpacing: "0.03em",
                            transition: "background 0.2s",
                            fontFamily: "inherit",
                            border: "none",
                            cursor: "pointer",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "#15803d")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = green)
                          }
                        >
                          Proceed to Checkout →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* User */}
              <div style={{ position: "relative" }} ref={userRef}>
                <button
                  onClick={() => {
                    setUserOpen(!userOpen);
                    setCartOpen(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "0 10px",
                    height: 38,
                    borderRadius: 8,
                    background: userOpen ? bg3 : "transparent",
                    border: `1px solid ${userOpen ? border2 : "transparent"}`,
                    cursor: "pointer",
                    color: userOpen ? ink : ink2,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = bg3;
                    e.currentTarget.style.borderColor = border;
                  }}
                  onMouseLeave={(e) => {
                    if (!userOpen) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.borderColor = "transparent";
                    }
                  }}
                >
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      background: isLoggedIn ? accent : bg3,
                      border: `2px solid ${isLoggedIn ? accent : border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: isLoggedIn ? "#fff" : ink3,
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    {isLoggedIn ? (
                      <span style={{ fontSize: "0.7rem", fontWeight: 700 }}>
                        AS
                      </span>
                    ) : (
                      <Icon.User />
                    )}
                  </div>
                  <div className="hide-1100" style={{ textAlign: "left" }}>
                    <div
                      style={{
                        fontSize: "0.52rem",
                        color: ink3,
                        lineHeight: 1,
                      }}
                    >
                      {isLoggedIn ? "Welcome back" : "Hello, sign in"}
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        color: ink,
                        lineHeight: 1.3,
                      }}
                    >
                      {isLoggedIn ? "My Account" : "Account"}
                    </div>
                  </div>
                  <span className="hide-1100">
                    <Icon.ChevronDown />
                  </span>
                </button>
                {userOpen && (
                  <div
                    className="dd-enter"
                    style={{
                      position: "absolute",
                      top: "calc(100% + 10px)",
                      right: 0,
                      width: 240,
                      background: bg,
                      border: `1px solid ${border}`,
                      borderRadius: 12,
                      boxShadow: shadow,
                      zIndex: 300,
                      overflow: "hidden",
                    }}
                  >
                    {!isLoggedIn ? (
                      <div style={{ padding: 16 }}>
                        <p
                          style={{
                            fontSize: "0.72rem",
                            color: ink2,
                            marginBottom: 12,
                            lineHeight: 1.5,
                          }}
                        >
                          Sign in for the best experience — orders, wishlist, AI
                          features & more.
                        </p>
                        <button
                          onClick={() => navigate("/login")}
                          style={{
                            width: "100%",
                            padding: "10px",
                            background: accent,
                            color: "#fff",
                            border: "none",
                            borderRadius: 8,
                            cursor: "pointer",
                            fontSize: "0.74rem",
                            fontWeight: 700,
                            fontFamily: "inherit",
                            marginBottom: 8,
                            transition: "background 0.2s",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = accentHover)
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = accent)
                          }
                        >
                          Sign In
                        </button>
                        <button
                          onClick={() => navigate("/signup")}
                          style={{
                            width: "100%",
                            padding: "9px",
                            background: "transparent",
                            color: ink2,
                            border: `1px solid ${border}`,
                            borderRadius: 8,
                            cursor: "pointer",
                            fontSize: "0.72rem",
                            fontFamily: "inherit",
                            transition: "all 0.2s",
                          }}
                        >
                          Create Account
                        </button>
                        <div
                          style={{
                            borderTop: `1px solid ${border}`,
                            marginTop: 12,
                            paddingTop: 12,
                          }}
                        >
                          {[
                            {
                              icon: "📦",
                              label: "Track Order",
                              path: "/order/tracking",
                            },
                            {
                              icon: "💬",
                              label: "Customer Support",
                              path: "/support",
                            },
                          ].map(({ icon, label, path }) => (
                            <button
                              key={label}
                              onClick={() => navigate(path)}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                width: "100%",
                                padding: "8px 4px",
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "0.72rem",
                                color: ink2,
                                fontFamily: "inherit",
                                borderRadius: 6,
                                transition: "all 0.15s",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = bg2;
                                e.currentTarget.style.color = ink;
                                e.currentTarget.style.paddingLeft = "8px";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = "none";
                                e.currentTarget.style.color = ink2;
                                e.currentTarget.style.paddingLeft = "4px";
                              }}
                            >
                              <span>{icon}</span>
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div
                          style={{
                            padding: "14px 16px",
                            background: `linear-gradient(135deg, ${D ? "#1a0a00" : "#fff4ec"}, ${bg})`,
                            borderBottom: `1px solid ${border}`,
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                            }}
                          >
                            <div
                              style={{
                                width: 38,
                                height: 38,
                                borderRadius: "50%",
                                background: accent,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontWeight: 700,
                                fontSize: "0.82rem",
                              }}
                            >
                              AS
                            </div>
                            <div>
                              <div
                                style={{
                                  fontSize: "0.78rem",
                                  fontWeight: 700,
                                  color: ink,
                                }}
                              >
                                Arjun Singh
                              </div>
                              <div style={{ fontSize: "0.62rem", color: ink3 }}>
                                arjun@email.com
                              </div>
                            </div>
                          </div>
                        </div>
                        {[
                          {
                            icon: "📦",
                            label: "My Orders",
                            path: "/account/orders",
                          },
                          { icon: "❤️", label: "Wishlist", path: "/wishlist" },
                          {
                            icon: "👤",
                            label: "Profile",
                            path: "/account/profile",
                          },
                          {
                            icon: "🤖",
                            label: "AI Outfit Generator",
                            path: "/ai/outfit-builder",
                          },
                          {
                            icon: "💳",
                            label: "Payment Methods",
                            path: "/account/payment-methods",
                          },
                          {
                            icon: "📍",
                            label: "Addresses",
                            path: "/account/addresses",
                          },
                        ].map(({ icon, label, path }) => (
                          <button
                            key={label}
                            onClick={() => navigate(path)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                              width: "100%",
                              padding: "10px 16px",
                              background: "none",
                              border: "none",
                              borderBottom: `1px solid ${border}`,
                              cursor: "pointer",
                              fontSize: "0.74rem",
                              color: ink2,
                              fontFamily: "inherit",
                              transition: "all 0.15s",
                              textAlign: "left",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = bg2;
                              e.currentTarget.style.color = ink;
                              e.currentTarget.style.paddingLeft = "22px";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "none";
                              e.currentTarget.style.color = ink2;
                              e.currentTarget.style.paddingLeft = "16px";
                            }}
                          >
                            <span>{icon}</span>
                            {label}
                          </button>
                        ))}
                        <button
                          onClick={() => {
                            setIsLoggedIn(false);
                            navigate("/");
                          }}
                          style={{
                            display: "block",
                            width: "100%",
                            padding: "10px 16px",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "0.72rem",
                            color: "#dc2626",
                            fontFamily: "inherit",
                            textAlign: "left",
                            transition: "background 0.15s",
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "#fee2e2")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "none")
                          }
                        >
                          🚪 Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Burger */}
              <button
                className="show-860 ss-btn"
                onClick={() => setDrawerOpen(!drawerOpen)}
                style={{
                  display: "none",
                  width: 38,
                  height: 38,
                  borderRadius: 8,
                  background: bg2,
                  border: `1px solid ${border}`,
                  color: ink,
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <Icon.Menu />
              </button>
            </div>
          </div>

          {/* Row 2 - Category Nav */}
          <div
            className="hide-860"
            style={{
              borderTop: `1px solid ${border}`,
              display: "flex",
              alignItems: "center",
              height: 42,
              gap: 0,
              overflowX: "auto",
            }}
          >
            {NAV_CATEGORIES.map((cat) => (
              <div
                key={cat.label}
                style={{ position: "relative" }}
                onMouseEnter={() => setActiveHoverCat(cat.label)}
                onMouseLeave={() => setActiveHoverCat(null)}
              >
                <button
                  className="nav-cat-btn ss-btn"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "0 14px",
                    height: 42,
                    fontSize: "0.72rem",
                    fontWeight: activeHoverCat === cat.label ? 700 : 500,
                    color: activeHoverCat === cat.label ? accent : ink2,
                    letterSpacing: "0.02em",
                    whiteSpace: "nowrap",
                    borderRadius: 0,
                    transition: "all 0.2s",
                    cursor: "pointer",
                  }}
                >
                  <span style={{ fontSize: "0.85rem" }}>{cat.icon}</span>
                  {cat.label}
                  {cat.badge && (
                    <span
                      style={{
                        padding: "1px 6px",
                        background: accent,
                        color: "#fff",
                        borderRadius: 20,
                        fontSize: "0.52rem",
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {cat.badge}
                    </span>
                  )}
                  <span
                    style={{
                      opacity: 0.6,
                      transition: "transform 0.2s",
                      transform:
                        activeHoverCat === cat.label
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                    }}
                  >
                    <Icon.ChevronDown />
                  </span>
                </button>
                {activeHoverCat === cat.label && (
                  <div
                    className="dd-enter"
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      minWidth: 240,
                      background: bg,
                      border: `1px solid ${border}`,
                      borderRadius: "0 10px 10px 10px",
                      boxShadow: shadow,
                      zIndex: 200,
                      padding: "8px 0",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        padding: "10px 16px 6px",
                        fontSize: "0.6rem",
                        fontWeight: 700,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: accent,
                        borderBottom: `1px solid ${border}`,
                        marginBottom: 4,
                      }}
                    >
                      {cat.icon} {cat.label}
                    </div>
                    {cat.sub.map((sub) => (
                      <a
                        key={sub}
                        href={`/shop?category=${encodeURIComponent(cat.label)}&subcategory=${encodeURIComponent(sub)}`}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "9px 16px",
                          textDecoration: "none",
                          color: ink2,
                          fontSize: "0.76rem",
                          transition: "all 0.15s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = accentBg;
                          e.currentTarget.style.color = accent;
                          e.currentTarget.style.paddingLeft = "22px";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = ink2;
                          e.currentTarget.style.paddingLeft = "16px";
                        }}
                      >
                        {sub}
                        <span style={{ opacity: 0.4 }}>
                          <Icon.ChevronRight />
                        </span>
                      </a>
                    ))}
                    <div
                      style={{
                        padding: "8px 16px",
                        borderTop: `1px solid ${border}`,
                        marginTop: 4,
                      }}
                    >
                      <a
                        href={`/shop?category=${encodeURIComponent(cat.label)}`}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          color: accent,
                          textDecoration: "none",
                          fontSize: "0.68rem",
                          fontWeight: 600,
                          transition: "gap 0.2s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.gap = "10px")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.gap = "6px")
                        }
                      >
                        View all {cat.label} <Icon.ChevronRight />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div style={{ flex: 1 }} />
            {[
              { label: "🔥 Sale", href: "/shop?sale=true", color: "#dc2626" },
              {
                label: "⚡ New Arrivals",
                href: "/shop?new=true",
                color: "#1d4ed8",
              },
              {
                label: "🤖 AI Try-On",
                href: "/ai/virtual-tryon",
                color: accent,
              },
            ].map(({ label, href, color }) => (
              <a
                key={label}
                href={href}
                style={{
                  padding: "0 12px",
                  height: 42,
                  display: "flex",
                  alignItems: "center",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  letterSpacing: "0.02em",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Search Bar */}
      {mobileSearchOpen && (
        <div
          className="mobile-search-open"
          style={{
            position: "sticky",
            top: 64,
            zIndex: 800,
            background: bg,
            borderBottom: `1px solid ${border}`,
            padding: "10px 16px",
            display: "block",
          }}
        >
          <div
            className="search-bar"
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 10,
              background: bg,
              overflow: "hidden",
              border: `2px solid ${border2}`,
            }}
          >
            <div
              style={{
                padding: "0 12px",
                color: ink3,
                display: "flex",
                alignItems: "center",
              }}
            >
              <Icon.Search />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search outfits, brands..."
              className="search-input"
              style={{
                flex: 1,
                height: 42,
                border: "none",
                fontSize: "0.82rem",
                color: ink,
                background: "transparent",
                fontFamily: "inherit",
              }}
              autoFocus
            />
            <button
              onClick={() => setMobileSearchOpen(false)}
              style={{
                padding: "0 12px",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: ink3,
              }}
            >
              <Icon.X />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Overlay */}
      <div
        onClick={() => setDrawerOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 1000,
          opacity: drawerOpen ? 1 : 0,
          pointerEvents: drawerOpen ? "all" : "none",
          transition: "opacity 0.3s",
        }}
      />

      {/* Mobile Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: drawerOpen ? 0 : "-100%",
          width: "min(320px, 88vw)",
          height: "100dvh",
          background: bg,
          borderRight: `1px solid ${border}`,
          zIndex: 1100,
          transition: "left 0.4s cubic-bezier(0.16,1,0.3,1)",
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            padding: "18px 20px",
            borderBottom: `1px solid ${border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: `linear-gradient(135deg, ${D ? "#1a0a00" : "#fff4ec"}, ${bg})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 30,
                height: 30,
                background: `linear-gradient(135deg, ${accent}, #c1440e)`,
                borderRadius: 7,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "'Fraunces',serif",
                  fontSize: "1rem",
                  color: "#fff",
                  fontStyle: "italic",
                }}
              >
                S
              </span>
            </div>
            <span
              style={{
                fontFamily: "'Fraunces',serif",
                fontSize: "1rem",
                color: ink,
              }}
            >
              StyleSphere
            </span>
          </div>
          <button
            onClick={() => setDrawerOpen(false)}
            style={{
              width: 34,
              height: 34,
              borderRadius: 7,
              background: bg3,
              border: `1px solid ${border}`,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: ink2,
            }}
          >
            <Icon.X />
          </button>
        </div>
        <div
          style={{
            padding: "10px 20px",
            background: accentBg,
            borderBottom: `1px solid ${border}`,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ fontSize: "0.8rem" }}>🏷️</span>
          <span style={{ fontSize: "0.68rem", color: accent, fontWeight: 600 }}>
            Use STYLE30 for 30% extra off
          </span>
        </div>
        <div style={{ padding: "8px 0", borderBottom: `1px solid ${border}` }}>
          <div
            style={{
              padding: "8px 20px",
              fontSize: "0.58rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: ink3,
            }}
          >
            Categories
          </div>
          {NAV_CATEGORIES.map((cat) => (
            <a
              key={cat.label}
              href={`/shop?category=${encodeURIComponent(cat.label)}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "11px 20px",
                textDecoration: "none",
                color: ink,
                fontSize: "0.8rem",
                borderBottom: `1px solid ${border}`,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = bg2;
                e.currentTarget.style.paddingLeft = "28px";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.paddingLeft = "20px";
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: "1rem" }}>{cat.icon}</span>
                <span style={{ fontWeight: 500 }}>{cat.label}</span>
                {cat.badge && (
                  <span
                    style={{
                      padding: "1px 6px",
                      background: accent,
                      color: "#fff",
                      borderRadius: 10,
                      fontSize: "0.52rem",
                      fontWeight: 700,
                    }}
                  >
                    {cat.badge}
                  </span>
                )}
              </span>
              <Icon.ChevronRight />
            </a>
          ))}
        </div>
        <div
          style={{
            padding: "12px 20px",
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            borderBottom: `1px solid ${border}`,
          }}
        >
          {[
            { label: "🔥 Sale", href: "/shop?sale=true" },
            { label: "⚡ New In", href: "/shop?new=true" },
            { label: "📦 Track Order", href: "/order/tracking" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              style={{
                padding: "6px 12px",
                background: bg2,
                border: `1px solid ${border}`,
                borderRadius: 20,
                fontSize: "0.68rem",
                color: ink2,
                textDecoration: "none",
                fontWeight: 500,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = accent;
                e.currentTarget.style.color = accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = border;
                e.currentTarget.style.color = ink2;
              }}
            >
              {label}
            </a>
          ))}
        </div>
        <div
          style={{
            padding: "16px 20px 32px",
            marginTop: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <button
            onClick={() => navigate(isLoggedIn ? "/account" : "/login")}
            style={{
              width: "100%",
              padding: 11,
              background: accent,
              color: "#fff",
              border: "none",
              borderRadius: 9,
              cursor: "pointer",
              fontSize: "0.76rem",
              fontWeight: 700,
              fontFamily: "inherit",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = accentHover)
            }
            onMouseLeave={(e) => (e.currentTarget.style.background = accent)}
          >
            {isLoggedIn ? "My Account" : "Sign In / Register"}
          </button>
          <button
            onClick={toggleTheme}
            style={{
              width: "100%",
              padding: 10,
              background: bg2,
              color: ink2,
              border: `1px solid ${border}`,
              borderRadius: 9,
              cursor: "pointer",
              fontSize: "0.72rem",
              fontFamily: "inherit",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              transition: "all 0.2s",
            }}
          >
            {isDark ? (
              <>
                <Icon.Sun /> Switch to Light Mode
              </>
            ) : (
              <>
                <Icon.Moon /> Switch to Dark Mode
              </>
            )}
          </button>
        </div>
      </div>
      <div style={{ height: scrolled ? 106 : 106 }} />
    </>
  );
}
