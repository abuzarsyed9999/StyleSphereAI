// src/pages/home/sections/LookbookSection.jsx
import { useState, useEffect, useRef, useCallback, memo } from "react";
import { useTheme } from "../../../context/ThemeContext";

// ===== SAMPLE LOOKBOOK DATA (Replace with your actual data) =====
const LOOKBOOK = [
  {
    id: 1,
    title: "Urban Minimalist",
    sub: "Clean lines, neutral tones, effortless sophistication",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
    tag: "New",
  },
  {
    id: 2,
    title: "Coastal Escape",
    sub: "Breezy fabrics and sun-kissed hues for relaxed days",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
    tag: "Trending",
  },
  {
    id: 3,
    title: "Evening Elegance",
    sub: "Statement pieces that turn heads after dark",
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=600&q=80",
    tag: "Editor's Pick",
  },
  {
    id: 4,
    title: "Weekend Casual",
    sub: "Comfort-first styling without compromising on style",
    image:
      "https://images.unsplash.com/photo-1529374255404-3115e210f448?auto=format&fit=crop&w=600&q=80",
    tag: "Bestseller",
  },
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

function BtnGhost({ children, href, style }) {
  const { isDark } = useTheme();

  return (
    <a
      href={href}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "12px 24px",
        borderRadius: 999,
        border: `1px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.15)"}`,
        background: "transparent",
        color: isDark ? "#fff" : "#1a1a1a",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.8rem",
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

// ===== LOOK CARD COMPONENT =====
function LookCard({ look, index }) {
  const { isDark } = useTheme();
  const [hov, setHov] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <Reveal delay={index * 90}>
      <a
        href="#"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: "block",
          textDecoration: "none",
          color: "inherit",
          cursor: "pointer",
        }}
      >
        {/* Image */}
        <div
          style={{
            position: "relative",
            borderRadius: 13,
            overflow: "hidden",
            marginBottom: 14,
            aspectRatio: index === 1 ? "2/3" : "3/4",
            background: isDark ? "#374151" : "#f2f0ed",
          }}
        >
          {!loaded && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isDark
                  ? "linear-gradient(90deg,#374151 25%,#4b5563 50%,#374151 75%)"
                  : "linear-gradient(90deg,#f0eeea 25%,#e8e5e0 50%,#f0eeea 75%)",
                backgroundSize: "200% 100%",
                animation: "hsSkeleton 1.4s ease infinite",
              }}
            />
          )}
          <img
            src={look.image}
            alt={look.title}
            onLoad={() => setLoaded(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: loaded ? 1 : 0,
              transform: hov ? "scale(1.07)" : "scale(1)",
              transition: "transform .55s ease, opacity .4s",
            }}
          />

          {/* Hover overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,.28)",
              opacity: hov ? 1 : 0,
              transition: "opacity .3s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                padding: "9px 20px",
                borderRadius: 999,
                background: "rgba(255,255,255,.92)",
                backdropFilter: "blur(8px)",
                fontSize: ".64rem",
                fontWeight: 600,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                fontFamily: "'DM Sans',sans-serif",
                color: "#1a1a1a",
                transform: hov ? "scale(1)" : "scale(.85)",
                transition: "transform .28s cubic-bezier(.34,1.56,.64,1)",
              }}
            >
              Shop Look
            </span>
          </div>

          {/* Tag pill */}
          <div style={{ position: "absolute", top: 12, left: 12 }}>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: 999,
                background: "rgba(255,255,255,.88)",
                backdropFilter: "blur(6px)",
                fontSize: ".54rem",
                fontWeight: 600,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                fontFamily: "'DM Sans',sans-serif",
                color: "#1a1a1a",
              }}
            >
              {look.tag}
            </span>
          </div>
        </div>

        {/* Caption */}
        <div
          style={{
            transform: hov ? "translateY(-2px)" : "none",
            transition: "transform .28s ease",
          }}
        >
          <h3
            style={{
              fontFamily: "'DM Serif Display',serif",
              fontSize: "clamp(.95rem,1.6vw,1.1rem)",
              fontStyle: "italic",
              color: isDark ? "#fff" : "#1a1a1a",
              marginBottom: 4,
              lineHeight: 1.2,
            }}
          >
            {look.title}
          </h3>
          <p
            style={{
              fontFamily: "'DM Sans',sans-serif",
              fontSize: ".72rem",
              color: isDark ? "#9ca3af" : "#888",
              lineHeight: 1.4,
            }}
          >
            {look.sub}
          </p>
        </div>
      </a>
    </Reveal>
  );
}

// ===== MAIN SECTION =====
export default function LookbookSection() {
  const { isDark } = useTheme();

  return (
    <>
      {/* CSS Animations */}
      <style>{`
        @keyframes hsSkeleton {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section
        id="lookbook-section"
        style={{
          padding: `clamp(52px,7vw,100px) ${PAD}`,
          background: isDark ? "#0f172a" : "#f8f7f5",
          transition: "background 0.3s ease",
        }}
      >
        <Reveal>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: "clamp(28px,4vw,44px)",
            }}
          >
            <SectionHead
              eyebrow="The Lookbook"
              title="Styled to Inspire"
              subtitle="Four looks, four moods — each one a complete story from head to toe."
            />
            <BtnGhost href="#" style={{ marginBottom: "clamp(28px,4vw,44px)" }}>
              Full Lookbook <IconArrow size={13} />
            </BtnGhost>
          </div>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "clamp(10px,1.5vw,18px)",
            alignItems: "start",
          }}
        >
          {LOOKBOOK.map((look, i) => (
            <LookCard key={look.id} look={look} index={i} />
          ))}
        </div>

        <style>{`
          @media(max-width:900px) { 
            #lookbook-section > div:last-child { 
              grid-template-columns: repeat(2,1fr) !important; 
            } 
          }
          @media(max-width:500px) { 
            #lookbook-section > div:last-child { 
              grid-template-columns: repeat(2,1fr) !important; 
            } 
          }
        `}</style>
      </section>
    </>
  );
}
