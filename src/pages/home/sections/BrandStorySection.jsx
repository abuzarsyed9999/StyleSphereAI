// src/pages/home/sections/BrandStorySection.jsx
import { useState, useEffect, useRef, useCallback, memo } from "react";
import { useTheme } from "../../../context/ThemeContext";

// ===== SAMPLE DATA (Replace with your actual data) =====
const IMAGES = {
  story1:
    "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80",
  story2:
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80",
  story3:
    "https://images.unsplash.com/photo-1591696205602-2f950c417e9b?auto=format&fit=crop&w=600&q=80",
};

const BRAND_VALUES = [
  "Personalized Styling",
  "Sustainable Fashion",
  "Ethical Production",
  "Quality Craftsmanship",
];

const PAD = "clamp(20px, 5vw, 60px)";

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

// ===== MAIN COMPONENT =====
export default function BrandStorySection() {
  const { isDark } = useTheme();

  return (
    <>
      {/* CSS Animations */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section
        id="brand-story-section"
        style={{
          padding: `clamp(52px,7vw,100px) ${PAD}`,
          background: isDark ? "#0f172a" : "#fff",
          transition: "background 0.3s ease",
        }}
      >
        <div
          id="story-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(32px,6vw,90px)",
            alignItems: "center",
          }}
        >
          {/* ── Image mosaic ── */}
          <Reveal>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gridTemplateRows: "auto auto",
                gap: "clamp(8px,1.2vw,14px)",
              }}
            >
              {/* Tall left card */}
              <div
                style={{
                  gridColumn: "1",
                  gridRow: "1/3",
                  borderRadius: 16,
                  overflow: "hidden",
                  aspectRatio: "2/3",
                  background: isDark ? "#1e293b" : "#f2f0ed",
                }}
              >
                <img
                  src={IMAGES.story1}
                  alt="Brand story feature"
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

              {/* Top right */}
              <div
                style={{
                  borderRadius: 13,
                  overflow: "hidden",
                  aspectRatio: "1/1",
                  background: isDark ? "#1e293b" : "#f2f0ed",
                }}
              >
                <img
                  src={IMAGES.story2}
                  alt="Sustainable fashion"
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

              {/* Bottom right */}
              <div
                style={{
                  borderRadius: 13,
                  overflow: "hidden",
                  aspectRatio: "1/1",
                  background: isDark ? "#1e293b" : "#f2f0ed",
                }}
              >
                <img
                  src={IMAGES.story3}
                  alt="Ethical production"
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
            </div>
          </Reveal>

          {/* ── Text side ── */}
          <Reveal delay={100}>
            <SectionHead
              eyebrow="Our Story"
              title={
                <>
                  Fashion That
                  <br />
                  Knows You
                </>
              }
            />

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                marginBottom: 32,
              }}
            >
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: "clamp(.88rem,1.3vw,1rem)",
                  color: isDark ? "#9ca3af" : "#555",
                  lineHeight: 1.76,
                  fontWeight: 300,
                }}
              >
                StyleSphere was born from a simple belief — fashion should feel
                personal, not overwhelming. We built an AI that actually
                listens, learns, and adapts to your unique taste.
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: "clamp(.88rem,1.3vw,1rem)",
                  color: isDark ? "#9ca3af" : "#555",
                  lineHeight: 1.76,
                  fontWeight: 300,
                }}
              >
                Every piece in our edit is handpicked by our team of style
                experts, then matched to you by our intelligence engine. The
                result? A wardrobe that feels effortless because it truly is.
              </p>
            </div>

            {/* Values grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px 20px",
                marginBottom: 36,
              }}
            >
              {BRAND_VALUES.map((v) => (
                <div
                  key={v}
                  style={{ display: "flex", alignItems: "center", gap: 10 }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      border: `1.5px solid ${isDark ? "#fff" : "#1a1a1a"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg
                      width="10"
                      height="10"
                      fill="none"
                      stroke={isDark ? "#fff" : "#1a1a1a"}
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: ".78rem",
                      fontWeight: 500,
                      color: isDark ? "#fff" : "#1a1a1a",
                    }}
                  >
                    {v}
                  </span>
                </div>
              ))}
            </div>

            <BtnPrimary href="#">
              Our Manifesto <IconArrow size={13} />
            </BtnPrimary>
          </Reveal>
        </div>

        <style>{`
          @media(max-width:860px){
            #story-grid { grid-template-columns:1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}
