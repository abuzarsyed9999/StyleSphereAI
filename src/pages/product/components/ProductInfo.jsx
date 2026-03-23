// // // src/pages/product/components/ProductInfo.jsx
// // import { useState } from "react";
// // import { Link } from "react-router-dom";
// // import { useTheme } from "../../../context/ThemeContext";

// // function Stars({ rating, count }) {
// //   const { isDark } = useTheme();

// //   return (
// //     <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
// //       <div style={{ display: "flex", gap: 2 }}>
// //         {[1, 2, 3, 4, 5].map((i) => {
// //           const fill =
// //             i <= Math.floor(rating) ? 1 : i - 1 < rating ? rating - (i - 1) : 0;
// //           return (
// //             <div
// //               key={i}
// //               style={{ position: "relative", width: 14, height: 14 }}
// //             >
// //               <svg
// //                 width="14"
// //                 height="14"
// //                 viewBox="0 0 24 24"
// //                 fill={isDark ? "#4b5563" : "#e5e3df"}
// //               >
// //                 <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
// //               </svg>
// //               <svg
// //                 width="14"
// //                 height="14"
// //                 viewBox="0 0 24 24"
// //                 fill="#f59e0b"
// //                 style={{
// //                   position: "absolute",
// //                   top: 0,
// //                   left: 0,
// //                   clipPath: `inset(0 ${100 - fill * 100}% 0 0)`,
// //                 }}
// //               >
// //                 <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
// //               </svg>
// //             </div>
// //           );
// //         })}
// //       </div>
// //       <Link
// //         to="#reviews"
// //         style={{
// //           fontSize: ".8rem",
// //           color: isDark ? "#9ca3af" : "#666",
// //           fontFamily: "'DM Sans', sans-serif",
// //           textDecoration: "none",
// //           borderBottom: `1px solid ${isDark ? "#4b5563" : "#d4d2ce"}`,
// //           transition: "color 0.2s, border-color 0.2s",
// //         }}
// //         onMouseEnter={(e) => {
// //           e.currentTarget.style.color = "#e85d04";
// //           e.currentTarget.style.borderColor = "#e85d04";
// //         }}
// //         onMouseLeave={(e) => {
// //           e.currentTarget.style.color = isDark ? "#9ca3af" : "#666";
// //           e.currentTarget.style.borderColor = isDark ? "#4b5563" : "#d4d2ce";
// //         }}
// //       >
// //         {rating} ({count?.toLocaleString()} reviews){" "}
// //         <span style={{ fontSize: "0.7rem" }}>›</span>
// //       </Link>
// //     </div>
// //   );
// // }

// // export default function ProductInfo({
// //   product,
// //   onAddToCart,
// //   onWishlist,
// //   wishlisted,
// // }) {
// //   const { isDark } = useTheme();
// //   const [selSize, setSelSize] = useState(null);
// //   const [selColor, setSelColor] = useState(product.colors?.[0]);
// //   const [qty, setQty] = useState(1);
// //   const [added, setAdded] = useState(false);
// //   const [sizeErr, setSizeErr] = useState(false);
// //   const [showGuide, setShowGuide] = useState(false);

// //   const pct = product.originalPrice
// //     ? Math.round((1 - product.price / product.originalPrice) * 100)
// //     : 0;

// //   const handleAddToCart = () => {
// //     if (product.sizes?.length > 0 && !selSize) {
// //       setSizeErr(true);
// //       return;
// //     }
// //     setSizeErr(false);
// //     setAdded(true);
// //     onAddToCart?.({
// //       ...product,
// //       selectedSize: selSize,
// //       selectedColor: selColor,
// //       qty,
// //     });
// //     setTimeout(() => setAdded(false), 2600);
// //   };

// //   // Theme-based colors
// //   const bgColor = isDark ? "#1f2937" : "#ffffff";
// //   const textColor = isDark ? "#ffffff" : "#1a1a1a";
// //   const borderColor = isDark ? "#374151" : "#e8e6e2";
// //   const mutedTextColor = isDark ? "#9ca3af" : "#888";
// //   const accentColor = "#e85d04";

// //   return (
// //     <div
// //       style={{
// //         display: "flex",
// //         flexDirection: "column",
// //         gap: "clamp(16px, 2.5vw, 24px)",
// //       }}
// //     >
// //       {/* Brand + badges */}
// //       <div
// //         style={{
// //           display: "flex",
// //           alignItems: "center",
// //           gap: 12,
// //           flexWrap: "wrap",
// //         }}
// //       >
// //         <Link
// //           to={`/brand/${product.brand?.toLowerCase()}`}
// //           style={{
// //             fontSize: "0.7rem",
// //             fontWeight: 600,
// //             letterSpacing: "0.1em",
// //             textTransform: "uppercase",
// //             color: mutedTextColor,
// //             fontFamily: "'DM Sans', sans-serif",
// //             textDecoration: "none",
// //             transition: "color 0.2s",
// //           }}
// //           onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
// //           onMouseLeave={(e) => (e.currentTarget.style.color = mutedTextColor)}
// //         >
// //           {product.brand}
// //         </Link>

// //         {product.badge === "AI Pick" && (
// //           <span
// //             style={{
// //               display: "inline-flex",
// //               alignItems: "center",
// //               gap: 4,
// //               padding: "4px 10px",
// //               borderRadius: 999,
// //               background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
// //               color: "#fff",
// //               fontSize: "0.6rem",
// //               fontWeight: 600,
// //               letterSpacing: "0.05em",
// //               animation: "pulse 2s infinite",
// //             }}
// //           >
// //             <span style={{ fontSize: "0.7rem" }}>✨</span>
// //             AI Pick
// //           </span>
// //         )}

// //         {product.stockCount <= 8 && (
// //           <span
// //             style={{
// //               display: "inline-flex",
// //               alignItems: "center",
// //               gap: 6,
// //               padding: "4px 10px",
// //               borderRadius: 999,
// //               background: "#fef3c7",
// //               border: "1px solid #fcd34d",
// //               fontSize: "0.6rem",
// //               fontWeight: 600,
// //               color: "#92400e",
// //             }}
// //           >
// //             <span
// //               style={{
// //                 width: 6,
// //                 height: 6,
// //                 borderRadius: "50%",
// //                 background: "#f59e0b",
// //                 animation: "pulse 1.8s ease infinite",
// //               }}
// //             />
// //             Only {product.stockCount} left
// //           </span>
// //         )}
// //       </div>

// //       {/* Product Name */}
// //       <div>
// //         <h1
// //           style={{
// //             fontFamily: "'DM Serif Display', serif",
// //             fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
// //             fontStyle: "italic",
// //             fontWeight: 500,
// //             color: textColor,
// //             lineHeight: 1.1,
// //             marginBottom: 8,
// //           }}
// //         >
// //           {product.name}
// //         </h1>
// //         <p
// //           style={{
// //             fontSize: "0.9rem",
// //             color: mutedTextColor,
// //             lineHeight: 1.5,
// //           }}
// //         >
// //           {product.tagline}
// //         </p>
// //       </div>

// //       {/* Rating */}
// //       <Stars rating={product.rating} count={product.reviewCount} />

// //       {/* Price */}
// //       <div
// //         style={{
// //           display: "flex",
// //           alignItems: "baseline",
// //           gap: 12,
// //           flexWrap: "wrap",
// //         }}
// //       >
// //         <span
// //           style={{
// //             fontFamily: "'DM Serif Display', serif",
// //             fontSize: "clamp(1.8rem, 4vw, 2.2rem)",
// //             fontStyle: "italic",
// //             color: textColor,
// //           }}
// //         >
// //           ${product.price}
// //         </span>
// //         {product.originalPrice && (
// //           <>
// //             <span
// //               style={{
// //                 fontSize: "1rem",
// //                 color: isDark ? "#6b7280" : "#999",
// //                 textDecoration: "line-through",
// //               }}
// //             >
// //               ${product.originalPrice}
// //             </span>
// //             <span
// //               style={{
// //                 fontSize: "0.9rem",
// //                 fontWeight: 600,
// //                 color: "#16a34a",
// //                 padding: "2px 8px",
// //                 background: isDark ? "#14532d" : "#dcfce7",
// //                 borderRadius: 20,
// //               }}
// //             >
// //               Save {pct}%
// //             </span>
// //           </>
// //         )}
// //       </div>

