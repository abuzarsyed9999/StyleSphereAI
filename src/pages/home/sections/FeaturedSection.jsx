// // src/pages/home/sections/FeaturedSection.jsx
// import { useState, useEffect, useRef, useCallback, memo, useMemo } from "react";
// import { useTheme } from "../../../context/ThemeContext";

// // ===== SAMPLE PRODUCT DATA =====
// const FEATURED_PRODUCTS = [
//   {
//     id: 1,
//     name: "Oversized Wool Blazer",
//     brand: "ATELIER",
//     price: 289,
//     originalPrice: 399,
//     image:
//       "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
//     imageHover:
//       "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
//     badge: "New",
//     badgeVariant: "new",
//     sizes: ["XS", "S", "M", "L", "XL"],
//     colors: ["#1a1a1a", "#8b7355", "#d4c5b0"],
//     rating: 4.8,
//     reviewCount: 127,
//   },
//   {
//     id: 2,
//     name: "Silk Slip Dress",
//     brand: "LUNA",
//     price: 195,
//     originalPrice: null,
//     image:
//       "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=600&q=80",
//     imageHover:
//       "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=600&q=80",
//     badge: "AI Pick",
//     badgeVariant: "ai",
//     sizes: ["XS", "S", "M", "L"],
//     colors: ["#000000", "#f5e6d3", "#c4a882"],
//     rating: 4.9,
//     reviewCount: 89,
//   },
//   {
//     id: 3,
//     name: "High-Rise Wide Leg Jeans",
//     brand: "DENIM CO",
//     price: 145,
//     originalPrice: 189,
//     image:
//       "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
//     imageHover:
//       "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80",
//     badge: "Sale",
//     badgeVariant: "sale",
//     sizes: ["24", "25", "26", "27", "28", "29", "30"],
//     colors: ["#4a5568", "#2d3748", "#1a202c"],
//     rating: 4.6,
//     reviewCount: 234,
//   },
//   {
//     id: 4,
//     name: "Cashmere Turtleneck",
//     brand: "SOFTWEAR",
//     price: 225,
//     originalPrice: null,
//     image:
//       "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?auto=format&fit=crop&w=600&q=80",
//     imageHover:
//       "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
//     badge: "Trending",
//     badgeVariant: "trending",
//     sizes: ["XS", "S", "M", "L", "XL"],
//     colors: ["#f5f5f5", "#d4c5b0", "#8b7355"],
//     rating: 4.7,
//     reviewCount: 156,
//   },
//   {
//     id: 5,
//     name: "Leather Ankle Boots",
//     brand: "SOLE",
//     price: 320,
//     originalPrice: 425,
//     image:
//       "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
//     imageHover:
//       "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
//     badge: "Sale",
//     badgeVariant: "sale",
//     sizes: ["6", "7", "8", "9", "10"],
//     colors: ["#000000", "#8b4513"],
//     rating: 4.8,
//     reviewCount: 98,
//   },
//   {
//     id: 6,
//     name: "Structured Shoulder Bag",
//     brand: "CARRY",
//     price: 445,
//     originalPrice: null,
//     image:
//       "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
//     imageHover:
//       "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80",
//     badge: "AI Pick",
//     badgeVariant: "ai",
//     sizes: ["One Size"],
//     colors: ["#1a1a1a", "#c4a882", "#8b0000"],
//     rating: 4.9,
//     reviewCount: 67,
//   },
//   {
//     id: 7,
//     name: "Linen Button-Up Shirt",
//     brand: "BREEZE",
//     price: 125,
//     originalPrice: null,
//     image:
//       "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
//     imageHover:
//       "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80",
//     badge: "New",
//     badgeVariant: "new",
//     sizes: ["XS", "S", "M", "L", "XL"],
//     colors: ["#ffffff", "#f5e6d3", "#a8d8ea"],
//     rating: 4.5,
//     reviewCount: 112,
//   },
//   {
//     id: 8,
//     name: "Pleated Midi Skirt",
//     brand: "FLOW",
//     price: 165,
//     originalPrice: 215,
//     image:
//       "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80",
//     imageHover:
//       "https://images.unsplash.com/photo-1583846717397-7b3da7a96d52?auto=format&fit=crop&w=600&q=80",
//     badge: "Trending",
//     badgeVariant: "trending",
//     sizes: ["XS", "S", "M", "L"],
//     colors: ["#1a1a1a", "#8b0000", "#2d5016"],
//     rating: 4.7,
//     reviewCount: 143,
//   },
// ];

// const FILTERS = ["All", "New In", "Sale", "AI Picks", "Trending"];

// // ===== SIMPLE ICON COMPONENTS =====
// const IconHeart = ({ filled, size = 16 }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill={filled ? "currentColor" : "none"}
//     stroke="currentColor"
//     strokeWidth="2"
//   >
//     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//   </svg>
// );

