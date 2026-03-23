// src/pages/shop/components/ShopProductCard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";

/* ── Badge ── */
function Badge({ text, variant }) {
  const { isDark } = useTheme();

  const getBadgeStyle = () => {
    switch (variant) {
      case "sale":
        return { bg: "#c0392b", color: "#fff" };
      case "ai":
        return {
          bg: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color: "#fff",
          shimmer: true,
        };
      case "new":
        return { bg: "#10b981", color: "#fff" };
      case "trending":
        return { bg: "#f59e0b", color: "#fff" };
      default:
        return {
          bg: isDark ? "#fff" : "#1a1a1a",
          color: isDark ? "#1a1a1a" : "#fff",
        };
    }
  };

  const style = getBadgeStyle();

  return (
    <span
      style={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "4px 12px",
        borderRadius: 999,
        background: style.bg,
        color: style.color,
        fontSize: ".55rem",
        fontWeight: 600,
        letterSpacing: ".1em",
        textTransform: "uppercase",
        fontFamily: "'DM Sans',sans-serif",
        whiteSpace: "nowrap",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      {variant === "ai" && (
        <span
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(105deg,transparent 35%,rgba(255,255,255,.18) 50%,transparent 65%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2.2s linear infinite",
          }}
        />
      )}
      <span style={{ position: "relative", zIndex: 1 }}>{text}</span>
    </span>
  );
}

/* ── Mini stars ── */
function Stars({ rating, count }) {
  const { isDark } = useTheme();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ display: "flex", gap: 2 }}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill =
            i <= Math.floor(rating) ? 1 : i - 1 < rating ? rating - (i - 1) : 0;
          return (
            <div
              key={i}
              style={{ position: "relative", width: 12, height: 12 }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill={isDark ? "#4b5563" : "#e5e3df"}
              >
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </svg>
              <svg
                width="12"
                height="12"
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
      {count !== undefined && (
        <span
          style={{
            fontSize: ".65rem",
            color: isDark ? "#9ca3af" : "#888",
            fontFamily: "'DM Sans',sans-serif",
          }}
        >
          ({count?.toLocaleString()})
        </span>
      )}
    </div>
  );
}

