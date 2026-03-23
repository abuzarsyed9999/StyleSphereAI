// // src/components/common/ProductCard.jsx
// import { useState, useRef } from "react";
// import { Link } from "react-router-dom"; // ✅ Add this import

// /**
//  * StyleSphere — ProductCard.jsx
//  *
//  * Props:
//  *   image        : string   — product image URL
//  *   images       : string[] — multiple images (hover swaps to images[1])
//  *   brand        : string   — brand name
//  *   name         : string   — product name
//  *   price        : number   — current price
//  *   originalPrice: number   — original price (shows discount if provided)
//  *   currency     : string   — default "$"
//  *   rating       : number   — 0–5
//  *   reviewCount  : number
//  *   badge        : string   — "New" | "Sale" | "Trending" | "AI Pick" | custom
//  *   badgeVariant : "dark" | "light" | "ai" | "sale"
//  *   colors       : string[] — array of hex color swatches
//  *   sizes        : string[] — available sizes
//  *   isWishlisted : boolean
//  *   onWishlist   : fn
//  *   onAddToCart  : fn
//  *   onQuickView  : fn
//  *   href         : string
//  *   variant      : "default" | "compact" | "horizontal"
//  *   showQuickAdd : boolean  — default true
//  */

// /* ── Star rating ── */
// function Stars({ rating = 0, count }) {
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
//       <div style={{ display: "flex", gap: 2 }}>
//         {[1, 2, 3, 4, 5].map((i) => {
//           const fill =
//             i <= Math.floor(rating) ? 1 : i - 1 < rating ? rating - (i - 1) : 0;
//           return (
//             <svg
//               key={i}
//               width="11"
//               height="11"
//               viewBox="0 0 24 24"
//               style={{ flexShrink: 0 }}
//             >
//               <defs>
//                 <linearGradient id={`sg-${i}-${rating}`}>
//                   <stop offset={`${fill * 100}%`} stopColor="#1a1a1a" />
//                   <stop offset={`${fill * 100}%`} stopColor="#d4d2ce" />
//                 </linearGradient>
//               </defs>
//               <polygon
//                 points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
//                 fill={`url(#sg-${i}-${rating})`}
//                 stroke="none"
//               />
//             </svg>
//           );
//         })}
//       </div>
//       {count !== undefined && (
//         <span
//           style={{
//             fontSize: "0.65rem",
//             color: "#aaa",
//             fontFamily: "'DM Sans',sans-serif",
//           }}
//         >
//           ({count.toLocaleString()})
//         </span>
//       )}
//     </div>
//   );
// }

// /* ── Color swatch ── */
// function Swatch({ color, selected, onClick }) {
//   return (
//     <button
//       onClick={(e) => {
//         e.preventDefault();
//         e.stopPropagation();
//         onClick && onClick(color);
//       }}
//       title={color}
//       style={{
//         width: 16,
//         height: 16,
//         borderRadius: "50%",
//         background: color,
//         border: selected ? "2px solid #1a1a1a" : "2px solid transparent",
//         outline: selected ? "2px solid #fff" : "none",
//         outlineOffset: selected ? "-3px" : 0,
//         cursor: "pointer",
//         flexShrink: 0,
//         transition:
//           "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), border-color 0.2s",
//         transform: selected ? "scale(1.2)" : "scale(1)",
//         padding: 0,
//       }}
//     />
//   );
// }

// /* ── Badge pill ── */
// function CardBadge({ text, variant = "dark" }) {
//   const styles = {
//     dark: { bg: "#1a1a1a", color: "#fff" },
//     light: { bg: "#f6f5f3", color: "#1a1a1a" },
//     ai: { bg: "#1a1a1a", color: "#fff", shimmer: true },
//     sale: { bg: "#c0392b", color: "#fff" },
//   };
//   const s = styles[variant] || styles.dark;
//   return (
//     <div
//       style={{
//         position: "relative",
//         overflow: "hidden",
//         display: "inline-flex",
//         alignItems: "center",
//         gap: 4,
//         padding: "4px 10px",
//         background: s.bg,
//         color: s.color,
//         borderRadius: 100,
//         fontSize: "0.55rem",
//         fontWeight: 600,
//         letterSpacing: "0.18em",
//         textTransform: "uppercase",
//         fontFamily: "'DM Sans', sans-serif",
//         userSelect: "none",
//       }}
//     >
//       {variant === "ai" && (
//         <>
//           <svg
//             width="9"
//             height="9"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 0 6h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1 0-6h1V6a4 4 0 0 1 4-4z" />
//           </svg>
//           {/* shimmer */}
//           <span
//             style={{
//               position: "absolute",
//               inset: 0,
//               background:
//                 "linear-gradient(105deg,transparent 35%,rgba(255,255,255,0.18) 50%,transparent 65%)",
//               backgroundSize: "200% 100%",
//               animation: "pc-shimmer 2.2s linear infinite",
//               borderRadius: "inherit",
//             }}
//           />
//         </>
//       )}
//       <span style={{ position: "relative", zIndex: 1 }}>{text}</span>
//     </div>
//   );
// }

// /* ── Discount pct ── */
// function discountPct(price, original) {
//   return Math.round((1 - price / original) * 100);
// }

// /* ══════════════════════════════════════════
//    MAIN PRODUCT CARD
// ══════════════════════════════════════════ */
// export default function ProductCard({
//   image,
//   images = [],
//   brand = "StyleSphere",
//   name = "Product Name",
//   price = 0,
//   originalPrice,
//   currency = "$",
//   rating = 0,
//   reviewCount,
//   badge,
//   badgeVariant = "dark",
//   colors = [],
//   sizes = [],
//   isWishlisted = false,
//   onWishlist,
//   onAddToCart,
//   onQuickView,
//   href = "#",
//   variant = "default",
//   showQuickAdd = true,
// }) {
//   const [hovered, setHovered] = useState(false);
//   const [wishlisted, setWishlisted] = useState(isWishlisted);
//   const [selectedColor, setSelectedColor] = useState(colors[0] || null);
//   const [selectedSize, setSelectedSize] = useState(null);
//   const [addedToCart, setAddedToCart] = useState(false);
//   const [imgIndex, setImgIndex] = useState(0);
//   const [imgLoaded, setImgLoaded] = useState(false);

//   const allImages = [image, ...images].filter(Boolean);
//   const currentImage = allImages[imgIndex] || null;
//   const hoverImage = allImages[1] || null;

//   const handleWishlist = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setWishlisted((w) => !w);
//     onWishlist && onWishlist(!wishlisted);
//   };

//   const handleAddToCart = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setAddedToCart(true);
//     setTimeout(() => setAddedToCart(false), 2200);
//     onAddToCart && onAddToCart({ selectedColor, selectedSize });
//   };

//   const handleQuickView = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     onQuickView && onQuickView();
//   };

//   /* ── HORIZONTAL variant ── */
//   if (variant === "horizontal") {
//     return (
//       <>
//         <HorizontalCard
//           image={currentImage}
//           brand={brand}
//           name={name}
//           price={price}
//           originalPrice={originalPrice}
//           currency={currency}
//           rating={rating}
//           reviewCount={reviewCount}
//           badge={badge}
//           badgeVariant={badgeVariant}
//           colors={colors}
//           sizes={sizes}
//           wishlisted={wishlisted}
//           onWishlist={handleWishlist}
//           onAddToCart={handleAddToCart}
//           addedToCart={addedToCart}
//           href={href}
//           selectedColor={selectedColor}
//           setSelectedColor={setSelectedColor}
//           selectedSize={selectedSize}
//           setSelectedSize={setSelectedSize}
//         />
//       </>
//     );
//   }

//   /* ── COMPACT variant ── */
//   if (variant === "compact") {
//     return (
//       <CompactCard
//         image={currentImage}
//         brand={brand}
//         name={name}
//         price={price}
//         originalPrice={originalPrice}
//         currency={currency}
//         badge={badge}
//         badgeVariant={badgeVariant}
//         wishlisted={wishlisted}
//         onWishlist={handleWishlist}
//         href={href}
//       />
//     );
//   }

//   /* ── DEFAULT variant ── */
//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

//         @keyframes pc-shimmer {
//           0%   { background-position: -200% center; }
//           100% { background-position:  200% center; }
//         }
//         @keyframes pc-fade-in {
//           from { opacity: 0; transform: translateY(6px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes pc-added {
//           0%   { transform: scale(0.85); opacity: 0; }
//           60%  { transform: scale(1.04); }
//           100% { transform: scale(1);   opacity: 1; }
//         }
//         @keyframes pc-heart-pop {
//           0%   { transform: scale(1); }
//           40%  { transform: scale(1.35); }
//           100% { transform: scale(1); }
//         }

//         .pc-root {
//           position: relative;
//           background: #fff;
//           border: 1px solid #e5e3df;
//           border-radius: 14px;
//           overflow: hidden;
//           cursor: pointer;
//           transition: box-shadow 0.3s ease, transform 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s;
//           display: flex; flex-direction: column;
//           width: 100%;
//           font-family: 'DM Sans', sans-serif;
//           text-decoration: none; color: inherit;
//         }
//         .pc-root:hover {
//           box-shadow: 0 16px 48px rgba(0,0,0,0.1);
//           transform: translateY(-4px);
//           border-color: #d4d2ce;
//         }

//         .pc-img-wrap {
//           position: relative; overflow: hidden;
//           background: #f6f5f3;
//           aspect-ratio: 3/4;
//           width: 100%;
//         }

//         .pc-img {
//           position: absolute; inset: 0;
//           width: 100%; height: 100%;
//           object-fit: cover;
//           transition: transform 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease;
//         }
//         .pc-img-hover {
//           opacity: 0;
//           transition: opacity 0.45s ease;
//         }
//         .pc-root:hover .pc-img-primary  { transform: scale(1.06); }
//         .pc-root:hover .pc-img-hover    { opacity: 1; }

//         .pc-overlay-actions {
//           position: absolute; top: 12px; right: 12px;
//           display: flex; flex-direction: column; gap: 8px;
//           z-index: 3;
//         }

//         .pc-action-btn {
//           width: 36px; height: 36px; border-radius: 10px;
//           background: rgba(255,255,255,0.92);
//           backdrop-filter: blur(8px);
//           border: 1px solid rgba(255,255,255,0.6);
//           display: flex; align-items: center; justify-content: center;
//           cursor: pointer; color: #555;
//           transition: background 0.2s, color 0.2s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s;
//           opacity: 0;
//           transform: translateX(12px);
//           box-shadow: 0 2px 12px rgba(0,0,0,0.08);
//         }
//         .pc-root:hover .pc-action-btn {
//           opacity: 1;
//           transform: translateX(0);
//         }
//         .pc-action-btn:nth-child(1) { transition-delay: 0ms; }
//         .pc-action-btn:nth-child(2) { transition-delay: 55ms; }
//         .pc-action-btn:nth-child(3) { transition-delay: 110ms; }
//         .pc-action-btn:hover {
//           background: #1a1a1a; color: #fff;
//           transform: translateX(0) scale(1.1) !important;
//           box-shadow: 0 6px 18px rgba(0,0,0,0.16);
//         }
//         .pc-action-btn.wishlisted {
//           background: #1a1a1a; color: #fff; opacity: 1;
//           transform: translateX(0);
//         }
//         .pc-action-btn.wishlisted svg { animation: pc-heart-pop 0.35s ease; }

//         .pc-quick-add {
//           position: absolute; bottom: 0; left: 0; right: 0;
//           padding: 14px 14px;
//           background: rgba(255,255,255,0.95);
//           backdrop-filter: blur(12px);
//           transform: translateY(100%);
//           transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
//           border-top: 1px solid rgba(229,227,223,0.8);
//           z-index: 4;
//         }
//         .pc-root:hover .pc-quick-add { transform: translateY(0); }

