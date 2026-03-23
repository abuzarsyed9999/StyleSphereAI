// // src/pages/home/sections/HeroSection.jsx
// import { useState, useEffect, useCallback } from "react";
// import { useTheme } from "../../../context/ThemeContext";
// import { HERO_SLIDES } from "../data/homeData";
// import Button from "../../../components/common/Button";

// export default function HeroSection() {
//   const { isDark } = useTheme();
//   const [slide, setSlide] = useState(0);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const total = HERO_SLIDES.length;

//   // Auto-play with smooth transitions
//   useEffect(() => {
//     const timer = setInterval(() => {
//       if (!isAnimating) {
//         setIsAnimating(true);
//         setSlide((s) => (s + 1) % total);
//         setTimeout(() => setIsAnimating(false), 1200);
//       }
//     }, 6000);
//     return () => clearInterval(timer);
//   }, [total, isAnimating]);

//   // Parallax effect on mouse move
//   const handleMouseMove = useCallback((e) => {
//     const { clientX, clientY } = e;
//     const { innerWidth, innerHeight } = window;
//     const x = (clientX / innerWidth - 0.5) * 20;
//     const y = (clientY / innerHeight - 0.5) * 20;
//     setMousePosition({ x, y });
//   }, []);

//   const cur = HERO_SLIDES[slide];

//   // Animated background particles
//   const Particles = () => (
//     <div
//       style={{
//         position: "absolute",
//         inset: 0,
//         zIndex: 2,
//         pointerEvents: "none",
//         overflow: "hidden",
//       }}
//     >
//       {[...Array(30)].map((_, i) => (
//         <div
//           key={i}
//           style={{
//             position: "absolute",
//             top: `${Math.random() * 100}%`,
//             left: `${Math.random() * 100}%`,
//             width: `${Math.random() * 6 + 2}px`,
//             height: `${Math.random() * 6 + 2}px`,
//             borderRadius: "50%",
//             background: `rgba(255,255,255,${Math.random() * 0.3})`,
//             filter: "blur(1px)",
//             animation: `floatParticle ${Math.random() * 20 + 10}s linear infinite`,
//             animationDelay: `${Math.random() * 5}s`,
//           }}
//         />
//       ))}
//     </div>
//   );

//   return (
//     <section
//       onMouseMove={handleMouseMove}
//       style={{
//         position: "relative",
//         height: "100svh",
//         minHeight: 700,
//         overflow: "hidden",
//         background: isDark ? "#030303" : "#0a0a0a",
//         userSelect: "none",
//       }}
//     >
//       {/* Enhanced Animations */}
//       <style>{`
//         @keyframes revealText {
//           from {
//             opacity: 0;
//             clip-path: inset(0 100% 0 0);
//           }
//           to {
//             opacity: 1;
//             clip-path: inset(0 0 0 0);
//           }
//         }

//         @keyframes floatParticle {
//           0% {
//             transform: translate(0, 0) rotate(0deg);
//           }
//           25% {
//             transform: translate(100px, -50px) rotate(90deg);
//           }
//           50% {
//             transform: translate(200px, 0) rotate(180deg);
//           }
//           75% {
//             transform: translate(100px, 50px) rotate(270deg);
//           }
//           100% {
//             transform: translate(0, 0) rotate(360deg);
//           }
//         }

//         @keyframes glowPulse {
//           0%, 100% {
//             opacity: 0.5;
//             transform: scale(1);
//           }
//           50% {
//             opacity: 0.8;
//             transform: scale(1.1);
//           }
//         }

//         @keyframes slideUpReveal {
//           from {
//             opacity: 0;
//             transform: translateY(40px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes rotateIn {
//           from {
//             opacity: 0;
//             transform: rotate(-10deg) scale(0.9);
//           }
//           to {
//             opacity: 1;
//             transform: rotate(0) scale(1);
//           }
//         }

//         @keyframes shimmer {
//           0% {
//             background-position: -200% center;
//           }
//           100% {
//             background-position: 200% center;
//           }
//         }

//         @keyframes morphBlob {
//           0%, 100% {
//             border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
//           }
//           25% {
//             border-radius: 40% 60% 70% 30% / 40% 60% 30% 70%;
//           }
//           50% {
//             border-radius: 30% 70% 40% 60% / 70% 40% 60% 30%;
//           }
//           75% {
//             border-radius: 70% 30% 60% 40% / 30% 70% 40% 60%;
//           }
//         }

