// src/pages/home/sections/InstagramSection.jsx
import { useState, useEffect, useRef, useCallback, memo } from "react";
import { useTheme } from "../../../context/ThemeContext";

// ===== SAMPLE INSTAGRAM DATA (Replace with your actual data) =====
const INSTAGRAM_POSTS = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80",
    handle: "@fashionista_jane",
    likes: "2.4K",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=400&q=80",
    handle: "@style_maven",
    likes: "1.8K",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    handle: "@urban_chic",
    likes: "3.1K",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80",
    handle: "@minimal_wardrobe",
    likes: "956",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80",
    handle: "@denim_lover",
    likes: "1.2K",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80",
    handle: "@sneaker_head",
    likes: "4.7K",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=400&q=80",
    handle: "@evening_elegance",
    likes: "2.9K",
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1529374255404-3115e210f448?auto=format&fit=crop&w=400&q=80",
    handle: "@vintage_vibes",
    likes: "1.5K",
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80",
    handle: "@eco_fashion",
    likes: "2.1K",
  },
  {
    id: 10,
    image:
      "https://images.unsplash.com/photo-1591696205602-2f950c417e9b?auto=format&fit=crop&w=400&q=80",
    handle: "@sustainable_style",
    likes: "1.7K",
  },
  {
    id: 11,
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80",
    handle: "@luxury_edit",
    likes: "3.8K",
  },
  {
    id: 12,
    image:
      "https://images.unsplash.com/photo-1551163943-3f6a29e39bb7?auto=format&fit=crop&w=400&q=80",
    handle: "@retro_finds",
    likes: "1.1K",
  },
];

const PAD = "clamp(20px, 5vw, 60px)";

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
            margin: center ? "0 auto" : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ===== INSTAGRAM POST CARD =====
function IGPost({ post, index }) {
  const { isDark } = useTheme();
  const [hov, setHov] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <Reveal delay={index * 50}>
      <a
        href={`https://instagram.com/p/${post.id}`}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: "block",
          position: "relative",
          borderRadius: 10,
          overflow: "hidden",
          cursor: "pointer",
          aspectRatio: "1/1",
          background: isDark ? "#374151" : "#f2f0ed",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        aria-label={`View ${post.handle}'s post with ${post.likes} likes on Instagram`}
      >
        {/* Skeleton Loader */}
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
          src={post.image}
          alt={`${post.handle}'s Instagram post`}
          onLoad={() => setLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: loaded ? 1 : 0,
            transform: hov ? "scale(1.08)" : "scale(1)",
            transition: "transform .5s ease, opacity .4s",
          }}
          loading="lazy"
        />

        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,.38)",
            opacity: hov ? 1 : 0,
            transition: "opacity .3s",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {/* Instagram Icon */}
          <svg
            width="22"
            height="22"
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>

          {/* Likes */}
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <svg
              width="13"
              height="13"
              fill="#fff"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span
              style={{
                fontSize: ".65rem",
                color: "#fff",
                fontFamily: "'DM Sans',sans-serif",
                fontWeight: 500,
              }}
            >
              {post.likes}
            </span>
          </div>
        </div>

        {/* Handle pill on hover */}
        <div
          style={{
            position: "absolute",
            bottom: 9,
            left: 9,
            right: 9,
            opacity: hov ? 1 : 0,
            transform: hov ? "translateY(0)" : "translateY(6px)",
            transition: "all .25s ease",
          }}
        >
          <span
            style={{
              display: "block",
              textAlign: "center",
              padding: "5px 10px",
              borderRadius: 999,
              background: "rgba(255,255,255,.88)",
              backdropFilter: "blur(6px)",
              fontSize: ".6rem",
              fontWeight: 600,
              fontFamily: "'DM Sans',sans-serif",
              color: "#1a1a1a",
              letterSpacing: ".06em",
            }}
          >
            {post.handle}
          </span>
        </div>
      </a>
    </Reveal>
  );
}

// ===== MAIN SECTION =====
export default function InstagramSection() {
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
        id="instagram-section"
        style={{
          padding: `clamp(52px,7vw,100px) ${PAD}`,
          background: isDark ? "#0f172a" : "#fff",
          transition: "background 0.3s ease",
        }}
      >
        <Reveal>
          <SectionHead
            eyebrow="Community"
            title="Styled by You"
            subtitle="Tag @StyleSphere to be featured in our community gallery."
            center
          />
        </Reveal>

        <div
          id="ig-wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6,1fr)",
            gap: "clamp(6px,1vw,10px)",
          }}
        >
          {INSTAGRAM_POSTS.map((post, i) => (
            <IGPost key={post.id} post={post} index={i} />
          ))}
        </div>

        <Reveal delay={100}>
          <div style={{ textAlign: "center", marginTop: 26 }}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "'DM Sans',sans-serif",
                fontSize: ".73rem",
                fontWeight: 500,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: isDark ? "#94a3b8" : "#888",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isDark ? "#94a3b8" : "#888";
              }}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              Follow @StyleSphere
            </a>
          </div>
        </Reveal>

        <style>{`
          @media(max-width:900px) { 
            #ig-wrap { 
              grid-template-columns: repeat(3,1fr) !important; 
            } 
          }
          @media(max-width:480px) { 
            #ig-wrap { 
              grid-template-columns: repeat(2,1fr) !important; 
            } 
          }
        `}</style>
      </section>
    </>
  );
}
