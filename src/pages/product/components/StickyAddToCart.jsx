// src/pages/product/components/StickyAddToCart.jsx
import { useState, useEffect, useRef } from "react";
import { useTheme } from "../../../context/ThemeContext";

export default function StickyAddToCart({ product, onAddToCart, onBuyNow }) {
  const { isDark } = useTheme();
  const [visible, setVisible] = useState(false);
  const [selSize, setSelSize] = useState(null);
  const [selColor, setSelColor] = useState(product.colors?.[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showVariants, setShowVariants] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [scrollDirection, setScrollDirection] = useState("down");
  const lastScrollY = useRef(0);

  /* Show after scrolling past ~400px */
  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollDirection(currentScrollY > lastScrollY.current ? "down" : "up");
      lastScrollY.current = currentScrollY;
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAdd = () => {
    if (product.sizes?.length > 0 && !selSize) {
      setExpanded(true);
      setShowVariants(true);
      return;
    }
    setIsAnimating(true);
    setAdded(true);
    onAddToCart?.({
      ...product,
      selectedSize: selSize,
      selectedColor: selColor,
      qty,
    });
    setTimeout(() => {
      setAdded(false);
      setExpanded(false);
      setShowVariants(false);
      setIsAnimating(false);
    }, 2500);
  };

  const handleBuyNow = () => {
    if (product.sizes?.length > 0 && !selSize) {
      setExpanded(true);
      setShowVariants(true);
      return;
    }
    onBuyNow?.({
      ...product,
      selectedSize: selSize,
      selectedColor: selColor,
      qty,
    });
  };

  const handleSizeSelect = (size) => {
    setSelSize(size);
    setExpanded(false);
    setShowVariants(false);
  };

  return (
    <div
      className="sticky-cart"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transform: visible
          ? scrollDirection === "up"
            ? "translateY(0)"
            : "translateY(100%)"
          : "translateY(100%)",
        transition: "transform 0.36s cubic-bezier(0.4, 0, 0.2, 1)",
        display: "none" /* shown only on mobile via media query */,
        boxShadow: isDark
          ? "0 -4px 20px rgba(0,0,0,0.5)"
          : "0 -4px 20px rgba(0,0,0,0.1)",
      }}
    >
      {/* Size/Color Picker (expands upward) */}
      {expanded && (
        <div
          className="variant-picker"
          style={{
            background: isDark ? "#1f2937" : "#fff",
            borderTop: `1px solid ${isDark ? "#374151" : "#e8e6e2"}`,
            padding: "16px 20px",
            animation: "slideUp 0.3s ease",
            maxHeight: showVariants ? "300px" : "0",
            overflow: "hidden",
            transition: "max-height 0.3s ease",
          }}
        >
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.8rem",
              fontWeight: 600,
              color: isDark ? "#fff" : "#1a1a1a",
              marginBottom: 12,
            }}
          >
            Select options to continue
          </p>

          {/* Color selection */}
          {product.colors?.length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <p
                style={{
                  fontSize: "0.7rem",
                  color: isDark ? "#9ca3af" : "#666",
                  marginBottom: 8,
                }}
              >
                Color:
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {product.colors.slice(0, 5).map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelColor(color)}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: color.hex,
                      border:
                        selColor?.hex === color.hex
                          ? "3px solid #e85d04"
                          : `2px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
                      cursor: "pointer",
                      transform:
                        selColor?.hex === color.hex ? "scale(1.1)" : "scale(1)",
                      transition: "all 0.2s",
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size selection */}
          {product.sizes?.length > 0 && (
            <div>
              <p
                style={{
                  fontSize: "0.7rem",
                  color: isDark ? "#9ca3af" : "#666",
                  marginBottom: 8,
                }}
              >
                Size:
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => handleSizeSelect(sz)}
                    style={{
                      height: 40,
                      minWidth: 52,
                      padding: "0 12px",
                      borderRadius: 8,
                      border: `2px solid ${
                        selSize === sz
                          ? "#e85d04"
                          : isDark
                            ? "#4b5563"
                            : "#e5e3df"
                      }`,
                      background:
                        selSize === sz
                          ? isDark
                            ? "#374151"
                            : "#fff"
                          : "transparent",
                      color:
                        selSize === sz
                          ? "#e85d04"
                          : isDark
                            ? "#fff"
                            : "#1a1a1a",
                      fontSize: "0.8rem",
                      fontWeight: selSize === sz ? 600 : 400,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Bottom Bar */}
      <div
        className="sticky-bar"
        style={{
          background: isDark ? "#1f2937" : "#fff",
          borderTop: `1px solid ${isDark ? "#374151" : "#e8e6e2"}`,
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
          paddingBottom: "calc(12px + env(safe-area-inset-bottom))",
        }}
      >
        {/* Product thumbnail with animation */}
        <div style={{ position: "relative" }}>
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="sticky-thumbnail"
            style={{
              width: 52,
              height: 68,
              borderRadius: 8,
              objectFit: "cover",
              flexShrink: 0,
              border: `1px solid ${isDark ? "#4b5563" : "#e8e6e2"}`,
              transform: added ? "scale(1.1)" : "scale(1)",
              transition: "transform 0.3s ease",
            }}
          />
          {added && (
            <div
              style={{
                position: "absolute",
                top: -8,
                right: -8,
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: "#16a34a",
                color: "#fff",
                fontSize: "0.6rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: "scaleIn 0.3s ease",
              }}
            >
              ✓
            </div>
          )}
        </div>

        {/* Product info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "0.9rem",
              fontStyle: "italic",
              color: isDark ? "#fff" : "#1a1a1a",
              lineHeight: 1.2,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {product.name}
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: 2,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.8rem",
                fontWeight: 600,
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              ${product.price}
            </span>
            {product.originalPrice && (
              <span
                style={{
                  fontSize: "0.7rem",
                  color: isDark ? "#6b7280" : "#888",
                  textDecoration: "line-through",
                }}
              >
                ${product.originalPrice}
              </span>
            )}
            {selSize && (
              <span
                style={{
                  fontSize: "0.65rem",
                  padding: "2px 8px",
                  background: isDark ? "#374151" : "#f3f4f6",
                  borderRadius: 12,
                  color: isDark ? "#9ca3af" : "#666",
                }}
              >
                Size {selSize}
              </span>
            )}
          </div>
        </div>

        {/* Quantity selector (shown when expanded) */}
        {expanded && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              marginRight: 8,
            }}
          >
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              style={{
                width: 32,
                height: 32,
                borderRadius: 6,
                border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
                background: "transparent",
                cursor: "pointer",
                fontSize: "1rem",
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              −
            </button>
            <span
              style={{
                width: 28,
                textAlign: "center",
                fontSize: "0.8rem",
                fontWeight: 600,
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => q + 1)}
              style={{
                width: 32,
                height: 32,
                borderRadius: 6,
                border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
                background: "transparent",
                cursor: "pointer",
                fontSize: "1rem",
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              +
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: 8 }}>
          {!expanded && (
            <>
              <button
                onClick={handleBuyNow}
                className="buy-now-sticky"
                style={{
                  height: 44,
                  padding: "0 16px",
                  borderRadius: 10,
                  border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
                  background: "transparent",
                  color: isDark ? "#fff" : "#1a1a1a",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                Buy Now
              </button>
              <button
                onClick={handleAdd}
                className="add-to-cart-sticky"
                style={{
                  height: 44,
                  padding: "0 20px",
                  borderRadius: 10,
                  border: "none",
                  background: added ? "#16a34a" : "#e85d04",
                  color: "#fff",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  whiteSpace: "nowrap",
                  transition: "all 0.3s ease",
                  transform: isAnimating ? "scale(0.98)" : "scale(1)",
                }}
              >
                {added ? (
                  <>
                    <svg
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Added!
                  </>
                ) : (
                  "Add to Cart"
                )}
              </button>
            </>
          )}

          {expanded && (
            <button
              onClick={handleAdd}
              style={{
                height: 44,
                padding: "0 24px",
                borderRadius: 10,
                border: "none",
                background: "#e85d04",
                color: "#fff",
                fontSize: "0.8rem",
                fontWeight: 600,
                cursor: selSize ? "pointer" : "not-allowed",
                opacity: selSize ? 1 : 0.5,
                whiteSpace: "nowrap",
              }}
            >
              Done
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      {added && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 3,
            background: isDark ? "#374151" : "#e5e7eb",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "#16a34a",
              animation: "shrink 2.5s linear forwards",
              transformOrigin: "left",
            }}
          />
        </div>
      )}

      {/* Close button for expanded state */}
      {expanded && (
        <button
          onClick={() => {
            setExpanded(false);
            setShowVariants(false);
          }}
          style={{
            position: "absolute",
            top: -30,
            right: 16,
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: isDark ? "#374151" : "#fff",
            border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "1.2rem",
            color: isDark ? "#9ca3af" : "#666",
          }}
        >
          ×
        </button>
      )}

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes shrink {
          from {
            transform: scaleX(1);
          }
          to {
            transform: scaleX(0);
          }
        }

        @media (max-width: 768px) {
          .sticky-cart {
            display: block !important;
          }
          
          .sticky-thumbnail {
            width: 44px;
            height: 58px;
          }
          
          .add-to-cart-sticky {
            padding: 0 16px !important;
            font-size: 0.7rem !important;
          }
          
          .buy-now-sticky {
            padding: 0 12px !important;
          }
        }

        @media (max-width: 480px) {
          .sticky-bar {
            padding: 8px 12px !important;
            gap: 8px !important;
          }
          
          .sticky-thumbnail {
            width: 40px;
            height: 52px;
          }
          
          .add-to-cart-sticky {
            padding: 0 12px !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
}