// const IconCart = ({ size = 16 }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//   >
//     <circle cx="9" cy="21" r="1" />
//     <circle cx="20" cy="21" r="1" />
//     <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
//   </svg>
// );

// const IconCheck = ({ size = 16 }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2.5"
//   >
//     <polyline points="20 6 9 17 4 12" />
//   </svg>
// );

// const IconArrow = ({ size = 16 }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//   >
//     <line x1="5" y1="12" x2="19" y2="12" />
//     <polyline points="12 5 19 12 12 19" />
//   </svg>
// );

// const IconEye = ({ size = 16 }) => (
//   <svg
//     width={size}
//     height={size}
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//   >
//     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//     <circle cx="12" cy="12" r="3" />
//   </svg>
// );

// const IconStar = ({ filled }) => (
//   <svg
//     width="12"
//     height="12"
//     viewBox="0 0 24 24"
//     fill={filled ? "currentColor" : "none"}
//     stroke="currentColor"
//     strokeWidth="2"
//   >
//     <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
//   </svg>
// );

// // ===== REVEAL COMPONENT =====
// function Reveal({ children, delay = 0 }) {
//   const [isVisible, setIsVisible] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setTimeout(() => setIsVisible(true), delay);
//           observer.unobserve(entry.target);
//         }
//       },
//       { threshold: 0.1 },
//     );

//     if (ref.current) observer.observe(ref.current);
//     return () => observer.disconnect();
//   }, [delay]);

//   return (
//     <div
//       ref={ref}
//       style={{
//         opacity: isVisible ? 1 : 0,
//         transform: isVisible ? "translateY(0)" : "translateY(30px)",
//         transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
//       }}
//     >
//       {children}
//     </div>
//   );
// }

// // ===== SECTION HEAD =====
// function SectionHead({ eyebrow, title, subtitle }) {
//   const { isDark } = useTheme();

//   return (
//     <div>
//       {eyebrow && (
//         <p
//           style={{
//             fontSize: "0.65rem",
//             fontWeight: 600,
//             letterSpacing: "0.25em",
//             textTransform: "uppercase",
//             color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)",
//             fontFamily: "'DM Sans', sans-serif",
//             marginBottom: 12,
//           }}
//         >
//           {eyebrow}
//         </p>
//       )}
//       {title && (
//         <h2
//           style={{
//             fontFamily: "'DM Serif Display', serif",
//             fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
//             fontStyle: "italic",
//             color: isDark ? "#fff" : "#1a1a1a",
//             lineHeight: 1.1,
//             marginBottom: 12,
//           }}
//         >
//           {title}
//         </h2>
//       )}
//       {subtitle && (
//         <p
//           style={{
//             fontSize: "clamp(0.9rem, 1.2vw, 1rem)",
//             color: isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)",
//             fontFamily: "'DM Sans', sans-serif",
//             lineHeight: 1.6,
//             maxWidth: 450,
//           }}
//         >
//           {subtitle}
//         </p>
//       )}
//     </div>
//   );
// }

// // ===== GHOST BUTTON =====
// function BtnGhost({ children, href, style }) {
//   const { isDark } = useTheme();
//   const [hover, setHover] = useState(false);

//   return (
//     <a
//       href={href}
//       onMouseEnter={() => setHover(true)}
//       onMouseLeave={() => setHover(false)}
//       style={{
//         display: "inline-flex",
//         alignItems: "center",
//         gap: 8,
//         padding: "12px 24px",
//         borderRadius: 999,
//         border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)"}`,
//         background: hover
//           ? isDark
//             ? "rgba(255,255,255,0.1)"
//             : "rgba(0,0,0,0.05)"
//           : "transparent",
//         color: isDark ? "#fff" : "#1a1a1a",
//         fontFamily: "'DM Sans', sans-serif",
//         fontSize: "0.8rem",
//         fontWeight: 500,
//         textDecoration: "none",
//         cursor: "pointer",
//         transform: hover ? "translateY(-2px)" : "translateY(0)",
//         transition: "all 0.2s ease",
//         ...style,
//       }}
//     >
//       {children}
//     </a>
//   );
// }

// // ===== BADGE COMPONENT =====
// function Badge({ text, variant }) {
//   const { isDark } = useTheme();

//   const getStyles = () => {
//     switch (variant) {
//       case "sale":
//         return { background: "#ef4444", color: "#fff" };
//       case "ai":
//         return {
//           background: isDark
//             ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
//             : "linear-gradient(135deg, #4f46e5, #7c3aed)",
//           color: "#fff",
//         };
//       case "new":
//         return { background: "#10b981", color: "#fff" };
//       case "trending":
//         return { background: "#f59e0b", color: "#fff" };
//       default:
//         return {
//           background: isDark ? "#fff" : "#1a1a1a",
//           color: isDark ? "#1a1a1a" : "#fff",
//         };
//     }
//   };

