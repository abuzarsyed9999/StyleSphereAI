import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

/* ══════════════════════════════════════════════════════
   THEME TOKENS
══════════════════════════════════════════════════════ */
const THEMES = {
  light: {
    "--ss-bg": "#ffffff",
    "--ss-bg-2": "#f8f7f5",
    "--ss-bg-3": "#f2f0ed",
    "--ss-bg-4": "#eceae6",
    "--ss-surface": "#ffffff",
    "--ss-border": "#e8e6e2",
    "--ss-border-2": "#d4d2ce",
    "--ss-ink": "#1a1a1a",
    "--ss-ink-2": "#555555",
    "--ss-ink-3": "#888888",
    "--ss-ink-4": "#aaaaaa",
    "--ss-ink-5": "#dddddd",
    "--ss-accent": "#1a1a1a",
    "--ss-accent-inv": "#ffffff",
    "--ss-card-bg": "#ffffff",
    "--ss-card-border": "#e8e6e2",
    "--ss-card-shadow": "0 1px 4px rgba(0,0,0,0.05)",
    "--ss-card-shadow-hover": "0 20px 52px rgba(0,0,0,0.11)",
    "--ss-overlay": "rgba(255,255,255,0.94)",
    "--ss-ticker-bg": "#1a1a1a",
    "--ss-ticker-ink": "#ffffff",
  },
  dark: {
    "--ss-bg": "#0f0f0f",
    "--ss-bg-2": "#161616",
    "--ss-bg-3": "#1e1e1e",
    "--ss-bg-4": "#272727",
    "--ss-surface": "#1a1a1a",
    "--ss-border": "#2a2a2a",
    "--ss-border-2": "#383838",
    "--ss-ink": "#f0ede8",
    "--ss-ink-2": "#b8b4ae",
    "--ss-ink-3": "#7a7672",
    "--ss-ink-4": "#555250",
    "--ss-ink-5": "#333130",
    "--ss-accent": "#f0ede8",
    "--ss-accent-inv": "#0f0f0f",
    "--ss-card-bg": "#1a1a1a",
    "--ss-card-border": "#2a2a2a",
    "--ss-card-shadow": "0 1px 4px rgba(0,0,0,0.4)",
    "--ss-card-shadow-hover": "0 20px 52px rgba(0,0,0,0.6)",
    "--ss-overlay": "rgba(20,20,20,0.96)",
    "--ss-ticker-bg": "#f0ede8",
    "--ss-ticker-ink": "#0f0f0f",
  },
};

/* ══════════════════════════════════════════════════════
   THEME CONTEXT
══════════════════════════════════════════════════════ */
const ThemeCtx = createContext({
  theme: "light",
  toggleTheme: () => {},
  isDark: false,
});

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [transitioning, setTransitioning] = useState(false);

  const applyVars = useCallback((t) => {
    const root = document.getElementById("ss-root");
    if (!root) return;
    Object.entries(THEMES[t]).forEach(([k, v]) => root.style.setProperty(k, v));
  }, []);

  useEffect(() => {
    applyVars(theme);
  }, [theme, applyVars]);

  const toggleTheme = () => {
    setTransitioning(true);
    setTimeout(() => setTransitioning(false), 400);
    setTheme((p) => (p === "light" ? "dark" : "light"));
  };

  return (
    <ThemeCtx.Provider
      value={{ theme, toggleTheme, isDark: theme === "dark", transitioning }}
    >
      {children}
    </ThemeCtx.Provider>
  );
}

const useTheme = () => useContext(ThemeCtx);

