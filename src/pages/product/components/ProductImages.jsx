// src/pages/product/components/ProductImages.jsx
import { useState, useRef, useEffect } from "react";
import { useTheme } from "../../../context/ThemeContext";

export default function ProductImages({ images, productName }) {
  const { isDark } = useTheme();
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [loaded, setLoaded] = useState({});
  const [viewMode, setViewMode] = useState("grid");
  const [showAllThumbnails, setShowAllThumbnails] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAngle, setCurrentAngle] = useState(0);
  const imgRef = useRef(null);
  const carouselRef = useRef(null);

  // Ensure images is an array
  const imageArray = Array.isArray(images) ? images : [];
  const images360 = imageArray.slice(0, 8);

  // Handle mouse move for zoom
  const handleMouseMove = (e) => {
    if (!imgRef.current || !zoom) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  // Auto-play 360 rotation
  useEffect(() => {
    let interval;
    if (isPlaying && images360.length > 0) {
      interval = setInterval(() => {
        setCurrentAngle((prev) => (prev + 1) % images360.length);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, images360.length]);

  // Theme-based colors
  const bgColor = isDark ? "#2d2d2d" : "#f5f5f5";
  const borderColor = isDark ? "#444" : "#eaeaea";
  const textColor = isDark ? "#fff" : "#1a1a1a";
  const accentColor = "#e85d04";
  const buttonBg = isDark ? "rgba(45,45,45,0.95)" : "rgba(255,255,255,0.95)";

  // If no images, show placeholder
  if (imageArray.length === 0) {
    return (
      <div
        style={{
          width: "100%",
          aspectRatio: "3/4",
          background: bgColor,
          borderRadius: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `1px solid ${borderColor}`,
        }}
      >
        <span style={{ color: textColor }}>No images available</span>
      </div>
    );
  }

  return (
    <div style={{ width: "100%" }}>
      {/* View Mode Selector */}
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 16,
          borderBottom: `1px solid ${borderColor}`,
          paddingBottom: 12,
        }}
      >
        {["grid", "carousel", "360"].map((mode) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            style={{
              padding: "6px 16px",
              borderRadius: 20,
              border: `1px solid ${viewMode === mode ? accentColor : borderColor}`,
              background: viewMode === mode ? accentColor : "transparent",
              color: viewMode === mode ? "#fff" : textColor,
              fontSize: "0.75rem",
              fontWeight: 500,
              cursor: "pointer",
              textTransform: "capitalize",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              if (viewMode !== mode) {
                e.currentTarget.style.background = isDark
                  ? "#3d3d3d"
                  : "#f0f0f0";
                e.currentTarget.style.borderColor = accentColor;
              }
            }}
            onMouseLeave={(e) => {
              if (viewMode !== mode) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = borderColor;
              }
            }}
          >
            {mode === "360" ? "360° View" : mode}
          </button>
        ))}
      </div>

      {/* Main Display Area */}
      <div style={{ display: "flex", gap: 14, flexDirection: "row" }}>
        {/* Thumbnail Strip - Only show in grid mode */}
        {viewMode === "grid" && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              flexShrink: 0,
              maxHeight: 600,
              overflowY: showAllThumbnails ? "auto" : "hidden",
              paddingRight: 4,
            }}
          >
            {imageArray.map((img, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: 68,
                  aspectRatio: "3/4",
                  borderRadius: 8,
                  overflow: "hidden",
                  padding: 0,
                  border: `2px solid ${
                    active === i ? accentColor : "transparent"
                  }`,
                  background: bgColor,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  flexShrink: 0,
                  opacity: active === i ? 1 : 0.7,
                  transform: active === i ? "scale(1.05)" : "scale(1)",
                }}
                onMouseEnter={() => setActive(i)}
              >
                <img
                  src={img}
                  alt={`${productName} ${i + 1}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/68x90?text=No+Image";
                  }}
                />
              </button>
            ))}

            {/* Show more/less button */}
            {imageArray.length > 6 && (
              <button
                onClick={() => setShowAllThumbnails(!showAllThumbnails)}
                style={{
                  padding: "8px",
                  border: `1px solid ${borderColor}`,
                  borderRadius: 8,
                  background: "transparent",
                  color: textColor,
                  fontSize: "0.7rem",
                  cursor: "pointer",
                  marginTop: 4,
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = isDark
                    ? "#3d3d3d"
                    : "#f0f0f0";
                  e.currentTarget.style.borderColor = accentColor;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = borderColor;
                }}
              >
                {showAllThumbnails
                  ? "Show less"
                  : `+${imageArray.length - 6} more`}
              </button>
            )}
          </div>
        )}

        {/* Main Image Container */}
        <div
          style={{
            flex: 1,
            position: "relative",
            borderRadius: 16,
            overflow: "hidden",
            background: bgColor,
            cursor:
              viewMode === "grid" ? (zoom ? "zoom-out" : "zoom-in") : "default",
            aspectRatio: "3/4",
            border: `1px solid ${borderColor}`,
            boxShadow: isDark
              ? "0 10px 30px rgba(0,0,0,0.3)"
              : "0 10px 30px rgba(0,0,0,0.1)",
          }}
          ref={imgRef}
          onMouseEnter={() => viewMode === "grid" && setZoom(true)}
          onMouseLeave={() => viewMode === "grid" && setZoom(false)}
          onMouseMove={handleMouseMove}
          onClick={() => viewMode === "grid" && setZoom((z) => !z)}
        >
          {/* Skeleton */}
          {viewMode === "grid" && !loaded[active] && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isDark
                  ? "linear-gradient(90deg, #2d2d2d 25%, #3d3d3d 50%, #2d2d2d 75%)"
                  : "linear-gradient(90deg, #f0eeea 25%, #e8e5e0 50%, #f0eeea 75%)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.4s ease infinite",
                zIndex: 2,
              }}
            />
          )}

          {/* Grid View - Single Image */}
          {viewMode === "grid" && (
            <img
              key={active}
              src={imageArray[active]}
              alt={productName}
              onLoad={() => setLoaded((l) => ({ ...l, [active]: true }))}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/600x800?text=Image+Not+Available";
                setLoaded((l) => ({ ...l, [active]: true }));
              }}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: loaded[active] ? 1 : 0,
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                transform: zoom ? "scale(2.2)" : "scale(1)",
                transition: zoom
                  ? "transform 0.1s ease"
                  : "transform 0.4s ease, opacity 0.35s",
              }}
            />
          )}

          {/* Carousel View - Horizontal Scroll */}
          {viewMode === "carousel" && (
            <div
              ref={carouselRef}
              style={{
                display: "flex",
                overflowX: "auto",
                scrollSnapType: "x mandatory",
                height: "100%",
                scrollBehavior: "smooth",
              }}
            >
              {imageArray.map((img, idx) => (
                <div
                  key={idx}
                  style={{
                    flex: "0 0 100%",
                    scrollSnapAlign: "start",
                    height: "100%",
                  }}
                >
                  <img
                    src={img}
                    alt={`${productName} ${idx + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/600x800?text=Image+Not+Available";
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* 360° View */}
          {viewMode === "360" && images360.length > 0 && (
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
              }}
              onMouseEnter={() => setIsPlaying(true)}
              onMouseLeave={() => setIsPlaying(false)}
            >
              <img
                src={images360[currentAngle]}
                alt={`${productName} 360° view`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/600x800?text=360+View";
                }}
              />

              {/* 360° indicator */}
              <div
                style={{
                  position: "absolute",
                  bottom: 20,
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: buttonBg,
                  padding: "8px 16px",
                  borderRadius: 30,
                  border: `1px solid ${borderColor}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ fontSize: "0.7rem" }}>360°</span>
                <div
                  style={{
                    width: 60,
                    height: 4,
                    background: borderColor,
                    borderRadius: 2,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${(currentAngle / images360.length) * 100}%`,
                      height: "100%",
                      background: accentColor,
                      transition: "width 0.1s linear",
                    }}
                  />
                </div>
                <span style={{ fontSize: "0.6rem", opacity: 0.7 }}>
                  {currentAngle + 1}/{images360.length}
                </span>
              </div>
            </div>
          )}

          {/* Zoom hint - only in grid mode when not zoomed */}
          {viewMode === "grid" && !zoom && (
            <div
              style={{
                position: "absolute",
                bottom: 14,
                right: 14,
                background: buttonBg,
                backdropFilter: "blur(8px)",
                borderRadius: 8,
                padding: "6px 10px",
                display: "flex",
                alignItems: "center",
                gap: 5,
                border: `1px solid ${borderColor}`,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                zIndex: 5,
              }}
            >
              <svg
                width="12"
                height="12"
                fill="none"
                stroke={textColor}
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
              <span
                style={{
                  fontSize: ".58rem",
                  fontFamily: "'DM Sans',sans-serif",
                  fontWeight: 500,
                  color: textColor,
                }}
              >
                Hover to zoom
              </span>
            </div>
          )}

          {/* Image counter */}
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: 14,
              background: "rgba(0,0,0,0.6)",
              borderRadius: 20,
              padding: "4px 10px",
              backdropFilter: "blur(4px)",
              zIndex: 5,
            }}
          >
            <span
              style={{
                fontSize: ".6rem",
                color: "#fff",
                fontFamily: "'DM Sans',sans-serif",
              }}
            >
              {viewMode === "grid" && `${active + 1} / ${imageArray.length}`}
              {viewMode === "carousel" && "Swipe to browse"}
              {viewMode === "360" && "360° View"}
            </span>
          </div>

          {/* Navigation arrows - only in grid mode */}
          {viewMode === "grid" &&
            [
              {
                dir: "left",
                icon: "15 18 9 12 15 6",
                fn: () =>
                  setActive(
                    (a) => (a - 1 + imageArray.length) % imageArray.length,
                  ),
              },
              {
                dir: "right",
                icon: "9 18 15 12 9 6",
                fn: () => setActive((a) => (a + 1) % imageArray.length),
              },
            ].map(({ dir, icon, fn }) => (
              <button
                key={dir}
                onClick={(e) => {
                  e.stopPropagation();
                  fn();
                }}
                style={{
                  position: "absolute",
                  top: "50%",
                  [dir]: 12,
                  transform: "translateY(-50%)",
                  zIndex: 5,
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  border: "none",
                  background: buttonBg,
                  backdropFilter: "blur(8px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
                  transition: "all 0.2s ease",
                  opacity: 0.9,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.background = accentColor;
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "0.9";
                  e.currentTarget.style.background = buttonBg;
                  e.currentTarget.style.color = textColor;
                }}
              >
                <svg
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <polyline points={icon} />
                </svg>
              </button>
            ))}
        </div>
      </div>

      {/* Carousel dots for mobile */}
      {viewMode === "carousel" && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 6,
            marginTop: 12,
          }}
        >
          {imageArray.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                if (carouselRef.current) {
                  carouselRef.current.scrollTo({
                    left: idx * carouselRef.current.clientWidth,
                    behavior: "smooth",
                  });
                }
                setActive(idx);
              }}
              style={{
                width: idx === active ? 24 : 8,
                height: 8,
                borderRadius: 4,
                border: "none",
                background: idx === active ? accentColor : borderColor,
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      )}

      {/* Video/AR options (optional) */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 16,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <button
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            border: `1px solid ${borderColor}`,
            background: "transparent",
            color: textColor,
            fontSize: "0.7rem",
            display: "flex",
            alignItems: "center",
            gap: 6,
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = accentColor;
            e.currentTarget.style.color = "#fff";
            e.currentTarget.style.borderColor = accentColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = textColor;
            e.currentTarget.style.borderColor = borderColor;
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
            <rect x="2" y="2" width="20" height="20" rx="2.18" />
            <path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5" />
          </svg>
          View in AR
        </button>
        <button
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            border: `1px solid ${borderColor}`,
            background: "transparent",
            color: textColor,
            fontSize: "0.7rem",
            display: "flex",
            alignItems: "center",
            gap: 6,
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = accentColor;
            e.currentTarget.style.color = "#fff";
            e.currentTarget.style.borderColor = accentColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = textColor;
            e.currentTarget.style.borderColor = borderColor;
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
            <circle cx="12" cy="12" r="2" />
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="M12 6v6l4 2" />
          </svg>
          Video Review
        </button>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @media (max-width: 768px) {
          div[style*="flex-direction: row"] {
            flex-direction: column !important;
          }
          div[style*="flex-direction: column; gap: 8px; flex-shrink: 0"] {
            flex-direction: row !important;
            overflow-x: auto !important;
            padding-bottom: 8px !important;
          }
        }
      `}</style>
    </div>
  );
}
