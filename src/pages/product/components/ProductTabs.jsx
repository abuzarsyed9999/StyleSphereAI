// src/pages/product/components/ProductInfo.jsx
import { useState, useEffect, useRef } from "react";
import { useTheme } from "../../../context/ThemeContext";

// ===== STAR RATING COMPONENT =====
function Stars({ rating, count, size = "md" }) {
  const { isDark } = useTheme();
  const starSize = size === "lg" ? 18 : 13;

  return (
    <div
      className="stars-container"
      style={{ display: "flex", alignItems: "center", gap: 8 }}
    >
      <div style={{ display: "flex", gap: 2 }}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill =
            i <= Math.floor(rating) ? 1 : i - 1 < rating ? rating - (i - 1) : 0;
          const gid = `pdp-star-${i}-${rating}`;
          return (
            <svg key={i} width={starSize} height={starSize} viewBox="0 0 24 24">
              <defs>
                <linearGradient id={gid}>
                  <stop offset={`${fill * 100}%`} stopColor="#f59e0b" />
                  <stop
                    offset={`${fill * 100}%`}
                    stopColor={isDark ? "#4b5563" : "#e5e3df"}
                  />
                </linearGradient>
              </defs>
              <polygon
                points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                fill={`url(#${gid})`}
                stroke="none"
              />
            </svg>
          );
        })}
      </div>
      <a
        href="#reviews"
        className="stars-link"
        style={{
          fontSize: ".8rem",
          color: isDark ? "#9ca3af" : "#666",
          fontFamily: "'DM Sans', sans-serif",
          textDecoration: "none",
          borderBottom: `1px solid ${isDark ? "#4b5563" : "#d4d2ce"}`,
          transition: "color 0.2s",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.color = isDark ? "#9ca3af" : "#666")
        }
      >
        {rating} ({count?.toLocaleString()} reviews){" "}
        <span style={{ fontSize: "0.7rem" }}>›</span>
      </a>
    </div>
  );
}