/* ══════════════════════════════════════════════════════
   ICONS
══════════════════════════════════════════════════════ */
const Sun = ({ s = 16 }) => (
  <svg
    width={s}
    height={s}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />{" "}
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />{" "}
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);
const Moon = ({ s = 16 }) => (
  <svg
    width={s}
    height={s}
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

/* ══════════════════════════════════════════════════════
   THEME TOGGLE — pill variant
══════════════════════════════════════════════════════ */
function ThemeToggle({ size = "md" }) {
  const { isDark, toggleTheme } = useTheme();
  const [hov, setHov] = useState(false);
  const [pressed, setPressed] = useState(false);

  const S = { sm: [28, 10, 12], md: [36, 14, 15], lg: [44, 18, 18] }[size] || [
    36, 14, 15,
  ];
  const [h, px, iconSz] = S;

  const trackW = h === 44 ? 56 : h === 28 ? 40 : 48;
  const trackH = h === 44 ? 28 : h === 28 ? 20 : 24;
  const knobSz = trackH - 6;
  const knobOff = (trackH - knobSz) / 2;

  return (
    <button
      onClick={() => {
        setPressed(true);
        setTimeout(() => setPressed(false), 200);
        toggleTheme();
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => {
        setHov(false);
        setPressed(false);
      }}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: px * 0.6,
        height: h,
        padding: `0 ${px}px`,
        borderRadius: 999,
        border: "1px solid var(--ss-border-2)",
        background: hov ? "var(--ss-bg-4)" : "var(--ss-bg-3)",
        color: "var(--ss-ink-2)",
        cursor: "pointer",
        outline: "none",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: h === 44 ? "0.76rem" : h === 28 ? "0.62rem" : "0.70rem",
        fontWeight: 500,
        letterSpacing: "0.03em",
        whiteSpace: "nowrap",
        transform: pressed ? "scale(0.93)" : "scale(1)",
        transition: "all 0.22s cubic-bezier(0.34,1.56,0.64,1)",
        boxShadow: hov ? "0 4px 16px rgba(0,0,0,0.1)" : "none",
        flexShrink: 0,
      }}
    >
      {/* animated icon */}
      <span
        key={isDark ? "sun" : "moon"}
        style={{
          animation: "tt-icon 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards",
          display: "flex",
        }}
      >
        {isDark ? <Sun s={iconSz} /> : <Moon s={iconSz} />}
      </span>

      <span style={{ color: "var(--ss-ink)", minWidth: 38 }}>
        {isDark ? "Light" : "Dark"}
      </span>

      {/* sliding track */}
      <div
        style={{
          position: "relative",
          width: trackW,
          height: trackH,
          borderRadius: 999,
          background: isDark ? "var(--ss-ink)" : "var(--ss-bg-4)",
          border: "1px solid var(--ss-border-2)",
          transition: "background 0.3s, border-color 0.3s",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            left: isDark ? trackW - knobSz - knobOff : knobOff,
            width: knobSz,
            height: knobSz,
            borderRadius: "50%",
            background: isDark ? "#2a2a2a" : "#fff",
            boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: isDark ? "#b8c8f0" : "#e8a020",
            transition:
              "left 0.32s cubic-bezier(0.34,1.56,0.64,1), background 0.3s, color 0.3s",
          }}
        >
          {isDark ? <Moon s={knobSz * 0.55} /> : <Sun s={knobSz * 0.55} />}
        </div>
      </div>
    </button>
  );
}

/* Floating pill */
function FloatingToggle() {
  const { isDark, toggleTheme } = useTheme();
  const [hov, setHov] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={() => {
        setPressed(true);
        setTimeout(() => setPressed(false), 200);
        toggleTheme();
      }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => {
        setHov(false);
      }}
      title={isDark ? "Light mode" : "Dark mode"}
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 9999,
        width: 50,
        height: 50,
        borderRadius: "50%",
        border: "1px solid var(--ss-border-2)",
        background: hov ? "var(--ss-ink)" : "var(--ss-bg-3)",
        color: hov ? "var(--ss-accent-inv)" : "var(--ss-ink-2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        outline: "none",
        boxShadow: hov
          ? "0 8px 28px rgba(0,0,0,0.25)"
          : "0 4px 16px rgba(0,0,0,0.1)",
        transform: pressed ? "scale(0.86)" : hov ? "scale(1.1)" : "scale(1)",
        transition: "all 0.25s cubic-bezier(0.34,1.56,0.64,1)",
      }}
    >
      <span
        key={isDark ? "s" : "m"}
        style={{
          animation: "tt-icon 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards",
          display: "flex",
        }}
      >
        {isDark ? <Sun s={18} /> : <Moon s={18} />}
      </span>
    </button>
  );
}

