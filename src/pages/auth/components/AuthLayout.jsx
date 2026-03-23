// src/pages/auth/components/AuthLayout.jsx
import { useTheme } from "../../../context/ThemeContext";
import { Link } from "react-router-dom";

export default function AuthLayout({
  children,
  title,
  subtitle,
  showLogo = true,
  illustration,
  size = "md", // sm, md, lg
}) {
  const { isDark } = useTheme();

  // Size configurations
  const sizes = {
    sm: { maxWidth: 400, padding: 24 },
    md: { maxWidth: 480, padding: 32 },
    lg: { maxWidth: 560, padding: 40 },
  };

  const config = sizes[size] || sizes.md;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: isDark
          ? "radial-gradient(circle at 10% 20%, #1a1a1a, #0a0a0a)"
          : "radial-gradient(circle at 10% 20%, #f8f7f5, #ffffff)",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Background Elements */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(232,93,4,0.1) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(232,93,4,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "float 20s ease-in-out infinite",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "-5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(100,100,255,0.1) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(100,100,255,0.05) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "float 25s ease-in-out infinite reverse",
          zIndex: 0,
        }}
      />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            borderRadius: "50%",
            background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
            animation: `floatParticle ${Math.random() * 20 + 15}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
            zIndex: 0,
          }}
        />
      ))}

      {/* Main Card */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: config.maxWidth,
          width: "100%",
          background: isDark ? "rgba(26,26,26,0.95)" : "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderRadius: 32,
          boxShadow: isDark
            ? "0 25px 50px -12px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)"
            : "0 25px 50px -12px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.05)",
          padding: config.padding,
          animation: "scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
          transformOrigin: "center",
        }}
      >
        {/* Logo Section */}
        {showLogo && (
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              textDecoration: "none",
              marginBottom: 32,
              position: "relative",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                background: "linear-gradient(135deg, #e85d04, #c1440e)",
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 10px 20px -5px rgba(232,93,4,0.4)",
                transition: "transform 0.3s ease",
                animation: "pulse 2s ease-in-out infinite",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.1) rotate(5deg)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1) rotate(0)")
              }
            >
              <span
                style={{
                  fontFamily: "'Fraunces',serif",
                  fontSize: "1.6rem",
                  color: "#fff",
                  fontStyle: "italic",
                  lineHeight: 1,
                }}
              >
                S
              </span>
            </div>
            <div>
              <span
                style={{
                  fontFamily: "'Fraunces',serif",
                  fontSize: "1.4rem",
                  fontWeight: 600,
                  color: isDark ? "#fff" : "#1a1a1a",
                  letterSpacing: "-0.02em",
                  display: "block",
                  lineHeight: 1.2,
                }}
              >
                StyleSphere
              </span>
              <span
                style={{
                  fontSize: "0.6rem",
                  fontWeight: 500,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: isDark ? "#888" : "#999",
                  display: "block",
                  marginTop: 4,
                }}
              >
                AI Fashion Intelligence
              </span>
            </div>
          </Link>
        )}

        {/* Title Section */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1
            style={{
              fontFamily: "'Fraunces',serif",
              fontSize: "clamp(1.8rem, 4vw, 2.2rem)",
              fontStyle: "italic",
              fontWeight: 600,
              color: isDark ? "#fff" : "#1a1a1a",
              marginBottom: 8,
              lineHeight: 1.2,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                fontSize: "0.9rem",
                color: isDark ? "#aaa" : "#666",
                lineHeight: 1.6,
                maxWidth: 320,
                margin: "0 auto",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Illustration (if provided) */}
        {illustration && (
          <div
            style={{
              marginBottom: 32,
              textAlign: "center",
              animation: "slideUp 0.6s ease 0.2s both",
            }}
          >
            {illustration}
          </div>
        )}

        {/* Children Content */}
        <div style={{ animation: "fadeIn 0.8s ease 0.3s both" }}>
          {children}
        </div>

        {/* Decorative Elements */}
        <div
          style={{
            position: "absolute",
            bottom: -10,
            left: "10%",
            width: "80%",
            height: 1,
            background: isDark
              ? "linear-gradient(90deg, transparent, rgba(232,93,4,0.3), transparent)"
              : "linear-gradient(90deg, transparent, rgba(232,93,4,0.5), transparent)",
            filter: "blur(2px)",
          }}
        />
      </div>

      {/* Global Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }

        @keyframes floatParticle {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(50px, -30px) rotate(90deg); }
          50% { transform: translate(100px, 0) rotate(180deg); }
          75% { transform: translate(50px, 30px) rotate(270deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }

        @keyframes scaleIn {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @media (max-width: 640px) {
          div[style*="max-width: 480px"] {
            max-width: 100% !important;
            margin: 0 16px;
          }
        }

        @media (max-width: 480px) {
          div[style*="padding: 32px"] {
            padding: 24px !important;
          }
        }
      `}</style>
    </div>
  );
}