//   const styles = getStyles();

//   return (
//     <span
//       style={{
//         display: "inline-flex",
//         alignItems: "center",
//         padding: "4px 10px",
//         borderRadius: 999,
//         background: styles.background,
//         color: styles.color,
//         fontSize: ".52rem",
//         fontWeight: 600,
//         letterSpacing: ".18em",
//         textTransform: "uppercase",
//         fontFamily: "'DM Sans',sans-serif",
//         whiteSpace: "nowrap",
//       }}
//     >
//       {text}
//     </span>
//   );
// }

// // ===== PRODUCT CARD =====
// function ProductCard({ product, wishlisted, onWishlist }) {
//   const { isDark } = useTheme();
//   const [hov, setHov] = useState(false);
//   const [added, setAdded] = useState(false);
//   const [loaded, setLoaded] = useState(false);
//   const [selSize, setSelSize] = useState(null);

//   const pct = product.originalPrice
//     ? Math.round((1 - product.price / product.originalPrice) * 100)
//     : 0;

//   const handleAddToCart = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setAdded(true);
//     setTimeout(() => setAdded(false), 2000);
//   };

//   return (
//     <div
//       onMouseEnter={() => setHov(true)}
//       onMouseLeave={() => {
//         setHov(false);
//         setSelSize(null);
//       }}
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         textDecoration: "none",
//         color: "inherit",
//         cursor: "pointer",
//         background: isDark ? "#1f2937" : "#fff",
//         border: `1px solid ${hov ? (isDark ? "#4b5563" : "#d4d2ce") : isDark ? "#374151" : "#e8e6e2"}`,
//         borderRadius: 14,
//         overflow: "hidden",
//         boxShadow: hov
//           ? isDark
//             ? "0 20px 40px rgba(0,0,0,0.4)"
//             : "0 20px 40px rgba(0,0,0,0.15)"
//           : isDark
//             ? "0 4px 12px rgba(0,0,0,0.2)"
//             : "0 4px 12px rgba(0,0,0,0.05)",
//         transform: hov ? "translateY(-6px)" : "translateY(0)",
//         transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
//       }}
//     >
//       {/* Image Container */}
//       <div
//         style={{
//           position: "relative",
//           aspectRatio: "3/4",
//           overflow: "hidden",
//           background: isDark ? "#374151" : "#f2f0ed",
//         }}
//       >
//         {!loaded && (
//           <div
//             style={{
//               position: "absolute",
//               inset: 0,
//               background: isDark
//                 ? "linear-gradient(90deg, #374151 25%, #4b5563 50%, #374151 75%)"
//                 : "linear-gradient(90deg, #f0eeea 25%, #e8e5e0 50%, #f0eeea 75%)",
//               backgroundSize: "200% 100%",
//             }}
//           />
//         )}

//         <img
//           src={product.image}
//           alt={product.name}
//           onLoad={() => setLoaded(true)}
//           style={{
//             position: "absolute",
//             inset: 0,
//             width: "100%",
//             height: "100%",
//             objectFit: "cover",
//             opacity: loaded ? 1 : 0,
//             transform: hov ? "scale(1.1)" : "scale(1)",
//             transition: "transform 0.6s ease, opacity 0.4s",
//           }}
//         />

//         {/* Badges */}
//         <div
//           style={{
//             position: "absolute",
//             top: 12,
//             left: 12,
//             zIndex: 2,
//             display: "flex",
//             flexDirection: "column",
//             gap: 5,
//           }}
//         >
//           {product.badge && (
//             <Badge text={product.badge} variant={product.badgeVariant} />
//           )}
//           {pct > 0 && <Badge text={`-${pct}%`} variant="sale" />}
//         </div>

//         {/* Wishlist Button */}
//         <button
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             onWishlist(product.id);
//           }}
//           style={{
//             position: "absolute",
//             top: 12,
//             right: 12,
//             zIndex: 2,
//             width: 33,
//             height: 33,
//             borderRadius: 8,
//             border: "none",
//             background: wishlisted
//               ? "#ef4444"
//               : isDark
//                 ? "rgba(255,255,255,0.1)"
//                 : "rgba(255,255,255,0.9)",
//             backdropFilter: "blur(8px)",
//             color: wishlisted ? "#fff" : isDark ? "#9ca3af" : "#888",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             cursor: "pointer",
//             opacity: hov || wishlisted ? 1 : 0,
//             transform: hov ? "translateX(0)" : "translateX(10px)",
//             transition: "all 0.3s ease",
//             boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
//           }}
//         >
//           <IconHeart filled={wishlisted} size={14} />
//         </button>