//         .gradient-blob {
//           position: absolute;
//           width: 60vmax;
//           height: 60vmax;
//           background: radial-gradient(circle at center,
//             rgba(255,255,255,0.1) 0%,
//             transparent 70%);
//           border-radius: 50%;
//           filter: blur(60px);
//           animation: morphBlob 20s ease-in-out infinite;
//           pointer-events: none;
//         }
//       `}</style>

//       {/* Dynamic Background Blobs */}
//       <div
//         className="gradient-blob"
//         style={{
//           top: "20%",
//           left: "10%",
//           background: `radial-gradient(circle at center,
//             ${isDark ? "rgba(100,100,255,0.15)" : "rgba(255,200,100,0.15)"} 0%,
//             transparent 70%)`,
//           animation: "morphBlob 25s ease-in-out infinite",
//         }}
//       />
//       <div
//         className="gradient-blob"
//         style={{
//           bottom: "10%",
//           right: "5%",
//           width: "50vmax",
//           height: "50vmax",
//           background: `radial-gradient(circle at center,
//             ${isDark ? "rgba(255,100,100,0.15)" : "rgba(100,200,255,0.15)"} 0%,
//             transparent 70%)`,
//           animation: "morphBlob 18s ease-in-out infinite reverse",
//         }}
//       />

//       {/* Background Images with Parallax */}
//       {HERO_SLIDES.map((s, i) => (
//         <div
//           key={i}
//           style={{
//             position: "absolute",
//             inset: 0,
//             zIndex: 1,
//             opacity: slide === i ? 1 : 0,
//             transition: "opacity 1.8s cubic-bezier(0.4, 0, 0.2, 1)",
//           }}
//         >
//           <img
//             src={s.image}
//             alt=""
//             style={{
//               width: "100%",
//               height: "100%",
//               objectFit: "cover",
//               objectPosition: "center",
//               transform:
//                 slide === i
//                   ? `scale(1.1) translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
//                   : "scale(1.2)",
//               filter: `brightness(${isDark ? "0.3" : "0.45"}) saturate(1.2)`,
//               transition: "transform 12s ease-out, opacity 1.8s ease",
//             }}
//           />

//           {/* Cinematic Overlay */}
//           <div
//             style={{
//               position: "absolute",
//               inset: 0,
//               background: `linear-gradient(135deg,
//                 ${
//                   isDark
//                     ? "rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, transparent 100%"
//                     : "rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, transparent 100%"
//                 })`,
//             }}
//           />
//         </div>
//       ))}

//       {/* Particles Effect */}
//       <Particles />

//       {/* Main Content */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           zIndex: 5,
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "center",
//           alignItems: "center",
//           textAlign: "center",
//           padding: `clamp(32px, 6vw, 96px)`,
//         }}
//       >
//         <div style={{ maxWidth: 1000, position: "relative" }}>
//           {/* Animated Eyebrow */}
//           <div
//             key={`eyebrow-${slide}`}
//             style={{
//               marginBottom: 24,
//               opacity: 0,
//               animation:
//                 "slideUpReveal 0.8s cubic-bezier(0.2, 0.9, 0.3, 1) 0.1s forwards",
//             }}
//           >
//             <span
//               style={{
//                 fontSize: "clamp(0.7rem, 1vw, 0.9rem)",
//                 fontWeight: 600,
//                 letterSpacing: "0.4em",
//                 textTransform: "uppercase",
//                 color: "rgba(255,255,255,0.8)",
//                 fontFamily: "'DM Sans', sans-serif",
//                 background:
//                   "linear-gradient(135deg, #fff, rgba(255,255,255,0.6))",
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//                 backgroundClip: "text",
//                 display: "inline-block",
//                 padding: "0 20px",
//                 position: "relative",
//               }}
//             >
//               <span
//                 style={{
//                   position: "absolute",
//                   top: "50%",
//                   left: 0,
//                   width: "30px",
//                   height: "1px",
//                   background: "linear-gradient(90deg, transparent, #fff)",
//                   transform: "translateY(-50%)",
//                 }}
//               />
//               <span
//                 style={{
//                   position: "absolute",
//                   top: "50%",
//                   right: 0,
//                   width: "30px",
//                   height: "1px",
//                   background: "linear-gradient(90deg, #fff, transparent)",
//                   transform: "translateY(-50%)",
//                 }}
//               />
//               {cur.eyebrow}
//             </span>
//           </div>

