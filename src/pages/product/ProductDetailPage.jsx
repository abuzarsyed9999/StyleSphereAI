// // src/pages/product/ProductDetailPage.jsx
// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { useTheme } from "../../context/ThemeContext";
// import Navbar from "../../components/common/Navbar";
// import Footer from "../../components/common/Footer";
// import { PRODUCT, REVIEWS } from "./data/productData";
// import ProductImages from "./components/ProductImages";
// import ProductInfo from "./components/ProductInfo";
// import ProductTabs from "./components/ProductTabs";
// import RelatedProducts from "./components/RelatedProducts";
// import StickyAddToCart from "./components/StickyAddToCart";

// /* ── Inject styles once ── */
// let _injected = false;
// function injectStyles() {
//   if (_injected || typeof document === "undefined") return;
//   _injected = true;
//   const s = document.createElement("style");
//   s.textContent = `
//     @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
//     *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
//     html { scroll-behavior:smooth; }
//     body { font-family:'DM Sans',sans-serif; }
//     @keyframes pdpSkeleton { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
//     @keyframes pdpShimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
//     @keyframes pdpFadeUp   { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:none} }
//     @keyframes pdpPulse    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.82)} }
//     @keyframes slideIn {
//       from { opacity: 0; transform: translateX(-20px); }
//       to { opacity: 1; transform: translateX(0); }
//     }
//     @keyframes scaleIn {
//       from { opacity: 0; transform: scale(0.95); }
//       to { opacity: 1; transform: scale(1); }
//     }
//     ::-webkit-scrollbar       { width:5px; }
//     ::-webkit-scrollbar-track { background:var(--ss-bg-2,#f8f7f5); }
//     ::-webkit-scrollbar-thumb { background:var(--ss-border-2,#d4d2ce); border-radius:3px; }

//     @media (max-width: 768px) {
//       .product-grid {
//         grid-template-columns: 1fr !important;
//       }
//       .sticky-element {
//         position: static !important;
//       }
//       .breadcrumb-text {
//         max-width: 150px !important;
//       }
//     }

//     @media (max-width: 480px) {
//       .breadcrumb-text {
//         max-width: 100px !important;
//       }
//     }
//   `;
//   document.head.appendChild(s);
// }

// const PAD = "clamp(16px,5vw,80px)";

// export default function ProductDetailPage() {
//   const { isDark } = useTheme();

//   useEffect(() => {
//     injectStyles();
//     window.scrollTo(0, 0);
//   }, []);

//   const [wishlist, setWishlist] = useState([]);
//   const [cartItems, setCartItems] = useState([]);

//   const toggleWish = (id) =>
//     setWishlist((w) =>
//       w.includes(id) ? w.filter((x) => x !== id) : [...w, id],
//     );
//   const addToCart = (item) => setCartItems((c) => [...c, item]);

//   // Theme-based colors
//   const bgColor = isDark ? "#1a1a1a" : "#ffffff";
//   const textColor = isDark ? "#ffffff" : "#1a1a1a";
//   const borderColor = isDark ? "#333" : "#e8e6e2";
//   const mutedTextColor = isDark ? "#888" : "#aaa";

//   return (
//     <>
//       <Navbar />
//       <div
//         style={{
//           background: bgColor,
//           color: textColor,
//           minHeight: "calc(100vh - 200px)",
//           transition: "all 0.3s ease",
//         }}
//       >
//         {/* ── Breadcrumb with working links ── */}
//         <div
//           style={{
//             padding: `clamp(14px,2vw,22px) ${PAD}`,
//             borderBottom: `1px solid ${borderColor}`,
//             backgroundColor: isDark ? "#1f1f1f" : "#fafafa",
//           }}
//         >
//           <div
//             style={{
//               display: "flex",
//               alignItems: "center",
//               gap: 8,
//               flexWrap: "wrap",
//             }}
//           >
//             <Link
//               to="/"
//               style={{
//                 fontSize: ".75rem",
//                 color: mutedTextColor,
//                 fontFamily: "'DM Sans',sans-serif",
//                 textDecoration: "none",
//                 transition: "color 0.2s",
//                 display: "flex",
//                 alignItems: "center",
//               }}
//               onMouseEnter={(e) => (e.currentTarget.style.color = "#e85d04")}
//               onMouseLeave={(e) =>
//                 (e.currentTarget.style.color = mutedTextColor)
//               }
//             >
//               Home
//             </Link>

