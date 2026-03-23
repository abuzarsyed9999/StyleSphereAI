// src/pages/home/sections/AIFeatureSection.jsx
import { useState, useEffect, useRef, useCallback, memo } from "react";
import { useTheme } from "../../../context/ThemeContext";

// ===== SAMPLE DATA (Replace with your actual data) =====
const IMAGES = {
  ai: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
};

const AI_FEATURES = [
  {
    icon: "🎯",
    label: "Personalized Recommendations",
    desc: "AI analyzes your style preferences, body type, and past purchases to suggest perfect matches.",
  },
  {
    icon: "🎨",
    label: "Color Matching",
    desc: "Discover your ideal color palette based on skin tone, season, and personal preferences.",
  },
  {
    icon: "👗",
    label: "Outfit Builder",
    desc: "Mix and match pieces instantly with AI-powered styling suggestions for any occasion.",
  },
  {
    icon: "📊",
    label: "Trend Forecasting",
    desc: "Stay ahead with AI-curated trends tailored to your unique aesthetic and lifestyle.",
  },
];

// ===== ICON COMPONENTS =====
function IconArrow({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

// ===== UTILITY COMPONENTS =====
function Reveal({ children, delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "50px" },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionHead({ eyebrow, title, subtitle }) {
  const { isDark } = useTheme();

  return (
    <div style={{ marginBottom: 24 }}>
      {eyebrow && (
        <p
          style={{
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.4)",
            fontFamily: "'DM Sans', sans-serif",
            marginBottom: 12,
          }}
        >
          {eyebrow}
        </p>
      )}
      {title && (
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            fontStyle: "italic",
            color: isDark ? "#fff" : "#1a1a1a",
            lineHeight: 1.1,
            marginBottom: 12,
          }}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p
          style={{
            fontSize: "clamp(0.9rem, 1.2vw, 1rem)",
            color: isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)",
            fontFamily: "'DM Sans', sans-serif",
            lineHeight: 1.6,
            maxWidth: 450,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

function BtnPrimary({ children, href, style }) {
  const { isDark } = useTheme();

  return (
    <a
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "14px 28px",
        borderRadius: 999,
        background: isDark ? "#fff" : "#1a1a1a",
        color: isDark ? "#1a1a1a" : "#fff",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.85rem",
        fontWeight: 600,
        textDecoration: "none",
        cursor: "pointer",
        transition: "all 0.2s ease",
        boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
        ...style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.15)";
      }}
    >
      {children}
    </a>
  );
}

function BtnGhost({ children, href, style }) {
  const { isDark } = useTheme();

  return (
    <a
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "14px 28px",
        borderRadius: 999,
        border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)"}`,
        background: "transparent",
        color: isDark ? "#fff" : "#1a1a1a",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.85rem",
        fontWeight: 500,
        textDecoration: "none",
        cursor: "pointer",
        transition: "all 0.2s ease",
        ...style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = isDark
          ? "rgba(255,255,255,0.1)"
          : "rgba(0,0,0,0.05)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {children}
    </a>
  );
}

const PAD = "clamp(20px, 5vw, 60px)";

// ===== MAIN COMPONENT =====
export default function AIFeatureSection() {
  const { isDark } = useTheme();

  return (
    <>
      {/* CSS Animations */}
      <style>{`
        @keyframes hsPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.2); }
        }
        @keyframes hsFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section
        id="ai-feature"
        style={{
          padding: `clamp(52px,7vw,100px) ${PAD}`,
          background: isDark ? "#0f172a" : "#fff",
          overflow: "hidden",
          transition: "background 0.3s ease",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(32px,6vw,90px)",
            alignItems: "center",
          }}
        >
          {/* ── Text side ── */}
          <Reveal>
            {/* Live badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                background: isDark ? "#1e293b" : "#f2f0ed",
                border: `1px solid ${isDark ? "#334155" : "#e8e6e2"}`,
                borderRadius: 999,
                marginBottom: 22,
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#2d6a4f",
                  animation: "hsPulse 2s ease infinite",
                }}
              />
              <span
                style={{
                  fontSize: ".58rem",
                  fontWeight: 600,
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  color: isDark ? "#94a3b8" : "#888",
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                AI-Powered Styling
              </span>
            </div>

            <SectionHead
              eyebrow=""
              title={
                <>
                  Your Personal
                  <br />
                  Style Intelligence
                </>
              }
              subtitle="Our AI analyses 50+ data points — your body type, colour season, lifestyle, and past purchases — to build outfits that feel effortlessly, uniquely yours."
            />

            {/* Feature list */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginBottom: 36,
              }}
            >
              {AI_FEATURES.map((f, i) => (
                <Reveal key={f.label} delay={i * 80}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 11,
                        background: isDark ? "#1e293b" : "#f8f7f5",
                        border: `1px solid ${isDark ? "#334155" : "#e8e6e2"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.1rem",
                        flexShrink: 0,
                      }}
                    >
                      {f.icon}
                    </div>
                    <div>
                      <p
                        style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontSize: ".82rem",
                          fontWeight: 600,
                          color: isDark ? "#fff" : "#1a1a1a",
                          marginBottom: 3,
                        }}
                      >
                        {f.label}
                      </p>
                      <p
                        style={{
                          fontFamily: "'DM Sans',sans-serif",
                          fontSize: ".76rem",
                          color: isDark ? "#94a3b8" : "#888",
                          lineHeight: 1.55,
                        }}
                      >
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <BtnPrimary href="#">
                Try AI Stylist Free <IconArrow size={13} />
              </BtnPrimary>
              <BtnGhost href="#">How It Works</BtnGhost>
            </div>
          </Reveal>

          {/* ── Image side ── */}
          <Reveal delay={120}>
            <div style={{ position: "relative" }}>
              {/* Main image */}
              <div
                style={{
                  borderRadius: 20,
                  overflow: "hidden",
                  aspectRatio: "4/5",
                  background: isDark ? "#1e293b" : "#f2f0ed",
                }}
              >
                <img
                  src={IMAGES.ai}
                  alt="AI Styling"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.03)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              </div>

              {/* Floating stat card bottom-left */}
              <div
                style={{
                  position: "absolute",
                  bottom: -18,
                  left: -18,
                  background: isDark ? "#1e293b" : "#fff",
                  border: `1px solid ${isDark ? "#334155" : "#e8e6e2"}`,
                  borderRadius: 14,
                  padding: "16px 20px",
                  boxShadow: isDark
                    ? "0 14px 44px rgba(0,0,0,0.4)"
                    : "0 14px 44px rgba(0,0,0,0.1)",
                  animation: "hsFloat 3.5s ease infinite",
                  minWidth: 160,
                }}
              >
                <p
                  style={{
                    fontSize: ".54rem",
                    fontWeight: 600,
                    letterSpacing: ".22em",
                    textTransform: "uppercase",
                    color: isDark ? "#94a3b8" : "#aaa",
                    marginBottom: 6,
                    fontFamily: "'DM Sans',sans-serif",
                  }}
                >
                  This Week
                </p>
                <p
                  style={{
                    fontFamily: "'DM Serif Display',serif",
                    fontSize: "1.55rem",
                    fontStyle: "italic",
                    color: isDark ? "#fff" : "#1a1a1a",
                    lineHeight: 1,
                  }}
                >
                  48K+
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: ".72rem",
                    color: isDark ? "#94a3b8" : "#888",
                    marginTop: 4,
                  }}
                >
                  Outfits created by AI
                </p>
              </div>

              {/* Floating rating card top-right */}
              <div
                style={{
                  position: "absolute",
                  top: -16,
                  right: -16,
                  background: isDark ? "#fff" : "#1a1a1a",
                  color: isDark ? "#1a1a1a" : "#fff",
                  borderRadius: 12,
                  padding: "12px 18px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
                  minWidth: 100,
                }}
              >
                <p
                  style={{
                    fontFamily: "'DM Serif Display',serif",
                    fontSize: "1.25rem",
                    fontStyle: "italic",
                    lineHeight: 1,
                  }}
                >
                  4.9 ★
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    fontSize: ".6rem",
                    marginTop: 3,
                    opacity: 0.65,
                  }}
                >
                  876 reviews
                </p>
              </div>

              {/* Decorative ring */}
              <div
                style={{
                  position: "absolute",
                  top: -28,
                  left: -28,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  border: `1px solid ${isDark ? "#334155" : "#e8e6e2"}`,
                  zIndex: -1,
                }}
              />
            </div>
          </Reveal>
        </div>

        <style>{`
          @media(max-width:860px){
            #ai-feature > div { grid-template-columns:1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}