// //       {/* EMI Info */}
// //       {product.price > 100 && (
// //         <div
// //           style={{
// //             fontSize: "0.75rem",
// //             color: mutedTextColor,
// //             padding: "8px 0",
// //           }}
// //         >
// //           or{" "}
// //           <strong style={{ color: accentColor }}>
// //             ${(product.price / 12).toFixed(2)}/month
// //           </strong>{" "}
// //           with <strong>EMI</strong> options
// //         </div>
// //       )}

// //       {/* AI Match */}
// //       {product.aiMatch && (
// //         <div
// //           style={{
// //             padding: "16px",
// //             background: isDark ? "#1f2937" : "#f3f4f6",
// //             borderRadius: 12,
// //             border: `1px solid ${borderColor}`,
// //             animation: "scaleIn 0.5s ease",
// //           }}
// //         >
// //           <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
// //             <div
// //               style={{
// //                 width: 48,
// //                 height: 48,
// //                 borderRadius: "50%",
// //                 background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
// //                 display: "flex",
// //                 alignItems: "center",
// //                 justifyContent: "center",
// //                 color: "#fff",
// //                 fontSize: "1rem",
// //                 fontWeight: 600,
// //               }}
// //             >
// //               {product.aiMatch.score}%
// //             </div>
// //             <div style={{ flex: 1 }}>
// //               <div
// //                 style={{
// //                   fontSize: "0.85rem",
// //                   fontWeight: 600,
// //                   color: textColor,
// //                 }}
// //               >
// //                 {product.aiMatch.score}% Match for you
// //               </div>
// //               <div
// //                 style={{
// //                   fontSize: "0.75rem",
// //                   color: mutedTextColor,
// //                   marginTop: 2,
// //                 }}
// //               >
// //                 {product.aiMatch.reason}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Color Selector */}
// //       {product.colors?.length > 0 && (
// //         <div>
// //           <div
// //             style={{
// //               display: "flex",
// //               alignItems: "center",
// //               justifyContent: "space-between",
// //               marginBottom: 12,
// //             }}
// //           >
// //             <span
// //               style={{ fontSize: "0.8rem", fontWeight: 600, color: textColor }}
// //             >
// //               Color:{" "}
// //               <span style={{ fontWeight: 400, color: mutedTextColor }}>
// //                 {selColor?.label}
// //               </span>
// //             </span>
// //           </div>
// //           <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
// //             {product.colors.slice(0, 6).map((c) => (
// //               <div
// //                 key={c.hex}
// //                 onClick={() => setSelColor(c)}
// //                 style={{
// //                   display: "flex",
// //                   flexDirection: "column",
// //                   alignItems: "center",
// //                   gap: 4,
// //                   cursor: "pointer",
// //                   opacity: c.inStock === false ? 0.4 : 1,
// //                 }}
// //               >
// //                 <div
// //                   style={{
// //                     width: 36,
// //                     height: 36,
// //                     borderRadius: "50%",
// //                     background: c.hex,
// //                     border:
// //                       selColor?.hex === c.hex
// //                         ? `3px solid ${accentColor}`
// //                         : `2px solid ${borderColor}`,
// //                     outline:
// //                       selColor?.hex === c.hex ? "2px solid #fff" : "none",
// //                     outlineOffset: "2px",
// //                     transform:
// //                       selColor?.hex === c.hex ? "scale(1.1)" : "scale(1)",
// //                     transition: "all 0.2s ease",
// //                     boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
// //                   }}
// //                 />
// //                 <span style={{ fontSize: "0.6rem", color: mutedTextColor }}>
// //                   {c.label}
// //                 </span>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}

// //       {/* Size Selector */}
// //       {product.sizes?.length > 0 && (
// //         <div>
// //           <div
// //             style={{
// //               display: "flex",
// //               alignItems: "center",
// //               justifyContent: "space-between",
// //               marginBottom: 12,
// //             }}
// //           >
// //             <span
// //               style={{
// //                 fontSize: "0.8rem",
// //                 fontWeight: 600,
// //                 color: sizeErr ? "#ef4444" : textColor,
// //               }}
// //             >
// //               {sizeErr
// //                 ? "⚠ Please select a size"
// //                 : selSize
// //                   ? `Size: ${selSize}`
// //                   : "Select Size"}
// //             </span>
// //             <button
// //               onClick={() => setShowGuide(!showGuide)}
// //               style={{
// //                 fontSize: "0.7rem",
// //                 color: mutedTextColor,
// //                 background: "none",
// //                 border: "none",
// //                 cursor: "pointer",
// //                 textDecoration: "underline",
// //                 transition: "color 0.2s",
// //               }}
// //               onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
// //               onMouseLeave={(e) =>
// //                 (e.currentTarget.style.color = mutedTextColor)
// //               }
// //             >
// //               Size Guide
// //             </button>
// //           </div>

// //           <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
// //             {product.sizes?.map((sz) => {
// //               const isSelected = selSize === sz;
// //               return (
// //                 <button
// //                   key={sz}
// //                   onClick={() => {
// //                     setSelSize(sz);
// //                     setSizeErr(false);
// //                   }}
// //                   style={{
// //                     height: 44,
// //                     minWidth: 56,
// //                     padding: "0 16px",
// //                     borderRadius: 10,
// //                     border: isSelected
// //                       ? `2px solid ${accentColor}`
// //                       : `1px solid ${borderColor}`,
// //                     background: isSelected
// //                       ? isDark
// //                         ? "#374151"
// //                         : "#fff"
// //                       : "transparent",
// //                     color: isSelected ? accentColor : textColor,
// //                     fontSize: "0.8rem",
// //                     fontWeight: isSelected ? 600 : 400,
// //                     cursor: "pointer",
// //                     transition: "all 0.2s ease",
// //                     boxShadow: isSelected
// //                       ? "0 2px 8px rgba(232,93,4,0.2)"
// //                       : "none",
// //                   }}
// //                 >
// //                   {sz}
// //                 </button>
// //               );
// //             })}
// //           </div>

// //           {/* Size guide table */}
// //           {showGuide && product.sizeGuide && (
// //             <div
// //               style={{
// //                 marginTop: 16,
// //                 borderRadius: 10,
// //                 overflow: "hidden",
// //                 border: `1px solid ${borderColor}`,
// //                 animation: "slideIn 0.3s ease",
// //               }}
// //             >
// //               <table
// //                 style={{
// //                   width: "100%",
// //                   borderCollapse: "collapse",
// //                   fontFamily: "'DM Sans',sans-serif",
// //                   fontSize: ".75rem",
// //                 }}
// //               >
// //                 <thead>
// //                   <tr style={{ background: isDark ? "#374151" : "#f3f4f6" }}>
// //                     <th
// //                       style={{
// //                         padding: "10px 12px",
// //                         textAlign: "left",
// //                         fontWeight: 600,
// //                         color: textColor,
// //                       }}
// //                     >
// //                       Size
// //                     </th>
// //                     <th
// //                       style={{
// //                         padding: "10px 12px",
// //                         textAlign: "left",
// //                         fontWeight: 600,
// //                         color: textColor,
// //                       }}
// //                     >
// //                       Chest
// //                     </th>
// //                     <th
// //                       style={{
// //                         padding: "10px 12px",
// //                         textAlign: "left",
// //                         fontWeight: 600,
// //                         color: textColor,
// //                       }}
// //                     >
// //                       Waist
// //                     </th>
// //                     <th
// //                       style={{
// //                         padding: "10px 12px",
// //                         textAlign: "left",
// //                         fontWeight: 600,
// //                         color: textColor,
// //                       }}
// //                     >
// //                       Hip
// //                     </th>
// //                   </tr>
// //                 </thead>
// //                 <tbody>
// //                   {product.sizeGuide.map((row, i) => (
// //                     <tr
// //                       key={row.size}
// //                       style={{ borderBottom: `1px solid ${borderColor}` }}
// //                     >
// //                       <td
// //                         style={{
// //                           padding: "10px 12px",
// //                           fontWeight: 600,
// //                           color: textColor,
// //                         }}
// //                       >
// //                         {row.size}
// //                       </td>
// //                       <td
// //                         style={{ padding: "10px 12px", color: mutedTextColor }}
// //                       >
// //                         {row.chest}
// //                       </td>
// //                       <td
// //                         style={{ padding: "10px 12px", color: mutedTextColor }}
// //                       >
// //                         {row.waist}
// //                       </td>
// //                       <td
// //                         style={{ padding: "10px 12px", color: mutedTextColor }}
// //                       >
// //                         {row.hip}
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>
// //           )}
// //         </div>
// //       )}