//           {/* Headline with Character Animation */}
//           <h1
//             key={`headline-${slide}`}
//             style={{
//               fontFamily: "'DM Serif Display', serif",
//               fontSize: "clamp(3rem, 12vw, 8rem)",
//               fontStyle: "italic",
//               fontWeight: 600,
//               color: "#fff",
//               lineHeight: 0.9,
//               letterSpacing: "-0.02em",
//               marginBottom: "clamp(24px, 3vw, 40px)",
//               textShadow: "0 4px 30px rgba(0,0,0,0.3)",
//             }}
//           >
//             {cur.headline.map((line, lineIndex) => (
//               <span
//                 key={lineIndex}
//                 style={{ display: "block", overflow: "hidden" }}
//               >
//                 {line.split("").map((char, charIndex) => (
//                   <span
//                     key={charIndex}
//                     style={{
//                       display: "inline-block",
//                       opacity: 0,
//                       animation: `rotateIn 0.6s cubic-bezier(0.2, 0.9, 0.3, 1) ${0.2 + lineIndex * 0.1 + charIndex * 0.03}s forwards`,
//                       transformOrigin: "left center",
//                     }}
//                   >
//                     {char === " " ? "\u00A0" : char}
//                   </span>
//                 ))}
//               </span>
//             ))}
//           </h1>

//           {/* Description with Glow Effect */}
//           <p
//             key={`desc-${slide}`}
//             style={{
//               fontSize: "clamp(1rem, 1.6vw, 1.3rem)",
//               fontWeight: 300,
//               color: "rgba(255,255,255,0.9)",
//               lineHeight: 1.7,
//               maxWidth: 600,
//               margin: "0 auto clamp(30px, 4vw, 50px)",
//               fontFamily: "'DM Sans', sans-serif",
//               textShadow: "0 2px 10px rgba(0,0,0,0.3)",
//               opacity: 0,
//               animation: "slideUpReveal 0.8s ease 0.6s forwards",
//             }}
//           >
//             {cur.sub}
//           </p>

//           {/* CTA Buttons with Enhanced Effects */}
//           <div
//             style={{
//               display: "flex",
//               gap: 20,
//               justifyContent: "center",
//               flexWrap: "wrap",
//               opacity: 0,
//               animation: "slideUpReveal 0.8s ease 0.8s forwards",
//             }}
//           >
//             <Button
//               variant="primary"
//               size="lg"
//               href={cur.cta1.href}
//               style={{
//                 background: "linear-gradient(135deg, #fff 0%, #f0f0f0 100%)",
//                 color: "#1a1a1a",
//                 border: "none",
//                 boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
//                 transform: "translateY(0)",
//                 transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
//                 position: "relative",
//                 overflow: "hidden",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform =
//                   "translateY(-5px) scale(1.05)";
//                 e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.4)";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = "translateY(0) scale(1)";
//                 e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
//               }}
//             >
//               <span
//                 style={{
//                   position: "absolute",
//                   top: "50%",
//                   left: "50%",
//                   width: "150%",
//                   height: "150%",
//                   background:
//                     "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)",
//                   transform: "translate(-50%, -50%) scale(0)",
//                   transition: "transform 0.5s ease",
//                   pointerEvents: "none",
//                 }}
//                 onMouseEnter={(e) =>
//                   (e.currentTarget.style.transform =
//                     "translate(-50%, -50%) scale(1)")
//                 }
//                 onMouseLeave={(e) =>
//                   (e.currentTarget.style.transform =
//                     "translate(-50%, -50%) scale(0)")
//                 }
//               />
//               {cur.cta1.label}
//             </Button>