/* ══════════════════════════════════════
   GRID CARD (2-col and 3-col)
══════════════════════════════════════ */
export function GridCard({ p, wishlisted, onWishlist }) {
  const { isDark } = useTheme();
  const [hov, setHov] = useState(false);
  const [imgLoaded, setImgL] = useState(false);
  const [hovLoaded, setHovL] = useState(false);
  const [added, setAdded] = useState(false);
  const [selSize, setSelSize] = useState(null);
  const pct = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;

  return (
    <Link
      to={`/product/${p.id}`}
      style={{ textDecoration: "none", color: "inherit", display: "block" }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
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
        }}
      >
        {/* Image */}
        <div
          style={{
            position: "relative",
            aspectRatio: "3/4",
            overflow: "hidden",
            background: isDark ? "#374151" : "#f2f0ed",
          }}
        >
          {!imgLoaded && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isDark
                  ? "linear-gradient(90deg, #374151 25%, #4b5563 50%, #374151 75%)"
                  : "linear-gradient(90deg, #f0eeea 25%, #e8e5e0 50%, #f0eeea 75%)",
                backgroundSize: "200% 100%",
                animation: "skeleton 1.4s ease infinite",
              }}
            />
          )}
          <img
            src={p.image}
            alt={p.name}
            onLoad={() => setImgL(true)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: imgLoaded ? 1 : 0,
              transform: hov ? "scale(1.1)" : "scale(1)",
              transition: "transform .5s ease, opacity .4s",
            }}
          />
          {p.hoverImage && (
            <img
              src={p.hoverImage}
              alt=""
              onLoad={() => setHovL(true)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: hov && hovLoaded ? 1 : 0,
                transition: "opacity .4s ease",
                zIndex: 1,
              }}
            />
          )}

          {/* Badges */}
          <div
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            {p.badge && <Badge text={p.badge} variant={p.badgeVariant} />}
            {pct > 0 && <Badge text={`-${pct}%`} variant="sale" />}
          </div>

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onWishlist(p.id);
            }}
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              zIndex: 3,
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "none",
              background: wishlisted
                ? "#ef4444"
                : isDark
                  ? "rgba(31,41,55,0.9)"
                  : "rgba(255,255,255,0.9)",
              backdropFilter: "blur(8px)",
              color: wishlisted ? "#fff" : isDark ? "#9ca3af" : "#888",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              opacity: hov || wishlisted ? 1 : 0,
              transform: hov ? "scale(1)" : "scale(0.8)",
              transition: "all .3s ease",
              boxShadow: "0 2px 10px rgba(0,0,0,.1)",
            }}
          >
            <svg
              width="16"
              height="16"
              fill={wishlisted ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          {/* Quick add panel */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 4,
              background: isDark
                ? "rgba(31,41,55,0.97)"
                : "rgba(255,255,255,0.97)",
              backdropFilter: "blur(12px)",
              borderTop: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
              padding: "12px",
              transform: hov ? "translateY(0)" : "translateY(100%)",
              transition: "transform .3s cubic-bezier(.4,0,.2,1)",
            }}
          >
            {p.sizes?.length > 0 && (
              <div
                style={{
                  display: "flex",
                  gap: 5,
                  flexWrap: "wrap",
                  marginBottom: 8,
                }}
              >
                {p.sizes.slice(0, 5).map((sz) => (
                  <button
                    key={sz}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelSize(sz === selSize ? null : sz);
                    }}
                    style={{
                      height: 28,
                      minWidth: 34,
                      padding: "0 8px",
                      border: `1px solid ${selSize === sz ? (isDark ? "#fff" : "#1a1a1a") : isDark ? "#4b5563" : "#e5e3df"}`,
                      borderRadius: 6,
                      background:
                        selSize === sz
                          ? isDark
                            ? "#fff"
                            : "#1a1a1a"
                          : "transparent",
                      color:
                        selSize === sz
                          ? isDark
                            ? "#1f2937"
                            : "#fff"
                          : isDark
                            ? "#d1d5db"
                            : "#555",
                      cursor: "pointer",
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: ".62rem",
                      fontWeight: 500,
                      transition: "all .16s",
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            )}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setAdded(true);
                setTimeout(() => setAdded(false), 2400);
              }}
              style={{
                width: "100%",
                height: 38,
                border: "none",
                borderRadius: 8,
                background: added ? "#16a34a" : isDark ? "#fff" : "#1a1a1a",
                color: added ? "#fff" : isDark ? "#1f2937" : "#fff",
                fontFamily: "'DM Sans',sans-serif",
                fontSize: ".68rem",
                fontWeight: 500,
                letterSpacing: ".07em",
                textTransform: "uppercase",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                transition: "background .22s",
              }}
            >
              {added ? (
                <>
                  <svg
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Added
                </>
              ) : (
                <>Add to Cart</>
              )}
            </button>
          </div>
        </div>

        {/* Info */}
        <div
          style={{
            padding: "14px 16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <p
            style={{
              fontSize: ".55rem",
              fontWeight: 600,
              letterSpacing: ".1em",
              textTransform: "uppercase",
              color: isDark ? "#9ca3af" : "#888",
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            {p.brand}
          </p>
          <h3
            style={{
              fontFamily: "'DM Serif Display',serif",
              fontSize: "1rem",
              fontStyle: "italic",
              color: isDark ? "#fff" : "#1a1a1a",
              lineHeight: 1.3,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {p.name}
          </h3>
          {p.rating > 0 && <Stars rating={p.rating} count={p.reviewCount} />}
          {p.colors?.length > 0 && (
            <div
              style={{
                display: "flex",
                gap: 4,
                marginTop: 2,
                flexWrap: "wrap",
              }}
            >
              {p.colors.slice(0, 5).map((c) => (
                <div
                  key={c}
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: c,
                    border: `2px solid ${isDark ? "#4b5563" : "#fff"}`,
                    boxShadow: `0 0 0 1px ${isDark ? "#6b7280" : "#e5e3df"}`,
                  }}
                />
              ))}
              {p.colors.length > 5 && (
                <span
                  style={{
                    fontSize: ".6rem",
                    color: isDark ? "#9ca3af" : "#888",
                  }}
                >
                  +{p.colors.length - 5}
                </span>
              )}
            </div>
          )}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 8,
              marginTop: 4,
            }}
          >
            <span
              style={{
                fontFamily: "'DM Serif Display',serif",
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
                  fontSize: ".72rem",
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

/* ══════════════════════════════════════
   LIST CARD (horizontal, Amazon-style)
══════════════════════════════════════ */
export function ListCard({ p, wishlisted, onWishlist }) {
  const { isDark } = useTheme();
  const [hov, setHov] = useState(false);
  const [imgLoaded, setImgL] = useState(false);
  const [added, setAdded] = useState(false);
  const [selSize, setSelSize] = useState(null);
  const [selColor, setSelColor] = useState(p.colors?.[0]);
  const pct = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;

  return (
    <Link
      to={`/product/${p.id}`}
      style={{ textDecoration: "none", color: "inherit", display: "block" }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div
        style={{
          display: "flex",
          background: isDark ? "#1f2937" : "#fff",
          border: `1px solid ${hov ? (isDark ? "#4b5563" : "#d4d2ce") : isDark ? "#374151" : "#e8e6e2"}`,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: hov
            ? isDark
              ? "0 16px 32px -12px rgba(0,0,0,0.6)"
              : "0 16px 32px -12px rgba(0,0,0,0.15)"
            : isDark
              ? "0 4px 12px rgba(0,0,0,0.3)"
              : "0 4px 12px rgba(0,0,0,0.05)",
          transform: hov
            ? "translateY(-4px) scale(1.01)"
            : "translateY(0) scale(1)",
          transition: "all 0.3s ease",
        }}
      >
        {/* Image */}
        <div
          style={{
            position: "relative",
            width: "clamp(120px, 25%, 200px)",
            flexShrink: 0,
            overflow: "hidden",
            background: isDark ? "#374151" : "#f2f0ed",
          }}
        >
          {!imgLoaded && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isDark ? "#374151" : "#f2f0ed",
              }}
            />
          )}
          <img
            src={p.image}
            alt={p.name}
            onLoad={() => setImgL(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: imgLoaded ? 1 : 0,
              transform: hov ? "scale(1.1)" : "scale(1)",
              transition: "transform .5s ease, opacity .35s",
            }}
          />
          {p.badge && (
            <div style={{ position: "absolute", top: 12, left: 12, zIndex: 2 }}>
              <Badge text={p.badge} variant={p.badgeVariant} />
            </div>
          )}
          {pct > 0 && (
            <div
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                background: "#16a34a",
                color: "#fff",
                padding: "4px 8px",
                borderRadius: 20,
                fontSize: ".6rem",
                fontWeight: 700,
                zIndex: 2,
              }}
            >
              -{pct}%
            </div>
          )}
        </div>

        {/* Content */}
        <div
          style={{
            flex: 1,
            padding: "clamp(16px, 2.5vw, 24px)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <div style={{ minWidth: 0 }}>
              <p
                style={{
                  fontSize: ".6rem",
                  fontWeight: 600,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: isDark ? "#9ca3af" : "#888",
                  marginBottom: 4,
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                {p.brand}
              </p>
              <h3
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
                  fontStyle: "italic",
                  color: isDark ? "#fff" : "#1a1a1a",
                  lineHeight: 1.3,
                }}
              >
                {p.name}
              </h3>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onWishlist(p.id);
              }}
              style={{
                width: 36,
                height: 36,
                flexShrink: 0,
                borderRadius: "50%",
                border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
                background: wishlisted ? "#ef4444" : "transparent",
                color: wishlisted ? "#fff" : isDark ? "#9ca3af" : "#888",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all .2s",
              }}
            >
              <svg
                width="16"
                height="16"
                fill={wishlisted ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          {p.rating > 0 && <Stars rating={p.rating} count={p.reviewCount} />}

          {/* Colors */}
          {p.colors?.length > 0 && (
            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: ".7rem",
                  color: isDark ? "#9ca3af" : "#666",
                }}
              >
                Colors:
              </span>
              {p.colors.map((c) => (
                <div
                  key={c}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelColor(c);
                  }}
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: c,
                    cursor: "pointer",
                    border:
                      selColor === c
                        ? "3px solid #e85d04"
                        : `2px solid ${isDark ? "#4b5563" : "#e8e6e2"}`,
                    outline: selColor === c ? "2px solid #fff" : "none",
                    outlineOffset: "-2px",
                    transform: selColor === c ? "scale(1.15)" : "scale(1)",
                    transition: "all .2s ease",
                  }}
                />
              ))}
            </div>
          )}

          {/* Sizes */}
          {p.sizes?.length > 0 && (
            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: ".7rem",
                  color: isDark ? "#9ca3af" : "#666",
                }}
              >
                Sizes:
              </span>
              {p.sizes.slice(0, 6).map((sz) => (
                <button
                  key={sz}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelSize(sz === selSize ? null : sz);
                  }}
                  style={{
                    height: 32,
                    minWidth: 38,
                    padding: "0 10px",
                    border: `1px solid ${selSize === sz ? "#e85d04" : isDark ? "#4b5563" : "#e5e3df"}`,
                    borderRadius: 6,
                    background: selSize === sz ? "#e85d04" : "transparent",
                    color:
                      selSize === sz ? "#fff" : isDark ? "#d1d5db" : "#555",
                    cursor: "pointer",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: ".7rem",
                    fontWeight: 500,
                    transition: "all .16s",
                  }}
                >
                  {sz}
                </button>
              ))}
            </div>
          )}

          {/* Price + CTA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "auto",
              paddingTop: 12,
              flexWrap: "wrap",
              gap: 15,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "1.2rem",
                  fontStyle: "italic",
                  color: isDark ? "#fff" : "#1a1a1a",
                }}
              >
                ${p.price}
              </span>
              {p.originalPrice && (
                <span
                  style={{
                    fontSize: ".8rem",
                    color: isDark ? "#6b7280" : "#aaa",
                    textDecoration: "line-through",
                  }}
                >
                  ${p.originalPrice}
                </span>
              )}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                style={{
                  height: 38,
                  padding: "0 18px",
                  borderRadius: 8,
                  border: `1px solid ${isDark ? "#4b5563" : "#e5e3df"}`,
                  background: "transparent",
                  color: isDark ? "#fff" : "#1a1a1a",
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".72rem",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all .2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = isDark
                    ? "#374151"
                    : "#f5f5f5";
                  e.currentTarget.style.borderColor = "#e85d04";
                  e.currentTarget.style.color = "#e85d04";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = isDark
                    ? "#4b5563"
                    : "#e5e3df";
                  e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a";
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                Quick View
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setAdded(true);
                  setTimeout(() => setAdded(false), 2400);
                }}
                style={{
                  height: 38,
                  padding: "0 20px",
                  borderRadius: 8,
                  border: "none",
                  background: added ? "#16a34a" : "#e85d04",
                  color: "#fff",
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".72rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all .2s",
                }}
                onMouseEnter={(e) => {
                  if (!added) {
                    e.currentTarget.style.background = "#c1440e";
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(232,93,4,0.3)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!added) {
                    e.currentTarget.style.background = "#e85d04";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }
                }}
              >
                {added ? (
                  <>
                    <svg
                      width="12"
                      height="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Added
                  </>
                ) : (
                  "Add to Cart"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