// //       {/* Quantity + Actions */}
// //       <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
// //         {/* Quantity */}
// //         <div
// //           style={{
// //             display: "flex",
// //             alignItems: "center",
// //             height: 50,
// //             border: `1px solid ${borderColor}`,
// //             borderRadius: 10,
// //             overflow: "hidden",
// //           }}
// //         >
// //           <button
// //             onClick={() => setQty((q) => Math.max(1, q - 1))}
// //             style={{
// //               width: 44,
// //               height: "100%",
// //               border: "none",
// //               background: "transparent",
// //               cursor: "pointer",
// //               fontSize: "1.2rem",
// //               color: textColor,
// //               transition: "all 0.2s",
// //             }}
// //             onMouseEnter={(e) =>
// //               (e.currentTarget.style.background = isDark
// //                 ? "#374151"
// //                 : "#f3f4f6")
// //             }
// //             onMouseLeave={(e) =>
// //               (e.currentTarget.style.background = "transparent")
// //             }
// //           >
// //             −
// //           </button>
// //           <span
// //             style={{
// //               width: 44,
// //               textAlign: "center",
// //               fontSize: "0.9rem",
// //               fontWeight: 600,
// //               color: textColor,
// //             }}
// //           >
// //             {qty}
// //           </span>
// //           <button
// //             onClick={() =>
// //               setQty((q) => Math.min(product.stockCount || 10, q + 1))
// //             }
// //             style={{
// //               width: 44,
// //               height: "100%",
// //               border: "none",
// //               background: "transparent",
// //               cursor: "pointer",
// //               fontSize: "1.2rem",
// //               color: textColor,
// //               transition: "all 0.2s",
// //             }}
// //             onMouseEnter={(e) =>
// //               (e.currentTarget.style.background = isDark
// //                 ? "#374151"
// //                 : "#f3f4f6")
// //             }
// //             onMouseLeave={(e) =>
// //               (e.currentTarget.style.background = "transparent")
// //             }
// //           >
// //             +
// //           </button>
// //         </div>

// //         {/* Add to Cart */}
// //         <button
// //           onClick={handleAddToCart}
// //           style={{
// //             flex: 1,
// //             minWidth: 160,
// //             height: 50,
// //             border: "none",
// //             borderRadius: 10,
// //             background: added ? "#16a34a" : accentColor,
// //             color: "#fff",
// //             fontSize: "0.85rem",
// //             fontWeight: 600,
// //             cursor: "pointer",
// //             display: "flex",
// //             alignItems: "center",
// //             justifyContent: "center",
// //             gap: 8,
// //             transition: "all 0.2s ease",
// //             transform: added ? "scale(0.98)" : "scale(1)",
// //             boxShadow: added ? "none" : "0 4px 12px rgba(232,93,4,0.3)",
// //           }}
// //           onMouseEnter={(e) => {
// //             if (!added) {
// //               e.currentTarget.style.background = "#c1440e";
// //               e.currentTarget.style.transform = "translateY(-2px)";
// //               e.currentTarget.style.boxShadow = "0 6px 16px rgba(232,93,4,0.4)";
// //             }
// //           }}
// //           onMouseLeave={(e) => {
// //             if (!added) {
// //               e.currentTarget.style.background = accentColor;
// //               e.currentTarget.style.transform = "scale(1)";
// //               e.currentTarget.style.boxShadow = "0 4px 12px rgba(232,93,4,0.3)";
// //             }
// //           }}
// //         >
// //           {added ? (
// //             <>
// //               <svg
// //                 width="16"
// //                 height="16"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 strokeWidth="2.5"
// //                 viewBox="0 0 24 24"
// //               >
// //                 <polyline points="20 6 9 17 4 12" />
// //               </svg>
// //               Added to Cart
// //             </>
// //           ) : (
// //             <>
// //               <svg
// //                 width="16"
// //                 height="16"
// //                 fill="none"
// //                 stroke="currentColor"
// //                 strokeWidth="2"
// //                 viewBox="0 0 24 24"
// //               >
// //                 <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
// //                 <line x1="3" y1="6" x2="21" y2="6" />
// //                 <path d="M16 10a4 4 0 0 1-8 0" />
// //               </svg>
// //               Add to Cart
// //             </>
// //           )}
// //         </button>

// //         {/* Buy Now */}
// //         <button
// //           onClick={handleAddToCart}
// //           style={{
// //             minWidth: 120,
// //             height: 50,
// //             borderRadius: 10,
// //             border: `1px solid ${borderColor}`,
// //             background: "transparent",
// //             color: textColor,
// //             fontSize: "0.85rem",
// //             fontWeight: 600,
// //             cursor: "pointer",
// //             transition: "all 0.2s ease",
// //           }}
// //           onMouseEnter={(e) => {
// //             e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
// //             e.currentTarget.style.borderColor = accentColor;
// //             e.currentTarget.style.color = accentColor;
// //           }}
// //           onMouseLeave={(e) => {
// //             e.currentTarget.style.background = "transparent";
// //             e.currentTarget.style.borderColor = borderColor;
// //             e.currentTarget.style.color = textColor;
// //           }}
// //         >
// //           Buy Now
// //         </button>

// //         {/* Wishlist */}
// //         <button
// //           onClick={() => onWishlist?.(product.id)}
// //           style={{
// //             width: 50,
// //             height: 50,
// //             borderRadius: 10,
// //             border: `1px solid ${borderColor}`,
// //             background: wishlisted ? accentColor : "transparent",
// //             color: wishlisted ? "#fff" : textColor,
// //             cursor: "pointer",
// //             display: "flex",
// //             alignItems: "center",
// //             justifyContent: "center",
// //             transition: "all 0.2s ease",
// //           }}
// //           onMouseEnter={(e) => {
// //             if (!wishlisted) {
// //               e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
// //               e.currentTarget.style.borderColor = accentColor;
// //               e.currentTarget.style.color = accentColor;
// //             }
// //           }}
// //           onMouseLeave={(e) => {
// //             if (!wishlisted) {
// //               e.currentTarget.style.background = "transparent";
// //               e.currentTarget.style.borderColor = borderColor;
// //               e.currentTarget.style.color = textColor;
// //             }
// //           }}
// //         >
// //           <svg
// //             width="18"
// //             height="18"
// //             fill={wishlisted ? "#fff" : "none"}
// //             stroke="currentColor"
// //             strokeWidth="2"
// //             viewBox="0 0 24 24"
// //           >
// //             <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
// //           </svg>
// //         </button>
// //       </div>

// //       {/* Shipping Info */}
// //       <div
// //         style={{
// //           padding: "16px",
// //           background: isDark ? "#1f2937" : "#f9fafb",
// //           borderRadius: 12,
// //           border: `1px solid ${borderColor}`,
// //         }}
// //       >
// //         <div
// //           style={{
// //             display: "flex",
// //             alignItems: "center",
// //             gap: 12,
// //             marginBottom: 12,
// //           }}
// //         >
// //           <svg
// //             width="20"
// //             height="20"
// //             fill="none"
// //             stroke="currentColor"
// //             strokeWidth="1.5"
// //             viewBox="0 0 24 24"
// //           >
// //             <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
// //             <polyline points="16 21 16 17 8 17 8 21" />
// //             <line x1="12" y1="3" x2="12" y2="7" />
// //           </svg>
// //           <span
// //             style={{ fontSize: "0.8rem", fontWeight: 600, color: textColor }}
// //           >
// //             Free Delivery
// //           </span>
// //         </div>
// //         <div
// //           style={{
// //             fontSize: "0.75rem",
// //             color: mutedTextColor,
// //             lineHeight: 1.8,
// //           }}
// //         >
// //           • Free delivery on orders above $150
// //           <br />
// //           • Easy 30-day returns
// //           <br />• Cash on delivery available
// //         </div>
// //       </div>