/* ══════════════════════════════════════════════════════
   DEMO CARDS — show all CSS variables in action
══════════════════════════════════════════════════════ */
function DemoCard({ title, children }) {
  return (
    <div
      style={{
        background: "var(--ss-card-bg)",
        border: "1px solid var(--ss-card-border)",
        borderRadius: 14,
        padding: "22px 24px",
        boxShadow: "var(--ss-card-shadow)",
        transition: "background 0.35s, border-color 0.35s, box-shadow 0.35s",
      }}
    >
      <p
        style={{
          fontSize: "0.58rem",
          fontWeight: 600,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "var(--ss-ink-4)",
          marginBottom: 14,
          fontFamily: "'DM Sans',sans-serif",
        }}
      >
        {title}
      </p>
      {children}
    </div>
  );
}

function ColorSwatch({ label, variable }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: `var(${variable})`,
          border: "1px solid var(--ss-border)",
          flexShrink: 0,
          transition: "background 0.35s",
        }}
      />
      <div>
        <p
          style={{
            fontSize: "0.65rem",
            fontWeight: 500,
            color: "var(--ss-ink)",
            fontFamily: "'DM Sans',sans-serif",
          }}
        >
          {label}
        </p>
        <p
          style={{
            fontSize: "0.58rem",
            color: "var(--ss-ink-4)",
            fontFamily: "monospace",
          }}
        >
          {variable}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   MINI PRODUCT CARD — themed