//         .pc-qadd-btn {
//           width: 100%; height: 40px;
//           background: #1a1a1a; color: #fff; border: none;
//           border-radius: 8px; cursor: pointer;
//           font-family: 'DM Sans', sans-serif;
//           font-size: 0.68rem; font-weight: 500;
//           letter-spacing: 0.08em; text-transform: uppercase;
//           display: flex; align-items: center; justify-content: center; gap: 7px;
//           transition: background 0.2s, letter-spacing 0.25s;
//         }
//         .pc-qadd-btn:hover { background: #2e2e2e; letter-spacing: 0.14em; }
//         .pc-qadd-btn.added { background: #2d6a4f; animation: pc-added 0.35s ease; }

//         .pc-size-btn {
//           height: 28px; min-width: 34px; padding: 0 8px;
//           border: 1px solid #e5e3df; border-radius: 6px;
//           background: #fff; color: #555; cursor: pointer;
//           font-family: 'DM Sans', sans-serif;
//           font-size: 0.62rem; font-weight: 500;
//           transition: all 0.18s ease;
//         }
//         .pc-size-btn:hover    { border-color: #1a1a1a; color: #1a1a1a; }
//         .pc-size-btn.selected { border-color: #1a1a1a; background: #1a1a1a; color: #fff; }

//         .pc-badges {
//           position: absolute; top: 12px; left: 12px;
//           display: flex; flex-direction: column; gap: 5px; z-index: 3;
//         }

//         /* Image dots */
//         .pc-img-dots {
//           position: absolute; bottom: 10px; left: 50%;
//           transform: translateX(-50%);
//           display: flex; gap: 5px; z-index: 3;
//           opacity: 0; transition: opacity 0.3s;
//         }
//         .pc-root:hover .pc-img-dots { opacity: 1; }
//       `}</style>

//       <Link
//         to={href}
//         className="pc-root"
//         onMouseEnter={() => setHovered(true)}
//         onMouseLeave={() => setHovered(false)}
//       >
//         {/* ── IMAGE ── */}
//         <div className="pc-img-wrap">
//           {/* Skeleton */}
//           {!imgLoaded && (
//             <div
//               style={{
//                 position: "absolute",
//                 inset: 0,
//                 background:
//                   "linear-gradient(90deg,#f0eeea 25%,#e8e6e2 50%,#f0eeea 75%)",
//                 backgroundSize: "200% 100%",
//                 animation: "pc-shimmer 1.4s ease infinite",
//               }}
//             />
//           )}

//           {/* Primary image */}
//           {currentImage && (
//             <img
//               src={currentImage}
//               alt={name}
//               className="pc-img pc-img-primary"
//               onLoad={() => setImgLoaded(true)}
//               style={{ opacity: imgLoaded ? 1 : 0 }}
//             />
//           )}

//           {/* Placeholder if no image */}
//           {!currentImage && (
//             <div
//               style={{
//                 position: "absolute",
//                 inset: 0,
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 gap: 8,
//               }}
//             >
//               <svg
//                 width="40"
//                 height="40"
//                 fill="none"
//                 stroke="#d4d2ce"
//                 strokeWidth="1.2"
//                 viewBox="0 0 24 24"
//               >
//                 <rect x="3" y="3" width="18" height="18" rx="3" />
//                 <circle cx="8.5" cy="8.5" r="1.5" />
//                 <polyline points="21 15 16 10 5 21" />
//               </svg>
//               <span
//                 style={{
//                   fontSize: "0.62rem",
//                   color: "#bbb",
//                   fontFamily: "'DM Sans',sans-serif",
//                 }}
//               >
//                 No Image
//               </span>
//             </div>
//           )}

//           {/* Hover secondary image */}
//           {hoverImage && (
//             <img
//               src={hoverImage}
//               alt={`${name} alt`}
//               className="pc-img pc-img-hover"
//               style={{ zIndex: 1 }}
//             />
//           )}

//           {/* Image dots */}
//           {allImages.length > 1 && (
//             <div className="pc-img-dots">
//               {allImages.map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     e.stopPropagation();
//                     setImgIndex(i);
//                   }}
//                   style={{
//                     width: imgIndex === i ? 16 : 6,
//                     height: 6,
//                     borderRadius: 99,
//                     border: "none",
//                     padding: 0,
//                     background:
//                       imgIndex === i ? "#1a1a1a" : "rgba(26,26,26,0.3)",
//                     cursor: "pointer",
//                     transition: "all 0.25s ease",
//                   }}
//                 />
//               ))}
//             </div>
//           )}

//           {/* Badges */}
//           <div className="pc-badges">
//             {badge && <CardBadge text={badge} variant={badgeVariant} />}
//             {originalPrice && originalPrice > price && (
//               <CardBadge
//                 text={`−${discountPct(price, originalPrice)}%`}
//                 variant="sale"
//               />
//             )}
//           </div>

//           {/* Action buttons */}
//           <div className="pc-overlay-actions">
//             {/* Wishlist */}
//             <button
//               className={`pc-action-btn${wishlisted ? " wishlisted" : ""}`}
//               onClick={handleWishlist}
//               title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
//             >
//               <svg
//                 width="15"
//                 height="15"
//                 fill={wishlisted ? "currentColor" : "none"}
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//               </svg>
//             </button>

//             {/* Quick view */}
//             {onQuickView && (
//               <button
//                 className="pc-action-btn"
//                 onClick={handleQuickView}
//                 title="Quick view"
//               >
//                 <svg
//                   width="15"
//                   height="15"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                   <circle cx="12" cy="12" r="3" />
//                 </svg>
//               </button>
//             )}

//             {/* Share */}
//             <button
//               className="pc-action-btn"
//               title="Share"
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//               }}
//             >
//               <svg
//                 width="14"
//                 height="14"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <circle cx="18" cy="5" r="3" />
//                 <circle cx="6" cy="12" r="3" />
//                 <circle cx="18" cy="19" r="3" />
//                 <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
//                 <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
//               </svg>
//             </button>
//           </div>

//           {/* Quick add panel */}
//           {showQuickAdd && (
//             <div className="pc-quick-add">
//               {/* Sizes row */}
//               {sizes.length > 0 && (
//                 <div
//                   style={{
//                     display: "flex",
//                     gap: 5,
//                     flexWrap: "wrap",
//                     marginBottom: 9,
//                   }}
//                 >
//                   {sizes.map((sz) => (
//                     <button
//                       key={sz}
//                       className={`pc-size-btn${selectedSize === sz ? " selected" : ""}`}
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         setSelectedSize(sz === selectedSize ? null : sz);
//                       }}
//                     >
//                       {sz}
//                     </button>
//                   ))}
//                 </div>
//               )}
//               {/* Add to cart */}
//               <button
//                 className={`pc-qadd-btn${addedToCart ? " added" : ""}`}
//                 onClick={handleAddToCart}
//               >
//                 {addedToCart ? (
//                   <>
//                     <svg
//                       width="13"
//                       height="13"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2.5"
//                       viewBox="0 0 24 24"
//                     >
//                       <polyline points="20 6 9 17 4 12" />
//                     </svg>
//                     Added to Cart
//                   </>
//                 ) : (
//                   <>
//                     <svg
//                       width="13"
//                       height="13"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//                       <line x1="3" y1="6" x2="21" y2="6" />
//                       <path d="M16 10a4 4 0 0 1-8 0" />
//                     </svg>
//                     Add to Cart
//                   </>
//                 )}
//               </button>
//             </div>
//           )}
//         </div>

//         {/* ── INFO ── */}
//         <div
//           style={{
//             padding: "14px 16px 18px",
//             display: "flex",
//             flexDirection: "column",
//             gap: 6,
//             flex: 1,
//           }}
//         >
//           {/* Brand */}
//           <p
//             style={{
//               fontSize: "0.58rem",
//               fontWeight: 600,
//               letterSpacing: "0.22em",
//               textTransform: "uppercase",
//               color: "#aaa",
//             }}
//           >
//             {brand}
//           </p>

//           {/* Name */}
//           <h3
//             style={{
//               fontFamily: "'DM Serif Display', serif",
//               fontSize: "clamp(0.9rem,1.5vw,1.05rem)",
//               fontStyle: "italic",
//               color: "#1a1a1a",
//               lineHeight: 1.3,
//               overflow: "hidden",
//               display: "-webkit-box",
//               WebkitLineClamp: 2,
//               WebkitBoxOrient: "vertical",
//             }}
//           >
//             {name}
//           </h3>

//           {/* Rating */}
//           {rating > 0 && <Stars rating={rating} count={reviewCount} />}

//           {/* Colors */}
//           {colors.length > 0 && (
//             <div
//               style={{
//                 display: "flex",
//                 gap: 5,
//                 alignItems: "center",
//                 flexWrap: "wrap",
//                 marginTop: 2,
//               }}
//             >
//               {colors.slice(0, 6).map((c) => (
//                 <Swatch
//                   key={c}
//                   color={c}
//                   selected={selectedColor === c}
//                   onClick={setSelectedColor}
//                 />
//               ))}
//               {colors.length > 6 && (
//                 <span style={{ fontSize: "0.6rem", color: "#aaa" }}>
//                   +{colors.length - 6}
//                 </span>
//               )}
//             </div>
//           )}

//           {/* Price row */}
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 8,
//               marginTop: "auto",
//               paddingTop: 6,
//             }}
//           >
//             <span
//               style={{
//                 fontFamily: "'DM Serif Display',serif",
//                 fontSize: "1.1rem",
//                 fontStyle: "italic",
//                 color: "#1a1a1a",
//                 lineHeight: 1,
//               }}
//             >
//               {currency}
//               {typeof price === "number" ? price.toFixed(2) : price}
//             </span>
//             {originalPrice && originalPrice > price && (
//               <span
//                 style={{
//                   fontSize: "0.75rem",
//                   color: "#bbb",
//                   textDecoration: "line-through",
//                   fontFamily: "'DM Sans',sans-serif",
//                 }}
//               >
//                 {currency}
//                 {originalPrice.toFixed(2)}
//               </span>
//             )}
//           </div>
//         </div>
//       </Link>
//     </>
//   );
// }

// /* ══════════════════════════════════════════
//    COMPACT VARIANT
// ══════════════════════════════════════════ */
// function CompactCard({
//   image,
//   brand,
//   name,
//   price,
//   originalPrice,
//   currency = "$",
//   badge,
//   badgeVariant,
//   wishlisted,
//   onWishlist,
//   href,
// }) {
//   const [hov, setHov] = useState(false);
//   const [imgOk, setImgOk] = useState(false);

//   return (
//     <Link
//       to={href}
//       onMouseEnter={() => setHov(true)}
//       onMouseLeave={() => setHov(false)}
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         background: "#fff",
//         border: "1px solid #e5e3df",
//         borderRadius: 10,
//         overflow: "hidden",
//         textDecoration: "none",
//         color: "inherit",
//         transition:
//           "box-shadow 0.25s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)",
//         boxShadow: hov ? "0 10px 30px rgba(0,0,0,0.09)" : "none",
//         transform: hov ? "translateY(-3px)" : "none",
//         cursor: "pointer",
//         width: "100%",
//       }}
//     >
//       {/* Image */}
//       <div
//         style={{
//           position: "relative",
//           aspectRatio: "1/1",
//           overflow: "hidden",
//           background: "#f6f5f3",
//         }}
//       >
//         {!imgOk && (
//           <div
//             style={{ position: "absolute", inset: 0, background: "#f0eeea" }}
//           />
//         )}
//         {image && (
//           <img
//             src={image}
//             alt={name}
//             onLoad={() => setImgOk(true)}
//             style={{
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               transform: hov ? "scale(1.06)" : "scale(1)",
//               transition: "transform 0.45s ease",
//               opacity: imgOk ? 1 : 0,
//             }}
//           />
//         )}
//         {badge && (
//           <div style={{ position: "absolute", top: 8, left: 8 }}>
//             <CardBadge text={badge} variant={badgeVariant} />
//           </div>
//         )}
//         <button
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             onWishlist && onWishlist();
//           }}
//           style={{
//             position: "absolute",
//             top: 8,
//             right: 8,
//             width: 28,
//             height: 28,
//             borderRadius: 8,
//             border: "none",
//             background: "rgba(255,255,255,0.9)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             cursor: "pointer",
//             opacity: hov ? 1 : 0,
//             transition: "opacity 0.2s",
//             color: wishlisted ? "#1a1a1a" : "#aaa",
//           }}
//         >
//           <svg
//             width="13"
//             height="13"
//             fill={wishlisted ? "currentColor" : "none"}
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//           </svg>
//         </button>
//       </div>
//       {/* Info */}
//       <div style={{ padding: "10px 12px 12px" }}>
//         <p
//           style={{
//             fontSize: "0.55rem",
//             fontWeight: 600,
//             letterSpacing: "0.2em",
//             textTransform: "uppercase",
//             color: "#bbb",
//             marginBottom: 3,
//           }}
//         >
//           {brand}
//         </p>
//         <p
//           style={{
//             fontFamily: "'DM Serif Display',serif",
//             fontSize: "0.88rem",
//             fontStyle: "italic",
//             color: "#1a1a1a",
//             lineHeight: 1.3,
//             marginBottom: 6,
//             overflow: "hidden",
//             display: "-webkit-box",
//             WebkitLineClamp: 1,
//             WebkitBoxOrient: "vertical",
//           }}
//         >
//           {name}
//         </p>
//         <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
//           <span
//             style={{
//               fontFamily: "'DM Serif Display',serif",
//               fontSize: "0.95rem",
//               fontStyle: "italic",
//               color: "#1a1a1a",
//             }}
//           >
//             {currency}
//             {price.toFixed(2)}
//           </span>
//           {originalPrice && originalPrice > price && (
//             <span
//               style={{
//                 fontSize: "0.7rem",
//                 color: "#bbb",
//                 textDecoration: "line-through",
//               }}
//             >
//               {currency}
//               {originalPrice.toFixed(2)}
//             </span>
//           )}
//         </div>
//       </div>
//     </Link>
//   );
// }