//         {/* Quick Add Panel */}
//         <div
//           style={{
//             position: "absolute",
//             bottom: 0,
//             left: 0,
//             right: 0,
//             zIndex: 3,
//             background: isDark
//               ? "rgba(31,41,55,0.97)"
//               : "rgba(255,255,255,0.97)",
//             backdropFilter: "blur(12px)",
//             borderTop: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
//             padding: "11px 12px",
//             transform: hov ? "translateY(0)" : "translateY(100%)",
//             transition: "transform 0.3s ease",
//           }}
//         >
//           {product.sizes && product.sizes.length > 0 && (
//             <div
//               style={{
//                 display: "flex",
//                 gap: 5,
//                 flexWrap: "wrap",
//                 marginBottom: 9,
//               }}
//             >
//               {product.sizes.slice(0, 5).map((size) => (
//                 <button
//                   key={size}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     e.stopPropagation();
//                     setSelSize(size === selSize ? null : size);
//                   }}
//                   style={{
//                     height: 27,
//                     minWidth: 33,
//                     padding: "0 7px",
//                     border: `1px solid ${selSize === size ? (isDark ? "#fff" : "#1a1a1a") : isDark ? "#4b5563" : "#e5e3df"}`,
//                     borderRadius: 6,
//                     background:
//                       selSize === size
//                         ? isDark
//                           ? "#fff"
//                           : "#1a1a1a"
//                         : "transparent",
//                     color:
//                       selSize === size
//                         ? isDark
//                           ? "#1f2937"
//                           : "#fff"
//                         : isDark
//                           ? "#d1d5db"
//                           : "#555",
//                     cursor: "pointer",
//                     fontSize: ".6rem",
//                     fontWeight: 500,
//                     transition: "all 0.16s",
//                   }}
//                 >
//                   {size}
//                 </button>
//               ))}
//             </div>
//           )}
//           <button
//             onClick={handleAddToCart}
//             style={{
//               width: "100%",
//               height: 37,
//               border: "none",
//               borderRadius: 8,
//               background: added ? "#10b981" : isDark ? "#fff" : "#1a1a1a",
//               color: added ? "#fff" : isDark ? "#1f2937" : "#fff",
//               fontSize: ".67rem",
//               fontWeight: 500,
//               letterSpacing: ".07em",
//               textTransform: "uppercase",
//               cursor: "pointer",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: 7,
//               transition: "background 0.2s",
//             }}
//           >
//             {added ? (
//               <>
//                 <IconCheck size={12} /> Added
//               </>
//             ) : (
//               <>
//                 <IconCart size={12} /> Add to Cart
//               </>
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Product Info */}
//       <div
//         style={{
//           padding: "13px 15px 17px",
//           display: "flex",
//           flexDirection: "column",
//           gap: 5,
//         }}
//       >
//         <p
//           style={{
//             fontSize: ".54rem",
//             fontWeight: 600,
//             letterSpacing: ".22em",
//             textTransform: "uppercase",
//             color: isDark ? "#9ca3af" : "#aaa",
//             fontFamily: "'DM Sans',sans-serif",
//           }}
//         >
//           {product.brand}
//         </p>
//         <h3
//           style={{
//             fontFamily: "'DM Serif Display',serif",
//             fontSize: "clamp(.86rem,1.3vw,1rem)",
//             fontStyle: "italic",
//             color: isDark ? "#fff" : "#1a1a1a",
//             lineHeight: 1.24,
//             marginBottom: 4,
//           }}
//         >
//           {product.name}
//         </h3>

//         {/* Color Swatches */}
//         {product.colors && (
//           <div style={{ display: "flex", gap: 6, marginTop: 2 }}>
//             {product.colors.slice(0, 4).map((color) => (
//               <div
//                 key={color}
//                 style={{
//                   width: 14,
//                   height: 14,
//                   borderRadius: "50%",
//                   background: color,
//                   border: `1.5px solid ${isDark ? "#4b5563" : "#e8e6e2"}`,
//                 }}
//               />
//             ))}
//           </div>
//         )}

//         {/* Rating */}
//         {product.rating > 0 && (
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 5,
//               marginTop: 2,
//             }}
//           >
//             <div style={{ display: "flex", gap: 1 }}>
//               {[1, 2, 3, 4, 5].map((i) => (
//                 <IconStar key={i} filled={i <= Math.floor(product.rating)} />
//               ))}
//             </div>
//             <span
//               style={{
//                 fontSize: ".6rem",
//                 color: isDark ? "#9ca3af" : "#aaa",
//               }}
//             >
//               ({product.reviewCount})
//             </span>
//           </div>
//         )}