//             <Button
//               variant="outline"
//               size="lg"
//               href={cur.cta2.href}
//               style={{
//                 border: "2px solid rgba(255,255,255,0.5)",
//                 color: "#fff",
//                 background: "transparent",
//                 backdropFilter: "blur(10px)",
//                 boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
//                 transform: "translateY(0)",
//                 transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
//                 position: "relative",
//                 overflow: "hidden",
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform =
//                   "translateY(-5px) scale(1.05)";
//                 e.currentTarget.style.background = "rgba(255,255,255,0.15)";
//                 e.currentTarget.style.borderColor = "rgba(255,255,255,0.9)";
//                 e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)";
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = "translateY(0) scale(1)";
//                 e.currentTarget.style.background = "transparent";
//                 e.currentTarget.style.borderColor = "rgba(255,255,255,0.5)";
//                 e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
//               }}
//             >
//               {cur.cta2.label}
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Slide Indicators - Minimal */}
//       <div
//         style={{
//           position: "absolute",
//           bottom: "clamp(30px, 5vw, 50px)",
//           left: "50%",
//           transform: "translateX(-50%)",
//           zIndex: 6,
//           display: "flex",
//           gap: 12,
//         }}
//       >
//         {HERO_SLIDES.map((_, i) => (
//           <button
//             key={i}
//             onClick={() => setSlide(i)}
//             style={{
//               width: slide === i ? 40 : 12,
//               height: 3,
//               border: "none",
//               borderRadius: 3,
//               background:
//                 slide === i
//                   ? "linear-gradient(90deg, #fff, rgba(255,255,255,0.5))"
//                   : "rgba(255,255,255,0.2)",
//               cursor: "pointer",
//               transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
//               padding: 0,
//               position: "relative",
//               overflow: "hidden",
//             }}
//           >
//             {slide === i && (
//               <div
//                 style={{
//                   position: "absolute",
//                   top: 0,
//                   left: 0,
//                   height: "100%",
//                   width: "100%",
//                   background:
//                     "linear-gradient(90deg, #fff, rgba(255,255,255,0.5))",
//                   animation: "shimmer 2s linear infinite",
//                   backgroundSize: "200% 100%",
//                 }}
//               />
//             )}
//           </button>
//         ))}
//       </div>

//       {/* Slide Counter - Minimal */}
//       <div
//         style={{
//           position: "absolute",
//           bottom: "clamp(30px, 5vw, 50px)",
//           right: "clamp(20px, 5vw, 80px)",
//           zIndex: 6,
//           display: "flex",
//           alignItems: "baseline",
//           gap: 4,
//           background: "rgba(0,0,0,0.2)",
//           backdropFilter: "blur(10px)",
//           padding: "8px 16px",
//           borderRadius: 30,
//           border: "1px solid rgba(255,255,255,0.1)",
//         }}
//       >
//         <span
//           style={{
//             fontFamily: "'DM Serif Display', serif",
//             fontSize: "1.2rem",
//             fontStyle: "italic",
//             color: "#fff",
//           }}
//         >
//           {String(slide + 1).padStart(2, "0")}
//         </span>
//         <span
//           style={{
//             fontSize: "0.7rem",
//             color: "rgba(255,255,255,0.5)",
//             fontFamily: "'DM Sans', sans-serif",
//           }}
//         >
//           / {String(total).padStart(2, "0")}
//         </span>
//       </div>
//     </section>
//   );
// }

// src/components/home/HeroSection.jsx
import { useState, useEffect, useCallback, useRef } from "react";
import { useTheme } from "../../../context/ThemeContext";

const HERO_SLIDES = [
  {
    id: 1,
    badge: "SS25 COLLECTION",
    headline: ["Dress Bold,", "Dress Smart"],
    sub: "AI-curated outfits tailored to your style, body type & occasion — try before you buy.",
    cta: "Shop Collection",
    cta2: "Try AI Stylist",
    bg: "linear-gradient(135deg,#0f0c29 0%,#302b63 55%,#24243e 100%)",
    accent: "#f97316",
    tag: "🤖 AI-Powered",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=560&h=680&fit=crop&crop=faces",
    stat1: { val: "2M+", label: "Happy Shoppers" },
    stat2: { val: "50K+", label: "Styles" },
  },
  {
    id: 2,
    badge: "FLASH SALE — 48 HRS",
    headline: ["Up to 70%", "Off Sitewide"],
    sub: "Biggest fashion sale of the year. Premium brands, unbeatable prices. Hurry before it ends.",
    cta: "Shop the Sale",
    cta2: "All Deals",
    bg: "linear-gradient(135deg,#1a0500 0%,#92400e 55%,#1a0500 100%)",
    accent: "#fbbf24",
    tag: "⚡ Ends Soon",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=560&h=680&fit=crop&crop=faces",
    stat1: { val: "70%", label: "Max Off" },
    stat2: { val: "48h", label: "Remaining" },
  },
  {
    id: 3,
    badge: "VIRTUAL TRY-ON LIVE",
    headline: ["See It On", "You First"],
    sub: "Upload your photo and try on thousands of outfits virtually. Shop with zero guesswork.",
    cta: "Try It Now",
    cta2: "New Arrivals",
    bg: "linear-gradient(135deg,#022c22 0%,#065f46 55%,#022c22 100%)",
    accent: "#34d399",
    tag: "✨ Free Feature",
    img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=560&h=680&fit=crop&crop=faces",
    stat1: { val: "500+", label: "New Weekly" },
    stat2: { val: "4.9★", label: "Avg Rating" },
  },
];