// /* ══════════════════════════════════════════
//    HORIZONTAL VARIANT
// ══════════════════════════════════════════ */
// function HorizontalCard({
//   image,
//   brand,
//   name,
//   price,
//   originalPrice,
//   currency = "$",
//   rating,
//   reviewCount,
//   badge,
//   badgeVariant,
//   colors,
//   sizes,
//   wishlisted,
//   onWishlist,
//   onAddToCart,
//   addedToCart,
//   href,
//   selectedColor,
//   setSelectedColor,
//   selectedSize,
//   setSelectedSize,
// }) {
//   const [hov, setHov] = useState(false);
//   const [imgOk, setImgOk] = useState(false);

//   return (
//     <Link
//       to={href}
//       onMouseEnter={() => setHov(true)}
//       onMouseLeave={() => setHov(false)}
//       style={{
//         display: "flex",
//         flexDirection: "row",
//         background: "#fff",
//         border: "1px solid #e5e3df",
//         borderRadius: 14,
//         overflow: "hidden",
//         textDecoration: "none",
//         color: "inherit",
//         transition:
//           "box-shadow 0.3s, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
//         boxShadow: hov ? "0 12px 36px rgba(0,0,0,0.09)" : "none",
//         transform: hov ? "translateY(-3px)" : "none",
//         width: "100%",
//       }}
//     >
//       {/* Image */}
//       <div
//         style={{
//           position: "relative",
//           width: "clamp(100px,30%,180px)",
//           flexShrink: 0,
//           overflow: "hidden",
//           background: "#f6f5f3",
//         }}
//       >
//         {!imgOk && (
//           <div
//             style={{ position: "absolute", inset: 0, background: "#f0eeea" }}
//           />
//         )}
//         {image && (
//           <img
//             src={image}
//             alt={name}
//             onLoad={() => setImgOk(true)}
//             style={{
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               transform: hov ? "scale(1.06)" : "scale(1)",
//               transition: "transform 0.5s ease",
//               opacity: imgOk ? 1 : 0,
//             }}
//           />
//         )}
//         {badge && (
//           <div style={{ position: "absolute", top: 10, left: 10 }}>
//             <CardBadge text={badge} variant={badgeVariant} />
//           </div>
//         )}
//       </div>

//       {/* Content */}
//       <div
//         style={{
//           flex: 1,
//           padding: "18px 20px",
//           display: "flex",
//           flexDirection: "column",
//           gap: 8,
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "flex-start",
//           }}
//         >
//           <div>
//             <p
//               style={{
//                 fontSize: "0.56rem",
//                 fontWeight: 600,
//                 letterSpacing: "0.22em",
//                 textTransform: "uppercase",
//                 color: "#bbb",
//                 marginBottom: 4,
//               }}
//             >
//               {brand}
//             </p>
//             <h3
//               style={{
//                 fontFamily: "'DM Serif Display',serif",
//                 fontSize: "clamp(1rem,2vw,1.2rem)",
//                 fontStyle: "italic",
//                 color: "#1a1a1a",
//                 lineHeight: 1.25,
//               }}
//             >
//               {name}
//             </h3>
//           </div>
//           <button
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               onWishlist && onWishlist();
//             }}
//             style={{
//               width: 34,
//               height: 34,
//               borderRadius: 9,
//               border: "1px solid #e5e3df",
//               background: wishlisted ? "#1a1a1a" : "#fff",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               cursor: "pointer",
//               color: wishlisted ? "#fff" : "#aaa",
//               transition: "all 0.2s",
//               flexShrink: 0,
//               marginLeft: 12,
//             }}
//           >
//             <svg
//               width="14"
//               height="14"
//               fill={wishlisted ? "currentColor" : "none"}
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//             </svg>
//           </button>
//         </div>

//         {rating > 0 && <Stars rating={rating} count={reviewCount} />}

//         {colors.length > 0 && (
//           <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
//             {colors.map((c) => (
//               <Swatch
//                 key={c}
//                 color={c}
//                 selected={selectedColor === c}
//                 onClick={setSelectedColor}
//               />
//             ))}
//           </div>
//         )}

//         {sizes.length > 0 && (
//           <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
//             {sizes.map((sz) => (
//               <button
//                 key={sz}
//                 onClick={(e) => {
//                   e.preventDefault();
//                   e.stopPropagation();
//                   setSelectedSize(sz === selectedSize ? null : sz);
//                 }}
//                 style={{
//                   height: 28,
//                   minWidth: 34,
//                   padding: "0 8px",
//                   border: `1px solid ${selectedSize === sz ? "#1a1a1a" : "#e5e3df"}`,
//                   borderRadius: 6,
//                   background: selectedSize === sz ? "#1a1a1a" : "#fff",
//                   color: selectedSize === sz ? "#fff" : "#555",
//                   cursor: "pointer",
//                   fontFamily: "'DM Sans',sans-serif",
//                   fontSize: "0.62rem",
//                   fontWeight: 500,
//                   transition: "all 0.18s",
//                 }}
//               >
//                 {sz}
//               </button>
//             ))}
//           </div>
//         )}

//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             marginTop: "auto",
//             paddingTop: 4,
//             flexWrap: "wrap",
//             gap: 10,
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//             <span
//               style={{
//                 fontFamily: "'DM Serif Display',serif",
//                 fontSize: "1.15rem",
//                 fontStyle: "italic",
//                 color: "#1a1a1a",
//               }}
//             >
//               {currency}
//               {price.toFixed(2)}
//             </span>
//             {originalPrice && originalPrice > price && (
//               <span
//                 style={{
//                   fontSize: "0.75rem",
//                   color: "#bbb",
//                   textDecoration: "line-through",
//                 }}
//               >
//                 {currency}
//                 {originalPrice.toFixed(2)}
//               </span>
//             )}
//           </div>
//           <button
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               onAddToCart && onAddToCart();
//             }}
//             style={{
//               height: 36,
//               padding: "0 18px",
//               borderRadius: 8,
//               border: "none",
//               background: addedToCart ? "#2d6a4f" : "#1a1a1a",
//               color: "#fff",
//               fontFamily: "'DM Sans',sans-serif",
//               fontSize: "0.68rem",
//               fontWeight: 500,
//               letterSpacing: "0.07em",
//               textTransform: "uppercase",
//               cursor: "pointer",
//               display: "flex",
//               alignItems: "center",
//               gap: 6,
//               transition: "background 0.2s, letter-spacing 0.22s",
//               animation: addedToCart ? "pc-added 0.35s ease" : "none",
//             }}
//           >
//             {addedToCart ? (
//               <>
//                 <svg
//                   width="12"
//                   height="12"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2.5"
//                   viewBox="0 0 24 24"
//                 >
//                   <polyline points="20 6 9 17 4 12" />
//                 </svg>{" "}
//                 Added
//               </>
//             ) : (
//               <>
//                 <svg
//                   width="12"
//                   height="12"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//                   <line x1="3" y1="6" x2="21" y2="6" />
//                   <path d="M16 10a4 4 0 0 1-8 0" />
//                 </svg>{" "}
//                 Add to Cart
//               </>
//             )}
//           </button>
//         </div>
//       </div>
//     </Link>
//   );
// }

// /* ══════════════════════════════════════════
//    PRODUCT GRID — responsive layout wrapper
// ══════════════════════════════════════════ */
// export function ProductGrid({ children, columns = 4, gap = 20 }) {
//   return (
//     <>
//       <style>{`
//         .pc-grid {
//           display: grid;
//           grid-template-columns: repeat(${columns}, 1fr);
//           gap: ${gap}px;
//           width: 100%;
//         }
//         @media (max-width: 1280px) { .pc-grid { grid-template-columns: repeat(${Math.min(columns, 3)}, 1fr); } }
//         @media (max-width: 1024px) { .pc-grid { grid-template-columns: repeat(${Math.min(columns, 2)}, 1fr); } }
//         @media (max-width: 640px)  { .pc-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }
//         @media (max-width: 380px)  { .pc-grid { grid-template-columns: 1fr; } }
//       `}</style>
//       <div className="pc-grid">{children}</div>
//     </>
//   );
// }

// // src/components/common/ProductCard.jsx
// import { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useCart } from "../../context/CartContext";
// import { useWishlist } from "../../context/WishlistContext";
// import { useTheme } from "../../context/ThemeContext";

// /**
//  * StyleSphere — ProductCard.jsx (Context Integrated)
//  *
//  * Props:
//  *   product: {
//  *     id: string|number,
//  *     name: string,
//  *     brand: string,
//  *     price: number,
//  *     originalPrice?: number,
//  *     image: string,
//  *     images?: string[],
//  *     rating?: number,
//  *     reviewCount?: number,
//  *     colors?: string[],
//  *     sizes?: string[],
//  *     stock?: number,
//  *     variant?: { size?: string, color?: string }
//  *   },
//  *   href?: string,
//  *   variant?: "default" | "compact" | "horizontal",
//  *   showQuickAdd?: boolean,
//  *   onQuickView?: fn
//  */

// /* ── Star rating ── */
// function Stars({ rating = 0, count }) {
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
//       <div style={{ display: "flex", gap: 2 }}>
//         {[1, 2, 3, 4, 5].map((i) => {
//           const fill =
//             i <= Math.floor(rating) ? 1 : i - 1 < rating ? rating - (i - 1) : 0;
//           return (
//             <svg
//               key={i}
//               width="11"
//               height="11"
//               viewBox="0 0 24 24"
//               style={{ flexShrink: 0 }}
//             >
//               <defs>
//                 <linearGradient id={`sg-${i}-${rating}`}>
//                   <stop offset={`${fill * 100}%`} stopColor="#1a1a1a" />
//                   <stop offset={`${fill * 100}%`} stopColor="#d4d2ce" />
//                 </linearGradient>
//               </defs>
//               <polygon
//                 points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
//                 fill={`url(#sg-${i}-${rating})`}
//                 stroke="none"
//               />
//             </svg>
//           );
//         })}
//       </div>
//       {count !== undefined && (
//         <span
//           style={{
//             fontSize: "0.65rem",
//             color: "#aaa",
//             fontFamily: "'DM Sans',sans-serif",
//           }}
//         >
//           ({count.toLocaleString()})
//         </span>
//       )}
//     </div>
//   );
// }