// //       {/* Seller Info */}
// //       <div
// //         style={{
// //           display: "flex",
// //           alignItems: "center",
// //           justifyContent: "space-between",
// //           padding: "12px 0",
// //           borderTop: `1px solid ${borderColor}`,
// //           borderBottom: `1px solid ${borderColor}`,
// //         }}
// //       >
// //         <div>
// //           <div style={{ fontSize: "0.7rem", color: mutedTextColor }}>
// //             Sold by
// //           </div>
// //           <Link
// //             to="/seller/stylesphere"
// //             style={{
// //               fontSize: "0.8rem",
// //               fontWeight: 600,
// //               color: textColor,
// //               textDecoration: "none",
// //               transition: "color 0.2s",
// //             }}
// //             onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
// //             onMouseLeave={(e) => (e.currentTarget.style.color = textColor)}
// //           >
// //             StyleSphere Official
// //           </Link>
// //         </div>
// //         <div style={{ display: "flex", gap: 8 }}>
// //           <span
// //             style={{
// //               padding: "4px 8px",
// //               background: "#16a34a",
// //               color: "#fff",
// //               borderRadius: 6,
// //               fontSize: "0.65rem",
// //               fontWeight: 600,
// //             }}
// //           >
// //             ★ 4.8
// //           </span>
// //           <span
// //             style={{
// //               padding: "4px 8px",
// //               background: "#f59e0b",
// //               color: "#fff",
// //               borderRadius: 6,
// //               fontSize: "0.65rem",
// //               fontWeight: 600,
// //             }}
// //           >
// //             98% positive
// //           </span>
// //         </div>
// //       </div>

// //       {/* Share */}
// //       <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
// //         <span
// //           style={{
// //             fontSize: "0.7rem",
// //             color: mutedTextColor,
// //             letterSpacing: "0.05em",
// //           }}
// //         >
// //           SHARE
// //         </span>
// //         {[
// //           { icon: "📘", url: "https://facebook.com" },
// //           { icon: "🐦", url: "https://twitter.com" },
// //           { icon: "📌", url: "https://pinterest.com" },
// //           { icon: "🔗", url: "#", action: "copy" },
// //         ].map((item, i) => (
// //           <button
// //             key={i}
// //             onClick={() => {
// //               if (item.action === "copy") {
// //                 navigator.clipboard.writeText(window.location.href);
// //                 alert("Link copied to clipboard!");
// //               } else {
// //                 window.open(item.url, "_blank");
// //               }
// //             }}
// //             style={{
// //               width: 32,
// //               height: 32,
// //               borderRadius: "50%",
// //               border: "none",
// //               background: isDark ? "#374151" : "#f3f4f6",
// //               cursor: "pointer",
// //               fontSize: "1rem",
// //               transition: "all 0.2s ease",
// //             }}
// //             onMouseEnter={(e) => {
// //               e.currentTarget.style.transform = "scale(1.1)";
// //               e.currentTarget.style.background = accentColor;
// //             }}
// //             onMouseLeave={(e) => {
// //               e.currentTarget.style.transform = "scale(1)";
// //               e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
// //             }}
// //           >
// //             {item.icon}
// //           </button>
// //         ))}
// //       </div>

// //       <style>{`
// //         @keyframes pulse {
// //           0%, 100% { opacity: 1; }
// //           50% { opacity: 0.5; }
// //         }
// //         @keyframes slideIn {
// //           from { opacity: 0; transform: translateX(-20px); }
// //           to { opacity: 1; transform: translateX(0); }
// //         }
// //         @keyframes scaleIn {
// //           from { opacity: 0; transform: scale(0.95); }
// //           to { opacity: 1; transform: scale(1); }
// //         }
// //       `}</style>
// //     </div>
// //   );
// // }
// // src/pages/product/components/ProductInfo.jsx
// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { useTheme } from "../../../context/ThemeContext";

// function Stars({ rating, count }) {
//   const { isDark } = useTheme();

//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//       <div style={{ display: "flex", gap: 2 }}>
//         {[1, 2, 3, 4, 5].map((i) => {
//           const fill = i <= Math.floor(rating) ? 1 : i - 1 < rating ? rating - (i - 1) : 0;
//           return (
//             <div key={i} style={{ position: "relative", width: 14, height: 14 }}>
//               <svg width="14" height="14" viewBox="0 0 24 24" fill={isDark ? "#4b5563" : "#e5e3df"}>
//                 <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
//               </svg>
//               <svg
//                 width="14"
//                 height="14"
//                 viewBox="0 0 24 24"
//                 fill="#f59e0b"
//                 style={{
//                   position: "absolute",
//                   top: 0,
//                   left: 0,
//                   clipPath: `inset(0 ${100 - fill * 100}% 0 0)`,
//                 }}
//               >
//                 <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
//               </svg>
//             </div>
//           );
//         })}
//       </div>
//       <Link
//         to="#reviews"
//         style={{
//           fontSize: ".8rem",
//           color: isDark ? "#9ca3af" : "#666",
//           fontFamily: "'DM Sans', sans-serif",
//           textDecoration: "none",
//           borderBottom: `1px solid ${isDark ? "#4b5563" : "#d4d2ce"}`,
//           transition: "color 0.2s, border-color 0.2s",
//         }}
//         onMouseEnter={(e) => {
//           e.currentTarget.style.color = "#e85d04";
//           e.currentTarget.style.borderColor = "#e85d04";
//         }}
//         onMouseLeave={(e) => {
//           e.currentTarget.style.color = isDark ? "#9ca3af" : "#666";
//           e.currentTarget.style.borderColor = isDark ? "#4b5563" : "#d4d2ce";
//         }}
//       >
//         {rating} ({count?.toLocaleString()} reviews){" "}
//         <span style={{ fontSize: "0.7rem" }}>›</span>
//       </Link>
//     </div>
//   );
// }

// export default function ProductInfo({
//   product,
//   onAddToCart,
//   onWishlist,      // ✅ now receives global toggleWishlist function
//   wishlisted,      // ✅ boolean from global context
// }) {
//   const { isDark } = useTheme();
//   const [selSize, setSelSize] = useState(null);
//   const [selColor, setSelColor] = useState(product.colors?.[0]);
//   const [qty, setQty] = useState(1);
//   const [added, setAdded] = useState(false);
//   const [sizeErr, setSizeErr] = useState(false);
//   const [showGuide, setShowGuide] = useState(false);

//   const pct = product.originalPrice
//     ? Math.round((1 - product.price / product.originalPrice) * 100)
//     : 0;

//   // ✅ Function to add to cart (unchanged)
//   const handleAddToCart = () => {
//     if (product.sizes?.length > 0 && !selSize) {
//       setSizeErr(true);
//       return;
//     }
//     setSizeErr(false);
//     setAdded(true);
//     onAddToCart?.({
//       ...product,
//       selectedSize: selSize,
//       selectedColor: selColor,
//       qty,
//     });
//     setTimeout(() => setAdded(false), 2600);
//   };

//   // ✅ Function to toggle wishlist – passes full product object
//   const handleToggleWishlist = () => {
//     // Normalize product data for wishlist context
//     const wishlistItem = {
//       id: product.id,
//       name: product.name,
//       price: product.price,
//       image: product.images?.[0] || product.image || "/placeholder-image.jpg",
//       size: selSize || "M",          // store selected size if any
//       brand: product.brand,
//       category: product.category || "general",
//       originalPrice: product.originalPrice,
//       inStock: product.inStock,
//       stockStatus: product.stockCount <= product.lowStockThreshold ? "low" : "in-stock",
//     };
//     onWishlist?.(wishlistItem);
//   };

//   // Theme-based colors
//   const bgColor = isDark ? "#1f2937" : "#ffffff";
//   const textColor = isDark ? "#ffffff" : "#1a1a1a";
//   const borderColor = isDark ? "#374151" : "#e8e6e2";
//   const mutedTextColor = isDark ? "#9ca3af" : "#888";
//   const accentColor = "#e85d04";

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         gap: "clamp(16px, 2.5vw, 24px)",
//       }}
//     >
//       {/* Brand + badges (unchanged) */}
//       <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
//         <Link
//           to={`/brand/${product.brand?.toLowerCase()}`}
//           style={{
//             fontSize: "0.7rem",
//             fontWeight: 600,
//             letterSpacing: "0.1em",
//             textTransform: "uppercase",
//             color: mutedTextColor,
//             fontFamily: "'DM Sans', sans-serif",
//             textDecoration: "none",
//             transition: "color 0.2s",
//           }}
//           onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
//           onMouseLeave={(e) => (e.currentTarget.style.color = mutedTextColor)}
//         >
//           {product.brand}
//         </Link>

//         {product.badge === "AI Pick" && (
//           <span
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: 4,
//               padding: "4px 10px",
//               borderRadius: 999,
//               background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
//               color: "#fff",
//               fontSize: "0.6rem",
//               fontWeight: 600,
//               letterSpacing: "0.05em",
//               animation: "pulse 2s infinite",
//             }}
//           >
//             <span style={{ fontSize: "0.7rem" }}>✨</span>
//             AI Pick
//           </span>
//         )}

