// src/pages/product/components/RelatedProducts.jsx
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom"; // ✅ ADD THIS
import { useTheme } from "../../../context/ThemeContext";
import { RELATED_PRODUCTS } from "../data/productData";

// ===== RELATED PRODUCT CARD =====
function RelatedCard({ p, index }) {
  const { isDark } = useTheme();
  const [hov, setHov] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [wish, setWish] = useState(false);
  const [quickView, setQuickView] = useState(false);
  const cardRef = useRef(null);

  const pct = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;

  // Handle quick view
  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickView(true);
    setTimeout(() => setQuickView(false), 1500);
  };

  return (
    <Link
      to={`/product/${p.id}`}
      style={{ textDecoration: "none", color: "inherit", display: "block" }}
    >
      <div
        ref={cardRef}
        className="related-card"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: "inherit",
          cursor: "pointer",
          background: isDark ? "#1f2937" : "#fff",
          border: `1px solid ${hov ? (isDark ? "#4b5563" : "#d4d2ce") : isDark ? "#374151" : "#e8e6e2"}`,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: hov
            ? isDark
              ? "0 20px 40px -12px rgba(0,0,0,0.6)"
              : "0 20px 40px -12px rgba(0,0,0,0.2)"
            : isDark
              ? "0 4px 12px rgba(0,0,0,0.3)"
              : "0 4px 12px rgba(0,0,0,0.05)",
          transform: hov
            ? "translateY(-6px) scale(1.02)"
            : "translateY(0) scale(1)",
          transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
          animation: `fadeInUp 0.5s ease ${index * 0.1}s both`,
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
          {/* Skeleton Loader */}
          {!loaded && (
            <div
              className="skeleton"
              style={{
                position: "absolute",
                inset: 0,
                background: isDark
                  ? "linear-gradient(90deg, #374151 25%, #4b5563 50%, #374151 75%)"
                  : "linear-gradient(90deg, #f0eeea 25%, #e8e5e0 50%, #f0eeea 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.4s ease infinite",
              }}
            />
          )}

          {/* Product Image */}
          <img
            src={p.image}
            alt={p.name}
            onLoad={() => setLoaded(true)}
            className="product-image"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: loaded ? 1 : 0,
              transform: hov ? "scale(1.1)" : "scale(1)",
              transition: "transform 0.5s ease, opacity 0.4s",
            }}
          />

          {/* Badges */}
          {p.badge && (
            <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2 }}>
              <span
                className="badge"
                style={{
                  padding: "4px 10px",
                  borderRadius: 20,
                  background:
                    p.badgeVariant === "ai"
                      ? "linear-gradient(135deg, #6366f1, #8b5cf6)"
                      : p.badgeVariant === "sale"
                        ? "#ef4444"
                        : p.badgeVariant === "trending"
                          ? "#f59e0b"
                          : isDark
                            ? "#4b5563"
                            : "#1f2937",
                  color: "#fff",
                  fontSize: "0.55rem",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                {p.badge}
              </span>
            </div>
          )}

          {/* Discount Badge */}
          {pct > 0 && (
            <div
              style={{ position: "absolute", top: 12, right: 12, zIndex: 2 }}
            >
              <span
                className="discount-badge"
                style={{
                  padding: "4px 8px",
                  borderRadius: 20,
                  background: "#16a34a",
                  color: "#fff",
                  fontSize: "0.55rem",
                  fontWeight: 700,
                }}
              >
                -{pct}%
              </span>
            </div>
          )}

          {/* Quick View Button - Appears on Hover */}
          <button
            onClick={handleQuickView}
            className="quick-view-btn"
            style={{
              position: "absolute",
              bottom: 12,
              left: "50%",
              transform: `translateX(-50%) translateY(${hov ? "0" : "10px"})`,
              padding: "8px 16px",
              borderRadius: 30,
              border: "none",
              background: isDark
                ? "rgba(31,41,55,0.95)"
                : "rgba(255,255,255,0.95)",
              color: isDark ? "#fff" : "#1a1a1a",
              fontSize: "0.7rem",
              fontWeight: 600,
              cursor: "pointer",
              opacity: hov ? 1 : 0,
              transition: "all 0.3s ease",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              zIndex: 5,
            }}
          >
            Quick View
          </button>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setWish((w) => !w);
            }}
            className="wishlist-btn"
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "none",
              background: wish
                ? "#ef4444"
                : isDark
                  ? "rgba(31,41,55,0.9)"
                  : "rgba(255,255,255,0.9)",
              backdropFilter: "blur(8px)",
              color: wish ? "#fff" : isDark ? "#9ca3af" : "#888",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              opacity: hov || wish ? 1 : 0,
              transform: hov ? "scale(1)" : "scale(0.8)",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              zIndex: 5,
            }}
          >
            <svg
              width="16"
              height="16"
              fill={wish ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Product Info */}
        <div
          style={{
            padding: "14px 16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          {/* Brand */}
          <p
            style={{
              fontSize: "0.55rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: isDark ? "#9ca3af" : "#888",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {p.brand}
          </p>

          {/* Product Name */}
          <h3
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "1rem",
              fontStyle: "italic",
              color: isDark ? "#fff" : "#1a1a1a",
              lineHeight: 1.3,
              marginBottom: 4,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {p.name}
          </h3>

          {/* Rating */}
          {p.rating > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ display: "flex", gap: 2 }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    style={{
                      color:
                        i <= Math.floor(p.rating)
                          ? "#f59e0b"
                          : isDark
                            ? "#4b5563"
                            : "#ccc",
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span
                style={{
                  fontSize: "0.65rem",
                  color: isDark ? "#9ca3af" : "#888",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                ({p.reviewCount?.toLocaleString()})
              </span>
            </div>
          )}

          {/* Color Swatches */}
          {p.colors?.length > 0 && (
            <div
              style={{
                display: "flex",
                gap: 6,
                marginTop: 2,
                flexWrap: "wrap",
              }}
            >
              {p.colors.slice(0, 4).map((color, i) => (
                <div
                  key={i}
                  className="color-swatch"
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: color,
                    border: `2px solid ${isDark ? "#4b5563" : "#fff"}`,
                    boxShadow: `0 0 0 1px ${isDark ? "#6b7280" : "#e5e3df"}`,
                    transition: "transform 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.2)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              ))}
              {p.colors.length > 4 && (
                <span
                  style={{
                    fontSize: "0.6rem",
                    color: isDark ? "#9ca3af" : "#888",
                  }}
                >
                  +{p.colors.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Price */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 8,
              marginTop: 6,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "1.1rem",
                fontStyle: "italic",
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              ${p.price}
            </span>
            {p.originalPrice && (
              <span
                style={{
                  fontSize: "0.75rem",
                  color: isDark ? "#6b7280" : "#aaa",
                  textDecoration: "line-through",
                }}
              >
                ${p.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

// ===== MAIN RELATED PRODUCTS COMPONENT =====
export default function RelatedProducts() {
  const { isDark } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const scrollContainerRef = useRef(null);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll handlers for mobile
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <section
      className="related-products-section"
      style={{
        marginTop: "clamp(48px, 7vw, 80px)",
        paddingTop: "clamp(32px, 5vw, 56px)",
        borderTop: `1px solid ${isDark ? "#374151" : "#e8e6e2"}`,
      }}
    >
      {/* Header */}
      <div
        className="section-header"
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "clamp(24px, 3vw, 32px)",
          flexWrap: "wrap",
          gap: 16,
          padding: "0 clamp(16px, 3vw, 24px)",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "0.6rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: isDark ? "#9ca3af" : "#888",
              marginBottom: 8,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Complete the Look
          </p>
          <h2
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
              fontStyle: "italic",
              color: isDark ? "#fff" : "#1a1a1a",
              lineHeight: 1.1,
            }}
          >
            You May Also Like
          </h2>
        </div>

        {/* Desktop View All Link */}
        <Link
          to="/shop"
          className="view-all-link"
          style={{
            display: isMobile ? "none" : "inline-flex",
            alignItems: "center",
            gap: 6,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 500,
            color: isDark ? "#9ca3af" : "#666",
            textDecoration: "none",
            padding: "8px 16px",
            borderRadius: 30,
            border: `1px solid ${isDark ? "#374151" : "#e5e3df"}`,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = isDark ? "#374151" : "#f3f4f6";
            e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = isDark ? "#9ca3af" : "#666";
          }}
        >
          View All
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </Link>

        {/* Mobile Navigation Arrows */}
        {isMobile && (
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={scrollLeft}
              className="nav-arrow"
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: `1px solid ${isDark ? "#374151" : "#e5e3df"}`,
                background: isDark ? "#1f2937" : "#fff",
                color: isDark ? "#fff" : "#1a1a1a",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = isDark
                  ? "#374151"
                  : "#f3f4f6";
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = isDark ? "#1f2937" : "#fff";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              ←
            </button>
            <button
              onClick={scrollRight}
              className="nav-arrow"
              style={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                border: `1px solid ${isDark ? "#374151" : "#e5e3df"}`,
                background: isDark ? "#1f2937" : "#fff",
                color: isDark ? "#fff" : "#1a1a1a",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = isDark
                  ? "#374151"
                  : "#f3f4f6";
                e.currentTarget.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = isDark ? "#1f2937" : "#fff";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              →
            </button>
          </div>
        )}
      </div>

      {/* Products Grid/ Carousel */}
      <div
        ref={scrollContainerRef}
        className="products-container"
        style={{
          display: isMobile ? "flex" : "grid",
          gridTemplateColumns: isMobile ? "none" : "repeat(4, 1fr)",
          gap: isMobile ? "16px" : "clamp(12px, 2vw, 20px)",
          overflowX: isMobile ? "auto" : "visible",
          scrollSnapType: isMobile ? "x mandatory" : "none",
          padding: isMobile ? "0 16px 16px" : 0,
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        className="products-scroll"
      >
        {RELATED_PRODUCTS.map((product, index) => (
          <div
            key={product.id}
            style={{
              minWidth: isMobile ? "240px" : "auto",
              scrollSnapAlign: isMobile ? "start" : "none",
            }}
          >
            <RelatedCard p={product} index={index} />
          </div>
        ))}
      </div>

      {/* Mobile Dots Indicator */}
      {isMobile && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 8,
            marginTop: 16,
          }}
        >
          {RELATED_PRODUCTS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (scrollContainerRef.current) {
                  scrollContainerRef.current.scrollTo({
                    left: i * 256,
                    behavior: "smooth",
                  });
                }
                setActiveIndex(i);
              }}
              style={{
                width: i === activeIndex ? 24 : 8,
                height: 8,
                borderRadius: 4,
                border: "none",
                background:
                  i === activeIndex
                    ? "#e85d04"
                    : isDark
                      ? "#4b5563"
                      : "#d1d5db",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      )}

      {/* Desktop "Shop Now" Banner */}
      {!isMobile && (
        <div
          className="promo-banner"
          style={{
            marginTop: 32,
            padding: "24px",
            background: isDark
              ? "linear-gradient(135deg, #1f2937, #111827)"
              : "linear-gradient(135deg, #f9fafb, #f3f4f6)",
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "1.2rem",
                fontStyle: "italic",
                color: isDark ? "#fff" : "#1a1a1a",
                marginBottom: 4,
              }}
            >
              Complete Your Wardrobe
            </h3>
            <p
              style={{
                fontSize: "0.8rem",
                color: isDark ? "#9ca3af" : "#666",
              }}
            >
              Get 15% off when you buy any 2 or more items
            </p>
          </div>
          <Link
            to="/shop"
            className="shop-now-btn"
            style={{
              padding: "10px 24px",
              background: "#e85d04",
              color: "#fff",
              border: "none",
              borderRadius: 30,
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
              textDecoration: "none",
              display: "inline-block",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#c1440e";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 16px rgba(232,93,4,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#e85d04";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Shop Now →
          </Link>
        </div>
      )}

      {/* Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .products-scroll::-webkit-scrollbar {
          display: none;
        }

        .related-card {
          position: relative;
        }

        .related-card:hover .quick-view-btn {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }

        .related-card:hover .wishlist-btn {
          opacity: 1;
          transform: scale(1);
        }

        .color-swatch:hover {
          transform: scale(1.2);
          z-index: 2;
        }

        .nav-arrow:hover {
          transform: scale(1.1) !important;
        }

        @media (max-width: 768px) {
          .related-card .mobile-add-btn {
            display: block !important;
          }
          
          .related-card .quick-view-btn {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .section-header {
            padding: 0 12px;
          }
          
          .products-container {
            gap: 12px;
            padding: 0 12px 12px;
          }
          
          .related-card {
            min-width: 200px;
          }
        }
      `}</style>
    </section>
  );
}