// /* ── Color swatch ── */
// function Swatch({ color, selected, onClick, isDark }) {
//   const border = isDark ? "#333" : "#1a1a1a";
//   return (
//     <button
//       onClick={(e) => {
//         e.preventDefault();
//         e.stopPropagation();
//         onClick && onClick(color);
//       }}
//       title={color}
//       style={{
//         width: 16,
//         height: 16,
//         borderRadius: "50%",
//         background: color,
//         border: selected ? `2px solid ${border}` : "2px solid transparent",
//         outline: selected ? `2px solid ${isDark ? "#fff" : "#000"}` : "none",
//         outlineOffset: selected ? "-3px" : 0,
//         cursor: "pointer",
//         flexShrink: 0,
//         transition:
//           "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), border-color 0.2s",
//         transform: selected ? "scale(1.2)" : "scale(1)",
//         padding: 0,
//       }}
//     />
//   );
// }

// /* ── Badge pill ── */
// function CardBadge({ text, variant = "dark", isDark }) {
//   const styles = {
//     dark: { bg: isDark ? "#333" : "#1a1a1a", color: "#fff" },
//     light: {
//       bg: isDark ? "#242424" : "#f6f5f3",
//       color: isDark ? "#fff" : "#1a1a1a",
//     },
//     ai: { bg: isDark ? "#333" : "#1a1a1a", color: "#fff", shimmer: true },
//     sale: { bg: "#c0392b", color: "#fff" },
//   };
//   const s = styles[variant] || styles.dark;
//   return (
//     <div
//       style={{
//         position: "relative",
//         overflow: "hidden",
//         display: "inline-flex",
//         alignItems: "center",
//         gap: 4,
//         padding: "4px 10px",
//         background: s.bg,
//         color: s.color,
//         borderRadius: 100,
//         fontSize: "0.55rem",
//         fontWeight: 600,
//         letterSpacing: "0.18em",
//         textTransform: "uppercase",
//         fontFamily: "'DM Sans', sans-serif",
//         userSelect: "none",
//       }}
//     >
//       {variant === "ai" && (
//         <>
//           <svg
//             width="9"
//             height="9"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 0 6h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1 0-6h1V6a4 4 0 0 1 4-4z" />
//           </svg>
//           <span
//             style={{
//               position: "absolute",
//               inset: 0,
//               background:
//                 "linear-gradient(105deg,transparent 35%,rgba(255,255,255,0.18) 50%,transparent 65%)",
//               backgroundSize: "200% 100%",
//               animation: "pc-shimmer 2.2s linear infinite",
//               borderRadius: "inherit",
//             }}
//           />
//         </>
//       )}
//       <span style={{ position: "relative", zIndex: 1 }}>{text}</span>
//     </div>
//   );
// }

// /* ── Discount pct ── */
// function discountPct(price, original) {
//   if (!original || original <= price) return null;
//   return Math.round((1 - price / original) * 100);
// }

// /* ══════════════════════════════════════════
//    MAIN PRODUCT CARD
// ══════════════════════════════════════════ */
// export default function ProductCard({
//   product,
//   href = "#",
//   variant = "default",
//   showQuickAdd = true,
//   onQuickView,
// }) {
//   // ✅ Extract product props with fallbacks
//   const {
//     id,
//     name = "Product Name",
//     brand = "StyleSphere",
//     price = 0,
//     originalPrice,
//     image,
//     images = [],
//     rating = 0,
//     reviewCount,
//     badge,
//     badgeVariant = "dark",
//     colors = [],
//     sizes = [],
//     stock,
//     productVariant: initialVariant = {},
//   } = product || {};

//   // ✅ Context hooks - CRITICAL FIX
//   const { addToCart } = useCart();
//   const { toggleWishlist, isInWishlist } = useWishlist();
//   const { isDark } = useTheme();

//   // Local state
//   const [hovered, setHovered] = useState(false);
//   const [selectedColor, setSelectedColor] = useState(
//     initialVariant.color || colors[0] || null,
//   );
//   const [selectedSize, setSelectedSize] = useState(
//     initialVariant.size || sizes[0] || null,
//   );
//   const [addedToCart, setAddedToCart] = useState(false);
//   const [imgIndex, setImgIndex] = useState(0);
//   const [imgLoaded, setImgLoaded] = useState(false);

//   // ✅ Derived values - CRITICAL: Use context for wishlist state
//   const allImages = [image, ...images].filter(Boolean);
//   const currentImage = allImages[imgIndex] || null;
//   const hoverImage = allImages[1] || null;
//   const inWishlist = isInWishlist?.(id) || false; // ✅ Use context, not local state
//   const inStock = stock ? stock > 0 : true;
//   const lowStock = stock && stock <= 5 && stock > 0;
//   const discount = discountPct(price, originalPrice);
//   const currency = "₹";

//   // ✅ Wishlist toggle - CRITICAL FIX
//   const handleWishlist = (e) => {
//     e?.preventDefault();
//     e?.stopPropagation();

//     if (!id) {
//       console.warn("⚠️ ProductCard: product missing id", product);
//       return;
//     }

//     // ✅ Pass full product to context with normalized ID
//     toggleWishlist?.({
//       ...product,
//       id: String(id),
//     });
//   };

//   // ✅ Add to cart handler
//   const handleAddToCart = (e) => {
//     e?.preventDefault();
//     e?.stopPropagation();

//     if (!inStock) return;

//     const variant = {
//       size: selectedSize,
//       color: selectedColor,
//     };

//     addToCart?.(product, 1, variant);
//     setAddedToCart(true);
//     setTimeout(() => setAddedToCart(false), 2200);
//   };

//   // Quick view handler
//   const handleQuickView = (e) => {
//     e?.preventDefault();
//     e?.stopPropagation();
//     onQuickView?.(product);
//   };

//   // Theme-based colors
//   const D = isDark;
//   const bg = D ? "#0f0f0f" : "#ffffff";
//   const bg2 = D ? "#1a1a1a" : "#f8f7f5";
//   const border = D ? "#2d2d2d" : "#e8e6e2";
//   const ink = D ? "#f0f0f0" : "#1a1a1a";
//   const ink2 = D ? "#a0a0a0" : "#555";
//   const ink3 = D ? "#666" : "#999";
//   const accent = "#e85d04";
//   const accentHover = "#d44e00";
//   const green = "#16a34a";
//   const danger = "#dc2626";
//   const shadow = D
//     ? "0 8px 32px rgba(0,0,0,0.6)"
//     : "0 8px 32px rgba(0,0,0,0.12)";

//   /* ── HORIZONTAL variant ── */
//   if (variant === "horizontal") {
//     return (
//       <HorizontalCard
//         product={product}
//         currentImage={currentImage}
//         hoverImage={hoverImage}
//         inWishlist={inWishlist}
//         onWishlist={handleWishlist}
//         onAddToCart={handleAddToCart}
//         onQuickView={handleQuickView}
//         addedToCart={addedToCart}
//         href={href}
//         selectedColor={selectedColor}
//         setSelectedColor={setSelectedColor}
//         selectedSize={selectedSize}
//         setSelectedSize={setSelectedSize}
//         isDark={isDark}
//       />
//     );
//   }

//   /* ── COMPACT variant ── */
//   if (variant === "compact") {
//     return (
//       <CompactCard
//         product={product}
//         currentImage={currentImage}
//         inWishlist={inWishlist}
//         onWishlist={handleWishlist}
//         href={href}
//         isDark={isDark}
//       />
//     );
//   }

//   /* ── DEFAULT variant ── */
//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

//         @keyframes pc-shimmer {
//           0%   { background-position: -200% center; }
//           100% { background-position:  200% center; }
//         }
//         @keyframes pc-fade-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
//         @keyframes pc-added {
//           0%   { transform: scale(0.85); opacity: 0; }
//           60%  { transform: scale(1.04); }
//           100% { transform: scale(1);   opacity: 1; }
//         }
//         @keyframes pc-heart-pop {
//           0%   { transform: scale(1); }
//           40%  { transform: scale(1.35); }
//           100% { transform: scale(1); }
//         }

//         .pc-root {
//           position: relative;
//           background: ${bg};
//           border: 1px solid ${border};
//           border-radius: 14px;
//           overflow: hidden;
//           cursor: pointer;
//           transition: box-shadow 0.3s ease, transform 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s;
//           display: flex; flex-direction: column;
//           width: 100%;
//           font-family: 'DM Sans', sans-serif;
//           text-decoration: none; color: inherit;
//         }
//         .pc-root:hover {
//           box-shadow: ${shadow};
//           transform: translateY(-4px);
//           border-color: ${D ? "#383838" : "#d4d2ce"};
//         }
//         .pc-img-wrap { position: relative; overflow: hidden; background: ${bg2}; aspect-ratio: 3/4; width: 100%; }
//         .pc-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease; }
//         .pc-img-hover { opacity: 0; transition: opacity 0.45s ease; }
//         .pc-root:hover .pc-img-primary { transform: scale(1.06); }
//         .pc-root:hover .pc-img-hover { opacity: 1; }
//         .pc-overlay-actions { position: absolute; top: 12px; right: 12px; display: flex; flex-direction: column; gap: 8px; z-index: 3; }
//         .pc-action-btn {
//           width: 36px; height: 36px; border-radius: 10px;
//           background: ${D ? "rgba(26,26,26,0.92)" : "rgba(255,255,255,0.92)"};
//           backdrop-filter: blur(8px);
//           border: 1px solid ${D ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.6)"};
//           display: flex; align-items: center; justify-content: center;
//           cursor: pointer; color: ${ink2};
//           transition: background 0.2s, color 0.2s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s;
//           opacity: 0; transform: translateX(12px);
//           box-shadow: 0 2px 12px rgba(0,0,0,0.08);
//         }
//         .pc-root:hover .pc-action-btn { opacity: 1; transform: translateX(0); }
//         .pc-action-btn:nth-child(1) { transition-delay: 0ms; }
//         .pc-action-btn:nth-child(2) { transition-delay: 55ms; }
//         .pc-action-btn:nth-child(3) { transition-delay: 110ms; }
//         .pc-action-btn:hover {
//           background: ${accent}; color: #fff;
//           transform: translateX(0) scale(1.1) !important;
//           box-shadow: 0 6px 18px rgba(0,0,0,0.16);
//         }
//         .pc-action-btn.wishlisted { background: ${danger}; color: #fff; opacity: 1; transform: translateX(0); }
//         .pc-action-btn.wishlisted svg { animation: pc-heart-pop 0.35s ease; }
//         .pc-quick-add {
//           position: absolute; bottom: 0; left: 0; right: 0;
//           padding: 14px 14px;
//           background: ${D ? "rgba(26,26,26,0.95)" : "rgba(255,255,255,0.95)"};
//           backdrop-filter: blur(12px);
//           transform: translateY(100%);
//           transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
//           border-top: 1px solid ${D ? "rgba(45,45,45,0.8)" : "rgba(229,227,223,0.8)"};
//           z-index: 4;
//         }
//         .pc-root:hover .pc-quick-add { transform: translateY(0); }
//         .pc-qadd-btn {
//           width: 100%; height: 40px;
//           background: ${accent}; color: #fff; border: none;
//           border-radius: 8px; cursor: pointer;
//           font-family: 'DM Sans', sans-serif;
//           font-size: 0.68rem; font-weight: 500;
//           letter-spacing: 0.08em; text-transform: uppercase;
//           display: flex; align-items: center; justify-content: center; gap: 7px;
//           transition: background 0.2s, letter-spacing 0.25s;
//         }
//         .pc-qadd-btn:hover { background: ${accentHover}; letter-spacing: 0.14em; }
//         .pc-qadd-btn:disabled { background: ${ink3}; cursor: not-allowed; }
//         .pc-qadd-btn.added { background: ${green}; animation: pc-added 0.35s ease; }
//         .pc-size-btn {
//           height: 28px; min-width: 34px; padding: 0 8px;
//           border: 1px solid ${border}; border-radius: 6px;
//           background: ${bg}; color: ${ink2}; cursor: pointer;
//           font-family: 'DM Sans', sans-serif;
//           font-size: 0.62rem; font-weight: 500;
//           transition: all 0.18s ease;
//         }
//         .pc-size-btn:hover { border-color: ${accent}; color: ${accent}; }
//         .pc-size-btn.selected { border-color: ${accent}; background: ${accent}; color: #fff; }
//         .pc-size-btn:disabled { opacity: 0.5; cursor: not-allowed; }
//         .pc-badges { position: absolute; top: 12px; left: 12px; display: flex; flex-direction: column; gap: 5px; z-index: 3; }
//         .pc-stock-badge { position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 20; font-size: 0.6rem; font-weight: 600; z-index: 3; }
//         .pc-stock-badge.low { background: #FF9800; color: #fff; }
//         .pc-stock-badge.out { background: ${danger}; color: #fff; }
//         .pc-img-dots { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); display: flex; gap: 5px; z-index: 3; opacity: 0; transition: opacity 0.3s; }
//         .pc-root:hover .pc-img-dots { opacity: 1; }
//       `}</style>