//             <span style={{ color: mutedTextColor }}>/</span>

//             <Link
//               to="/shop"
//               style={{
//                 fontSize: ".75rem",
//                 color: mutedTextColor,
//                 fontFamily: "'DM Sans',sans-serif",
//                 textDecoration: "none",
//                 transition: "color 0.2s",
//               }}
//               onMouseEnter={(e) => (e.currentTarget.style.color = "#e85d04")}
//               onMouseLeave={(e) =>
//                 (e.currentTarget.style.color = mutedTextColor)
//               }
//             >
//               Shop
//             </Link>

//             <span style={{ color: mutedTextColor }}>/</span>

//             <span
//               style={{
//                 fontSize: ".75rem",
//                 color: mutedTextColor,
//                 fontFamily: "'DM Sans',sans-serif",
//               }}
//             >
//               {PRODUCT.brand}
//             </span>

//             <span style={{ color: mutedTextColor }}>/</span>

//             <span
//               className="breadcrumb-text"
//               style={{
//                 fontSize: ".75rem",
//                 color: textColor,
//                 fontFamily: "'DM Sans',sans-serif",
//                 fontWeight: 600,
//                 maxWidth: "clamp(120px,20vw,260px)",
//                 overflow: "hidden",
//                 whiteSpace: "nowrap",
//                 textOverflow: "ellipsis",
//               }}
//             >
//               {PRODUCT.name}
//             </span>
//           </div>
//         </div>

//         {/* ── Main content ── */}
//         <div style={{ padding: `clamp(24px,4vw,52px) ${PAD}` }}>
//           {/* Desktop: side by side | Mobile: stacked */}
//           <div
//             className="product-grid"
//             style={{
//               display: "grid",
//               gridTemplateColumns: "1fr 1fr",
//               gap: "clamp(24px,5vw,72px)",
//               alignItems: "start",
//             }}
//           >
//             {/* Images */}
//             <div
//               style={{ position: "sticky", top: 20 }}
//               className="sticky-element"
//             >
//               <ProductImages
//                 images={PRODUCT.images}
//                 productName={PRODUCT.name}
//               />
//             </div>

//             {/* Info */}
//             <div style={{ animation: "slideIn .6s ease both" }}>
//               <ProductInfo
//                 product={PRODUCT}
//                 onAddToCart={addToCart}
//                 onWishlist={toggleWish}
//                 wishlisted={wishlist.includes(PRODUCT.id)}
//               />
//             </div>
//           </div>

//           {/* Tabs */}
//           <ProductTabs product={PRODUCT} reviews={REVIEWS} />

//           {/* Related */}
//           <RelatedProducts />
//         </div>

//         {/* Sticky mobile bar */}
//         <StickyAddToCart product={PRODUCT} onAddToCart={addToCart} />
//       </div>
//       <Footer />
//     </>
//   );
// }
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useWishlist } from "../../context/WishlistContext"; // ✅ import global wishlist
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import { PRODUCT, REVIEWS } from "./data/productData";
import ProductImages from "./components/ProductImages";
import ProductInfo from "./components/ProductInfo";
import ProductTabs from "./components/ProductTabs";
import RelatedProducts from "./components/RelatedProducts";
import StickyAddToCart from "./components/StickyAddToCart";

