// src/pages/home/sections/TickerStrip.jsx
import { useEffect, useState, useRef, useCallback } from "react";
import { useTheme } from "../../../context/ThemeContext";

// Enhanced ticker data with icons
const TICKER_ITEMS = [
  { icon: "✨", text: "FREE SHIPPING ON ORDERS $100+" },
  { icon: "🎁", text: "15% OFF FOR NEW MEMBERS" },
  { icon: "🤖", text: "AI OUTFIT GENERATOR - NOW LIVE" },
  { icon: "💫", text: "VIRTUAL TRY-ON AVAILABLE" },
  { icon: "⭐", text: "50K+ HAPPY CUSTOMERS" },
  { icon: "🚀", text: "EXPRESS DELIVERY" },
  { icon: "💎", text: "PREMIUM MEMBERS SAVE 20%" },
  { icon: "🌈", text: "100+ NEW ARRIVALS WEEKLY" },
];

export default function TickerStrip() {
  const { isDark } = useTheme();
  const [position, setPosition] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(0.5); // Reduced default speed
  const [isHovered, setIsHovered] = useState(false);
  const tickerRef = useRef(null);
  const animationRef = useRef(null);

  // Responsive speed based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSpeed(0.3); // Slower on mobile
      } else if (window.innerWidth < 1024) {
        setSpeed(0.4); // Medium on tablet
      } else {
        setSpeed(0.5); // Normal on desktop
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Smooth animation using requestAnimationFrame with easing
  const animate = useCallback(() => {
    if (!isPaused) {
      setPosition((prev) => {
        // Slower, smoother movement
        const newPos = prev - 0.15 * speed;
        // Reset when we've scrolled through one set
        if (newPos <= -100) {
          return 0;
        }
        return newPos;
      });
    }
    animationRef.current = requestAnimationFrame(animate);
  }, [isPaused, speed]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate]);

  // Triple the items for seamless infinite scroll
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  // Theme-based colors
  const themeStyles = {
    background: isDark ? "#1a1a1a" : "#f8f7f5",
    borderColor: isDark ? "#333" : "#e8e6e2",
    textColor: isDark ? "#ffffff" : "#1a1a1a",
    dotColor: isDark ? "#ffffff" : "#1a1a1a",
    hoverBackground: isDark ? "#2d2d2d" : "#ffffff",
    accentColor: isDark ? "#4a9eff" : "#0066cc",
  };

  return (
    <div
      ref={tickerRef}
      onMouseEnter={() => {
        setIsPaused(true);
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsPaused(false);
        setIsHovered(false);
      }}
      onTouchStart={() => {
        setIsPaused(true);
        setIsHovered(true);
      }}
      onTouchEnd={() => {
        setIsPaused(false);
        setIsHovered(false);
      }}
      style={{
        width: "100%",
        height: "clamp(44px, 7vh, 60px)",
        overflow: "hidden",
        background: themeStyles.background,
        borderBottom: `1px solid ${themeStyles.borderColor}`,
        borderTop: `1px solid ${themeStyles.borderColor}`,
        position: "relative",
        zIndex: 10,
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        boxShadow: isDark
          ? "inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 12px rgba(0,0,0,0.2)"
          : "inset 0 1px 0 rgba(0,0,0,0.02), 0 4px 12px rgba(0,0,0,0.05)",
      }}
    >
      {/* Animated gradient background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: isDark
            ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent)"
            : "linear-gradient(90deg, transparent, rgba(0,0,0,0.02), transparent)",
          animation: "shimmer 8s infinite",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Gradient overlays for fade effect on edges */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "80px",
          height: "100%",
          background: `linear-gradient(90deg, 
            ${themeStyles.background} 0%, 
            transparent 100%)`,
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "80px",
          height: "100%",
          background: `linear-gradient(270deg, 
            ${themeStyles.background} 0%, 
            transparent 100%)`,
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Ticker content */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: "100%",
          width: "fit-content",
          transform: `translateX(${position}%)`,
          whiteSpace: "nowrap",
          transition: isPaused
            ? "transform 0.3s ease"
            : "transform 0.05s linear",
          paddingLeft: "30px",
          filter: isPaused ? "blur(0.5px)" : "none",
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "clamp(20px, 4vw, 40px)",
              paddingRight: "clamp(30px, 5vw, 60px)",
              transition: "all 0.3s ease",
              opacity: isPaused ? 0.7 : 1,
              transform: isPaused ? "scale(0.98)" : "scale(1)",
            }}
          >
            {/* Icon with enhanced animation */}
            <span
              style={{
                fontSize: "clamp(1rem, 1.4vw, 1.2rem)",
                filter: isPaused ? "grayscale(0.5)" : "none",
                transform: isPaused
                  ? "scale(0.95)"
                  : isHovered && !isPaused
                    ? "scale(1.1) rotate(5deg)"
                    : "scale(1)",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                display: "inline-block",
                animation:
                  !isPaused && index % 3 === 0
                    ? "gentleFloat 3s ease-in-out infinite"
                    : "none",
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {item.icon}
            </span>

            {/* Text with enhanced styling */}
            <span
              style={{
                fontSize: "clamp(0.7rem, 1vw, 0.85rem)",
                fontWeight: 500,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: themeStyles.textColor,
                fontFamily: "'DM Sans', sans-serif",
                whiteSpace: "nowrap",
                transition: "all 0.3s ease",
                textShadow: isDark
                  ? "0 2px 4px rgba(0,0,0,0.3)"
                  : "0 1px 2px rgba(0,0,0,0.05)",
                borderBottom:
                  isHovered && !isPaused
                    ? `1px solid ${themeStyles.accentColor}`
                    : "1px solid transparent",
                paddingBottom: "2px",
              }}
            >
              {item.text}
            </span>

            {/* Decorative dot with pulse animation */}
            <span
              style={{
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                background: themeStyles.dotColor,
                opacity: 0.2,
                transition: "all 0.3s ease",
                transform: isPaused ? "scale(0.8)" : "scale(1)",
                animation: !isPaused
                  ? "gentlePulse 2s ease-in-out infinite"
                  : "none",
              }}
            />
          </div>
        ))}
      </div>

      {/* Pause indicator with enhanced animation */}
      {isPaused && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: isDark ? "rgba(0,0,0,0.85)" : "rgba(255,255,255,0.95)",
            padding: "6px 16px",
            borderRadius: "30px",
            fontSize: "0.75rem",
            fontWeight: 600,
            letterSpacing: "0.15em",
            color: isDark ? "#fff" : "#1a1a1a",
            border: `1px solid ${isDark ? "#444" : "#ddd"}`,
            backdropFilter: "blur(8px)",
            zIndex: 3,
            animation: "slideDown 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <span style={{ fontSize: "1rem" }}>⏸</span>
          <span>PAUSED</span>
        </div>
      )}

      {/* Progress bar (visible when paused) */}
      {isPaused && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: "2px",
            background: themeStyles.accentColor,
            width: "100%",
            transform: "scaleX(0)",
            transformOrigin: "left",
            animation: "progressBar 2s linear forwards",
            zIndex: 3,
          }}
        />
      )}

      {/* Enhanced animations */}
      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translate(-50%, -30%); }
          100% { opacity: 1; transform: translate(-50%, -50%); }
        }

        @keyframes slideDown {
          0% { opacity: 0; transform: translate(-50%, -70%); }
          100% { opacity: 1; transform: translate(-50%, -50%); }
        }

        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @keyframes gentlePulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.2); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes progressBar {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }

        @media (max-width: 768px) {
          .ticker-text {
            font-size: 0.6rem;
            letter-spacing: 0.1em;
          }
        }

        @media (max-width: 480px) {
          .ticker-icon {
            font-size: 0.8rem;
          }
          .ticker-dot {
            width: 3px;
            height: 3px;
          }
        }
      `}</style>
    </div>
  );
}