//         {/* Price */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "baseline",
//             gap: 7,
//             marginTop: 4,
//           }}
//         >
//           <span
//             style={{
//               fontFamily: "'DM Serif Display',serif",
//               fontSize: "1.05rem",
//               fontStyle: "italic",
//               color: isDark ? "#fff" : "#1a1a1a",
//             }}
//           >
//             ${product.price}
//           </span>
//           {product.originalPrice && (
//             <span
//               style={{
//                 fontSize: ".72rem",
//                 color: isDark ? "#6b7280" : "#bbb",
//                 textDecoration: "line-through",
//               }}
//             >
//               ${product.originalPrice}
//             </span>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ===== MAIN SECTION =====
// export default function FeaturedSection() {
//   const { isDark } = useTheme();
//   const [wishlist, setWishlist] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem("wishlist") || "[]");
//     } catch {
//       return [];
//     }
//   });
//   const [filter, setFilter] = useState("All");

//   // Persist wishlist
//   useEffect(() => {
//     try {
//       localStorage.setItem("wishlist", JSON.stringify(wishlist));
//     } catch {}
//   }, [wishlist]);

//   const toggleWishlist = useCallback((id) => {
//     setWishlist((w) =>
//       w.includes(id) ? w.filter((x) => x !== id) : [...w, id],
//     );
//   }, []);

//   const filtered = useMemo(() => {
//     return FEATURED_PRODUCTS.filter((p) => {
//       if (filter === "All") return true;
//       if (filter === "New In") return p.badge === "New";
//       if (filter === "Sale") return p.badge === "Sale";
//       if (filter === "AI Picks") return p.badge === "AI Pick";
//       if (filter === "Trending") return p.badge === "Trending";
//       return true;
//     });
//   }, [filter]);

//   return (
//     <section
//       style={{
//         padding: "clamp(52px, 7vw, 100px) clamp(20px, 5vw, 60px)",
//         background: isDark ? "#0f172a" : "#f8f7f5",
//         transition: "background 0.3s ease",
//       }}
//     >
//       <Reveal>
//         <div
//           style={{
//             display: "flex",
//             alignItems: "flex-end",
//             justifyContent: "space-between",
//             flexWrap: "wrap",
//             gap: 16,
//             marginBottom: "clamp(20px,3vw,32px)",
//           }}
//         >
//           <SectionHead
//             eyebrow="Curated for You"
//             title="The Edit"
//             subtitle="Pieces our stylists are obsessed with this season."
//           />
//           <BtnGhost href="#">
//             View All <IconArrow size={13} />
//           </BtnGhost>
//         </div>

//         {/* Filter Pills */}
//         <div
//           style={{
//             display: "flex",
//             gap: 8,
//             flexWrap: "wrap",
//             marginBottom: "clamp(24px,3vw,36px)",
//           }}
//         >
//           {FILTERS.map((f) => (
//             <button
//               key={f}
//               onClick={() => setFilter(f)}
//               style={{
//                 height: 36,
//                 padding: "0 18px",
//                 borderRadius: 999,
//                 border: `1px solid ${filter === f ? (isDark ? "#fff" : "#1a1a1a") : isDark ? "#4b5563" : "#e5e3df"}`,
//                 background:
//                   filter === f ? (isDark ? "#fff" : "#1a1a1a") : "transparent",
//                 color:
//                   filter === f
//                     ? isDark
//                       ? "#0f172a"
//                       : "#fff"
//                     : isDark
//                       ? "#d1d5db"
//                       : "#888",
//                 fontSize: ".7rem",
//                 fontWeight: 500,
//                 cursor: "pointer",
//                 transition: "all 0.2s ease",
//               }}
//             >
//               {f}
//             </button>
//           ))}
//         </div>
//       </Reveal>

//       {/* Products Grid */}
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(4, 1fr)",
//           gap: "clamp(12px, 2vw, 20px)",
//         }}
//       >
//         {filtered.map((product, i) => (
//           <Reveal key={product.id} delay={i * 55}>
//             <ProductCard
//               product={product}
//               wishlisted={wishlist.includes(product.id)}
//               onWishlist={toggleWishlist}
//             />
//           </Reveal>
//         ))}
//       </div>
//     </section>
//   );
// }


// src/pages/home/sections/FeaturedSection.jsx
import { useState, useEffect, useRef, useCallback, memo, useMemo } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { Link } from "react-router-dom"; // ✅ Add this import