let _injected = false;
function injectStyles() {
  if (_injected || typeof document === "undefined") return;
  _injected = true;
  const s = document.createElement("style");
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
    html { scroll-behavior:smooth; }
    body { font-family:'DM Sans',sans-serif; }
    @keyframes pdpSkeleton { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
    @keyframes pdpShimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes pdpFadeUp   { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:none} }
    @keyframes pdpPulse    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.45;transform:scale(.82)} }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-20px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    ::-webkit-scrollbar       { width:5px; }
    ::-webkit-scrollbar-track { background:var(--ss-bg-2,#f8f7f5); }
    ::-webkit-scrollbar-thumb { background:var(--ss-border-2,#d4d2ce); border-radius:3px; }
    
    @media (max-width: 768px) {
      .product-grid {
        grid-template-columns: 1fr !important;
      }
      .sticky-element {
        position: static !important;
      }
      .breadcrumb-text {
        max-width: 150px !important;
      }
    }
    
    @media (max-width: 480px) {
      .breadcrumb-text {
        max-width: 100px !important;
      }
    }
  `;
  document.head.appendChild(s);
}

const PAD = "clamp(16px,5vw,80px)";

export default function ProductDetailPage() {
  const { isDark } = useTheme();
  const { toggleWishlist, isInWishlist } = useWishlist(); // ✅ global wishlist
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    injectStyles();
    window.scrollTo(0, 0);
  }, []);

  const addToCart = (item) => setCartItems((c) => [...c, item]);

  const bgColor = isDark ? "#1a1a1a" : "#ffffff";
  const textColor = isDark ? "#ffffff" : "#1a1a1a";
  const borderColor = isDark ? "#333" : "#e8e6e2";
  const mutedTextColor = isDark ? "#888" : "#aaa";

  return (
    <>
      <Navbar />
      <div
        style={{
          background: bgColor,
          color: textColor,
          minHeight: "calc(100vh - 200px)",
          transition: "all 0.3s ease",
        }}
      >
        <div
          style={{
            padding: `clamp(14px,2vw,22px) ${PAD}`,
            borderBottom: `1px solid ${borderColor}`,
            backgroundColor: isDark ? "#1f1f1f" : "#fafafa",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/"
              style={{
                fontSize: ".75rem",
                color: mutedTextColor,
                fontFamily: "'DM Sans',sans-serif",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e85d04")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = mutedTextColor)
              }
            >
              Home
            </Link>
            <span style={{ color: mutedTextColor }}>/</span>
            <Link
              to="/shop"
              style={{
                fontSize: ".75rem",
                color: mutedTextColor,
                fontFamily: "'DM Sans',sans-serif",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e85d04")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = mutedTextColor)
              }
            >
              Shop
            </Link>
            <span style={{ color: mutedTextColor }}>/</span>
            <span
              style={{
                fontSize: ".75rem",
                color: mutedTextColor,
                fontFamily: "'DM Sans',sans-serif",
              }}
            >
              {PRODUCT.brand}
            </span>
            <span style={{ color: mutedTextColor }}>/</span>
            <span
              className="breadcrumb-text"
              style={{
                fontSize: ".75rem",
                color: textColor,
                fontFamily: "'DM Sans',sans-serif",
                fontWeight: 600,
                maxWidth: "clamp(120px,20vw,260px)",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              {PRODUCT.name}
            </span>
          </div>
        </div>

        <div style={{ padding: `clamp(24px,4vw,52px) ${PAD}` }}>
          <div
            className="product-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(24px,5vw,72px)",
              alignItems: "start",
            }}
          >
            <div
              style={{ position: "sticky", top: 20 }}
              className="sticky-element"
            >
              <ProductImages
                images={PRODUCT.images}
                productName={PRODUCT.name}
              />
            </div>

            <div style={{ animation: "slideIn .6s ease both" }}>
              <ProductInfo
                product={PRODUCT}
                onAddToCart={addToCart}
                onWishlist={toggleWishlist} // ✅ global toggle
                wishlisted={isInWishlist(PRODUCT.id)} // ✅ global status
              />
            </div>
          </div>

          <ProductTabs product={PRODUCT} reviews={REVIEWS} />
          <RelatedProducts />
        </div>

        <StickyAddToCart product={PRODUCT} onAddToCart={addToCart} />
      </div>
      <Footer />
    </>
  );
}