//         {product.stockCount <= 8 && (
//           <span
//             style={{
//               display: "inline-flex",
//               alignItems: "center",
//               gap: 6,
//               padding: "4px 10px",
//               borderRadius: 999,
//               background: "#fef3c7",
//               border: "1px solid #fcd34d",
//               fontSize: "0.6rem",
//               fontWeight: 600,
//               color: "#92400e",
//             }}
//           >
//             <span
//               style={{
//                 width: 6,
//                 height: 6,
//                 borderRadius: "50%",
//                 background: "#f59e0b",
//                 animation: "pulse 1.8s ease infinite",
//               }}
//             />
//             Only {product.stockCount} left
//           </span>
//         )}
//       </div>

//       {/* Product Name */}
//       <div>
//         <h1
//           style={{
//             fontFamily: "'DM Serif Display', serif",
//             fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
//             fontStyle: "italic",
//             fontWeight: 500,
//             color: textColor,
//             lineHeight: 1.1,
//             marginBottom: 8,
//           }}
//         >
//           {product.name}
//         </h1>
//         <p
//           style={{
//             fontSize: "0.9rem",
//             color: mutedTextColor,
//             lineHeight: 1.5,
//           }}
//         >
//           {product.tagline}
//         </p>
//       </div>

//       {/* Rating */}
//       <Stars rating={product.rating} count={product.reviewCount} />

//       {/* Price */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "baseline",
//           gap: 12,
//           flexWrap: "wrap",
//         }}
//       >
//         <span
//           style={{
//             fontFamily: "'DM Serif Display', serif",
//             fontSize: "clamp(1.8rem, 4vw, 2.2rem)",
//             fontStyle: "italic",
//             color: textColor,
//           }}
//         >
//           ${product.price}
//         </span>
//         {product.originalPrice && (
//           <>
//             <span
//               style={{
//                 fontSize: "1rem",
//                 color: isDark ? "#6b7280" : "#999",
//                 textDecoration: "line-through",
//               }}
//             >
//               ${product.originalPrice}
//             </span>
//             <span
//               style={{
//                 fontSize: "0.9rem",
//                 fontWeight: 600,
//                 color: "#16a34a",
//                 padding: "2px 8px",
//                 background: isDark ? "#14532d" : "#dcfce7",
//                 borderRadius: 20,
//               }}
//             >
//               Save {pct}%
//             </span>
//           </>
//         )}
//       </div>

//       {/* EMI Info */}
//       {product.price > 100 && (
//         <div
//           style={{
//             fontSize: "0.75rem",
//             color: mutedTextColor,
//             padding: "8px 0",
//           }}
//         >
//           or{" "}
//           <strong style={{ color: accentColor }}>${(product.price / 12).toFixed(2)}/month</strong>{" "}
//           with <strong>EMI</strong> options
//         </div>
//       )}

//       {/* AI Match */}
//       {product.aiMatch && (
//         <div
//           style={{
//             padding: "16px",
//             background: isDark ? "#1f2937" : "#f3f4f6",
//             borderRadius: 12,
//             border: `1px solid ${borderColor}`,
//             animation: "scaleIn 0.5s ease",
//           }}
//         >
//           <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//             <div
//               style={{
//                 width: 48,
//                 height: 48,
//                 borderRadius: "50%",
//                 background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 color: "#fff",
//                 fontSize: "1rem",
//                 fontWeight: 600,
//               }}
//             >
//               {product.aiMatch.score}%
//             </div>
//             <div style={{ flex: 1 }}>
//               <div
//                 style={{
//                   fontSize: "0.85rem",
//                   fontWeight: 600,
//                   color: textColor,
//                 }}
//               >
//                 {product.aiMatch.score}% Match for you
//               </div>
//               <div
//                 style={{
//                   fontSize: "0.75rem",
//                   color: mutedTextColor,
//                   marginTop: 2,
//                 }}
//               >
//                 {product.aiMatch.reason}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Color Selector */}
//       {product.colors?.length > 0 && (
//         <div>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "space-between",
//               marginBottom: 12,
//             }}
//           >
//             <span
//               style={{ fontSize: "0.8rem", fontWeight: 600, color: textColor }}
//             >
//               Color:{" "}
//               <span style={{ fontWeight: 400, color: mutedTextColor }}>
//                 {selColor?.label}
//               </span>
//             </span>
//           </div>
//           <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
//             {product.colors.slice(0, 6).map((c) => (
//               <div
//                 key={c.hex}
//                 onClick={() => setSelColor(c)}
//                 style={{
//                   display: "flex",
//                   flexDirection: "column",
//                   alignItems: "center",
//                   gap: 4,
//                   cursor: "pointer",
//                   opacity: c.inStock === false ? 0.4 : 1,
//                 }}
//               >
//                 <div
//                   style={{
//                     width: 36,
//                     height: 36,
//                     borderRadius: "50%",
//                     background: c.hex,
//                     border:
//                       selColor?.hex === c.hex
//                         ? `3px solid ${accentColor}`
//                         : `2px solid ${borderColor}`,
//                     outline:
//                       selColor?.hex === c.hex ? "2px solid #fff" : "none",
//                     outlineOffset: "2px",
//                     transform:
//                       selColor?.hex === c.hex ? "scale(1.1)" : "scale(1)",
//                     transition: "all 0.2s ease",
//                     boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//                   }}
//                 />
//                 <span style={{ fontSize: "0.6rem", color: mutedTextColor }}>
//                   {c.label}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Size Selector */}
//       {product.sizes?.length > 0 && (
//         <div>
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "space-between",
//               marginBottom: 12,
//             }}
//           >
//             <span
//               style={{
//                 fontSize: "0.8rem",
//                 fontWeight: 600,
//                 color: sizeErr ? "#ef4444" : textColor,
//               }}
//             >
//               {sizeErr
//                 ? "⚠ Please select a size"
//                 : selSize
//                   ? `Size: ${selSize}`
//                   : "Select Size"}
//             </span>
//             <button
//               onClick={() => setShowGuide(!showGuide)}
//               style={{
//                 fontSize: "0.7rem",
//                 color: mutedTextColor,
//                 background: "none",
//                 border: "none",
//                 cursor: "pointer",
//                 textDecoration: "underline",
//                 transition: "color 0.2s",
//               }}
//               onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
//               onMouseLeave={(e) =>
//                 (e.currentTarget.style.color = mutedTextColor)
//               }
//             >
//               Size Guide
//             </button>
//           </div>

//           <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//             {product.sizes?.map((sz) => {
//               const isSelected = selSize === sz;
//               return (
//                 <button
//                   key={sz}
//                   onClick={() => {
//                     setSelSize(sz);
//                     setSizeErr(false);
//                   }}
//                   style={{
//                     height: 44,
//                     minWidth: 56,
//                     padding: "0 16px",
//                     borderRadius: 10,
//                     border: isSelected
//                       ? `2px solid ${accentColor}`
//                       : `1px solid ${borderColor}`,
//                     background: isSelected
//                       ? isDark
//                         ? "#374151"
//                         : "#fff"
//                       : "transparent",
//                     color: isSelected ? accentColor : textColor,
//                     fontSize: "0.8rem",
//                     fontWeight: isSelected ? 600 : 400,
//                     cursor: "pointer",
//                     transition: "all 0.2s ease",
//                     boxShadow: isSelected
//                       ? "0 2px 8px rgba(232,93,4,0.2)"
//                       : "none",
//                   }}
//                 >
//                   {sz}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Size guide table */}
//           {showGuide && product.sizeGuide && (
//             <div
//               style={{
//                 marginTop: 16,
//                 borderRadius: 10,
//                 overflow: "hidden",
//                 border: `1px solid ${borderColor}`,
//                 animation: "slideIn 0.3s ease",
//               }}
//             >
//               <table
//                 style={{
//                   width: "100%",
//                   borderCollapse: "collapse",
//                   fontFamily: "'DM Sans',sans-serif",
//                   fontSize: ".75rem",
//                 }}
//               >
//                 <thead>
//                   <tr style={{ background: isDark ? "#374151" : "#f3f4f6" }}>
//                     <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: textColor }}>
//                       Size
//                     </th>
//                     <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: textColor }}>
//                       Chest
//                     </th>
//                     <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: textColor }}>
//                       Waist
//                     </th>
//                     <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: textColor }}>
//                       Hip
//                     </th>
//                    </tr>
//                 </thead>
//                 <tbody>
//                   {product.sizeGuide.map((row) => (
//                     <tr key={row.size} style={{ borderBottom: `1px solid ${borderColor}` }}>
//                       <td style={{ padding: "10px 12px", fontWeight: 600, color: textColor }}>
//                         {row.size}
//                       </td>
//                       <td style={{ padding: "10px 12px", color: mutedTextColor }}>
//                         {row.chest}
//                       </td>
//                       <td style={{ padding: "10px 12px", color: mutedTextColor }}>
//                         {row.waist}
//                       </td>
//                       <td style={{ padding: "10px 12px", color: mutedTextColor }}>
//                         {row.hip}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Quantity + Actions */}
//       <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
//         {/* Quantity */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "center",
//             height: 50,
//             border: `1px solid ${borderColor}`,
//             borderRadius: 10,
//             overflow: "hidden",
//           }}
//         >
//           <button
//             onClick={() => setQty((q) => Math.max(1, q - 1))}
//             style={{
//               width: 44,
//               height: "100%",
//               border: "none",
//               background: "transparent",
//               cursor: "pointer",
//               fontSize: "1.2rem",
//               color: textColor,
//               transition: "all 0.2s",
//             }}
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6")
//             }
//             onMouseLeave={(e) =>
//               (e.currentTarget.style.background = "transparent")
//             }
//           >
//             −
//           </button>
//           <span
//             style={{
//               width: 44,
//               textAlign: "center",
//               fontSize: "0.9rem",
//               fontWeight: 600,
//               color: textColor,
//             }}
//           >
//             {qty}
//           </span>
//           <button
//             onClick={() =>
//               setQty((q) => Math.min(product.stockCount || 10, q + 1))
//             }
//             style={{
//               width: 44,
//               height: "100%",
//               border: "none",
//               background: "transparent",
//               cursor: "pointer",
//               fontSize: "1.2rem",
//               color: textColor,
//               transition: "all 0.2s",
//             }}
//             onMouseEnter={(e) =>
//               (e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6")
//             }
//             onMouseLeave={(e) =>
//               (e.currentTarget.style.background = "transparent")
//             }
//           >
//             +
//           </button>
//         </div>