// ===== SAMPLE PRODUCT DATA =====
const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "Oversized Wool Blazer",
    brand: "ATELIER",
    price: 289,
    originalPrice: 399,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
    badge: "New",
    badgeVariant: "new",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#1a1a1a", "#8b7355", "#d4c5b0"],
    rating: 4.8,
    reviewCount: 127,
  },
  {
    id: 2,
    name: "Silk Slip Dress",
    brand: "LUNA",
    price: 195,
    originalPrice: null,
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=600&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=600&q=80",
    badge: "AI Pick",
    badgeVariant: "ai",
    sizes: ["XS", "S", "M", "L"],
    colors: ["#000000", "#f5e6d3", "#c4a882"],
    rating: 4.9,
    reviewCount: 89,
  },
  {
    id: 3,
    name: "High-Rise Wide Leg Jeans",
    brand: "DENIM CO",
    price: 145,
    originalPrice: 189,
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80",
    badge: "Sale",
    badgeVariant: "sale",
    sizes: ["24", "25", "26", "27", "28", "29", "30"],
    colors: ["#4a5568", "#2d3748", "#1a202c"],
    rating: 4.6,
    reviewCount: 234,
  },
  {
    id: 4,
    name: "Cashmere Turtleneck",
    brand: "SOFTWEAR",
    price: 225,
    originalPrice: null,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?auto=format&fit=crop&w=600&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
    badge: "Trending",
    badgeVariant: "trending",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#f5f5f5", "#d4c5b0", "#8b7355"],
    rating: 4.7,
    reviewCount: 156,
  },
  {
    id: 5,
    name: "Leather Ankle Boots",
    brand: "SOLE",
    price: 320,
    originalPrice: 425,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
    badge: "Sale",
    badgeVariant: "sale",
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["#000000", "#8b4513"],
    rating: 4.8,
    reviewCount: 98,
  },
  {
    id: 6,
    name: "Structured Shoulder Bag",
    brand: "CARRY",
    price: 445,
    originalPrice: null,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80",
    badge: "AI Pick",
    badgeVariant: "ai",
    sizes: ["One Size"],
    colors: ["#1a1a1a", "#c4a882", "#8b0000"],
    rating: 4.9,
    reviewCount: 67,
  },
  {
    id: 7,
    name: "Linen Button-Up Shirt",
    brand: "BREEZE",
    price: 125,
    originalPrice: null,
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80",
    badge: "New",
    badgeVariant: "new",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["#ffffff", "#f5e6d3", "#a8d8ea"],
    rating: 4.5,
    reviewCount: 112,
  },
  {
    id: 8,
    name: "Pleated Midi Skirt",
    brand: "FLOW",
    price: 165,
    originalPrice: 215,
    image:
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1583846717397-7b3da7a96d52?auto=format&fit=crop&w=600&q=80",
    badge: "Trending",
    badgeVariant: "trending",
    sizes: ["XS", "S", "M", "L"],
    colors: ["#1a1a1a", "#8b0000", "#2d5016"],
    rating: 4.7,
    reviewCount: 143,
  },
];

const FILTERS = ["All", "New In", "Sale", "AI Picks", "Trending"];