//       <Link
//         to={href}
//         className="pc-root"
//         onMouseEnter={() => setHovered(true)}
//         onMouseLeave={() => setHovered(false)}
//       >
//         {/* ── IMAGE ── */}
//         <div className="pc-img-wrap">
//           {!imgLoaded && (
//             <div
//               style={{
//                 position: "absolute",
//                 inset: 0,
//                 background:
//                   "linear-gradient(90deg,#f0eeea 25%,#e8e6e2 50%,#f0eeea 75%)",
//                 backgroundSize: "200% 100%",
//                 animation: "pc-shimmer 1.4s ease infinite",
//               }}
//             />
//           )}
//           {currentImage && (
//             <img
//               src={currentImage}
//               alt={name}
//               className="pc-img pc-img-primary"
//               onLoad={() => setImgLoaded(true)}
//               style={{ opacity: imgLoaded ? 1 : 0 }}
//             />
//           )}
//           {!currentImage && (
//             <div
//               style={{
//                 position: "absolute",
//                 inset: 0,
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 gap: 8,
//               }}
//             >
//               <svg
//                 width="40"
//                 height="40"
//                 fill="none"
//                 stroke="#d4d2ce"
//                 strokeWidth="1.2"
//                 viewBox="0 0 24 24"
//               >
//                 <rect x="3" y="3" width="18" height="18" rx="3" />
//                 <circle cx="8.5" cy="8.5" r="1.5" />
//                 <polyline points="21 15 16 10 5 21" />
//               </svg>
//               <span
//                 style={{
//                   fontSize: "0.62rem",
//                   color: "#bbb",
//                   fontFamily: "'DM Sans',sans-serif",
//                 }}
//               >
//                 No Image
//               </span>
//             </div>
//           )}
//           {hoverImage && (
//             <img
//               src={hoverImage}
//               alt={`${name} alt`}
//               className="pc-img pc-img-hover"
//               style={{ zIndex: 1 }}
//             />
//           )}
//           {allImages.length > 1 && (
//             <div className="pc-img-dots">
//               {allImages.map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     e.stopPropagation();
//                     setImgIndex(i);
//                   }}
//                   style={{
//                     width: imgIndex === i ? 16 : 6,
//                     height: 6,
//                     borderRadius: 99,
//                     border: "none",
//                     padding: 0,
//                     background: imgIndex === i ? accent : "rgba(26,26,26,0.3)",
//                     cursor: "pointer",
//                     transition: "all 0.25s ease",
//                   }}
//                 />
//               ))}
//             </div>
//           )}
//           <div className="pc-badges">
//             {badge && (
//               <CardBadge text={badge} variant={badgeVariant} isDark={isDark} />
//             )}
//             {discount && (
//               <CardBadge
//                 text={`−${discount}%`}
//                 variant="sale"
//                 isDark={isDark}
//               />
//             )}
//           </div>
//           {!inStock && <span className="pc-stock-badge out">Out of Stock</span>}
//           {lowStock && inStock && (
//             <span className="pc-stock-badge low">Only {stock} left</span>
//           )}
//           <div className="pc-overlay-actions">
//             <button
//               className={`pc-action-btn${inWishlist ? " wishlisted" : ""}`}
//               onClick={handleWishlist}
//               title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
//             >
//               <svg
//                 width="15"
//                 height="15"
//                 fill={inWishlist ? "currentColor" : "none"}
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//               </svg>
//             </button>
//             {onQuickView && (
//               <button
//                 className="pc-action-btn"
//                 onClick={handleQuickView}
//                 title="Quick view"
//               >
//                 <svg
//                   width="15"
//                   height="15"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
//                   <circle cx="12" cy="12" r="3" />
//                 </svg>
//               </button>
//             )}
//             <button
//               className="pc-action-btn"
//               title="Share"
//               onClick={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//               }}
//             >
//               <svg
//                 width="14"
//                 height="14"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <circle cx="18" cy="5" r="3" />
//                 <circle cx="6" cy="12" r="3" />
//                 <circle cx="18" cy="19" r="3" />
//                 <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
//                 <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
//               </svg>
//             </button>
//           </div>
//           {showQuickAdd && (
//             <div className="pc-quick-add">
//               {sizes.length > 0 && (
//                 <div
//                   style={{
//                     display: "flex",
//                     gap: 5,
//                     flexWrap: "wrap",
//                     marginBottom: 9,
//                   }}
//                 >
//                   {sizes.map((sz) => (
//                     <button
//                       key={sz}
//                       className={`pc-size-btn${selectedSize === sz ? " selected" : ""}`}
//                       onClick={(e) => {
//                         e.preventDefault();
//                         e.stopPropagation();
//                         setSelectedSize(sz === selectedSize ? null : sz);
//                       }}
//                       disabled={!inStock}
//                     >
//                       {sz}
//                     </button>
//                   ))}
//                 </div>
//               )}
//               <button
//                 className={`pc-qadd-btn${addedToCart ? " added" : ""}`}
//                 onClick={handleAddToCart}
//                 disabled={!inStock}
//               >
//                 {addedToCart ? (
//                   <>
//                     {" "}
//                     <svg
//                       width="13"
//                       height="13"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2.5"
//                       viewBox="0 0 24 24"
//                     >
//                       <polyline points="20 6 9 17 4 12" />
//                     </svg>{" "}
//                     Added to Cart{" "}
//                   </>
//                 ) : !inStock ? (
//                   "Out of Stock"
//                 ) : (
//                   <>
//                     {" "}
//                     <svg
//                       width="13"
//                       height="13"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//                       <line x1="3" y1="6" x2="21" y2="6" />
//                       <path d="M16 10a4 4 0 0 1-8 0" />
//                     </svg>{" "}
//                     Add to Cart{" "}
//                   </>
//                 )}
//               </button>
//             </div>
//           )}
//         </div>

//         {/* ── INFO ── */}
//         <div
//           style={{
//             padding: "14px 16px 18px",
//             display: "flex",
//             flexDirection: "column",
//             gap: 6,
//             flex: 1,
//           }}
//         >
//           <p
//             style={{
//               fontSize: "0.58rem",
//               fontWeight: 600,
//               letterSpacing: "0.22em",
//               textTransform: "uppercase",
//               color: ink3,
//             }}
//           >
//             {brand}
//           </p>
//           <h3
//             style={{
//               fontFamily: "'DM Serif Display', serif",
//               fontSize: "clamp(0.9rem,1.5vw,1.05rem)",
//               fontStyle: "italic",
//               color: ink,
//               lineHeight: 1.3,
//               overflow: "hidden",
//               display: "-webkit-box",
//               WebkitLineClamp: 2,
//               WebkitBoxOrient: "vertical",
//             }}
//           >
//             {name}
//           </h3>
//           {rating > 0 && <Stars rating={rating} count={reviewCount} />}
//           {colors.length > 0 && (
//             <div
//               style={{
//                 display: "flex",
//                 gap: 5,
//                 alignItems: "center",
//                 flexWrap: "wrap",
//                 marginTop: 2,
//               }}
//             >
//               {colors.slice(0, 6).map((c) => (
//                 <Swatch
//                   key={c}
//                   color={c}
//                   selected={selectedColor === c}
//                   onClick={setSelectedColor}
//                   isDark={isDark}
//                 />
//               ))}
//               {colors.length > 6 && (
//                 <span style={{ fontSize: "0.6rem", color: ink3 }}>
//                   +{colors.length - 6}
//                 </span>
//               )}
//             </div>
//           )}
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 8,
//               marginTop: "auto",
//               paddingTop: 6,
//             }}
//           >
//             <span
//               style={{
//                 fontFamily: "'DM Serif Display',serif",
//                 fontSize: "1.1rem",
//                 fontStyle: "italic",
//                 color: ink,
//                 lineHeight: 1,
//               }}
//             >
//               ₹
//               {typeof price === "number"
//                 ? price.toLocaleString("en-IN")
//                 : price}
//             </span>
//             {originalPrice && originalPrice > price && (
//               <span
//                 style={{
//                   fontSize: "0.75rem",
//                   color: ink3,
//                   textDecoration: "line-through",
//                   fontFamily: "'DM Sans',sans-serif",
//                 }}
//               >
//                 ₹{originalPrice.toLocaleString("en-IN")}
//               </span>
//             )}
//           </div>
//         </div>
//       </Link>
//     </>
//   );
// }

// /* ── COMPACT & HORIZONTAL variants (same as before, with context integration) ── */
// function CompactCard({
//   product,
//   currentImage,
//   inWishlist,
//   onWishlist,
//   href,
//   isDark,
// }) {
//   const {
//     name = "Product",
//     brand = "StyleSphere",
//     price = 0,
//     originalPrice,
//     badge,
//     badgeVariant = "dark",
//   } = product || {};
//   const [hov, setHov] = useState(false);
//   const [imgOk, setImgOk] = useState(false);
//   const border = isDark ? "#2d2d2d" : "#e8e6e2";
//   const bg = isDark ? "#0f0f0f" : "#fff";
//   const bg2 = isDark ? "#1a1a1a" : "#f6f5f3";
//   const ink = isDark ? "#f0f0f0" : "#1a1a1a";
//   const ink3 = isDark ? "#666" : "#999";

//   return (
//     <Link
//       to={href}
//       onMouseEnter={() => setHov(true)}
//       onMouseLeave={() => setHov(false)}
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         background: bg,
//         border: `1px solid ${border}`,
//         borderRadius: 10,
//         overflow: "hidden",
//         textDecoration: "none",
//         color: "inherit",
//         transition:
//           "box-shadow 0.25s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)",
//         boxShadow: hov ? "0 10px 30px rgba(0,0,0,0.09)" : "none",
//         transform: hov ? "translateY(-3px)" : "none",
//         cursor: "pointer",
//         width: "100%",
//       }}
//     >
//       <div
//         style={{
//           position: "relative",
//           aspectRatio: "1/1",
//           overflow: "hidden",
//           background: bg2,
//         }}
//       >
//         {!imgOk && (
//           <div style={{ position: "absolute", inset: 0, background: bg2 }} />
//         )}
//         {currentImage && (
//           <img
//             src={currentImage}
//             alt={name}
//             onLoad={() => setImgOk(true)}
//             style={{
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               transform: hov ? "scale(1.06)" : "scale(1)",
//               transition: "transform 0.45s ease",
//               opacity: imgOk ? 1 : 0,
//             }}
//           />
//         )}
//         {badge && (
//           <div style={{ position: "absolute", top: 8, left: 8 }}>
//             <CardBadge text={badge} variant={badgeVariant} isDark={isDark} />
//           </div>
//         )}
//         <button
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             onWishlist?.(e);
//           }}
//           style={{
//             position: "absolute",
//             top: 8,
//             right: 8,
//             width: 28,
//             height: 28,
//             borderRadius: 8,
//             border: "none",
//             background: isDark ? "rgba(26,26,26,0.9)" : "rgba(255,255,255,0.9)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             cursor: "pointer",
//             opacity: hov ? 1 : 0,
//             transition: "opacity 0.2s",
//             color: inWishlist ? "#dc2626" : ink3,
//           }}
//         >
//           <svg
//             width="13"
//             height="13"
//             fill={inWishlist ? "currentColor" : "none"}
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//           </svg>
//         </button>
//       </div>
//       <div style={{ padding: "10px 12px 12px" }}>
//         <p
//           style={{
//             fontSize: "0.55rem",
//             fontWeight: 600,
//             letterSpacing: "0.2em",
//             textTransform: "uppercase",
//             color: ink3,
//             marginBottom: 3,
//           }}
//         >
//           {brand}
//         </p>
//         <p
//           style={{
//             fontFamily: "'DM Serif Display',serif",
//             fontSize: "0.88rem",
//             fontStyle: "italic",
//             color: ink,
//             lineHeight: 1.3,
//             marginBottom: 6,
//             overflow: "hidden",
//             display: "-webkit-box",
//             WebkitLineClamp: 1,
//             WebkitBoxOrient: "vertical",
//           }}
//         >
//           {name}
//         </p>
//         <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
//           <span
//             style={{
//               fontFamily: "'DM Serif Display',serif",
//               fontSize: "0.95rem",
//               fontStyle: "italic",
//               color: ink,
//             }}
//           >
//             ₹{price.toLocaleString("en-IN")}
//           </span>
//           {originalPrice && originalPrice > price && (
//             <span
//               style={{
//                 fontSize: "0.7rem",
//                 color: ink3,
//                 textDecoration: "line-through",
//               }}
//             >
//               ₹{originalPrice.toLocaleString("en-IN")}
//             </span>
//           )}
//         </div>
//       </div>
//     </Link>
//   );
// }