//         {/* Add to Cart */}
//         <button
//           onClick={handleAddToCart}
//           style={{
//             flex: 1,
//             minWidth: 160,
//             height: 50,
//             border: "none",
//             borderRadius: 10,
//             background: added ? "#16a34a" : accentColor,
//             color: "#fff",
//             fontSize: "0.85rem",
//             fontWeight: 600,
//             cursor: "pointer",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             gap: 8,
//             transition: "all 0.2s ease",
//             transform: added ? "scale(0.98)" : "scale(1)",
//             boxShadow: added ? "none" : "0 4px 12px rgba(232,93,4,0.3)",
//           }}
//           onMouseEnter={(e) => {
//             if (!added) {
//               e.currentTarget.style.background = "#c1440e";
//               e.currentTarget.style.transform = "translateY(-2px)";
//               e.currentTarget.style.boxShadow = "0 6px 16px rgba(232,93,4,0.4)";
//             }
//           }}
//           onMouseLeave={(e) => {
//             if (!added) {
//               e.currentTarget.style.background = accentColor;
//               e.currentTarget.style.transform = "scale(1)";
//               e.currentTarget.style.boxShadow = "0 4px 12px rgba(232,93,4,0.3)";
//             }
//           }}
//         >
//           {added ? (
//             <>
//               <svg
//                 width="16"
//                 height="16"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2.5"
//                 viewBox="0 0 24 24"
//               >
//                 <polyline points="20 6 9 17 4 12" />
//               </svg>
//               Added to Cart
//             </>
//           ) : (
//             <>
//               <svg
//                 width="16"
//                 height="16"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//                 <line x1="3" y1="6" x2="21" y2="6" />
//                 <path d="M16 10a4 4 0 0 1-8 0" />
//               </svg>
//               Add to Cart
//             </>
//           )}
//         </button>

//         {/* Buy Now */}
//         <button
//           onClick={handleAddToCart}
//           style={{
//             minWidth: 120,
//             height: 50,
//             borderRadius: 10,
//             border: `1px solid ${borderColor}`,
//             background: "transparent",
//             color: textColor,
//             fontSize: "0.85rem",
//             fontWeight: 600,
//             cursor: "pointer",
//             transition: "all 0.2s ease",
//           }}
//           onMouseEnter={(e) => {
//             e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
//             e.currentTarget.style.borderColor = accentColor;
//             e.currentTarget.style.color = accentColor;
//           }}
//           onMouseLeave={(e) => {
//             e.currentTarget.style.background = "transparent";
//             e.currentTarget.style.borderColor = borderColor;
//             e.currentTarget.style.color = textColor;
//           }}
//         >
//           Buy Now
//         </button>

//         {/* Wishlist Button */}
//         <button
//           onClick={handleToggleWishlist}
//           style={{
//             width: 50,
//             height: 50,
//             borderRadius: 10,
//             border: `1px solid ${borderColor}`,
//             background: wishlisted ? accentColor : "transparent",
//             color: wishlisted ? "#fff" : textColor,
//             cursor: "pointer",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             transition: "all 0.2s ease",
//           }}
//           onMouseEnter={(e) => {
//             if (!wishlisted) {
//               e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
//               e.currentTarget.style.borderColor = accentColor;
//               e.currentTarget.style.color = accentColor;
//             }
//           }}
//           onMouseLeave={(e) => {
//             if (!wishlisted) {
//               e.currentTarget.style.background = "transparent";
//               e.currentTarget.style.borderColor = borderColor;
//               e.currentTarget.style.color = textColor;
//             }
//           }}
//         >
//           <svg
//             width="18"
//             height="18"
//             fill={wishlisted ? "#fff" : "none"}
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
//           </svg>
//         </button>
//       </div>

//       {/* Shipping Info */}
//       <div
//         style={{
//           padding: "16px",
//           background: isDark ? "#1f2937" : "#f9fafb",
//           borderRadius: 12,
//           border: `1px solid ${borderColor}`,
//         }}
//       >
//         <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
//           <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
//             <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
//             <polyline points="16 21 16 17 8 17 8 21" />
//             <line x1="12" y1="3" x2="12" y2="7" />
//           </svg>
//           <span style={{ fontSize: "0.8rem", fontWeight: 600, color: textColor }}>
//             Free Delivery
//           </span>
//         </div>
//         <div style={{ fontSize: "0.75rem", color: mutedTextColor, lineHeight: 1.8 }}>
//           • Free delivery on orders above $150
//           <br />
//           • Easy 30-day returns
//           <br />• Cash on delivery available
//         </div>
//       </div>

//       {/* Seller Info */}
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "space-between",
//           padding: "12px 0",
//           borderTop: `1px solid ${borderColor}`,
//           borderBottom: `1px solid ${borderColor}`,
//         }}
//       >
//         <div>
//           <div style={{ fontSize: "0.7rem", color: mutedTextColor }}>Sold by</div>
//           <Link
//             to="/seller/stylesphere"
//             style={{
//               fontSize: "0.8rem",
//               fontWeight: 600,
//               color: textColor,
//               textDecoration: "none",
//               transition: "color 0.2s",
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
//             onMouseLeave={(e) => (e.currentTarget.style.color = textColor)}
//           >
//             StyleSphere Official
//           </Link>
//         </div>
//         <div style={{ display: "flex", gap: 8 }}>
//           <span
//             style={{
//               padding: "4px 8px",
//               background: "#16a34a",
//               color: "#fff",
//               borderRadius: 6,
//               fontSize: "0.65rem",
//               fontWeight: 600,
//             }}
//           >
//             ★ 4.8
//           </span>
//           <span
//             style={{
//               padding: "4px 8px",
//               background: "#f59e0b",
//               color: "#fff",
//               borderRadius: 6,
//               fontSize: "0.65rem",
//               fontWeight: 600,
//             }}
//           >
//             98% positive
//           </span>
//         </div>
//       </div>

