// src/pages/home/sections/NewsletterSection.jsx
import { useState, useEffect, useRef, useCallback, memo } from "react";
import { useTheme } from "../../../context/ThemeContext";

// ===== SAMPLE IMAGE DATA (Replace with your actual data) =====
const IMAGES = {
  newsletter:
    "https://images.unsplash.com/photo-1556906893-2d8fe7b1f5f4?auto=format&fit=crop&w=1200&q=80",
};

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

// ===== MAIN COMPONENT =====
export default function NewsletterSection() {
  const { isDark } = useTheme();
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef(null);

  const handleSubmit = useCallback(() => {
    if (!email.includes("@") || !email.includes(".")) {
      setErr(true);
      return;
    }
    setErr(false);
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setOk(true);
      setEmail("");
    }, 1500);
  }, [email]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit],
  );

  return (
    <>
      {/* CSS Animations */}
      <style>{`
        @keyframes newsletterFadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes checkmarkDraw {
          0% { stroke-dashoffset: 100; }
          100% { stroke-dashoffset: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section
        id="newsletter-section"
        style={{
          position: "relative",
          overflow: "hidden",
          background: isDark ? "#0f0f0f" : "#1a1a1a",
          transition: "background 0.3s ease",
        }}
      >
        <div
          id="news-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            minHeight: 520,
          }}
        >
          {/* ── Image ── */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              background: isDark ? "#1f2937" : "#374151",
            }}
          >
            <img
              src={IMAGES.newsletter}
              alt="Newsletter subscription"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "brightness(.65)",
                transition: "transform 0.5s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.03)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to right,transparent 40%,#0f0f0f 95%)",
              }}
            />
          </div>

          {/* ── Content ── */}
          <Reveal>
            <div
              style={{
                padding: "clamp(40px,6vw,80px) clamp(24px,4vw,64px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                height: "100%",
              }}
            >
              <p
                style={{
                  fontSize: ".56rem",
                  fontWeight: 600,
                  letterSpacing: ".4em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,.4)",
                  marginBottom: 12,
                  fontFamily: "'DM Sans',sans-serif",
                }}
              >
                Stay in the Know
              </p>

              <h2
                style={{
                  fontFamily: "'DM Serif Display',serif",
                  fontSize: "clamp(1.8rem,3.5vw,2.9rem)",
                  fontStyle: "italic",
                  color: "#fff",
                  lineHeight: 1.08,
                  marginBottom: 14,
                }}
              >
                The Weekly Edit
                <br />
                Delivered to You
              </h2>

              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".88rem",
                  color: "rgba(255,255,255,.55)",
                  lineHeight: 1.68,
                  marginBottom: 32,
                  maxWidth: 390,
                }}
              >
                Trend reports, exclusive drops, AI style tips, and first access
                to sales. Join 120K+ subscribers who never miss a moment.
              </p>

              {!ok ? (
                <>
                  <div style={{ display: "flex", maxWidth: 440, gap: 0 }}>
                    <input
                      ref={inputRef}
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErr(false);
                      }}
                      onKeyDown={handleKeyDown}
                      placeholder="Your email address"
                      disabled={isSubmitting}
                      style={{
                        flex: 1,
                        height: 50,
                        padding: "0 18px",
                        border: `1px solid ${err ? "#e74c3c" : "transparent"}`,
                        borderRight: "none",
                        borderRadius: "999px 0 0 999px",
                        background: "rgba(255,255,255,.1)",
                        backdropFilter: "blur(8px)",
                        color: "#fff",
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: ".82rem",
                        outline: "none",
                        transition: "border-color .2s, background .2s",
                        cursor: isSubmitting ? "not-allowed" : "text",
                        opacity: isSubmitting ? 0.6 : 1,
                      }}
                      aria-label="Email address for newsletter subscription"
                      aria-invalid={err ? "true" : "false"}
                    />
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      style={{
                        height: 50,
                        padding: "0 26px",
                        borderRadius: "0 999px 999px 0",
                        border: "none",
                        background: isSubmitting ? "#ccc" : "#fff",
                        color: "#1a1a1a",
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: ".72rem",
                        fontWeight: 600,
                        letterSpacing: ".1em",
                        textTransform: "uppercase",
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                        flexShrink: 0,
                        transition: "all .2s",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting) {
                          e.currentTarget.style.background = "#f0eeea";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSubmitting) {
                          e.currentTarget.style.background = "#fff";
                        }
                      }}
                      aria-label="Subscribe to newsletter"
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="animate-spin"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                              strokeOpacity="0.25"
                            />
                            <path
                              d="M12 2a10 10 0 0 1 10 10"
                              strokeOpacity="0.75"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        "Subscribe"
                      )}
                    </button>
                  </div>
                  {err && (
                    <p
                      style={{
                        fontSize: ".7rem",
                        color: "#e74c3c",
                        marginTop: 8,
                        fontFamily: "'DM Sans',sans-serif",
                        animation: "newsletterFadeIn 0.3s ease",
                      }}
                      role="alert"
                    >
                      Please enter a valid email address.
                    </p>
                  )}
                </>
              ) : (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "18px 22px",
                    background: "rgba(45,106,79,.25)",
                    border: "1px solid rgba(45,106,79,.5)",
                    borderRadius: 14,
                    maxWidth: 400,
                    animation: "newsletterFadeIn 0.4s ease",
                  }}
                  role="status"
                  aria-live="polite"
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: "#2d6a4f",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                      style={{
                        strokeDasharray: 100,
                        strokeDashoffset: 0,
                        animation: "checkmarkDraw 0.4s ease forwards",
                      }}
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: ".82rem",
                        fontWeight: 600,
                        color: "#fff",
                      }}
                    >
                      You're in! Welcome to the edit.
                    </p>
                    <p
                      style={{
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: ".7rem",
                        color: "rgba(255,255,255,.5)",
                        marginTop: 3,
                      }}
                    >
                      Check your inbox for a welcome gift.
                    </p>
                  </div>
                </div>
              )}

              <p
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".64rem",
                  color: "rgba(255,255,255,.25)",
                  marginTop: 16,
                }}
              >
                No spam, ever. Unsubscribe anytime. Read our{" "}
                <a
                  href="/privacy"
                  style={{
                    color: "rgba(255,255,255,.4)",
                    textDecoration: "underline",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,.6)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,.4)")
                  }
                >
                  Privacy Policy
                </a>
                .
              </p>

              {/* Perks */}
              <div
                style={{
                  display: "flex",
                  gap: "clamp(14px,2.5vw,28px)",
                  flexWrap: "wrap",
                  marginTop: 32,
                  paddingTop: 24,
                  borderTop: "1px solid rgba(255,255,255,.1)",
                }}
              >
                {[
                  "Weekly Trends",
                  "Exclusive Drops",
                  "Style Tips",
                  "Early Sale Access",
                ].map((p) => (
                  <div
                    key={p}
                    style={{ display: "flex", alignItems: "center", gap: 7 }}
                  >
                    <div
                      style={{
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: "rgba(255,255,255,.4)",
                      }}
                    />
                    <span
                      style={{
                        fontSize: ".66rem",
                        color: "rgba(255,255,255,.45)",
                        fontFamily: "'DM Sans',sans-serif",
                      }}
                    >
                      {p}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <style>{`
          @media(max-width:720px){
            #news-grid { grid-template-columns:1fr !important; }
            #news-grid > div:first-child { display:none !important; }
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          .animate-spin {
            animation: spin 1s linear infinite;
          }
        `}</style>
      </section>
    </>
  );
}