// function HorizontalCard({
//   product,
//   currentImage,
//   hoverImage,
//   inWishlist,
//   onWishlist,
//   onAddToCart,
//   onQuickView,
//   addedToCart,
//   href,
//   selectedColor,
//   setSelectedColor,
//   selectedSize,
//   setSelectedSize,
//   isDark,
// }) {
//   const {
//     name = "Product",
//     brand = "StyleSphere",
//     price = 0,
//     originalPrice,
//     rating,
//     reviewCount,
//     badge,
//     badgeVariant = "dark",
//     colors = [],
//     sizes = [],
//   } = product || {};
//   const [hov, setHov] = useState(false);
//   const [imgOk, setImgOk] = useState(false);
//   const border = isDark ? "#2d2d2d" : "#e8e6e2";
//   const bg = isDark ? "#0f0f0f" : "#fff";
//   const bg2 = isDark ? "#1a1a1a" : "#f6f5f3";
//   const ink = isDark ? "#f0f0f0" : "#1a1a1a";
//   const ink2 = isDark ? "#a0a0a0" : "#555";
//   const ink3 = isDark ? "#666" : "#999";
//   const accent = "#e85d04";
//   const green = "#16a34a";

//   return (
//     <Link
//       to={href}
//       onMouseEnter={() => setHov(true)}
//       onMouseLeave={() => setHov(false)}
//       style={{
//         display: "flex",
//         flexDirection: "row",
//         background: bg,
//         border: `1px solid ${border}`,
//         borderRadius: 14,
//         overflow: "hidden",
//         textDecoration: "none",
//         color: "inherit",
//         transition:
//           "box-shadow 0.3s, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
//         boxShadow: hov ? "0 12px 36px rgba(0,0,0,0.09)" : "none",
//         transform: hov ? "translateY(-3px)" : "none",
//         width: "100%",
//       }}
//     >
//       <div
//         style={{
//           position: "relative",
//           width: "clamp(100px,30%,180px)",
//           flexShrink: 0,
//           overflow: "hidden",
//           background: bg2,
//         }}
//       >
//         {!imgOk && (
//           <div style={{ position: "absolute", inset: 0, background: bg2 }} />
//         )}
//         {currentImage && (
//           <img
//             src={currentImage}
//             alt={name}
//             onLoad={() => setImgOk(true)}
//             style={{
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               transform: hov ? "scale(1.06)" : "scale(1)",
//               transition: "transform 0.5s ease",
//               opacity: imgOk ? 1 : 0,
//             }}
//           />
//         )}
//         {hoverImage && (
//           <img
//             src={hoverImage}
//             alt={`${name} alt`}
//             style={{
//               position: "absolute",
//               inset: 0,
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               opacity: hov ? 1 : 0,
//               transition: "opacity 0.4s ease",
//             }}
//           />
//         )}
//         {badge && (
//           <div style={{ position: "absolute", top: 10, left: 10 }}>
//             <CardBadge text={badge} variant={badgeVariant} isDark={isDark} />
//           </div>
//         )}
//       </div>
//       <div
//         style={{
//           flex: 1,
//           padding: "18px 20px",
//           display: "flex",
//           flexDirection: "column",
//           gap: 8,
//         }}
//       >
//         <div
//           style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "flex-start",
//           }}
//         >
//           <div>
//             <p
//               style={{
//                 fontSize: "0.56rem",
//                 fontWeight: 600,
//                 letterSpacing: "0.22em",
//                 textTransform: "uppercase",
//                 color: ink3,
//                 marginBottom: 4,
//               }}
//             >
//               {brand}
//             </p>
//             <h3
//               style={{
//                 fontFamily: "'DM Serif Display',serif",
//                 fontSize: "clamp(1rem,2vw,1.2rem)",
//                 fontStyle: "italic",
//                 color: ink,
//                 lineHeight: 1.25,
//               }}
//             >
//               {name}
//             </h3>
//           </div>
//           <button
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               onWishlist?.(e);
//             }}
//             style={{
//               width: 34,
//               height: 34,
//               borderRadius: 9,
//               border: `1px solid ${border}`,
//               background: inWishlist ? danger : bg,
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               cursor: "pointer",
//               color: inWishlist ? "#fff" : ink3,
//               transition: "all 0.2s",
//               flexShrink: 0,
//               marginLeft: 12,
//             }}
//           >
//             <svg
//               width="14"
//               height="14"
//               fill={inWishlist ? "currentColor" : "none"}
//               stroke="currentColor"
//               strokeWidth="2"
//               viewBox="0 0 24 24"
//             >
//               <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//             </svg>
//           </button>
//         </div>
//         {rating > 0 && <Stars rating={rating} count={reviewCount} />}
//         {colors.length > 0 && (
//           <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
//             {colors.map((c) => (
//               <Swatch
//                 key={c}
//                 color={c}
//                 selected={selectedColor === c}
//                 onClick={setSelectedColor}
//                 isDark={isDark}
//               />
//             ))}
//           </div>
//         )}
//         {sizes.length > 0 && (
//           <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
//             {sizes.map((sz) => (
//               <button
//                 key={sz}
//                 onClick={(e) => {
//                   e.preventDefault();
//                   e.stopPropagation();
//                   setSelectedSize(sz === selectedSize ? null : sz);
//                 }}
//                 style={{
//                   height: 28,
//                   minWidth: 34,
//                   padding: "0 8px",
//                   border: `1px solid ${selectedSize === sz ? accent : border}`,
//                   borderRadius: 6,
//                   background: selectedSize === sz ? accent : bg,
//                   color: selectedSize === sz ? "#fff" : ink2,
//                   cursor: "pointer",
//                   fontFamily: "'DM Sans',sans-serif",
//                   fontSize: "0.62rem",
//                   fontWeight: 500,
//                   transition: "all 0.18s",
//                 }}
//               >
//                 {sz}
//               </button>
//             ))}
//           </div>
//         )}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             marginTop: "auto",
//             paddingTop: 4,
//             flexWrap: "wrap",
//             gap: 10,
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//             <span
//               style={{
//                 fontFamily: "'DM Serif Display',serif",
//                 fontSize: "1.15rem",
//                 fontStyle: "italic",
//                 color: ink,
//               }}
//             >
//               ₹{price.toLocaleString("en-IN")}
//             </span>
//             {originalPrice && originalPrice > price && (
//               <span
//                 style={{
//                   fontSize: "0.75rem",
//                   color: ink3,
//                   textDecoration: "line-through",
//                 }}
//               >
//                 ₹{originalPrice.toLocaleString("en-IN")}
//               </span>
//             )}
//           </div>
//           <button
//             onClick={(e) => {
//               e.preventDefault();
//               e.stopPropagation();
//               onAddToCart?.(e);
//             }}
//             style={{
//               height: 36,
//               padding: "0 18px",
//               borderRadius: 8,
//               border: "none",
//               background: addedToCart ? green : accent,
//               color: "#fff",
//               fontFamily: "'DM Sans',sans-serif",
//               fontSize: "0.68rem",
//               fontWeight: 500,
//               letterSpacing: "0.07em",
//               textTransform: "uppercase",
//               cursor: "pointer",
//               display: "flex",
//               alignItems: "center",
//               gap: 6,
//               transition: "background 0.2s, letter-spacing 0.22s",
//               animation: addedToCart ? "pc-added 0.35s ease" : "none",
//             }}
//           >
//             {addedToCart ? (
//               <>
//                 {" "}
//                 <svg
//                   width="12"
//                   height="12"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2.5"
//                   viewBox="0 0 24 24"
//                 >
//                   <polyline points="20 6 9 17 4 12" />
//                 </svg>{" "}
//                 Added{" "}
//               </>
//             ) : (
//               <>
//                 {" "}
//                 <svg
//                   width="12"
//                   height="12"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   viewBox="0 0 24 24"
//                 >
//                   <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//                   <line x1="3" y1="6" x2="21" y2="6" />
//                   <path d="M16 10a4 4 0 0 1-8 0" />
//                 </svg>{" "}
//                 Add to Cart{" "}
//               </>
//             )}
//           </button>
//         </div>
//       </div>
//     </Link>
//   );
// }

// export function ProductGrid({ children, columns = 4, gap = 20 }) {
//   return (
//     <>
//       <style>{`
//         .pc-grid { display: grid; grid-template-columns: repeat(${columns}, 1fr); gap: ${gap}px; width: 100%; }
//         @media (max-width: 1280px) { .pc-grid { grid-template-columns: repeat(${Math.min(columns, 3)}, 1fr); } }
//         @media (max-width: 1024px) { .pc-grid { grid-template-columns: repeat(${Math.min(columns, 2)}, 1fr); } }
//         @media (max-width: 640px)  { .pc-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }
//         @media (max-width: 380px)  { .pc-grid { grid-template-columns: 1fr; } }
//       `}</style>
//       <div className="pc-grid">{children}</div>
//     </>
//   );
// }

// src/components/common/ProductCard.jsx
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useTheme } from "../../context/ThemeContext";

/**
 * StyleSphere — ProductCard.jsx (Context Integrated)
 *
 * Props:
 *   product: {
 *     id: string|number,
 *     name: string,
 *     brand: string,
 *     price: number,
 *     originalPrice?: number,
 *     image: string,
 *     images?: string[],
 *     rating?: number,
 *     reviewCount?: number,
 *     colors?: string[],
 *     sizes?: string[],
 *     stock?: number,
 *     variant?: { size?: string, color?: string }
 *   },
 *   href?: string,
 *   variant?: "default" | "compact" | "horizontal",
 *   showQuickAdd?: boolean,
 *   onQuickView?: fn
 */

/* ── Star rating ── */
function Stars({ rating = 0, count }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      <div style={{ display: "flex", gap: 2 }}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill =
            i <= Math.floor(rating) ? 1 : i - 1 < rating ? rating - (i - 1) : 0;
          return (
            <svg
              key={i}
              width="11"
              height="11"
              viewBox="0 0 24 24"
              style={{ flexShrink: 0 }}
            >
              <defs>
                <linearGradient id={`sg-${i}-${rating}`}>
                  <stop offset={`${fill * 100}%`} stopColor="#1a1a1a" />
                  <stop offset={`${fill * 100}%`} stopColor="#d4d2ce" />
                </linearGradient>
              </defs>
              <polygon
                points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                fill={`url(#sg-${i}-${rating})`}
                stroke="none"
              />
            </svg>
          );
        })}
      </div>
      {count !== undefined && (
        <span
          style={{
            fontSize: "0.65rem",
            color: "#aaa",
            fontFamily: "'DM Sans',sans-serif",
          }}
        >
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
}

/* ── Color swatch ── */
function Swatch({ color, selected, onClick, isDark }) {
  const border = isDark ? "#333" : "#1a1a1a";
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick && onClick(color);
      }}
      title={color}
      style={{
        width: 16,
        height: 16,
        borderRadius: "50%",
        background: color,
        border: selected ? `2px solid ${border}` : "2px solid transparent",
        outline: selected ? `2px solid ${isDark ? "#fff" : "#000"}` : "none",
        outlineOffset: selected ? "-3px" : 0,
        cursor: "pointer",
        flexShrink: 0,
        transition:
          "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), border-color 0.2s",
        transform: selected ? "scale(1.2)" : "scale(1)",
        padding: 0,
      }}
    />
  );
}