══════════════════════════════════════════════════════ */
function MiniProductCard({ name, brand, price, badge }) {
  const [hov, setHov] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--ss-card-bg)",
        border: `1px solid ${hov ? "var(--ss-border-2)" : "var(--ss-card-border)"}`,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: hov
          ? "var(--ss-card-shadow-hover)"
          : "var(--ss-card-shadow)",
        transform: hov ? "translateY(-5px)" : "none",
        transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)",
      }}
    >
      {/* image area */}
      <div
        style={{
          position: "relative",
          aspectRatio: "3/4",
          background: "var(--ss-bg-3)",
          overflow: "hidden",
        }}
      >
        {/* abstract fashion silhouette */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 200 267"
          preserveAspectRatio="xMidYMid meet"
        >
          <rect width="200" height="267" fill="var(--ss-bg-3)" />
          <path
            d="M80,30 Q100,20 120,30 L130,60 Q115,55 100,57 Q85,55 70,60 Z M70,60 L50,190 Q75,200 100,200 Q125,200 150,190 L130,60 Q115,65 100,65 Q85,65 70,60 Z"
            fill="var(--ss-ink)"
            opacity="0.09"
            style={{
              transform: hov ? "scale(1.04)" : "scale(1)",
              transformOrigin: "center",
              transition: "transform 0.5s ease",
            }}
          />
        </svg>
        {/* badge */}
        {badge && (
          <span
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              padding: "3px 9px",
              borderRadius: 999,
              background: badge === "Sale" ? "#c0392b" : "var(--ss-ink)",
              color: badge === "Sale" ? "#fff" : "var(--ss-accent-inv)",
              fontSize: "0.5rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            {badge}
          </span>
        )}
        {/* wishlist */}
        <button
          onClick={() => setLiked((l) => !l)}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            width: 30,
            height: 30,
            borderRadius: 8,
            border: "none",
            background: "var(--ss-overlay)",
            color: liked ? "#e53e3e" : "var(--ss-ink-3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s",
            opacity: hov || liked ? 1 : 0,
            transform: hov || liked ? "translateX(0)" : "translateX(10px)",
          }}
        >
          <svg
            width="13"
            height="13"
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        {/* quick add */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "var(--ss-overlay)",
            backdropFilter: "blur(10px)",
            padding: "10px 12px",
            transform: hov ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.32s cubic-bezier(0.4,0,0.2,1)",
            borderTop: "1px solid var(--ss-border)",
          }}
        >
          <button
            style={{
              width: "100%",
              height: 34,
              borderRadius: 7,
              border: "none",
              background: "var(--ss-accent)",
              color: "var(--ss-accent-inv)",
              fontFamily: "'DM Sans',sans-serif",
              fontSize: "0.63rem",
              fontWeight: 500,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
      {/* info */}
      <div style={{ padding: "12px 14px 16px" }}>
        <p
          style={{
            fontSize: "0.52rem",
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--ss-ink-4)",
            marginBottom: 3,
            fontFamily: "'DM Sans',sans-serif",
          }}
        >
          {brand}
        </p>
        <p
          style={{
            fontFamily: "'DM Serif Display',serif",
            fontSize: "0.92rem",
            fontStyle: "italic",
            color: "var(--ss-ink)",
            lineHeight: 1.2,
            marginBottom: 8,
          }}
        >
          {name}
        </p>
        <p
          style={{
            fontFamily: "'DM Serif Display',serif",
            fontSize: "1rem",
            fontStyle: "italic",
            color: "var(--ss-ink)",
          }}
        >
          ${price}
        </p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   MINI NAV — themed
══════════════════════════════════════════════════════ */
function MiniNav() {
  const { isDark } = useTheme();
  return (
    <div
      style={{
        background: "var(--ss-bg)",
        borderBottom: "1px solid var(--ss-border)",
        padding: "0 24px",
        height: 54,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "background 0.35s, border-color 0.35s",
      }}
    >
      <span
        style={{
          fontFamily: "'DM Serif Display',serif",
          fontSize: "1.1rem",
          fontStyle: "italic",
          color: "var(--ss-ink)",
        }}
      >
        StyleSphere
      </span>
      <div style={{ display: "flex", gap: 24 }}>
        {["Shop", "Outfits", "AI"].map((l) => (
          <span
            key={l}
            style={{
              fontFamily: "'DM Sans',sans-serif",
              fontSize: "0.72rem",
              fontWeight: 500,
              color: "var(--ss-ink-3)",
              cursor: "pointer",
              letterSpacing: "0.03em",
            }}
          >
            {l}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "var(--ss-bg-3)",
            border: "1px solid var(--ss-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="13"
            height="13"
            fill="none"
            stroke="var(--ss-ink-3)"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "var(--ss-bg-3)",
            border: "1px solid var(--ss-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="13"
            height="13"
            fill="none"
            stroke="var(--ss-ink-3)"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   MAIN SHOWCASE
══════════════════════════════════════════════════════ */
function Showcase() {
  const { theme, isDark, toggleTheme, transitioning } = useTheme();

  return (
    <div
      id="ss-root"
      style={{
        minHeight: "100vh",
        background: "var(--ss-bg)",
        color: "var(--ss-ink)",
        fontFamily: "'DM Sans', sans-serif",
        transition: "background 0.35s ease, color 0.35s ease",
      }}
    >
      {/* Mini Navbar */}
      <MiniNav />

      {/* HERO BANNER */}
      <div
        style={{
          background: "var(--ss-bg-2)",
          borderBottom: "1px solid var(--ss-border)",
          padding: "clamp(32px,5vw,60px) clamp(16px,5vw,52px)",
          transition: "background 0.35s, border-color 0.35s",
        }}
      >
        <p
          style={{
            fontSize: "0.54rem",
            fontWeight: 600,
            letterSpacing: "0.44em",
            textTransform: "uppercase",
            color: "var(--ss-ink-4)",
            marginBottom: 10,
            fontFamily: "'DM Sans',sans-serif",
          }}
        >
          StyleSphere — Theme System
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 20,
            marginBottom: 14,
          }}
        >
          <h1
            style={{
              fontFamily: "'DM Serif Display',serif",
              fontSize: "clamp(1.8rem,5vw,3rem)",
              fontStyle: "italic",
              color: "var(--ss-ink)",
              lineHeight: 1.1,
            }}
          >
            Light &amp; Dark
            <br />
            Mode — Seamless
          </h1>
          {/* BIG TOGGLE */}
          <ThemeToggle size="lg" />
        </div>
        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--ss-ink-3)",
            maxWidth: 480,
            lineHeight: 1.65,
            fontWeight: 300,
          }}
        >
          One CSS-variable system drives every component. Toggle above to see
          the entire UI shift — Navbar, cards, buttons, inputs, overlays — all
          in sync.
        </p>

        {/* current theme badge */}
        <div
          style={{
            marginTop: 20,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            background: "var(--ss-bg-4)",
            border: "1px solid var(--ss-border-2)",
            borderRadius: 999,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: isDark ? "#6ee7b7" : "#f59e0b",
              boxShadow: isDark ? "0 0 8px #6ee7b7" : "0 0 8px #f59e0b",
              transition: "all 0.3s",
            }}
          />
          <span
            style={{
              fontFamily: "'DM Sans',sans-serif",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--ss-ink-2)",
            }}
          >
            {theme.toUpperCase()} MODE ACTIVE
          </span>
        </div>
      </div>

      <div style={{ padding: "clamp(24px,4vw,48px) clamp(16px,5vw,52px)" }}>
        {/* ── TOGGLE VARIANTS ── */}
        <section style={{ marginBottom: 52 }}>
          <SectionLabel>Toggle Variants</SectionLabel>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))",
              gap: 16,
            }}
          >
            <DemoCard title="Pill — Small">
              <ThemeToggle size="sm" />
            </DemoCard>

            <DemoCard title="Pill — Medium">
              <ThemeToggle size="md" />
            </DemoCard>

            <DemoCard title="Pill — Large">
              <ThemeToggle size="lg" />
            </DemoCard>

            <DemoCard title="Icon Button">
              <IconToggle />
            </DemoCard>
          </div>
        </section>

        {/* ── COLOR PALETTE ── */}
        <section style={{ marginBottom: 52 }}>
          <SectionLabel>CSS Variable Palette</SectionLabel>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px,1fr))",
              gap: 16,
            }}
          >
            <DemoCard title="Backgrounds">
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <ColorSwatch label="Base background" variable="--ss-bg" />
                <ColorSwatch label="Subtle background" variable="--ss-bg-2" />
                <ColorSwatch label="Muted background" variable="--ss-bg-3" />
                <ColorSwatch label="Strong background" variable="--ss-bg-4" />
              </div>
            </DemoCard>
            <DemoCard title="Typography">
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <ColorSwatch label="Primary ink" variable="--ss-ink" />
                <ColorSwatch label="Secondary ink" variable="--ss-ink-2" />
                <ColorSwatch label="Tertiary ink" variable="--ss-ink-3" />
                <ColorSwatch label="Muted ink" variable="--ss-ink-4" />
              </div>
            </DemoCard>
            <DemoCard title="Borders &amp; Accents">
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <ColorSwatch label="Border default" variable="--ss-border" />
                <ColorSwatch label="Border strong" variable="--ss-border-2" />
                <ColorSwatch label="Accent" variable="--ss-accent" />
                <ColorSwatch
                  label="Accent inverse"
                  variable="--ss-accent-inv"
                />
              </div>
            </DemoCard>
          </div>
        </section>

        {/* ── TYPOGRAPHY ── */}
        <section style={{ marginBottom: 52 }}>
          <SectionLabel>Typography in Theme</SectionLabel>
          <DemoCard title="Type Scale">
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "2rem",
                  fontStyle: "italic",
                  color: "var(--ss-ink)",
                  lineHeight: 1.1,
                }}
              >
                Display Heading
              </p>
              <p
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "1.3rem",
                  fontStyle: "italic",
                  color: "var(--ss-ink-2)",
                  lineHeight: 1.2,
                }}
              >
                Section heading in italic serif
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 400,
                  color: "var(--ss-ink-2)",
                  lineHeight: 1.65,
                }}
              >
                Body text flows naturally with the theme — warm cream on dark,
                crisp black on light. Every shade is calibrated for contrast.
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: "0.72rem",
                  fontWeight: 500,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--ss-ink-4)",
                }}
              >
                Caption / Label text
              </p>
            </div>
          </DemoCard>
        </section>

        {/* ── UI COMPONENTS DEMO ── */}
        <section style={{ marginBottom: 52 }}>
          <SectionLabel>Components — All Themed</SectionLabel>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))",
              gap: 16,
            }}
          >
            {/* Buttons */}
            <DemoCard title="Buttons">
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <Btn variant="primary">Primary Action</Btn>
                <Btn variant="secondary">Secondary Action</Btn>
                <Btn variant="outline">Outline Style</Btn>
                <Btn variant="ghost">Ghost Button</Btn>
              </div>
            </DemoCard>

            {/* Input */}
            <DemoCard title="Form Inputs">
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <input
                  placeholder="Search products…"
                  style={{
                    width: "100%",
                    height: 40,
                    padding: "0 14px",
                    border: "1px solid var(--ss-border-2)",
                    borderRadius: 9,
                    background: "var(--ss-bg-3)",
                    color: "var(--ss-ink)",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: "0.8rem",
                    outline: "none",
                    transition: "all 0.2s",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "var(--ss-ink)";
                    e.target.style.background = "var(--ss-bg)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--ss-border-2)";
                    e.target.style.background = "var(--ss-bg-3)";
                  }}
                />
                <select
                  style={{
                    width: "100%",
                    height: 40,
                    padding: "0 14px",
                    border: "1px solid var(--ss-border-2)",
                    borderRadius: 9,
                    background: "var(--ss-bg-3)",
                    color: "var(--ss-ink)",
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: "0.8rem",
                    outline: "none",
                    transition: "all 0.2s",
                  }}
                >
                  <option>All Categories</option>
                  <option>Dresses</option>
                  <option>Outerwear</option>
                </select>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 5,
                      border: "1.5px solid var(--ss-border-2)",
                      background: "var(--ss-bg-3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="11"
                      height="11"
                      fill="none"
                      stroke="var(--ss-ink)"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: "0.78rem",
                      color: "var(--ss-ink-2)",
                    }}
                  >
                    Subscribe to newsletter
                  </span>
                </label>
              </div>
            </DemoCard>

            {/* Badges */}
            <DemoCard title="Badges &amp; Tags">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {[
                  ["New", "var(--ss-ink)", "var(--ss-accent-inv)"],
                  ["Sale", "#c0392b", "#fff"],
                  ["AI Pick", "var(--ss-ink)", "var(--ss-accent-inv)"],
                  ["Trending", "var(--ss-bg-4)", "var(--ss-ink)"],
                  ["Limited", "#b45309", "#fff"],
                ].map(([label, bg, c]) => (
                  <span
                    key={label}
                    style={{
                      padding: "5px 12px",
                      borderRadius: 999,
                      background: bg,
                      color: c,
                      fontSize: "0.55rem",
                      fontWeight: 600,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      fontFamily: "'DM Sans',sans-serif",
                      border: "1px solid var(--ss-border)",
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </DemoCard>
          </div>
        </section>

        {/* ── PRODUCT CARDS DEMO ── */}
        <section style={{ marginBottom: 52 }}>
          <SectionLabel>Product Cards — Themed</SectionLabel>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px,1fr))",
              gap: 16,
            }}
          >
            <MiniProductCard
              name="Asymmetric Wrap Dress"
              brand="Maison Côte"
              price="189"
              badge="Sale"
            />
            <MiniProductCard
              name="Structured Wool Blazer"
              brand="Atelier Nord"
              price="320"
              badge="AI Pick"
            />
            <MiniProductCard
              name="Wide-Leg Trousers"
              brand="Urban Flux"
              price="145"
              badge="Trending"
            />
            <MiniProductCard
              name="Ribbed Turtleneck"
              brand="Studio Six"
              price="98"
              badge="New"
            />
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section style={{ marginBottom: 20 }}>
          <SectionLabel>How It Works</SectionLabel>
          <DemoCard title="Integration Guide">
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {[
                {
                  step: "01",
                  title: "Wrap your app",
                  code: `<ThemeProvider>\n  <App/>\n</ThemeProvider>`,
                },
                {
                  step: "02",
                  title: "Use CSS variables in every component",
                  code: `background: var(--ss-bg)\ncolor: var(--ss-ink)\nborder: 1px solid var(--ss-border)`,
                },
                {
                  step: "03",
                  title: "Drop in ThemeToggle anywhere",
                  code: `// In Navbar:\n<ThemeToggle size="md"/>\n\n// Floating:\n<FloatingThemeToggle/>`,
                },
              ].map(({ step, title, code }) => (
                <div key={step} style={{ display: "flex", gap: 16 }}>
                  <span
                    style={{
                      fontFamily: "'DM Serif Display',serif",
                      fontSize: "1.1rem",
                      fontStyle: "italic",
                      color: "var(--ss-ink-4)",
                      flexShrink: 0,
                      lineHeight: 1.3,
                      marginTop: 2,
                    }}
                  >
                    {step}
                  </span>
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        color: "var(--ss-ink)",
                        marginBottom: 8,
                      }}
                    >
                      {title}
                    </p>
                    <pre
                      style={{
                        background: "var(--ss-bg-3)",
                        border: "1px solid var(--ss-border)",
                        borderRadius: 8,
                        padding: "10px 14px",
                        fontFamily: "monospace",
                        fontSize: "0.72rem",
                        color: "var(--ss-ink-2)",
                        overflowX: "auto",
                        lineHeight: 1.6,
                        margin: 0,
                      }}
                    >
                      {code}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </DemoCard>
        </section>
      </div>

      {/* Floating toggle */}
      <FloatingToggle />
    </div>
  );
}