//       {/* Share */}
//       <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//         <span style={{ fontSize: "0.7rem", color: mutedTextColor, letterSpacing: "0.05em" }}>
//           SHARE
//         </span>
//         {[
//           { icon: "📘", url: "https://facebook.com" },
//           { icon: "🐦", url: "https://twitter.com" },
//           { icon: "📌", url: "https://pinterest.com" },
//           { icon: "🔗", url: "#", action: "copy" },
//         ].map((item, i) => (
//           <button
//             key={i}
//             onClick={() => {
//               if (item.action === "copy") {
//                 navigator.clipboard.writeText(window.location.href);
//                 alert("Link copied to clipboard!");
//               } else {
//                 window.open(item.url, "_blank");
//               }
//             }}
//             style={{
//               width: 32,
//               height: 32,
//               borderRadius: "50%",
//               border: "none",
//               background: isDark ? "#374151" : "#f3f4f6",
//               cursor: "pointer",
//               fontSize: "1rem",
//               transition: "all 0.2s ease",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "scale(1.1)";
//               e.currentTarget.style.background = accentColor;
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "scale(1)";
//               e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
//             }}
//           >
//             {item.icon}
//           </button>
//         ))}
//       </div>

//       <style>{`
//         @keyframes pulse {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.5; }
//         }
//         @keyframes slideIn {
//           from { opacity: 0; transform: translateX(-20px); }
//           to { opacity: 1; transform: translateX(0); }
//         }
//         @keyframes scaleIn {
//           from { opacity: 0; transform: scale(0.95); }
//           to { opacity: 1; transform: scale(1); }
//         }
//       `}</style>
//     </div>
//   );
// }

import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";

function Stars({ rating, count }) {
  const { isDark } = useTheme();
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ display: "flex", gap: 2 }}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill =
            i <= Math.floor(rating) ? 1 : i - 1 < rating ? rating - (i - 1) : 0;
          return (
            <div
              key={i}
              style={{ position: "relative", width: 14, height: 14 }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill={isDark ? "#4b5563" : "#e5e3df"}
              >
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </svg>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="#f59e0b"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  clipPath: `inset(0 ${100 - fill * 100}% 0 0)`,
                }}
              >
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </svg>
            </div>
          );
        })}
      </div>
      <Link
        to="#reviews"
        style={{
          fontSize: ".8rem",
          color: isDark ? "#9ca3af" : "#666",
          fontFamily: "'DM Sans', sans-serif",
          textDecoration: "none",
          borderBottom: `1px solid ${isDark ? "#4b5563" : "#d4d2ce"}`,
          transition: "color 0.2s, border-color 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "#e85d04";
          e.currentTarget.style.borderColor = "#e85d04";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = isDark ? "#9ca3af" : "#666";
          e.currentTarget.style.borderColor = isDark ? "#4b5563" : "#d4d2ce";
        }}
      >
        {rating} ({count?.toLocaleString()} reviews){" "}
        <span style={{ fontSize: "0.7rem" }}>›</span>
      </Link>
    </div>
  );
}