// ===== DELIVERY CHECKER COMPONENT =====
function DeliveryChecker({ pincode, onCheck }) {
  const { isDark } = useTheme();
  const [code, setCode] = useState(pincode || "");
  const [isChecking, setIsChecking] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState(null);

  const checkDelivery = () => {
    if (code.length !== 6) return;
    setIsChecking(true);

    // Simulate API call
    setTimeout(() => {
      const available = [
        "400001",
        "400002",
        "400003",
        "400004",
        "400005",
      ].includes(code);
      const date = new Date();
      date.setDate(date.getDate() + (available ? 3 : 0));

      setDeliveryResult({
        available,
        date: date.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        message: available ? "Available" : "Not available",
      });
      setIsChecking(false);
      onCheck?.(code, available);
    }, 1000);
  };

  return (
    <div
      className="delivery-checker"
      style={{
        marginTop: 16,
        padding: "16px",
        background: isDark ? "#1f2937" : "#f9fafb",
        borderRadius: 12,
        border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
      }}
    >
      <div
        style={{
          fontSize: "0.75rem",
          fontWeight: 600,
          marginBottom: 12,
          color: isDark ? "#fff" : "#1a1a1a",
        }}
      >
        Check Delivery
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={code}
          onChange={(e) =>
            setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
          }
          placeholder="Enter pincode"
          maxLength={6}
          className="delivery-input"
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: 8,
            border: `1px solid ${isDark ? "#4b5563" : "#d1d5db"}`,
            background: isDark ? "#111827" : "#fff",
            color: isDark ? "#fff" : "#1a1a1a",
            fontSize: "0.85rem",
            fontFamily: "inherit",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#e85d04")}
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = isDark ? "#4b5563" : "#d1d5db")
          }
        />
        <button
          onClick={checkDelivery}
          disabled={code.length !== 6 || isChecking}
          className="delivery-check-btn"
          style={{
            padding: "0 20px",
            borderRadius: 8,
            border: "none",
            background:
              code.length === 6 ? "#e85d04" : isDark ? "#374151" : "#e5e7eb",
            color: code.length === 6 ? "#fff" : isDark ? "#9ca3af" : "#6b7280",
            cursor: code.length === 6 ? "pointer" : "not-allowed",
            fontSize: "0.8rem",
            fontWeight: 600,
            transition: "all 0.2s",
          }}
        >
          {isChecking ? "..." : "Check"}
        </button>
      </div>

      {deliveryResult && (
        <div
          className="delivery-result"
          style={{
            marginTop: 12,
            padding: "12px",
            background: isDark ? "#374151" : "#fff",
            borderRadius: 8,
            animation: "slideDown 0.3s ease",
          }}
        >
          {deliveryResult.available ? (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  color: "#16a34a",
                }}
              >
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
                <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>
                  Delivery available
                </span>
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: isDark ? "#9ca3af" : "#666",
                  marginTop: 4,
                }}
              >
                Get it by <strong>{deliveryResult.date}</strong>
              </div>
            </>
          ) : (
            <div style={{ fontSize: "0.75rem", color: "#ef4444" }}>
              Delivery not available at this pincode
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ===== OFFER TAG COMPONENT =====
function OfferTag({ offer, index }) {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(offer.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="offer-tag"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "12px",
        background: isDark ? "#1f2937" : "#fff",
        border: `1px solid ${isDark ? "#374151" : "#fcd34d"}`,
        borderRadius: 8,
        marginBottom: 8,
        animation: `slideIn 0.3s ease ${index * 0.1}s both`,
      }}
    >
      <span style={{ fontSize: "1.2rem" }}>🏷️</span>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontSize: "0.75rem",
            fontWeight: 600,
            color: isDark ? "#fbbf24" : "#b45309",
          }}
        >
          {offer.title}
        </div>
        <div style={{ fontSize: "0.7rem", color: isDark ? "#9ca3af" : "#666" }}>
          {offer.description}
        </div>
      </div>
      <button
        onClick={handleCopy}
        className="copy-code-btn"
        style={{
          padding: "6px 12px",
          borderRadius: 6,
          border: `1px solid ${isDark ? "#4b5563" : "#fcd34d"}`,
          background: copied ? "#16a34a" : "transparent",
          color: copied ? "#fff" : isDark ? "#fbbf24" : "#b45309",
          fontSize: "0.65rem",
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.2s",
        }}
      >
        {copied ? "Copied!" : offer.code}
      </button>
    </div>
  );
}