// ===== SIMPLE ICON COMPONENTS =====
const IconHeart = ({ filled, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const IconCart = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const IconCheck = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconArrow = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const IconStar = ({ filled }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
  >
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

// ===== REVEAL COMPONENT =====
function Reveal({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ===== SECTION HEAD =====
function SectionHead({ eyebrow, title, subtitle }) {
  const { isDark } = useTheme();

  return (
    <div>
      {eyebrow && (
        <p
          style={{
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)",
            fontFamily: "'DM Sans', sans-serif",
            marginBottom: 12,
          }}
        >
          {eyebrow}
        </p>
      )}
      {title && (
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            fontStyle: "italic",
            color: isDark ? "#fff" : "#1a1a1a",
            lineHeight: 1.1,
            marginBottom: 12,
          }}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p
          style={{
            fontSize: "clamp(0.9rem, 1.2vw, 1rem)",
            color: isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)",
            fontFamily: "'DM Sans', sans-serif",
            lineHeight: 1.6,
            maxWidth: 450,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ===== GHOST BUTTON =====
function BtnGhost({ children, href, style }) {
  const { isDark } = useTheme();
  const [hover, setHover] = useState(false);

  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "12px 24px",
        borderRadius: 999,
        border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)"}`,
        background: hover
          ? isDark
            ? "rgba(255,255,255,0.1)"
            : "rgba(0,0,0,0.05)"
          : "transparent",
        color: isDark ? "#fff" : "#1a1a1a",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.8rem",
        fontWeight: 500,
        textDecoration: "none",
        cursor: "pointer",
        transform: hover ? "translateY(-2px)" : "translateY(0)",
        transition: "all 0.2s ease",
        ...style,
      }}
    >
      {children}
    </a>
  );
}

// ===== BADGE COMPONENT =====
function Badge({ text, variant }) {
  const { isDark } = useTheme();

  const getStyles = () => {
    switch (variant) {
      case "sale":
        return { background: "#ef4444", color: "#fff" };
      case "ai":
        return {
          background: isDark
            ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
            : "linear-gradient(135deg, #4f46e5, #7c3aed)",
          color: "#fff",
        };
      case "new":
        return { background: "#10b981", color: "#fff" };
      case "trending":
        return { background: "#f59e0b", color: "#fff" };
      default:
        return {
          background: isDark ? "#fff" : "#1a1a1a",
          color: isDark ? "#1a1a1a" : "#fff",
        };
    }
  };

  const styles = getStyles();

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "4px 10px",
        borderRadius: 999,
        background: styles.background,
        color: styles.color,
        fontSize: ".52rem",
        fontWeight: 600,
        letterSpacing: ".18em",
        textTransform: "uppercase",
        fontFamily: "'DM Sans',sans-serif",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
}

// ===== PRODUCT CARD =====
function ProductCard({ product, wishlisted, onWishlist }) {
  const { isDark } = useTheme();
  const [hov, setHov] = useState(false);
  const [added, setAdded] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [selSize, setSelSize] = useState(null);

  const pct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      style={{ textDecoration: "none" }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => {
        setHov(false);
        setSelSize(null);
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: "inherit",
          cursor: "pointer",
          background: isDark ? "#1f2937" : "#fff",
          border: `1px solid ${hov ? (isDark ? "#4b5563" : "#d4d2ce") : isDark ? "#374151" : "#e8e6e2"}`,
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: hov
            ? isDark
              ? "0 20px 40px rgba(0,0,0,0.4)"
              : "0 20px 40px rgba(0,0,0,0.15)"
            : isDark
              ? "0 4px 12px rgba(0,0,0,0.2)"
              : "0 4px 12px rgba(0,0,0,0.05)",
          transform: hov ? "translateY(-6px)" : "translateY(0)",
          transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      >
        {/* Image Container */}
        <div
          style={{
            position: "relative",
            aspectRatio: "3/4",
            overflow: "hidden",
            background: isDark ? "#374151" : "#f2f0ed",
          }}
        >
          {!loaded && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isDark
                  ? "linear-gradient(90deg, #374151 25%, #4b5563 50%, #374151 75%)"
                  : "linear-gradient(90deg, #f0eeea 25%, #e8e5e0 50%, #f0eeea 75%)",
                backgroundSize: "200% 100%",
              }}
            />
          )}

          <img
            src={product.image}
            alt={product.name}
            onLoad={() => setLoaded(true)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: loaded ? 1 : 0,
              transform: hov ? "scale(1.1)" : "scale(1)",
              transition: "transform 0.6s ease, opacity 0.4s",
            }}
          />

          {/* Badges */}
          <div
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            {product.badge && (
              <Badge text={product.badge} variant={product.badgeVariant} />
            )}
            {pct > 0 && <Badge text={`-${pct}%`} variant="sale" />}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onWishlist(product.id);
            }}
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              zIndex: 2,
              width: 33,
              height: 33,
              borderRadius: 8,
              border: "none",
              background: wishlisted
                ? "#ef4444"
                : isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(255,255,255,0.9)",
              backdropFilter: "blur(8px)",
              color: wishlisted ? "#fff" : isDark ? "#9ca3af" : "#888",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              opacity: hov || wishlisted ? 1 : 0,
              transform: hov ? "translateX(0)" : "translateX(10px)",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <IconHeart filled={wishlisted} size={14} />
          </button>

          {/* Quick Add Panel */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 3,
              background: isDark
                ? "rgba(31,41,55,0.97)"
                : "rgba(255,255,255,0.97)",
              backdropFilter: "blur(12px)",
              borderTop: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
              padding: "11px 12px",
              transform: hov ? "translateY(0)" : "translateY(100%)",
              transition: "transform 0.3s ease",
            }}
          >
            {product.sizes && product.sizes.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: 5,
                  flexWrap: "wrap",
                  marginBottom: 9,
                }}
              >
                {product.sizes.slice(0, 5).map((size) => (
                  <button
                    key={size}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelSize(size === selSize ? null : size);
                    }}
                    style={{
                      height: 27,
                      minWidth: 33,
                      padding: "0 7px",
                      border: `1px solid ${selSize === size ? (isDark ? "#fff" : "#1a1a1a") : isDark ? "#4b5563" : "#e5e3df"}`,
                      borderRadius: 6,
                      background:
                        selSize === size
                          ? isDark
                            ? "#fff"
                            : "#1a1a1a"
                          : "transparent",
                      color:
                        selSize === size
                          ? isDark
                            ? "#1f2937"
                            : "#fff"
                          : isDark
                            ? "#d1d5db"
                            : "#555",
                      cursor: "pointer",
                      fontSize: ".6rem",
                      fontWeight: 500,
                      transition: "all 0.16s",
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            )}
            <button
              onClick={handleAddToCart}
              style={{
                width: "100%",
                height: 37,
                border: "none",
                borderRadius: 8,
                background: added ? "#10b981" : isDark ? "#fff" : "#1a1a1a",
                color: added ? "#fff" : isDark ? "#1f2937" : "#fff",
                fontSize: ".67rem",
                fontWeight: 500,
                letterSpacing: ".07em",
                textTransform: "uppercase",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                transition: "background 0.2s",
              }}
            >
              {added ? (
                <>
                  <IconCheck size={12} /> Added
                </>
              ) : (
                <>
                  <IconCart size={12} /> Add to Cart
                </>
              )}
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div
          style={{
            padding: "13px 15px 17px",
            display: "flex",
            flexDirection: "column",
            gap: 5,
          }}
        >
          <p
            style={{
              fontSize: ".54rem",
              fontWeight: 600,
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: isDark ? "#9ca3af" : "#aaa",
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            {product.brand}
          </p>
          <h3
            style={{
              fontFamily: "'DM Serif Display',serif",
              fontSize: "clamp(.86rem,1.3vw,1rem)",
              fontStyle: "italic",
              color: isDark ? "#fff" : "#1a1a1a",
              lineHeight: 1.24,
              marginBottom: 4,
            }}
          >
            {product.name}
          </h3>

          {/* Color Swatches */}
          {product.colors && (
            <div style={{ display: "flex", gap: 6, marginTop: 2 }}>
              {product.colors.slice(0, 4).map((color) => (
                <div
                  key={color}
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: color,
                    border: `1.5px solid ${isDark ? "#4b5563" : "#e8e6e2"}`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Rating */}
          {product.rating > 0 && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                marginTop: 2,
              }}
            >
              <div style={{ display: "flex", gap: 1 }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <IconStar key={i} filled={i <= Math.floor(product.rating)} />
                ))}
              </div>
              <span
                style={{
                  fontSize: ".6rem",
                  color: isDark ? "#9ca3af" : "#aaa",
                }}
              >
                ({product.reviewCount})
              </span>
            </div>
          )}

          {/* Price */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 7,
              marginTop: 4,
            }}
          >
            <span
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "1.05rem",
                fontStyle: "italic",
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              ${product.price}
            </span>
            {product.originalPrice && (
              <span
                style={{
                  fontSize: ".72rem",
                  color: isDark ? "#6b7280" : "#bbb",
                  textDecoration: "line-through",
                }}
              >
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

// ===== MAIN SECTION =====
export default function FeaturedSection() {
  const { isDark } = useTheme();
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist") || "[]");
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("All");

  // Persist wishlist
  useEffect(() => {
    try {
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  const toggleWishlist = useCallback((id) => {
    setWishlist((w) =>
      w.includes(id) ? w.filter((x) => x !== id) : [...w, id],
    );
  }, []);

  const filtered = useMemo(() => {
    return FEATURED_PRODUCTS.filter((p) => {
      if (filter === "All") return true;
      if (filter === "New In") return p.badge === "New";
      if (filter === "Sale") return p.badge === "Sale";
      if (filter === "AI Picks") return p.badge === "AI Pick";
      if (filter === "Trending") return p.badge === "Trending";
      return true;
    });
  }, [filter]);

  return (
    <section
      style={{
        padding: "clamp(52px, 7vw, 100px) clamp(20px, 5vw, 60px)",
        background: isDark ? "#0f172a" : "#f8f7f5",
        transition: "background 0.3s ease",
      }}
    >
      <Reveal>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: "clamp(20px,3vw,32px)",
          }}
        >
          <SectionHead
            eyebrow="Curated for You"
            title="The Edit"
            subtitle="Pieces our stylists are obsessed with this season."
          />
          <BtnGhost href="#">
            View All <IconArrow size={13} />
          </BtnGhost>
        </div>

        {/* Filter Pills */}
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: "clamp(24px,3vw,36px)",
          }}
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                height: 36,
                padding: "0 18px",
                borderRadius: 999,
                border: `1px solid ${filter === f ? (isDark ? "#fff" : "#1a1a1a") : isDark ? "#4b5563" : "#e5e3df"}`,
                background:
                  filter === f ? (isDark ? "#fff" : "#1a1a1a") : "transparent",
                color:
                  filter === f
                    ? isDark
                      ? "#0f172a"
                      : "#fff"
                    : isDark
                      ? "#d1d5db"
                      : "#888",
                fontSize: ".7rem",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Products Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "clamp(12px, 2vw, 20px)",
        }}
      >
        {filtered.map((product, i) => (
          <Reveal key={product.id} delay={i * 55}>
            <ProductCard
              product={product}
              wishlisted={wishlist.includes(product.id)}
              onWishlist={toggleWishlist}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