export default function ProductInfo({
  product,
  onAddToCart,
  onWishlist, // ✅ receives global toggleWishlist
  wishlisted, // ✅ receives global status
}) {
  const { isDark } = useTheme();
  const [selSize, setSelSize] = useState(null);
  const [selColor, setSelColor] = useState(product.colors?.[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeErr, setSizeErr] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const pct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (product.sizes?.length > 0 && !selSize) {
      setSizeErr(true);
      return;
    }
    setSizeErr(false);
    setAdded(true);
    onAddToCart?.({
      ...product,
      selectedSize: selSize,
      selectedColor: selColor,
      qty,
    });
    setTimeout(() => setAdded(false), 2600);
  };

  // ✅ Pass full product object to global wishlist
  const handleToggleWishlist = () => {
    const wishlistItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || product.image || "/placeholder-image.jpg",
      size: selSize || "M",
      brand: product.brand,
      category: product.category || "general",
      originalPrice: product.originalPrice,
      inStock: product.inStock,
      stockStatus:
        product.stockCount <= product.lowStockThreshold ? "low" : "in-stock",
    };
    console.log("Adding to wishlist:", wishlistItem);
    onWishlist?.(wishlistItem);
  };

  const bgColor = isDark ? "#1f2937" : "#ffffff";
  const textColor = isDark ? "#ffffff" : "#1a1a1a";
  const borderColor = isDark ? "#374151" : "#e8e6e2";
  const mutedTextColor = isDark ? "#9ca3af" : "#888";
  const accentColor = "#e85d04";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "clamp(16px, 2.5vw, 24px)",
      }}
    >
      {/* Brand + badges */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <Link
          to={`/brand/${product.brand?.toLowerCase()}`}
          style={{
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: mutedTextColor,
            fontFamily: "'DM Sans', sans-serif",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
          onMouseLeave={(e) => (e.currentTarget.style.color = mutedTextColor)}
        >
          {product.brand}
        </Link>

        {product.badge === "AI Pick" && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: "4px 10px",
              borderRadius: 999,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff",
              fontSize: "0.6rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
              animation: "pulse 2s infinite",
            }}
          >
            <span style={{ fontSize: "0.7rem" }}>✨</span>
            AI Pick
          </span>
        )}

        {product.stockCount <= 8 && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 10px",
              borderRadius: 999,
              background: "#fef3c7",
              border: "1px solid #fcd34d",
              fontSize: "0.6rem",
              fontWeight: 600,
              color: "#92400e",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#f59e0b",
                animation: "pulse 1.8s ease infinite",
              }}
            />
            Only {product.stockCount} left
          </span>
        )}
      </div>

      {/* Product Name */}
      <div>
        <h1
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
            fontStyle: "italic",
            fontWeight: 500,
            color: textColor,
            lineHeight: 1.1,
            marginBottom: 8,
          }}
        >
          {product.name}
        </h1>
        <p
          style={{ fontSize: "0.9rem", color: mutedTextColor, lineHeight: 1.5 }}
        >
          {product.tagline}
        </p>
      </div>

      {/* Rating */}
      <Stars rating={product.rating} count={product.reviewCount} />

      {/* Price */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.8rem, 4vw, 2.2rem)",
            fontStyle: "italic",
            color: textColor,
          }}
        >
          ${product.price}
        </span>
        {product.originalPrice && (
          <>
            <span
              style={{
                fontSize: "1rem",
                color: isDark ? "#6b7280" : "#999",
                textDecoration: "line-through",
              }}
            >
              ${product.originalPrice}
            </span>
            <span
              style={{
                fontSize: "0.9rem",
                fontWeight: 600,
                color: "#16a34a",
                padding: "2px 8px",
                background: isDark ? "#14532d" : "#dcfce7",
                borderRadius: 20,
              }}
            >
              Save {pct}%
            </span>
          </>
        )}
      </div>

      {/* EMI Info */}
      {product.price > 100 && (
        <div
          style={{
            fontSize: "0.75rem",
            color: mutedTextColor,
            padding: "8px 0",
          }}
        >
          or{" "}
          <strong style={{ color: accentColor }}>
            ${(product.price / 12).toFixed(2)}/month
          </strong>{" "}
          with <strong>EMI</strong> options
        </div>
      )}

      {/* AI Match */}
      {product.aiMatch && (
        <div
          style={{
            padding: "16px",
            background: isDark ? "#1f2937" : "#f3f4f6",
            borderRadius: 12,
            border: `1px solid ${borderColor}`,
            animation: "scaleIn 0.5s ease",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: "1rem",
                fontWeight: 600,
              }}
            >
              {product.aiMatch.score}%
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: textColor,
                }}
              >
                {product.aiMatch.score}% Match for you
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: mutedTextColor,
                  marginTop: 2,
                }}
              >
                {product.aiMatch.reason}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Color Selector */}
      {product.colors?.length > 0 && (
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <span
              style={{ fontSize: "0.8rem", fontWeight: 600, color: textColor }}
            >
              Color:{" "}
              <span style={{ fontWeight: 400, color: mutedTextColor }}>
                {selColor?.label}
              </span>
            </span>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {product.colors.slice(0, 6).map((c) => (
              <div
                key={c.hex}
                onClick={() => setSelColor(c)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  cursor: "pointer",
                  opacity: c.inStock === false ? 0.4 : 1,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: c.hex,
                    border:
                      selColor?.hex === c.hex
                        ? `3px solid ${accentColor}`
                        : `2px solid ${borderColor}`,
                    outline:
                      selColor?.hex === c.hex ? "2px solid #fff" : "none",
                    outlineOffset: "2px",
                    transform:
                      selColor?.hex === c.hex ? "scale(1.1)" : "scale(1)",
                    transition: "all 0.2s ease",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  }}
                />
                <span style={{ fontSize: "0.6rem", color: mutedTextColor }}>
                  {c.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Size Selector */}
      {product.sizes?.length > 0 && (
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: sizeErr ? "#ef4444" : textColor,
              }}
            >
              {sizeErr
                ? "⚠ Please select a size"
                : selSize
                  ? `Size: ${selSize}`
                  : "Select Size"}
            </span>
            <button
              onClick={() => setShowGuide(!showGuide)}
              style={{
                fontSize: "0.7rem",
                color: mutedTextColor,
                background: "none",
                border: "none",
                cursor: "pointer",
                textDecoration: "underline",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = mutedTextColor)
              }
            >
              Size Guide
            </button>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {product.sizes?.map((sz) => {
              const isSelected = selSize === sz;
              return (
                <button
                  key={sz}
                  onClick={() => {
                    setSelSize(sz);
                    setSizeErr(false);
                  }}
                  style={{
                    height: 44,
                    minWidth: 56,
                    padding: "0 16px",
                    borderRadius: 10,
                    border: isSelected
                      ? `2px solid ${accentColor}`
                      : `1px solid ${borderColor}`,
                    background: isSelected
                      ? isDark
                        ? "#374151"
                        : "#fff"
                      : "transparent",
                    color: isSelected ? accentColor : textColor,
                    fontSize: "0.8rem",
                    fontWeight: isSelected ? 600 : 400,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    boxShadow: isSelected
                      ? "0 2px 8px rgba(232,93,4,0.2)"
                      : "none",
                  }}
                >
                  {sz}
                </button>
              );
            })}
          </div>

          {/* Size guide table */}
          {showGuide && product.sizeGuide && (
            <div
              style={{
                marginTop: 16,
                borderRadius: 10,
                overflow: "hidden",
                border: `1px solid ${borderColor}`,
                animation: "slideIn 0.3s ease",
              }}
            >
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".75rem",
                }}
              >
                <thead>
                  <tr style={{ background: isDark ? "#374151" : "#f3f4f6" }}>
                    <th
                      style={{
                        padding: "10px 12px",
                        textAlign: "left",
                        fontWeight: 600,
                        color: textColor,
                      }}
                    >
                      Size
                    </th>
                    <th
                      style={{
                        padding: "10px 12px",
                        textAlign: "left",
                        fontWeight: 600,
                        color: textColor,
                      }}
                    >
                      Chest
                    </th>
                    <th
                      style={{
                        padding: "10px 12px",
                        textAlign: "left",
                        fontWeight: 600,
                        color: textColor,
                      }}
                    >
                      Waist
                    </th>
                    <th
                      style={{
                        padding: "10px 12px",
                        textAlign: "left",
                        fontWeight: 600,
                        color: textColor,
                      }}
                    >
                      Hip
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.sizeGuide.map((row) => (
                    <tr
                      key={row.size}
                      style={{ borderBottom: `1px solid ${borderColor}` }}
                    >
                      <td
                        style={{
                          padding: "10px 12px",
                          fontWeight: 600,
                          color: textColor,
                        }}
                      >
                        {row.size}
                      </td>
                      <td
                        style={{ padding: "10px 12px", color: mutedTextColor }}
                      >
                        {row.chest}
                      </td>
                      <td
                        style={{ padding: "10px 12px", color: mutedTextColor }}
                      >
                        {row.waist}
                      </td>
                      <td
                        style={{ padding: "10px 12px", color: mutedTextColor }}
                      >
                        {row.hip}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Quantity + Actions */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {/* Quantity */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 50,
            border: `1px solid ${borderColor}`,
            borderRadius: 10,
            overflow: "hidden",
          }}
        >
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            style={{
              width: 44,
              height: "100%",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "1.2rem",
              color: textColor,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = isDark
                ? "#374151"
                : "#f3f4f6")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            −
          </button>
          <span
            style={{
              width: 44,
              textAlign: "center",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: textColor,
            }}
          >
            {qty}
          </span>
          <button
            onClick={() =>
              setQty((q) => Math.min(product.stockCount || 10, q + 1))
            }
            style={{
              width: 44,
              height: "100%",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              fontSize: "1.2rem",
              color: textColor,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = isDark
                ? "#374151"
                : "#f3f4f6")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            +
          </button>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          style={{
            flex: 1,
            minWidth: 160,
            height: 50,
            border: "none",
            borderRadius: 10,
            background: added ? "#16a34a" : accentColor,
            color: "#fff",
            fontSize: "0.85rem",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            transition: "all 0.2s ease",
            transform: added ? "scale(0.98)" : "scale(1)",
            boxShadow: added ? "none" : "0 4px 12px rgba(232,93,4,0.3)",
          }}
          onMouseEnter={(e) => {
            if (!added) {
              e.currentTarget.style.background = "#c1440e";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(232,93,4,0.4)";
            }
          }}
          onMouseLeave={(e) => {
            if (!added) {
              e.currentTarget.style.background = accentColor;
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(232,93,4,0.3)";
            }
          }}
        >
          {added ? (
            <>
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Added to Cart
            </>
          ) : (
            <>
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              Add to Cart
            </>
          )}
        </button>

        {/* Buy Now */}
        <button
          onClick={handleAddToCart}
          style={{
            minWidth: 120,
            height: 50,
            borderRadius: 10,
            border: `1px solid ${borderColor}`,
            background: "transparent",
            color: textColor,
            fontSize: "0.85rem",
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
            e.currentTarget.style.borderColor = accentColor;
            e.currentTarget.style.color = accentColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = borderColor;
            e.currentTarget.style.color = textColor;
          }}
        >
          Buy Now
        </button>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          style={{
            width: 50,
            height: 50,
            borderRadius: 10,
            border: `1px solid ${borderColor}`,
            background: wishlisted ? accentColor : "transparent",
            color: wishlisted ? "#fff" : textColor,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            if (!wishlisted) {
              e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
              e.currentTarget.style.borderColor = accentColor;
              e.currentTarget.style.color = accentColor;
            }
          }}
          onMouseLeave={(e) => {
            if (!wishlisted) {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = borderColor;
              e.currentTarget.style.color = textColor;
            }
          }}
        >
          <svg
            width="18"
            height="18"
            fill={wishlisted ? "#fff" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Shipping Info */}
      <div
        style={{
          padding: "16px",
          background: isDark ? "#1f2937" : "#f9fafb",
          borderRadius: 12,
          border: `1px solid ${borderColor}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <polyline points="16 21 16 17 8 17 8 21" />
            <line x1="12" y1="3" x2="12" y2="7" />
          </svg>
          <span
            style={{ fontSize: "0.8rem", fontWeight: 600, color: textColor }}
          >
            Free Delivery
          </span>
        </div>
        <div
          style={{
            fontSize: "0.75rem",
            color: mutedTextColor,
            lineHeight: 1.8,
          }}
        >
          • Free delivery on orders above $150
          <br />
          • Easy 30-day returns
          <br />• Cash on delivery available
        </div>
      </div>

      {/* Seller Info */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 0",
          borderTop: `1px solid ${borderColor}`,
          borderBottom: `1px solid ${borderColor}`,
        }}
      >
        <div>
          <div style={{ fontSize: "0.7rem", color: mutedTextColor }}>
            Sold by
          </div>
          <Link
            to="/seller/stylesphere"
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              color: textColor,
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
            onMouseLeave={(e) => (e.currentTarget.style.color = textColor)}
          >
            StyleSphere Official
          </Link>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span
            style={{
              padding: "4px 8px",
              background: "#16a34a",
              color: "#fff",
              borderRadius: 6,
              fontSize: "0.65rem",
              fontWeight: 600,
            }}
          >
            ★ 4.8
          </span>
          <span
            style={{
              padding: "4px 8px",
              background: "#f59e0b",
              color: "#fff",
              borderRadius: 6,
              fontSize: "0.65rem",
              fontWeight: 600,
            }}
          >
            98% positive
          </span>
        </div>
      </div>

      {/* Share */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span
          style={{
            fontSize: "0.7rem",
            color: mutedTextColor,
            letterSpacing: "0.05em",
          }}
        >
          SHARE
        </span>
        {[
          { icon: "📘", url: "https://facebook.com" },
          { icon: "🐦", url: "https://twitter.com" },
          { icon: "📌", url: "https://pinterest.com" },
          { icon: "🔗", url: "#", action: "copy" },
        ].map((item, i) => (
          <button
            key={i}
            onClick={() => {
              if (item.action === "copy") {
                navigator.clipboard.writeText(window.location.href);
                alert("Link copied to clipboard!");
              } else {
                window.open(item.url, "_blank");
              }
            }}
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "none",
              background: isDark ? "#374151" : "#f3f4f6",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.background = accentColor;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
            }}
          >
            {item.icon}
          </button>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
