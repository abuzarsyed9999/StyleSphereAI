// src/pages/auth/components/AuthDivider.jsx
import { useTheme } from "../../../context/ThemeContext";

export default function AuthDivider({
  text = "OR",
  orientation = "horizontal",
  spacing = 24,
  lineStyle = "solid", // solid, dashed, dotted
  animated = true,
  icon,
}) {
  const { isDark } = useTheme();
  const accentColor = "#e85d04";

  // Line styles based on theme
  const lineColor = isDark ? "#374151" : "#e5e3df";
  const lineHeight = lineStyle === "solid" ? 1 : lineStyle === "dashed" ? 2 : 1;
  const lineDash =
    lineStyle === "dashed" ? "5,5" : lineStyle === "dotted" ? "2,4" : "none";

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        margin: `${spacing}px 0`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Left Line */}
      <div
        style={{
          flex: 1,
          height: lineHeight,
          background: lineStyle === "solid" ? lineColor : "none",
          borderTop:
            lineStyle !== "solid"
              ? `${lineHeight}px ${lineStyle} ${lineColor}`
              : "none",
          borderColor: lineColor,
          borderWidth: lineHeight,
          borderStyle: lineStyle,
          opacity: 0.6,
        }}
      />

      {/* Center Content */}
      <div
        style={{
          position: "relative",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          animation: animated ? "fadeInScale 0.5s ease" : "none",
        }}
      >
        {/* Animated Background Circle */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: isDark
              ? "radial-gradient(circle, rgba(232,93,4,0.15) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(232,93,4,0.1) 0%, transparent 70%)",
            animation: animated ? "pulseRing 2s infinite" : "none",
            zIndex: 0,
          }}
        />

        {/* Optional Icon */}
        {icon && (
          <div
            style={{
              position: "relative",
              zIndex: 2,
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: isDark ? "#2d2d2d" : "#f5f5f5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: accentColor,
              fontSize: "0.9rem",
              transition: "all 0.3s ease",
            }}
          >
            {icon}
          </div>
        )}

        {/* Text */}
        <span
          style={{
            position: "relative",
            zIndex: 2,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 600,
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            color: isDark ? "#9ca3af" : "#6b7280",
            background: isDark ? "#1a1a1a" : "#ffffff",
            padding: icon ? "0 4px" : "0 12px",
            borderRadius: 20,
            lineHeight: 1,
          }}
        >
          {text}
        </span>
      </div>

      {/* Right Line */}
      <div
        style={{
          flex: 1,
          height: lineHeight,
          background: lineStyle === "solid" ? lineColor : "none",
          borderTop:
            lineStyle !== "solid"
              ? `${lineHeight}px ${lineStyle} ${lineColor}`
              : "none",
          borderColor: lineColor,
          borderWidth: lineHeight,
          borderStyle: lineStyle,
          opacity: 0.6,
        }}
      />

      {/* Global Styles */}
      <style>{`
        @keyframes fadeInScale {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes pulseRing {
          0% {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0.5;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 0.2;
          }
          100% {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0.5;
          }
        }

        @keyframes slideLines {
          0% {
            transform: scaleX(0);
            opacity: 0;
          }
          100% {
            transform: scaleX(1);
            opacity: 0.6;
          }
        }

        div[style*="flex: 1"] {
          animation: slideLines 0.6s ease-out forwards;
          transform-origin: center;
        }

        div[style*="flex: 1"]:first-of-type {
          transform-origin: right;
        }

        div[style*="flex: 1"]:last-of-type {
          transform-origin: left;
        }
      `}</style>
    </div>
  );
}
