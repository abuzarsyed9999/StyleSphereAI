// src/pages/home/sections/TestimonialsSection.jsx
import { useState, useEffect, useRef, useCallback, memo } from "react";
import { useTheme } from "../../../context/ThemeContext";

// ===== SAMPLE TESTIMONIALS DATA (Replace with your actual data) =====
const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "New York, NY",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    text: "The AI stylist completely transformed my wardrobe. I used to spend hours wondering what to wear — now I get personalized recommendations that actually match my style. It's like having a personal shopper in my pocket!",
    rating: 5,
  },
  {
    id: 2,
    name: "James Chen",
    location: "San Francisco, CA",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    text: "Finally, a fashion platform that understands me. The recommendations are spot-on, and I love how it learns from my preferences. Quality pieces, sustainable options, and excellent customer service.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Austin, TX",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
    text: "I was skeptical about AI styling, but this exceeded all expectations. The outfits feel curated just for me, and I've received so many compliments. Worth every penny!",
    rating: 5,
  },
  {
    id: 4,
    name: "Michael Thompson",
    location: "Chicago, IL",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    text: "As someone who hates shopping, this service is a lifesaver. The AI knows exactly what fits my body type and style. Fast shipping, easy returns, and the quality is outstanding.",
    rating: 4,
  },
  {
    id: 5,
    name: "Olivia Park",
    location: "Seattle, WA",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    text: "The attention to detail is incredible. From sustainable packaging to ethical sourcing, I feel good about every purchase. The styling suggestions are always on point!",
    rating: 5,
  },
];

const PAD = "clamp(20px, 5vw, 60px)";