/* ── Badge pill ── */
function CardBadge({ text, variant = "dark", isDark }) {
  const styles = {
    dark: { bg: isDark ? "#333" : "#1a1a1a", color: "#fff" },
    light: {
      bg: isDark ? "#242424" : "#f6f5f3",
      color: isDark ? "#fff" : "#1a1a1a",
    },
    ai: { bg: isDark ? "#333" : "#1a1a1a", color: "#fff", shimmer: true },
    sale: { bg: "#c0392b", color: "#fff" },
  };
  const s = styles[variant] || styles.dark;
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "4px 10px",
        background: s.bg,
        color: s.color,
        borderRadius: 100,
        fontSize: "0.55rem",
        fontWeight: 600,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        fontFamily: "'DM Sans', sans-serif",
        userSelect: "none",
      }}
    >
      {variant === "ai" && (
        <>
          <svg
            width="9"
            height="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 0 6h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1 0-6h1V6a4 4 0 0 1 4-4z" />
          </svg>
          <span
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(105deg,transparent 35%,rgba(255,255,255,0.18) 50%,transparent 65%)",
              backgroundSize: "200% 100%",
              animation: "pc-shimmer 2.2s linear infinite",
              borderRadius: "inherit",
            }}
          />
        </>
      )}
      <span style={{ position: "relative", zIndex: 1 }}>{text}</span>
    </div>
  );
}

/* ── Discount pct ── */
function discountPct(price, original) {
  if (!original || original <= price) return null;
  return Math.round((1 - price / original) * 100);
}