/* ══════════════════════════════════════════════════════
   SMALL HELPERS
══════════════════════════════════════════════════════ */
function SectionLabel({ children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <p
        style={{
          fontSize: "0.54rem",
          fontWeight: 600,
          letterSpacing: "0.38em",
          textTransform: "uppercase",
          color: "var(--ss-ink-4)",
          marginBottom: 5,
          fontFamily: "'DM Sans',sans-serif",
        }}
      >
        Component Demo
      </p>
      <h2
        style={{
          fontFamily: "'DM Serif Display',serif",
          fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
          fontStyle: "italic",
          color: "var(--ss-ink)",
          lineHeight: 1.2,
        }}
      >
        {children}
      </h2>
    </div>
  );
}

function Btn({ children, variant = "primary" }) {
  const [hov, setHov] = useState(false);
  const styles = {
    primary: {
      bg: "var(--ss-ink)",
      c: "var(--ss-accent-inv)",
      border: "var(--ss-ink)",
    },
    secondary: {
      bg: "var(--ss-bg-3)",
      c: "var(--ss-ink)",
      border: "var(--ss-border-2)",
    },
    outline: { bg: "transparent", c: "var(--ss-ink)", border: "var(--ss-ink)" },
    ghost: { bg: "transparent", c: "var(--ss-ink-3)", border: "transparent" },
  };
  const s = styles[variant] || styles.primary;
  return (
    <button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: "100%",
        height: 38,
        borderRadius: 8,
        border: `1px solid ${s.border}`,
        background: hov && variant === "ghost" ? "var(--ss-bg-3)" : s.bg,
        color: s.c,
        fontFamily: "'DM Sans',sans-serif",
        fontSize: "0.72rem",
        fontWeight: 500,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        cursor: "pointer",
        transition: "all 0.2s",
        opacity: hov ? 0.85 : 1,
      }}
    >
      {children}
    </button>
  );
}

