import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";

/**
 * StyleSphere — ThemeToggle.jsx
 *
 * Props:
 *   size     : "sm" | "md" | "lg"   default "md"
 *   variant  : "pill" | "icon"       default "pill"
 *   className: string
 */

/* ── Sun icon ── */
const SunIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

/* ── Moon icon ── */
const MoonIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

/* ── SIZE MAP ── */
const SIZES = {
  sm: {
    height: 30,
    px: 12,
    iconSize: 13,
    fontSize: "0.62rem",
    gap: 6,
    trackW: 42,
    trackH: 22,
    knobSize: 16,
  },
  md: {
    height: 36,
    px: 14,
    iconSize: 15,
    fontSize: "0.70rem",
    gap: 7,
    trackW: 48,
    trackH: 26,
    knobSize: 20,
  },
  lg: {
    height: 44,
    px: 18,
    iconSize: 17,
    fontSize: "0.76rem",
    gap: 8,
    trackW: 56,
    trackH: 30,
    knobSize: 24,
  },
};

export default function ThemeToggle({
  size = "md",
  variant = "pill",
  className = "",
  style: extraStyle = {},
}) {
  const { isDark, toggleTheme } = useTheme();
  const [pressed, setPressed] = useState(false);
  const s = SIZES[size] || SIZES.md;

  /* ── ICON ONLY variant ── */
  if (variant === "icon") {
    return (
      <>
        <style>{`
          @keyframes tt-spin-in  { from { transform: rotate(-90deg) scale(0.5); opacity: 0; } to { transform: rotate(0deg) scale(1); opacity: 1; } }
          @keyframes tt-spin-out { from { transform: rotate(0deg) scale(1); opacity: 1; } to { transform: rotate(90deg) scale(0.5); opacity: 0; } }
        `}</style>
        <button
          onClick={() => {
            setPressed(true);
            setTimeout(() => setPressed(false), 200);
            toggleTheme();
          }}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className={className}
          style={{
            width: s.height,
            height: s.height,
            borderRadius: 9,
            border: "1px solid var(--border)",
            background: "var(--bg-2)",
            color: "var(--ink-2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
            position: "relative",
            overflow: "hidden",
            transform: pressed ? "scale(0.88)" : "scale(1)",
            transition:
              "transform 0.18s cubic-bezier(0.34,1.56,0.64,1), background 0.25s, border-color 0.25s, color 0.25s",
            outline: "none",
            ...extraStyle,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--bg-3)";
            e.currentTarget.style.color = "var(--ink)";
            e.currentTarget.style.borderColor = "var(--border-2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--bg-2)";
            e.currentTarget.style.color = "var(--ink-2)";
            e.currentTarget.style.borderColor = "var(--border)";
          }}
        >
          <span
            key={isDark ? "moon" : "sun"}
            style={{
              animation:
                "tt-spin-in 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards",
              display: "flex",
            }}
          >
            {isDark ? (
              <SunIcon size={s.iconSize} />
            ) : (
              <MoonIcon size={s.iconSize} />
            )}
          </span>
        </button>
      </>
    );
  }

  /* ── PILL variant (default) ── */
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&display=swap');

        @keyframes tt-spin-in { from{transform:rotate(-80deg) scale(0.6);opacity:0} to{transform:rotate(0deg) scale(1);opacity:1} }

        .tt-pill {
          display: inline-flex; align-items: center;
          gap: ${s.gap}px;
          height: ${s.height}px;
          padding: 0 ${s.px}px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--bg-2);
          color: var(--ink-2);
          cursor: pointer; outline: none;
          font-family: 'DM Sans', sans-serif;
          font-size: ${s.fontSize};
          font-weight: 500;
          letter-spacing: 0.04em;
          white-space: nowrap;
          position: relative; overflow: hidden;
          flex-shrink: 0;
          transition:
            background 0.25s ease,
            border-color 0.25s ease,
            color 0.25s ease,
            transform 0.18s cubic-bezier(0.34,1.56,0.64,1),
            box-shadow 0.25s ease;
        }
        .tt-pill:hover {
          background: var(--bg-3);
          border-color: var(--border-2);
          color: var(--ink);
          box-shadow: 0 4px 16px rgba(0,0,0,0.08);
        }
        .tt-pill:active { transform: scale(0.94); }

        /* sliding track inside pill */
        .tt-track {
          position: relative;
          width: ${s.trackW}px; height: ${s.trackH}px;
          border-radius: 999px;
          background: var(--bg-4);
          border: 1px solid var(--border);
          flex-shrink: 0;
          transition: background 0.3s ease, border-color 0.3s;
        }
        .tt-track.dark-mode {
          background: var(--ink);
          border-color: var(--ink);
        }
        .tt-knob {
          position: absolute;
          top: 50%; transform: translateY(-50%);
          width: ${s.knobSize}px; height: ${s.knobSize}px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 1px 4px rgba(0,0,0,0.18);
          display: flex; align-items: center; justify-content: center;
          transition: left 0.32s cubic-bezier(0.34,1.56,0.64,1), background 0.3s;
        }
        .tt-knob.light { left: ${Math.round((s.trackH - s.knobSize) / 2)}px; background: #fff; color: #e8a020; }
        .tt-knob.dark  { left: ${s.trackW - s.knobSize - Math.round((s.trackH - s.knobSize) / 2)}px; background: #1a1a1a; color: #b8c8f0; }
      `}</style>

      <button
        className={`tt-pill ${className}`}
        style={extraStyle}
        onClick={() => {
          setPressed(true);
          setTimeout(() => setPressed(false), 220);
          toggleTheme();
        }}
        title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      >
        {/* Animated icon */}
        <span
          key={isDark ? "sun" : "moon"}
          style={{
            animation:
              "tt-spin-in 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards",
            display: "flex",
            flexShrink: 0,
          }}
        >
          {isDark ? (
            <SunIcon size={s.iconSize} />
          ) : (
            <MoonIcon size={s.iconSize} />
          )}
        </span>

        {/* Label */}
        <span style={{ minWidth: 50 }}>{isDark ? "Light" : "Dark"}</span>

        {/* Toggle track */}
        <div className={`tt-track${isDark ? " dark-mode" : ""}`}>
          <div className={`tt-knob ${isDark ? "dark" : "light"}`}>
            {isDark ? (
              <MoonIcon size={Math.round(s.knobSize * 0.55)} />
            ) : (
              <SunIcon size={Math.round(s.knobSize * 0.55)} />
            )}
          </div>
        </div>
      </button>
    </>
  );
}