/* ══════════════════════════════════════════
   MAIN PRODUCT CARD
══════════════════════════════════════════ */
export default function ProductCard({
  product,
  href = "#",
  variant = "default",
  showQuickAdd = true,
  onQuickView,
}) {
  // ✅ Extract product props with fallbacks
  const {
    id,
    name = "Product Name",
    brand = "StyleSphere",
    price = 0,
    originalPrice,
    image,
    images = [],
    rating = 0,
    reviewCount,
    badge,
    badgeVariant = "dark",
    colors = [],
    sizes = [],
    stock,
    productVariant: initialVariant = {},
  } = product || {};

  // ✅ Context hooks - CRITICAL FIX
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { isDark } = useTheme();

  // Local state
  const [hovered, setHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(
    initialVariant.color || colors[0] || null,
  );
  const [selectedSize, setSelectedSize] = useState(
    initialVariant.size || sizes[0] || null,
  );
  const [addedToCart, setAddedToCart] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);

  // ✅ Derived values - CRITICAL: Use context for wishlist state
  const allImages = [image, ...images].filter(Boolean);
  const currentImage = allImages[imgIndex] || null;
  const hoverImage = allImages[1] || null;
  const inWishlist = isInWishlist?.(id) || false; // ✅ Use context, not local state
  const inStock = stock ? stock > 0 : true;
  const lowStock = stock && stock <= 5 && stock > 0;
  const discount = discountPct(price, originalPrice);
  const currency = "₹";

  // ✅ Wishlist toggle - CRITICAL FIX
  const handleWishlist = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!id) {
      console.warn("⚠️ ProductCard: product missing id", product);
      return;
    }
    // ✅ Pass full product to context with normalized ID
    toggleWishlist?.({
      ...product,
      id: String(id),
    });
  };

  // ✅ Add to cart handler
  const handleAddToCart = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!inStock) return;
    const variant = {
      size: selectedSize,
      color: selectedColor,
    };
    addToCart?.(product, 1, variant);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2200);
  };

  // Quick view handler
  const handleQuickView = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    onQuickView?.(product);
  };

  // Theme-based colors
  const D = isDark;
  const bg = D ? "#0f0f0f" : "#ffffff";
  const bg2 = D ? "#1a1a1a" : "#f8f7f5";
  const border = D ? "#2d2d2d" : "#e8e6e2";
  const ink = D ? "#f0f0f0" : "#1a1a1a";
  const ink2 = D ? "#a0a0a0" : "#555";
  const ink3 = D ? "#666" : "#999";
  const accent = "#e85d04";
  const accentHover = "#d44e00";
  const green = "#16a34a";
  const danger = "#dc2626";
  const shadow = D
    ? "0 8px 32px rgba(0,0,0,0.6)"
    : "0 8px 32px rgba(0,0,0,0.12)";

  /* ── HORIZONTAL variant ── */
  if (variant === "horizontal") {
    return (
      <HorizontalCard
        product={product}
        currentImage={currentImage}
        hoverImage={hoverImage}
        inWishlist={inWishlist}
        onWishlist={handleWishlist}
        onAddToCart={handleAddToCart}
        onQuickView={handleQuickView}
        addedToCart={addedToCart}
        href={href}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
        isDark={isDark}
      />
    );
  }

  /* ── COMPACT variant ── */
  if (variant === "compact") {
    return (
      <CompactCard
        product={product}
        currentImage={currentImage}
        inWishlist={inWishlist}
        onWishlist={handleWishlist}
        href={href}
        isDark={isDark}
      />
    );
  }

  /* ── DEFAULT variant ── */
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes pc-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes pc-fade-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pc-added {
          0%   { transform: scale(0.85); opacity: 0; }
          60%  { transform: scale(1.04); }
          100% { transform: scale(1);   opacity: 1; }
        }
        @keyframes pc-heart-pop {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.35); }
          100% { transform: scale(1); }
        }
        .pc-root {
          position: relative;
          background: ${bg};
          border: 1px solid ${border};
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          transition: box-shadow 0.3s ease, transform 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s;
          display: flex; flex-direction: column;
          width: 100%;
          font-family: 'DM Sans', sans-serif;
          text-decoration: none; color: inherit;
        }
        .pc-root:hover {
          box-shadow: ${shadow};
          transform: translateY(-4px);
          border-color: ${D ? "#383838" : "#d4d2ce"};
        }
        .pc-img-wrap { position: relative; overflow: hidden; background: ${bg2}; aspect-ratio: 3/4; width: 100%; }
        .pc-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease; }
        .pc-img-hover { opacity: 0; transition: opacity 0.45s ease; }
        .pc-root:hover .pc-img-primary { transform: scale(1.06); }
        .pc-root:hover .pc-img-hover { opacity: 1; }
        .pc-overlay-actions { position: absolute; top: 12px; right: 12px; display: flex; flex-direction: column; gap: 8px; z-index: 3; }
        .pc-action-btn {
          width: 36px; height: 36px; border-radius: 10px;
          background: ${D ? "rgba(26,26,26,0.92)" : "rgba(255,255,255,0.92)"};
          backdrop-filter: blur(8px);
          border: 1px solid ${D ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.6)"};
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: ${ink2};
          transition: background 0.2s, color 0.2s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s;
          opacity: 0; transform: translateX(12px);
          box-shadow: 0 2px 12px rgba(0,0,0,0.08);
        }
        .pc-root:hover .pc-action-btn { opacity: 1; transform: translateX(0); }
        .pc-action-btn:nth-child(1) { transition-delay: 0ms; }
        .pc-action-btn:nth-child(2) { transition-delay: 55ms; }
        .pc-action-btn:nth-child(3) { transition-delay: 110ms; }
        .pc-action-btn:hover {
          background: ${accent}; color: #fff;
          transform: translateX(0) scale(1.1) !important;
          box-shadow: 0 6px 18px rgba(0,0,0,0.16);
        }
        .pc-action-btn.wishlisted { background: ${danger}; color: #fff; opacity: 1; transform: translateX(0); }
        .pc-action-btn.wishlisted svg { animation: pc-heart-pop 0.35s ease; }
        .pc-quick-add {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 14px 14px;
          background: ${D ? "rgba(26,26,26,0.95)" : "rgba(255,255,255,0.95)"};
          backdrop-filter: blur(12px);
          transform: translateY(100%);
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1);
          border-top: 1px solid ${D ? "rgba(45,45,45,0.8)" : "rgba(229,227,223,0.8)"};
          z-index: 4;
        }
        .pc-root:hover .pc-quick-add { transform: translateY(0); }
        .pc-qadd-btn {
          width: 100%; height: 40px;
          background: ${accent}; color: #fff; border: none;
          border-radius: 8px; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.68rem; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
          display: flex; align-items: center; justify-content: center; gap: 7px;
          transition: background 0.2s, letter-spacing 0.25s;
        }
        .pc-qadd-btn:hover { background: ${accentHover}; letter-spacing: 0.14em; }
        .pc-qadd-btn:disabled { background: ${ink3}; cursor: not-allowed; }
        .pc-qadd-btn.added { background: ${green}; animation: pc-added 0.35s ease; }
        .pc-size-btn {
          height: 28px; min-width: 34px; padding: 0 8px;
          border: 1px solid ${border}; border-radius: 6px;
          background: ${bg}; color: ${ink2}; cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 0.62rem; font-weight: 500;
          transition: all 0.18s ease;
        }
        .pc-size-btn:hover { border-color: ${accent}; color: ${accent}; }
        .pc-size-btn.selected { border-color: ${accent}; background: ${accent}; color: #fff; }
        .pc-size-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .pc-badges { position: absolute; top: 12px; left: 12px; display: flex; flex-direction: column; gap: 5px; z-index: 3; }
        .pc-stock-badge { position: absolute; top: 12px; right: 12px; padding: 4px 10px; border-radius: 20; font-size: 0.6rem; font-weight: 600; z-index: 3; }
        .pc-stock-badge.low { background: #FF9800; color: #fff; }
        .pc-stock-badge.out { background: ${danger}; color: #fff; }
        .pc-img-dots { position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%); display: flex; gap: 5px; z-index: 3; opacity: 0; transition: opacity 0.3s; }
        .pc-root:hover .pc-img-dots { opacity: 1; }
      `}</style>

      <Link
        to={href}
        className="pc-root"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* ── IMAGE ── */}
        <div className="pc-img-wrap">
          {!imgLoaded && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(90deg,#f0eeea 25%,#e8e6e2 50%,#f0eeea 75%)",
                backgroundSize: "200% 100%",
                animation: "pc-shimmer 1.4s ease infinite",
              }}
            />
          )}
          {currentImage && (
            <img
              src={currentImage}
              alt={name}
              className="pc-img pc-img-primary"
              onLoad={() => setImgLoaded(true)}
              style={{ opacity: imgLoaded ? 1 : 0 }}
            />
          )}
          {!currentImage && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <svg
                width="40"
                height="40"
                fill="none"
                stroke="#d4d2ce"
                strokeWidth="1.2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span
                style={{
                  fontSize: "0.62rem",
                  color: "#bbb",
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                No Image
              </span>
            </div>
          )}
          {hoverImage && (
            <img
              src={hoverImage}
              alt={`${name} alt`}
              className="pc-img pc-img-hover"
              style={{ zIndex: 1 }}
            />
          )}
          {allImages.length > 1 && (
            <div className="pc-img-dots">
              {allImages.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setImgIndex(i);
                  }}
                  style={{
                    width: imgIndex === i ? 16 : 6,
                    height: 6,
                    borderRadius: 99,
                    border: "none",
                    padding: 0,
                    background: imgIndex === i ? accent : "rgba(26,26,26,0.3)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                />
              ))}
            </div>
          )}
          <div className="pc-badges">
            {badge && (
              <CardBadge text={badge} variant={badgeVariant} isDark={isDark} />
            )}
            {discount && (
              <CardBadge
                text={`−${discount}%`}
                variant="sale"
                isDark={isDark}
              />
            )}
          </div>
          {!inStock && <span className="pc-stock-badge out">Out of Stock</span>}
          {lowStock && inStock && (
            <span className="pc-stock-badge low">Only {stock} left</span>
          )}
          <div className="pc-overlay-actions">
            {/* ✅ FIXED: Heart button uses context */}
            <button
              className={`pc-action-btn${inWishlist ? " wishlisted" : ""}`}
              onClick={handleWishlist}
              title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              type="button"
            >
              <svg
                width="15"
                height="15"
                fill={inWishlist ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
            {onQuickView && (
              <button
                className="pc-action-btn"
                onClick={handleQuickView}
                title="Quick view"
              >
                <svg
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            )}
            <button
              className="pc-action-btn"
              title="Share"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            </button>
          </div>
          {showQuickAdd && (
            <div className="pc-quick-add">
              {sizes.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    gap: 5,
                    flexWrap: "wrap",
                    marginBottom: 9,
                  }}
                >
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      className={`pc-size-btn${selectedSize === sz ? " selected" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSelectedSize(sz === selectedSize ? null : sz);
                      }}
                      disabled={!inStock}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              )}
              <button
                className={`pc-qadd-btn${addedToCart ? " added" : ""}`}
                onClick={handleAddToCart}
                disabled={!inStock}
              >
                {addedToCart ? (
                  <>
                    {" "}
                    <svg
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>{" "}
                    Added to Cart{" "}
                  </>
                ) : !inStock ? (
                  "Out of Stock"
                ) : (
                  <>
                    {" "}
                    <svg
                      width="13"
                      height="13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>{" "}
                    Add to Cart{" "}
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* ── INFO ── */}
        <div
          style={{
            padding: "14px 16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
            flex: 1,
          }}
        >
          <p
            style={{
              fontSize: "0.58rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: ink3,
            }}
          >
            {brand}
          </p>
          <h3
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(0.9rem,1.5vw,1.05rem)",
              fontStyle: "italic",
              color: ink,
              lineHeight: 1.3,
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {name}
          </h3>
          {rating > 0 && <Stars rating={rating} count={reviewCount} />}
          {colors.length > 0 && (
            <div
              style={{
                display: "flex",
                gap: 5,
                alignItems: "center",
                flexWrap: "wrap",
                marginTop: 2,
              }}
            >
              {colors.slice(0, 6).map((c) => (
                <Swatch
                  key={c}
                  color={c}
                  selected={selectedColor === c}
                  onClick={setSelectedColor}
                  isDark={isDark}
                />
              ))}
              {colors.length > 6 && (
                <span style={{ fontSize: "0.6rem", color: ink3 }}>
                  +{colors.length - 6}
                </span>
              )}
            </div>
          )}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: "auto",
              paddingTop: 6,
            }}
          >
            <span
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "1.1rem",
                fontStyle: "italic",
                color: ink,
                lineHeight: 1,
              }}
            >
              ₹
              {typeof price === "number"
                ? price.toLocaleString("en-IN")
                : price}
            </span>
            {originalPrice && originalPrice > price && (
              <span
                style={{
                  fontSize: "0.75rem",
                  color: ink3,
                  textDecoration: "line-through",
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>
      </Link>
    </>
  );
}

/* ── COMPACT variant ── */
function CompactCard({
  product,
  currentImage,
  inWishlist,
  onWishlist,
  href,
  isDark,
}) {
  const {
    name = "Product",
    brand = "StyleSphere",
    price = 0,
    originalPrice,
    badge,
    badgeVariant = "dark",
  } = product || {};
  const [hov, setHov] = useState(false);
  const [imgOk, setImgOk] = useState(false);
  const border = isDark ? "#2d2d2d" : "#e8e6e2";
  const bg = isDark ? "#0f0f0f" : "#fff";
  const bg2 = isDark ? "#1a1a1a" : "#f6f5f3";
  const ink = isDark ? "#f0f0f0" : "#1a1a1a";
  const ink3 = isDark ? "#666" : "#999";

  return (
    <Link
      to={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 10,
        overflow: "hidden",
        textDecoration: "none",
        color: "inherit",
        transition:
          "box-shadow 0.25s, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        boxShadow: hov ? "0 10px 30px rgba(0,0,0,0.09)" : "none",
        transform: hov ? "translateY(-3px)" : "none",
        cursor: "pointer",
        width: "100%",
      }}
    >
      <div
        style={{
          position: "relative",
          aspectRatio: "1/1",
          overflow: "hidden",
          background: bg2,
        }}
      >
        {!imgOk && (
          <div style={{ position: "absolute", inset: 0, background: bg2 }} />
        )}
        {currentImage && (
          <img
            src={currentImage}
            alt={name}
            onLoad={() => setImgOk(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: hov ? "scale(1.06)" : "scale(1)",
              transition: "transform 0.45s ease",
              opacity: imgOk ? 1 : 0,
            }}
          />
        )}
        {badge && (
          <div style={{ position: "absolute", top: 8, left: 8 }}>
            <CardBadge text={badge} variant={badgeVariant} isDark={isDark} />
          </div>
        )}
        {/* ✅ FIXED: Pass event to parent handler which has product */}
        <button
          onClick={onWishlist}
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            width: 28,
            height: 28,
            borderRadius: 8,
            border: "none",
            background: isDark ? "rgba(26,26,26,0.9)" : "rgba(255,255,255,0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            opacity: hov ? 1 : 0,
            transition: "opacity 0.2s",
            color: inWishlist ? "#dc2626" : ink3,
          }}
        >
          <svg
            width="13"
            height="13"
            fill={inWishlist ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div style={{ padding: "10px 12px 12px" }}>
        <p
          style={{
            fontSize: "0.55rem",
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: ink3,
            marginBottom: 3,
          }}
        >
          {brand}
        </p>
        <p
          style={{
            fontFamily: "'DM Serif Display',serif",
            fontSize: "0.88rem",
            fontStyle: "italic",
            color: ink,
            lineHeight: 1.3,
            marginBottom: 6,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
          }}
        >
          {name}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              fontFamily: "'DM Serif Display',serif",
              fontSize: "0.95rem",
              fontStyle: "italic",
              color: ink,
            }}
          >
            ₹{price.toLocaleString("en-IN")}
          </span>
          {originalPrice && originalPrice > price && (
            <span
              style={{
                fontSize: "0.7rem",
                color: ink3,
                textDecoration: "line-through",
              }}
            >
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

/* ── HORIZONTAL variant ── */
function HorizontalCard({
  product,
  currentImage,
  hoverImage,
  inWishlist,
  onWishlist,
  onAddToCart,
  onQuickView,
  addedToCart,
  href,
  selectedColor,
  setSelectedColor,
  selectedSize,
  setSelectedSize,
  isDark,
}) {
  const {
    name = "Product",
    brand = "StyleSphere",
    price = 0,
    originalPrice,
    rating,
    reviewCount,
    badge,
    badgeVariant = "dark",
    colors = [],
    sizes = [],
  } = product || {};
  const [hov, setHov] = useState(false);
  const [imgOk, setImgOk] = useState(false);
  const border = isDark ? "#2d2d2d" : "#e8e6e2";
  const bg = isDark ? "#0f0f0f" : "#fff";
  const bg2 = isDark ? "#1a1a1a" : "#f6f5f3";
  const ink = isDark ? "#f0f0f0" : "#1a1a1a";
  const ink2 = isDark ? "#a0a0a0" : "#555";
  const ink3 = isDark ? "#666" : "#999";
  const accent = "#e85d04";
  const green = "#16a34a";
  const danger = "#dc2626";

  return (
    <Link
      to={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        flexDirection: "row",
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 14,
        overflow: "hidden",
        textDecoration: "none",
        color: "inherit",
        transition:
          "box-shadow 0.3s, transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        boxShadow: hov ? "0 12px 36px rgba(0,0,0,0.09)" : "none",
        transform: hov ? "translateY(-3px)" : "none",
        width: "100%",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "clamp(100px,30%,180px)",
          flexShrink: 0,
          overflow: "hidden",
          background: bg2,
        }}
      >
        {!imgOk && (
          <div style={{ position: "absolute", inset: 0, background: bg2 }} />
        )}
        {currentImage && (
          <img
            src={currentImage}
            alt={name}
            onLoad={() => setImgOk(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: hov ? "scale(1.06)" : "scale(1)",
              transition: "transform 0.5s ease",
              opacity: imgOk ? 1 : 0,
            }}
          />
        )}
        {hoverImage && (
          <img
            src={hoverImage}
            alt={`${name} alt`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: hov ? 1 : 0,
              transition: "opacity 0.4s ease",
            }}
          />
        )}
        {badge && (
          <div style={{ position: "absolute", top: 10, left: 10 }}>
            <CardBadge text={badge} variant={badgeVariant} isDark={isDark} />
          </div>
        )}
      </div>
      <div
        style={{
          flex: 1,
          padding: "18px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.56rem",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: ink3,
                marginBottom: 4,
              }}
            >
              {brand}
            </p>
            <h3
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "clamp(1rem,2vw,1.2rem)",
                fontStyle: "italic",
                color: ink,
                lineHeight: 1.25,
              }}
            >
              {name}
            </h3>
          </div>
          {/* ✅ FIXED: Pass event to parent handler which has product */}
          <button
            onClick={onWishlist}
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              border: `1px solid ${border}`,
              background: inWishlist ? danger : bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: inWishlist ? "#fff" : ink3,
              transition: "all 0.2s",
              flexShrink: 0,
              marginLeft: 12,
            }}
          >
            <svg
              width="14"
              height="14"
              fill={inWishlist ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>
        {rating > 0 && <Stars rating={rating} count={reviewCount} />}
        {colors.length > 0 && (
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            {colors.map((c) => (
              <Swatch
                key={c}
                color={c}
                selected={selectedColor === c}
                onClick={setSelectedColor}
                isDark={isDark}
              />
            ))}
          </div>
        )}
        {sizes.length > 0 && (
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            {sizes.map((sz) => (
              <button
                key={sz}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSelectedSize(sz === selectedSize ? null : sz);
                }}
                style={{
                  height: 28,
                  minWidth: 34,
                  padding: "0 8px",
                  border: `1px solid ${selectedSize === sz ? accent : border}`,
                  borderRadius: 6,
                  background: selectedSize === sz ? accent : bg,
                  color: selectedSize === sz ? "#fff" : ink2,
                  cursor: "pointer",
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: "0.62rem",
                  fontWeight: 500,
                  transition: "all 0.18s",
                }}
              >
                {sz}
              </button>
            ))}
          </div>
        )}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "auto",
            paddingTop: 4,
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: "'DM Serif Display',serif",
                fontSize: "1.15rem",
                fontStyle: "italic",
                color: ink,
              }}
            >
              ₹{price.toLocaleString("en-IN")}
            </span>
            {originalPrice && originalPrice > price && (
              <span
                style={{
                  fontSize: "0.75rem",
                  color: ink3,
                  textDecoration: "line-through",
                }}
              >
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <button
            onClick={onAddToCart}
            style={{
              height: 36,
              padding: "0 18px",
              borderRadius: 8,
              border: "none",
              background: addedToCart ? green : accent,
              color: "#fff",
              fontFamily: "'DM Sans',sans-serif",
              fontSize: "0.68rem",
              fontWeight: 500,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "background 0.2s, letter-spacing 0.22s",
              animation: addedToCart ? "pc-added 0.35s ease" : "none",
            }}
          >
            {addedToCart ? (
              <>
                {" "}
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>{" "}
                Added{" "}
              </>
            ) : (
              <>
                {" "}
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>{" "}
                Add to Cart{" "}
              </>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}

/* ── PRODUCT GRID wrapper ── */
export function ProductGrid({ children, columns = 4, gap = 20 }) {
  return (
    <>
      <style>{`
        .pc-grid { display: grid; grid-template-columns: repeat(${columns}, 1fr); gap: ${gap}px; width: 100%; }
        @media (max-width: 1280px) { .pc-grid { grid-template-columns: repeat(${Math.min(columns, 3)}, 1fr); } }
        @media (max-width: 1024px) { .pc-grid { grid-template-columns: repeat(${Math.min(columns, 2)}, 1fr); } }
        @media (max-width: 640px)  { .pc-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }
        @media (max-width: 380px)  { .pc-grid { grid-template-columns: 1fr; } }
      `}</style>
      <div className="pc-grid">{children}</div>
    </>
  );
}