function IconToggle() {
  const { isDark, toggleTheme } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={toggleTheme}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      title={isDark ? "Light mode" : "Dark mode"}
      style={{
        width: 40,
        height: 40,
        borderRadius: 10,
        border: "1px solid var(--ss-border-2)",
        background: hov ? "var(--ss-bg-4)" : "var(--ss-bg-3)",
        color: "var(--ss-ink-2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        outline: "none",
        transition: "all 0.22s cubic-bezier(0.34,1.56,0.64,1)",
        transform: hov ? "scale(1.08)" : "scale(1)",
      }}
    >
      <span
        key={isDark ? "s" : "m"}
        style={{
          animation: "tt-icon 0.3s cubic-bezier(0.34,1.56,0.64,1) forwards",
          display: "flex",
        }}
      >
        {isDark ? <Sun s={15} /> : <Moon s={15} />}
      </span>
    </button>
  );
}

/* ══════════════════════════════════════════════════════
   ROOT EXPORT
══════════════════════════════════════════════════════ */
export default function ThemeShowcase() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes tt-icon {
          from { transform: rotate(-90deg) scale(0.4); opacity: 0; }
          to   { transform: rotate(0deg) scale(1);    opacity: 1; }
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: var(--ss-bg-2); }
        ::-webkit-scrollbar-thumb { background: var(--ss-border-2); border-radius: 3px; }
      `}</style>
      <ThemeProvider>
        <Showcase />
      </ThemeProvider>
    </>
  );
}