// ===== ICON COMPONENTS =====
function Stars({ count = 5, size = 16 }) {
  const { isDark } = useTheme();

  return (
    <div style={{ display: "flex", gap: 2, justifyContent: "center" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={i <= count ? (isDark ? "#fbbf24" : "#f59e0b") : "none"}
          stroke={
            i <= count
              ? isDark
                ? "#fbbf24"
                : "#f59e0b"
              : isDark
                ? "#4b5563"
                : "#d1d5db"
          }
          strokeWidth="2"
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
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

function SectionHead({ eyebrow, title, subtitle, center = false }) {
  const { isDark } = useTheme();

  return (
    <div style={{ textAlign: center ? "center" : "left", marginBottom: 24 }}>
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
            marginBottom: subtitle ? 12 : 0,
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
            margin: "0 auto",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ===== MAIN COMPONENT =====
export default function TestimonialsSection() {
  const { isDark } = useTheme();
  const [active, setActive] = useState(0);
  const [startX, setStartX] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef(null);

  // Auto-rotate testimonials
  useEffect(() => {
    const t = setInterval(() => {
      setActive((a) => (a + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  // Handle swipe gestures
  const handleMouseDown = useCallback((e) => {
    setStartX(e.clientX);
  }, []);

  const handleMouseUp = useCallback(
    (e) => {
      const diff = e.clientX - startX;
      if (Math.abs(diff) > 40) {
        setIsAnimating(true);
        if (diff < 0) {
          setActive((a) => (a + 1) % TESTIMONIALS.length);
        } else {
          setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
        }
        setTimeout(() => setIsAnimating(false), 500);
      }
    },
    [startX],
  );

  const cur = TESTIMONIALS[active];

  return (
    <>
      {/* CSS Animations */}
      <style>{`
        @keyframes hsFadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInScale {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section
        id="testimonials-section"
        style={{
          padding: `clamp(52px,7vw,100px) ${PAD}`,
          background: isDark ? "#0f172a" : "#f8f7f5",
          transition: "background 0.3s ease",
        }}
      >
        <Reveal>
          <SectionHead eyebrow="Customer Love" title="What They Say" center />
        </Reveal>

        {/* Main testimonial card */}
        <Reveal delay={80}>
          <div
            ref={containerRef}
            style={{
              maxWidth: 680,
              margin: "0 auto",
              position: "relative",
            }}
          >
            <div
              key={active}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onTouchStart={(e) => setStartX(e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const diff = startX - e.changedTouches[0].clientX;
                if (Math.abs(diff) > 40) {
                  setIsAnimating(true);
                  if (diff > 0) {
                    setActive((a) => (a + 1) % TESTIMONIALS.length);
                  } else {
                    setActive(
                      (a) =>
                        (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                    );
                  }
                  setTimeout(() => setIsAnimating(false), 500);
                }
              }}
              style={{
                background: isDark ? "#1e293b" : "#fff",
                border: `1px solid ${isDark ? "#334155" : "#e8e6e2"}`,
                borderRadius: 20,
                padding: "clamp(28px,4vw,52px)",
                textAlign: "center",
                boxShadow: isDark
                  ? "0 2px 16px rgba(0,0,0,0.3)"
                  : "0 2px 16px rgba(0,0,0,0.05)",
                animation: isAnimating ? "hsFadeUp 0.5s ease both" : "none",
                cursor: "grab",
                transition:
                  "background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              <Stars count={cur.rating} size={14} />

              <blockquote
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "clamp(1rem,2vw,1.22rem)",
                  fontStyle: "italic",
                  color: isDark ? "#fff" : "#1a1a1a",
                  lineHeight: 1.66,
                  margin: "22px 0 26px",
                  display: "block",
                  transition: "color 0.3s ease",
                }}
              >
                "{cur.text}"
              </blockquote>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                }}
              >
                <img
                  src={cur.avatar}
                  alt={cur.name}
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: `2px solid ${isDark ? "#475569" : "#e8e6e2"}`,
                  }}
                />
                <div style={{ textAlign: "left" }}>
                  <p
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: ".82rem",
                      fontWeight: 600,
                      color: isDark ? "#fff" : "#1a1a1a",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {cur.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: ".7rem",
                      color: isDark ? "#94a3b8" : "#aaa",
                      marginTop: 2,
                      transition: "color 0.3s ease",
                    }}
                  >
                    {cur.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 8,
                marginTop: 22,
              }}
            >
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setIsAnimating(true);
                    setActive(i);
                    setTimeout(() => setIsAnimating(false), 500);
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={active === i ? "true" : "false"}
                  style={{
                    width: active === i ? 28 : 8,
                    height: 8,
                    borderRadius: 4,
                    border: "none",
                    background:
                      active === i
                        ? isDark
                          ? "#fff"
                          : "#1a1a1a"
                        : isDark
                          ? "#475569"
                          : "#d4d2ce",
                    cursor: "pointer",
                    transition: "all .3s ease",
                    padding: 0,
                  }}
                  onMouseEnter={(e) => {
                    if (active !== i) {
                      e.currentTarget.style.background = isDark
                        ? "rgba(255,255,255,0.5)"
                        : "rgba(0,0,0,0.3)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (active !== i) {
                      e.currentTarget.style.background = isDark
                        ? "#475569"
                        : "#d4d2ce";
                    }
                  }}
                />
              ))}
            </div>

            {/* All reviews link */}
            <div style={{ textAlign: "center", marginTop: 18 }}>
              <a
                href="/reviews"
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".72rem",
                  fontWeight: 500,
                  letterSpacing: ".16em",
                  textTransform: "uppercase",
                  color: isDark ? "#94a3b8" : "#888",
                  textDecoration: "none",
                  borderBottom: `1px solid ${isDark ? "#475569" : "#d4d2ce"}`,
                  paddingBottom: 2,
                  transition: "color 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a";
                  e.currentTarget.style.borderColor = isDark
                    ? "#fff"
                    : "#1a1a1a";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = isDark ? "#94a3b8" : "#888";
                  e.currentTarget.style.borderColor = isDark
                    ? "#475569"
                    : "#d4d2ce";
                }}
              >
                Read All 120K+ Reviews
              </a>
            </div>
          </div>
        </Reveal>

        {/* Trust badges */}
        <Reveal delay={140}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "clamp(20px,4vw,52px)",
              flexWrap: "wrap",
              marginTop: "clamp(36px,5vw,60px)",
              paddingTop: "clamp(24px,3vw,36px)",
              borderTop: `1px solid ${isDark ? "#334155" : "#e8e6e2"}`,
              transition: "border-color 0.3s ease",
            }}
          >
            {[
              {
                icon: "🔒",
                label: "Secure Checkout",
                sub: "256-bit SSL encryption",
              },
              {
                icon: "↩️",
                label: "Free 30-Day Returns",
                sub: "No questions asked",
              },
              {
                icon: "🌿",
                label: "Sustainable Packaging",
                sub: "Carbon-neutral from 2025",
              },
              {
                icon: "💳",
                label: "Buy Now, Pay Later",
                sub: "Klarna & Afterpay",
              },
            ].map((b) => (
              <div
                key={b.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: "1.3rem" }}>{b.icon}</span>
                <div>
                  <p
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: ".76rem",
                      fontWeight: 600,
                      color: isDark ? "#fff" : "#1a1a1a",
                      transition: "color 0.3s ease",
                    }}
                  >
                    {b.label}
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: ".66rem",
                      color: isDark ? "#94a3b8" : "#aaa",
                      marginTop: 2,
                      transition: "color 0.3s ease",
                    }}
                  >
                    {b.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