export default function HeroSection() {
  const { isDark } = useTheme();
  const [slide, setSlide] = useState(0);
  const [sliding, setSliding] = useState(false);
  const [startX, setStartX] = useState(0);
  const timerRef = useRef(null);

  const totalSlides = HERO_SLIDES.length;

  const gotoSlide = useCallback(
    (next) => {
      if (sliding) return;
      setSliding(true);
      setTimeout(() => {
        setSlide(next);
        setSliding(false);
      }, 300);
    },
    [sliding],
  );

  const nextSlide = useCallback(() => {
    gotoSlide((slide + 1) % totalSlides);
  }, [slide, totalSlides, gotoSlide]);

  const prevSlide = useCallback(() => {
    gotoSlide((slide - 1 + totalSlides) % totalSlides);
  }, [slide, totalSlides, gotoSlide]);

  // Auto-play
  useEffect(() => {
    timerRef.current = setInterval(nextSlide, 5500);
    return () => clearInterval(timerRef.current);
  }, [nextSlide]);

  // Touch/swipe handlers
  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX);
    clearInterval(timerRef.current);
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    // Restart auto-play
    timerRef.current = setInterval(nextSlide, 5500);
  };

  const S = HERO_SLIDES[slide];

  return (
    <>
      <style>{`
        @keyframes heroIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes imgFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes gradMove {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .h1 { animation: heroIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.0s both; }
        .h2 { animation: heroIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s both; }
        .h3 { animation: heroIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.2s both; }
        .h4 { animation: heroIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.3s both; }
        .h5 { animation: heroIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.4s both; }
        .float { animation: imgFloat 4s ease-in-out infinite; }
        .pulse-dot { animation: pulse 2s infinite; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-img { display: none !important; }
        }
      `}</style>

      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: S.bg,
          minHeight: "clamp(380px, 60vw, 520px)",
          transition: "background 0.7s ease",
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Noise overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E\")",
            opacity: 0.6,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1360,
            margin: "0 auto",
            padding: "0 clamp(16px, 3vw, 32px)",
          }}
        >
          <div
            className="hero-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 400px",
              gap: 0,
              alignItems: "center",
              minHeight: "clamp(380px, 60vw, 520px)",
              paddingTop: 36,
              paddingBottom: 36,
            }}
          >
            {/* Text Content */}
            <div style={{ zIndex: 2, paddingRight: 20 }}>
              {/* Badge */}
              <div
                key={`b${slide}`}
                className="h1"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "4px 11px",
                  borderRadius: 30,
                  border: `1px solid ${S.accent}40`,
                  background: `${S.accent}14`,
                  marginBottom: 18,
                }}
              >
                <span
                  className="pulse-dot"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: S.accent,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.58rem",
                    fontWeight: 800,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: S.accent,
                  }}
                >
                  {S.badge}
                </span>
              </div>

              {/* Headline */}
              <h1
                key={`h${slide}`}
                className="h2"
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "clamp(2rem, 5.5vw, 3.6rem)",
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1.06,
                  marginBottom: 16,
                  whiteSpace: "pre-line",
                  opacity: sliding ? 0 : 1,
                  transition: "opacity 0.3s",
                }}
              >
                {S.headline.map((line, i) => (
                  <span key={i} style={{ display: "block" }}>
                    {line}
                  </span>
                ))}
              </h1>

              {/* Description */}
              <p
                key={`p${slide}`}
                className="h3"
                style={{
                  fontSize: "clamp(0.78rem, 1.5vw, 0.9rem)",
                  color: "rgba(255,255,255,0.68)",
                  lineHeight: 1.7,
                  maxWidth: 440,
                  marginBottom: 28,
                }}
              >
                {S.sub}
              </p>

              {/* CTA Buttons */}
              <div
                key={`c${slide}`}
                className="h4"
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  marginBottom: 32,
                }}
              >
                <a
                  href="#"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 26px",
                    background: S.accent,
                    color: "#fff",
                    borderRadius: 9,
                    fontSize: "0.78rem",
                    fontWeight: 800,
                    letterSpacing: "0.02em",
                    fontFamily: "inherit",
                    boxShadow: `0 6px 20px ${S.accent}55`,
                    transition: "all 0.25s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = `0 10px 28px ${S.accent}66`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = `0 6px 20px ${S.accent}55`;
                  }}
                >
                  {S.cta}{" "}
                  <svg
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
                <a
                  href="#"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 22px",
                    background: "rgba(255,255,255,0.1)",
                    color: "#fff",
                    borderRadius: 9,
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    border: "1px solid rgba(255,255,255,0.2)",
                    fontFamily: "inherit",
                    backdropFilter: "blur(8px)",
                    transition: "background 0.2s",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background =
                      "rgba(255,255,255,0.18)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
                  }
                >
                  {S.cta2}
                </a>
              </div>

              {/* Stats */}
              <div
                key={`s${slide}`}
                className="h5"
                style={{
                  display: "flex",
                  gap: 24,
                  flexWrap: "wrap",
                }}
              >
                {[
                  S.stat1,
                  S.stat2,
                  { val: S.tag, label: "StyleSphere Platform" },
                ].map((st) => (
                  <div
                    key={st.label}
                    style={{
                      borderLeft: `2px solid ${S.accent}55`,
                      paddingLeft: 12,
                    }}
                  >
                    <div
                      style={{
                        fontSize: "1.15rem",
                        fontWeight: 800,
                        color: "#fff",
                        fontFamily: "'Fraunces',serif",
                        lineHeight: 1,
                      }}
                    >
                      {st.val}
                    </div>
                    <div
                      style={{
                        fontSize: "0.6rem",
                        color: "rgba(255,255,255,0.5)",
                        marginTop: 3,
                        letterSpacing: "0.03em",
                      }}
                    >
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div
              className="hero-img"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100%",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 300,
                  height: 380,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 22,
                    overflow: "hidden",
                    background: `${S.accent}18`,
                    boxShadow: `0 24px 64px ${S.accent}33, 0 0 0 1px ${S.accent}22`,
                  }}
                >
                  <img
                    key={slide}
                    src={S.img}
                    alt=""
                    className="float"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: sliding ? 0 : 1,
                      transition: "opacity 0.35s",
                    }}
                  />
                </div>

                {/* Floating AI Match Badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 18,
                    left: -22,
                    background: isDark
                      ? "rgba(10,10,10,0.95)"
                      : "rgba(255,255,255,0.95)",
                    borderRadius: 11,
                    padding: "9px 13px",
                    backdropFilter: "blur(12px)",
                    border: `1px solid ${isDark ? "#2d2d2d" : "#e8e6e2"}`,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                    minWidth: 130,
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.54rem",
                      color: isDark ? "#a0a0a0" : "#555",
                      marginBottom: 2,
                    }}
                  >
                    AI Match Score
                  </div>
                  <div
                    style={{
                      fontSize: "1.05rem",
                      fontWeight: 800,
                      color: S.accent,
                      fontFamily: "'Fraunces',serif",
                    }}
                  >
                    98.4%
                  </div>
                  <div style={{ display: "flex", gap: 2, marginTop: 3 }}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        style={{
                          width: 12,
                          height: 3,
                          borderRadius: 2,
                          background: i <= 4 ? S.accent : `${S.accent}28`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 7,
            zIndex: 10,
          }}
        >
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                clearInterval(timerRef.current);
                gotoSlide(i);
                timerRef.current = setInterval(nextSlide, 5500);
              }}
              style={{
                width: i === slide ? 26 : 7,
                height: 7,
                borderRadius: 4,
                background: i === slide ? S.accent : "rgba(255,255,255,0.3)",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.35s ease",
              }}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        {[
          { dir: -1, side: "left", pts: "15 18 9 12 15 6" },
          { dir: 1, side: "right", pts: "9 18 15 12 9 6" },
        ].map(({ dir, side, pts }) => (
          <button
            key={side}
            onClick={() => {
              clearInterval(timerRef.current);
              if (dir === -1) prevSlide();
              else nextSlide();
              timerRef.current = setInterval(nextSlide, 5500);
            }}
            style={{
              position: "absolute",
              [side]: 16,
              top: "50%",
              transform: "translateY(-50%)",
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.18)",
              backdropFilter: "blur(8px)",
              color: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.24)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.12)")
            }
          >
            <svg
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <polyline points={pts} />
            </svg>
          </button>
        ))}
      </section>
    </>
  );
}