// ===== SIZE GUIDE MODAL =====
function SizeGuideModal({ isOpen, onClose, sizeGuide }) {
  const { isDark } = useTheme();
  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(4px)",
        animation: "fadeIn 0.2s ease",
      }}
      onClick={onClose}
    >
      <div
        className="modal-content"
        style={{
          maxWidth: 500,
          width: "100%",
          maxHeight: "80vh",
          overflowY: "auto",
          background: isDark ? "#1f2937" : "#fff",
          borderRadius: 16,
          padding: 24,
          boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
          animation: "scaleIn 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <h3
            style={{
              fontSize: "1.2rem",
              fontWeight: 600,
              color: isDark ? "#fff" : "#1a1a1a",
            }}
          >
            Size Guide
          </h3>
          <button
            onClick={onClose}
            className="close-btn"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "1.2rem",
              color: isDark ? "#9ca3af" : "#666",
            }}
          >
            ✕
          </button>
        </div>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.8rem",
          }}
        >
          <thead>
            <tr style={{ background: isDark ? "#374151" : "#f3f4f6" }}>
              <th
                style={{ padding: "12px", textAlign: "left", fontWeight: 600 }}
              >
                Size
              </th>
              <th
                style={{ padding: "12px", textAlign: "left", fontWeight: 600 }}
              >
                Chest
              </th>
              <th
                style={{ padding: "12px", textAlign: "left", fontWeight: 600 }}
              >
                Waist
              </th>
              <th
                style={{ padding: "12px", textAlign: "left", fontWeight: 600 }}
              >
                Hip
              </th>
            </tr>
          </thead>
          <tbody>
            {sizeGuide?.map((row, i) => (
              <tr
                key={row.size}
                style={{
                  borderBottom: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`,
                }}
              >
                <td style={{ padding: "12px", fontWeight: 600 }}>{row.size}</td>
                <td style={{ padding: "12px" }}>{row.chest}</td>
                <td style={{ padding: "12px" }}>{row.waist}</td>
                <td style={{ padding: "12px" }}>{row.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div
          style={{
            marginTop: 16,
            fontSize: "0.7rem",
            color: isDark ? "#9ca3af" : "#666",
          }}
        >
          <p>• Model is 5'10" and wears size S</p>
          <p>• Garment measurements are taken flat</p>
          <p>• For the best fit, measure a similar item you own</p>
        </div>
      </div>
    </div>
  );
}

// ===== MAIN PRODUCT INFO COMPONENT =====
export default function ProductInfo({
  product,
  onAddToCart,
  onWishlist,
  onBuyNow,
  wishlisted,
}) {
  const { isDark } = useTheme();
  const [selSize, setSelSize] = useState(null);
  const [selColor, setSelColor] = useState(product.colors?.[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeErr, setSizeErr] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showSizeGuideModal, setShowSizeGuideModal] = useState(false);
  const [showOffers, setShowOffers] = useState(false);
  const [deliveryPincode, setDeliveryPincode] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Handle resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const pct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  // Mock offers data
  const offers = [
    {
      title: "Bank Offer",
      description: "10% instant discount on HDFC Bank cards",
      code: "HDFC10",
    },
    {
      title: "Partner Offer",
      description: "Buy 2 or more save 15%",
      code: "BUNDLE15",
    },
    {
      title: "Special Price",
      description: "Get extra 5% off on first order",
      code: "WELCOME5",
    },
  ];

  const handleAddToCart = () => {
    if (!selSize && product.sizes?.length > 0) {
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

  const handleBuyNow = () => {
    if (!selSize && product.sizes?.length > 0) {
      setSizeErr(true);
      return;
    }
    onBuyNow?.({
      ...product,
      selectedSize: selSize,
      selectedColor: selColor,
      qty,
    });
  };

  const buttonHeight = isMobile ? 44 : 50;

  return (
    <>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .product-info {
          transition: all 0.3s ease;
        }
        .size-btn {
          transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .size-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .color-swatch {
          transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .color-swatch:hover {
          transform: scale(1.15);
        }
        .add-to-cart-btn {
          position: relative;
          overflow: hidden;
        }
        .add-to-cart-btn::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 150%;
          height: 150%;
          background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%);
          transform: translate(-50%, -50%) scale(0);
          transition: transform 0.5s ease;
        }
        .add-to-cart-btn:hover::after {
          transform: translate(-50%, -50%) scale(1);
        }
        @media (max-width: 768px) {
          .product-info { padding: 16px; }
        }
      `}</style>

      <div
        className="product-info"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "clamp(16px, 2.5vw, 24px)",
        }}
      >
        {/* Brand + Badges */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <a
            href={`/brand/${product.brand?.toLowerCase()}`}
            className="brand-link"
            style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: isDark ? "#9ca3af" : "#666",
              fontFamily: "'DM Sans', sans-serif",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = isDark ? "#9ca3af" : "#666")
            }
          >
            {product.brand}
          </a>

          {product.badge === "AI Pick" && (
            <span
              className="ai-badge"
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
              className="low-stock-badge"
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
              color: isDark ? "#fff" : "#1a1a1a",
              lineHeight: 1.1,
              marginBottom: 8,
            }}
          >
            {product.name}
          </h1>
          <p
            style={{
              fontSize: "0.9rem",
              color: isDark ? "#9ca3af" : "#666",
              lineHeight: 1.5,
            }}
          >
            {product.tagline}
          </p>
        </div>

        {/* Rating */}
        <Stars rating={product.rating} count={product.reviewCount} size="lg" />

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
              color: isDark ? "#fff" : "#1a1a1a",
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
              color: isDark ? "#9ca3af" : "#666",
              padding: "8px 0",
            }}
          >
            or{" "}
            <strong>₹{((product.price * 1000) / 12).toFixed(0)}/month</strong>{" "}
            with <strong>EMI</strong> options
          </div>
        )}

        {/* Offers Section */}
        <div
          className="offers-section"
          style={{
            border: `1px solid ${isDark ? "#374151" : "#fcd34d"}`,
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <div
            className="offers-header"
            style={{
              padding: "12px 16px",
              background: isDark ? "#1f2937" : "#fef9e7",
              display: "flex",
              alignItems: "center",
              gap: 12,
              cursor: "pointer",
            }}
            onClick={() => setShowOffers(!showOffers)}
          >
            <span style={{ fontSize: "1.2rem" }}>🏷️</span>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: isDark ? "#fbbf24" : "#b45309",
                }}
              >
                Available Offers
              </div>
              <div
                style={{
                  fontSize: "0.7rem",
                  color: isDark ? "#9ca3af" : "#666",
                }}
              >
                {offers.length} offers available
              </div>
            </div>
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{
                transform: showOffers ? "rotate(180deg)" : "none",
                transition: "transform 0.3s",
              }}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>

          {showOffers && (
            <div
              style={{
                padding: "12px 16px",
                borderTop: `1px solid ${isDark ? "#374151" : "#fcd34d"}`,
              }}
            >
              {offers.map((offer, idx) => (
                <OfferTag key={idx} offer={offer} index={idx} />
              ))}
            </div>
          )}
        </div>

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
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: isDark ? "#fff" : "#1a1a1a",
                }}
              >
                Color:{" "}
                <span
                  style={{
                    fontWeight: 400,
                    color: isDark ? "#9ca3af" : "#666",
                  }}
                >
                  {selColor?.label}
                </span>
              </span>
              {product.colors.length > 4 && (
                <span
                  style={{
                    fontSize: "0.7rem",
                    color: isDark ? "#9ca3af" : "#666",
                  }}
                >
                  +{product.colors.length - 4} more
                </span>
              )}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {product.colors.slice(0, 6).map((c) => (
                <div
                  key={c.hex}
                  onClick={() => setSelColor(c)}
                  className="color-swatch"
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
                          ? "3px solid #e85d04"
                          : `2px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
                      outline:
                        selColor?.hex === c.hex ? "2px solid #fff" : "none",
                      outlineOffset: "2px",
                      transform:
                        selColor?.hex === c.hex ? "scale(1.1)" : "scale(1)",
                      transition: "all 0.2s",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.6rem",
                      color: isDark ? "#9ca3af" : "#666",
                    }}
                  >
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
                  color: sizeErr ? "#ef4444" : isDark ? "#fff" : "#1a1a1a",
                }}
              >
                {sizeErr
                  ? "⚠ Please select a size"
                  : selSize
                    ? `Size: ${selSize}`
                    : "Select Size"}
              </span>
              <button
                onClick={() => setShowSizeGuideModal(true)}
                className="size-guide-btn"
                style={{
                  fontSize: "0.7rem",
                  color: isDark ? "#9ca3af" : "#666",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textDecoration: "underline",
                }}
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
                    className="size-btn"
                    style={{
                      height: 44,
                      minWidth: 56,
                      padding: "0 16px",
                      borderRadius: 10,
                      border: isSelected
                        ? "2px solid #e85d04"
                        : `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
                      background: isSelected
                        ? isDark
                          ? "#374151"
                          : "#fff"
                        : "transparent",
                      color: isSelected
                        ? "#e85d04"
                        : isDark
                          ? "#fff"
                          : "#1a1a1a",
                      fontSize: "0.8rem",
                      fontWeight: isSelected ? 600 : 400,
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity + Actions */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {/* Quantity */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              height: buttonHeight,
              border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="qty-btn"
              style={{
                width: 44,
                height: "100%",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "1.2rem",
                color: isDark ? "#fff" : "#1a1a1a",
                transition: "background 0.2s",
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
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              {qty}
            </span>
            <button
              onClick={() =>
                setQty((q) => Math.min(product.stockCount || 10, q + 1))
              }
              className="qty-btn"
              style={{
                width: 44,
                height: "100%",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "1.2rem",
                color: isDark ? "#fff" : "#1a1a1a",
                transition: "background 0.2s",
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
            className="add-to-cart-btn"
            style={{
              flex: 1,
              minWidth: 160,
              height: buttonHeight,
              border: "none",
              borderRadius: 10,
              background: added ? "#16a34a" : "#e85d04",
              color: "#fff",
              fontSize: "0.85rem",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              transition: "all 0.2s",
              transform: added ? "scale(0.98)" : "scale(1)",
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
            onClick={handleBuyNow}
            className="buy-now-btn"
            style={{
              minWidth: 120,
              height: buttonHeight,
              borderRadius: 10,
              border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
              background: "transparent",
              color: isDark ? "#fff" : "#1a1a1a",
              fontSize: "0.85rem",
              fontWeight: 600,
              cursor: "pointer",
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
            Buy Now
          </button>

          {/* Wishlist */}
          <button
            onClick={() => onWishlist?.(product.id)}
            className="wishlist-btn"
            style={{
              width: buttonHeight,
              height: buttonHeight,
              borderRadius: 10,
              border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
              background: wishlisted
                ? isDark
                  ? "#374151"
                  : "#f3f4f6"
                : "transparent",
              color: wishlisted ? "#ef4444" : isDark ? "#fff" : "#1a1a1a",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s",
            }}
          >
            <svg
              width="18"
              height="18"
              fill={wishlisted ? "#ef4444" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Delivery Checker */}
        <DeliveryChecker
          pincode={deliveryPincode}
          onCheck={setDeliveryPincode}
        />

        {/* AI Match */}
        {product.aiMatch && (
          <div
            className="ai-match-card"
            style={{
              padding: "16px",
              background: isDark ? "#1f2937" : "#f3f4f6",
              borderRadius: 12,
              border: `1px solid ${isDark ? "#374151" : "#e5e3df"}`,
              animation: "slideIn 0.5s ease",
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
                  animation: "pulse 2s infinite",
                }}
              >
                {product.aiMatch.score}%
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: isDark ? "#fff" : "#1a1a1a",
                  }}
                >
                  {product.aiMatch.score}% Match for you
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: isDark ? "#9ca3af" : "#666",
                    marginTop: 2,
                  }}
                >
                  {product.aiMatch.reason}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Shipping Info */}
        <div
          className="shipping-info"
          style={{
            padding: "16px",
            background: isDark ? "#1f2937" : "#f9fafb",
            borderRadius: 12,
            border: `1px solid ${isDark ? "#374151" : "#e5e3df"}`,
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
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              Free Delivery
            </span>
          </div>
          <div
            style={{
              fontSize: "0.75rem",
              color: isDark ? "#9ca3af" : "#666",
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
          className="seller-info"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 0",
            borderTop: `1px solid ${isDark ? "#374151" : "#e5e3df"}`,
            borderBottom: `1px solid ${isDark ? "#374151" : "#e5e3df"}`,
          }}
        >
          <div>
            <div
              style={{ fontSize: "0.7rem", color: isDark ? "#9ca3af" : "#666" }}
            >
              Sold by
            </div>
            <div
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              StyleSphere Official
            </div>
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
              color: isDark ? "#9ca3af" : "#666",
              letterSpacing: "0.05em",
            }}
          >
            SHARE
          </span>
          {["📘", "🐦", "📌", "🔗"].map((icon, i) => (
            <button
              key={i}
              className="share-btn"
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                border: "none",
                background: isDark ? "#374151" : "#f3f4f6",
                cursor: "pointer",
                fontSize: "1rem",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.1)";
                e.currentTarget.style.background = isDark
                  ? "#4b5563"
                  : "#e5e7eb";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.background = isDark
                  ? "#374151"
                  : "#f3f4f6";
              }}
            >
              {icon}
            </button>
          ))}
        </div>
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={showSizeGuideModal}
        onClose={() => setShowSizeGuideModal(false)}
        sizeGuide={product.sizeGuide}
      />
    </>
  );
}
