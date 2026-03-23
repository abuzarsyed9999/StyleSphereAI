// import { useState, useEffect, useRef } from "react";

// /* ─────────────────────────────────────────────
//    DATA
// ───────────────────────────────────────────── */
// const STATS = [
//   {
//     value: 4.8,
//     suffix: "/5",
//     label: "App Rating",
//     note: "Based on 120K+ reviews",
//   },
//   {
//     value: 850,
//     suffix: "K+",
//     label: "Monthly Users",
//     note: "Across 40+ countries",
//   },
//   {
//     value: 2.1,
//     suffix: "M+",
//     label: "Outfits Created",
//     note: "Using our AI engine",
//   },
//   {
//     value: 97,
//     suffix: "%",
//     label: "Satisfaction",
//     note: "From post-purchase surveys",
//   },
// ];

// const NAV_COLS = [
//   {
//     title: "Explore",
//     links: [
//       { label: "New Arrivals", href: "/shop/new" },
//       { label: "Trending Now", href: "/trends" },
//       { label: "Collections", href: "/shop/collections" },
//       { label: "Sale", href: "/shop/sale" },
//       { label: "Premium", href: "/premium" },
//     ],
//   },
//   {
//     title: "AI Tools",
//     links: [
//       { label: "Outfit Generator", href: "/outfit-generator" },
//       { label: "Virtual Try-On", href: "/try-on" },
//       { label: "Style Quiz", href: "/style-quiz" },
//       { label: "Trend Forecast", href: "/trends/forecast" },
//     ],
//   },
//   {
//     title: "Support",
//     links: [
//       { label: "Help Centre", href: "/help" },
//       { label: "Sizing Guide", href: "/sizing" },
//       { label: "Returns", href: "/returns" },
//       { label: "Track Order", href: "/track" },
//       { label: "Contact Us", href: "/contact" },
//     ],
//   },
//   {
//     title: "Company",
//     links: [
//       { label: "About", href: "/about" },
//       { label: "Careers", href: "/careers" },
//       { label: "Press", href: "/press" },
//       { label: "Sustainability", href: "/sustainability" },
//       { label: "Affiliates", href: "/affiliates" },
//     ],
//   },
// ];

// const SOCIALS = [
//   {
//     label: "Instagram",
//     href: "#",
//     icon: (
//       <svg
//         width="20"
//         height="20"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="1.5"
//       >
//         <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
//         <circle cx="12" cy="12" r="4" />
//         <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
//       </svg>
//     ),
//   },
//   {
//     label: "Twitter",
//     href: "#",
//     icon: (
//       <svg
//         width="20"
//         height="20"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="1.5"
//       >
//         <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.4 9 4.5 0-1 .2-2 1-3 1.4-1.5 4-1.8 6-1 1.2.4 2 1 3 1z" />
//       </svg>
//     ),
//   },
//   {
//     label: "Pinterest",
//     href: "#",
//     icon: (
//       <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
//         <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
//       </svg>
//     ),
//   },
//   {
//     label: "YouTube",
//     href: "#",
//     icon: (
//       <svg
//         width="20"
//         height="20"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="1.5"
//       >
//         <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
//         <polygon
//           points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
//           fill="currentColor"
//           stroke="none"
//         />
//       </svg>
//     ),
//   },
// ];

// /* ─────────────────────────────────────────────
//    HOOKS
// ───────────────────────────────────────────── */
// function useInView(threshold = 0.15) {
//   const ref = useRef(null);
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const obs = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setInView(true);
//           obs.disconnect();
//         }
//       },
//       { threshold, rootMargin: "50px" },
//     );
//     obs.observe(el);
//     return () => obs.disconnect();
//   }, [threshold]);
//   return [ref, inView];
// }

// /* ─────────────────────────────────────────────
//    ANIMATED COUNTER
// ───────────────────────────────────────────── */
// function Counter({ target, suffix, run, delay = 0 }) {
//   const [val, setVal] = useState(0);
//   useEffect(() => {
//     if (!run) return;
//     let raf;
//     const timeout = setTimeout(() => {
//       const duration = 2000;
//       let start = null;
//       const step = (ts) => {
//         if (!start) start = ts;
//         const p = Math.min((ts - start) / duration, 1);
//         const ease = 1 - Math.pow(1 - p, 4);
//         setVal(+(ease * target).toFixed(target % 1 !== 0 ? 1 : 0));
//         if (p < 1) raf = requestAnimationFrame(step);
//         else setVal(target);
//       };
//       raf = requestAnimationFrame(step);
//     }, delay);
//     return () => {
//       clearTimeout(timeout);
//       cancelAnimationFrame(raf);
//     };
//   }, [run, target, delay]);
//   return (
//     <>
//       {val}
//       {suffix}
//     </>
//   );
// }

// /* ─────────────────────────────────────────────
//    FOOTER LINK
// ───────────────────────────────────────────── */
// function FLink({ label, href, visible, delay = 0 }) {
//   const [hov, setHov] = useState(false);
//   return (
//     <li
//       style={{
//         opacity: visible ? 1 : 0,
//         transform: visible ? "translateY(0)" : "translateY(10px)",
//         transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
//         listStyle: "none",
//       }}
//     >
//       <a
//         href={href}
//         onMouseEnter={() => setHov(true)}
//         onMouseLeave={() => setHov(false)}
//         style={{
//           position: "relative",
//           display: "inline-flex",
//           alignItems: "center",
//           gap: "6px",
//           fontFamily: "'Inter', sans-serif",
//           fontSize: "0.9rem",
//           fontWeight: 400,
//           color: hov ? "#000" : "#666",
//           textDecoration: "none",
//           transition: "color 0.2s ease",
//         }}
//       >
//         <span
//           style={{
//             position: "absolute",
//             bottom: -2,
//             left: 0,
//             width: hov ? "100%" : "0",
//             height: "1px",
//             background: "#000",
//             transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//           }}
//         />
//         {label}
//         <svg
//           width="12"
//           height="12"
//           viewBox="0 0 24 24"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="2"
//           style={{
//             opacity: hov ? 1 : 0,
//             transform: hov ? "translateX(4px)" : "translateX(0)",
//             transition: "all 0.2s ease",
//           }}
//         >
//           <polyline points="9 18 15 12 9 6" />
//         </svg>
//       </a>
//     </li>
//   );
// }

// /* ─────────────────────────────────────────────
//    MAIN FOOTER
// ───────────────────────────────────────────── */
// export default function Footer() {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [focused, setFocused] = useState(false);
//   const [openCol, setOpenCol] = useState(null);
//   const [hoveredStat, setHoveredStat] = useState(null);
//   const [hoveredSocial, setHoveredSocial] = useState(null);
//   const [hoveredBadge, setHoveredBadge] = useState(null);

//   const [statsRef, statsVisible] = useInView(0.2);
//   const [topRef, topVisible] = useInView(0.1);
//   const [gridRef, gridVisible] = useInView(0.08);

//   const subscribe = () => {
//     if (email.includes("@") && email.includes(".")) {
//       setSubscribed(true);
//       setEmail("");
//       setTimeout(() => setSubscribed(false), 5000);
//     }
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap');

//         * {
//           margin: 0;
//           padding: 0;
//           box-sizing: border-box;
//         }

//         @keyframes float {
//           0% { transform: translateY(0px); }
//           50% { transform: translateY(-5px); }
//           100% { transform: translateY(0px); }
//         }

//         @keyframes pulse {
//           0% { transform: scale(1); }
//           50% { transform: scale(1.05); }
//           100% { transform: scale(1); }
//         }

//         @keyframes shimmer {
//           0% { background-position: -1000px 0; }
//           100% { background-position: 1000px 0; }
//         }

//         @keyframes rotate {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }

//         @keyframes bounce {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-5px); }
//         }

//         @keyframes slideInLeft {
//           from {
//             opacity: 0;
//             transform: translateX(-30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes slideInRight {
//           from {
//             opacity: 0;
//             transform: translateX(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes scaleIn {
//           from {
//             opacity: 0;
//             transform: scale(0.9);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }

//         .footer {
//           background: #ffffff;
//           font-family: 'Inter', sans-serif;
//           width: 100%;
//           position: relative;
//           border-top: 1px solid #f0f0f0;
//           display: flex;
//           justify-content: center;
//           overflow: hidden;
//         }

//         .footer::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           height: 1px;
//           background: linear-gradient(90deg, transparent, #000, transparent);
//           animation: shimmer 3s infinite;
//           background-size: 1000px 100%;
//         }

//         .footer-container {
//           width: 100%;
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 0 20px;
//           position: relative;
//         }

//         /* Stats Section */
//         .stats-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           background: linear-gradient(135deg, #fafafa, #ffffff);
//           border-radius: 24px;
//           margin: 40px 0;
//           padding: 20px 0;
//           box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
//           width: 100%;
//           transition: box-shadow 0.3s ease, transform 0.3s ease;
//           position: relative;
//           overflow: hidden;
//         }

//         .stats-grid:hover {
//           box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
//           transform: translateY(-5px);
//         }

//         .stats-grid::before {
//           content: '';
//           position: absolute;
//           top: -50%;
//           left: -50%;
//           width: 200%;
//           height: 200%;
//           background: linear-gradient(
//             45deg,
//             transparent,
//             rgba(255, 255, 255, 0.1),
//             transparent
//           );
//           transform: rotate(45deg);
//           animation: shimmer 6s infinite;
//         }

//         @media (max-width: 768px) {
//           .stats-grid {
//             grid-template-columns: repeat(2, 1fr);
//             margin: 30px 0;
//             padding: 10px 0;
//             border-radius: 20px;
//           }
//         }

//         .stat-item {
//           padding: 30px 20px;
//           text-align: center;
//           position: relative;
//           width: 100%;
//           transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//           cursor: pointer;
//           z-index: 1;
//         }

//         .stat-item:hover {
//           transform: scale(1.05);
//           background: rgba(255, 255, 255, 0.8);
//           box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
//           border-radius: 20px;
//           z-index: 10;
//         }

//         .stat-item:not(:last-child)::after {
//           content: '';
//           position: absolute;
//           top: 50%;
//           right: 0;
//           transform: translateY(-50%);
//           width: 1px;
//           height: 50px;
//           background: linear-gradient(to bottom, transparent, #e0e0e0, transparent);
//         }

//         @media (max-width: 768px) {
//           .stat-item {
//             padding: 25px 15px;
//           }
//           .stat-item:nth-child(2)::after,
//           .stat-item:nth-child(4)::after {
//             display: none;
//           }
//         }

//         .stat-value {
//           font-family: 'Playfair Display', serif;
//           font-size: clamp(1.8rem, 3vw, 2.5rem);
//           font-style: italic;
//           color: #000;
//           line-height: 1;
//           margin-bottom: 8px;
//           transition: all 0.3s ease;
//           display: inline-block;
//         }

//         .stat-item:hover .stat-value {
//           transform: scale(1.1);
//           color: #333;
//           text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
//         }

//         .stat-label {
//           font-size: 0.8rem;
//           font-weight: 600;
//           letter-spacing: 1px;
//           text-transform: uppercase;
//           color: #000;
//           margin-bottom: 4px;
//           transition: all 0.3s ease;
//         }

//         .stat-item:hover .stat-label {
//           letter-spacing: 2px;
//           color: #333;
//         }

//         .stat-note {
//           font-size: 0.7rem;
//           color: #999;
//           transition: all 0.3s ease;
//         }

//         .stat-item:hover .stat-note {
//           color: #666;
//         }

//         /* Top Section */
//         .top-section {
//           display: grid;
//           grid-template-columns: 1.2fr 1fr;
//           gap: 60px;
//           padding: 60px 0;
//           border-bottom: 1px solid #f0f0f0;
//           width: 100%;
//           position: relative;
//         }

//         @media (max-width: 1024px) {
//           .top-section {
//             grid-template-columns: 1fr;
//             gap: 50px;
//             padding: 50px 0;
//           }
//         }

//         /* Brand Column */
//         .brand-col {
//           width: 100%;
//           display: flex;
//           justify-content: flex-start;
//           animation: slideInLeft 1s ease;
//         }

//         .brand-content {
//           max-width: 400px;
//           width: 100%;
//           transition: all 0.3s ease;
//         }

//         .brand-content:hover {
//           transform: translateX(5px);
//         }

//         @media (max-width: 1024px) {
//           .brand-col {
//             justify-content: center;
//           }
//           .brand-content {
//             text-align: center;
//             max-width: 500px;
//           }
//         }

//         .logo {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           text-decoration: none;
//           margin-bottom: 24px;
//           transition: all 0.3s ease;
//         }

//         .logo:hover {
//           transform: translateX(5px);
//         }

//         @media (max-width: 1024px) {
//           .logo {
//             justify-content: center;
//           }
//         }

//         .logo-icon {
//           width: 48px;
//           height: 48px;
//           background: linear-gradient(135deg, #000, #333);
//           border-radius: 14px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//           flex-shrink: 0;
//           animation: float 3s ease-in-out infinite;
//         }

//         .logo-icon:hover {
//           transform: rotate(-5deg) scale(1.1) !important;
//           box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
//           background: linear-gradient(135deg, #333, #000);
//         }

//         .logo-icon span {
//           font-family: 'Playfair Display', serif;
//           font-size: 1.8rem;
//           font-style: italic;
//           color: #fff;
//           line-height: 1;
//           transition: all 0.3s ease;
//         }

//         .logo-icon:hover span {
//           transform: scale(1.1);
//         }

//         .logo-text {
//           font-family: 'Playfair Display', serif;
//           font-size: 1.5rem;
//           font-weight: 600;
//           color: #000;
//           line-height: 1.2;
//           transition: all 0.3s ease;
//         }

//         .logo:hover .logo-text {
//           color: #333;
//           text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
//         }

//         .logo-tagline {
//           font-size: 0.6rem;
//           font-weight: 400;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           color: #999;
//           margin-top: 2px;
//           transition: all 0.3s ease;
//         }

//         .logo:hover .logo-tagline {
//           color: #666;
//           letter-spacing: 3px;
//         }

//         .brand-description {
//           font-size: 0.95rem;
//           color: #666;
//           line-height: 1.8;
//           margin-bottom: 28px;
//           transition: all 0.3s ease;
//           position: relative;
//         }

//         .brand-description::after {
//           content: '';
//           position: absolute;
//           bottom: -10px;
//           left: 0;
//           width: 50px;
//           height: 2px;
//           background: #000;
//           transition: width 0.3s ease;
//         }

//         .brand-content:hover .brand-description::after {
//           width: 100px;
//         }

//         @media (max-width: 1024px) {
//           .brand-description::after {
//             left: 50%;
//             transform: translateX(-50%);
//           }
//         }

//         /* Social Icons */
//         .social-icons {
//           display: flex;
//           gap: 12px;
//           flex-wrap: wrap;
//         }

//         @media (max-width: 1024px) {
//           .social-icons {
//             justify-content: center;
//           }
//         }

//         .social-icon {
//           width: 44px;
//           height: 44px;
//           border-radius: 50%;
//           border: 1px solid #eaeaea;
//           background: #fff;
//           color: #666;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           text-decoration: none;
//           transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//           position: relative;
//           overflow: hidden;
//           animation: float 3s ease-in-out infinite;
//           animation-delay: calc(var(--i) * 0.2s);
//         }

//         .social-icon::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: #000;
//           transform: scale(0);
//           border-radius: 50%;
//           transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//         }

//         .social-icon:hover {
//           border-color: #000;
//           transform: translateY(-5px) scale(1.1);
//           box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
//         }

//         .social-icon:hover::before {
//           transform: scale(1);
//         }

//         .social-icon:hover svg {
//           color: #fff;
//           position: relative;
//           z-index: 1;
//           animation: rotate 0.5s ease;
//         }

//         .social-icon svg {
//           position: relative;
//           z-index: 1;
//           transition: all 0.3s ease;
//         }

//         /* Newsletter Column */
//         .newsletter-col {
//           width: 100%;
//           display: flex;
//           justify-content: flex-end;
//           animation: slideInRight 1s ease;
//         }

//         .newsletter-content {
//           max-width: 450px;
//           width: 100%;
//           transition: all 0.3s ease;
//         }

//         .newsletter-content:hover {
//           transform: translateX(-5px);
//         }

//         @media (max-width: 1024px) {
//           .newsletter-col {
//             justify-content: center;
//           }
//           .newsletter-content {
//             text-align: center;
//             max-width: 500px;
//           }
//         }

//         .newsletter-title {
//           font-size: 0.7rem;
//           font-weight: 600;
//           letter-spacing: 2px;
//           text-transform: uppercase;
//           color: #999;
//           margin-bottom: 12px;
//           transition: all 0.3s ease;
//           display: inline-block;
//         }

//         .newsletter-content:hover .newsletter-title {
//           letter-spacing: 3px;
//           color: #666;
//         }

//         .newsletter-heading {
//           font-family: 'Playfair Display', serif;
//           font-size: clamp(1.5rem, 2.5vw, 2rem);
//           font-style: italic;
//           color: #000;
//           line-height: 1.2;
//           margin-bottom: 12px;
//           transition: all 0.3s ease;
//         }

//         .newsletter-content:hover .newsletter-heading {
//           transform: scale(1.02);
//           color: #333;
//         }

//         .newsletter-text {
//           font-size: 0.9rem;
//           color: #666;
//           line-height: 1.6;
//           margin-bottom: 24px;
//           transition: all 0.3s ease;
//         }

//         .newsletter-wrapper {
//           display: flex;
//           border: 1px solid #eaeaea;
//           border-radius: 12px;
//           overflow: hidden;
//           transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//           background: #fff;
//           width: 100%;
//         }

//         .newsletter-wrapper:focus-within {
//           border-color: #000;
//           box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.05);
//           transform: scale(1.02);
//         }

//         .newsletter-wrapper:hover {
//           border-color: #000;
//           transform: translateY(-2px);
//           box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
//         }

//         @media (max-width: 768px) {
//           .newsletter-wrapper {
//             flex-direction: column;
//           }
//         }

//         .newsletter-input {
//           flex: 1;
//           border: none;
//           outline: none;
//           padding: 0 18px;
//           height: 52px;
//           font-family: 'Inter', sans-serif;
//           font-size: 0.9rem;
//           color: #000;
//           background: transparent;
//           width: 100%;
//           transition: all 0.3s ease;
//         }

//         .newsletter-input:focus {
//           background: #fafafa;
//         }

//         @media (max-width: 768px) {
//           .newsletter-input {
//             padding: 0 16px;
//             height: 48px;
//             border-bottom: 1px solid #eaeaea;
//           }
//         }

//         .newsletter-btn {
//           padding: 0 32px;
//           height: 52px;
//           background: #000;
//           color: #fff;
//           border: none;
//           font-family: 'Inter', sans-serif;
//           font-size: 0.9rem;
//           font-weight: 500;
//           letter-spacing: 0.5px;
//           cursor: pointer;
//           transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//           white-space: nowrap;
//           position: relative;
//           overflow: hidden;
//         }

//         .newsletter-btn::before {
//           content: '';
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           width: 0;
//           height: 0;
//           border-radius: 50%;
//           background: rgba(255, 255, 255, 0.3);
//           transform: translate(-50%, -50%);
//           transition: width 0.6s ease, height 0.6s ease;
//         }

//         .newsletter-btn:hover::before {
//           width: 300px;
//           height: 300px;
//         }

//         .newsletter-btn:hover {
//           background: #333;
//           letter-spacing: 1px;
//           transform: translateY(-2px);
//           box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
//         }

//         .newsletter-btn:active {
//           transform: translateY(0);
//         }

//         @media (max-width: 768px) {
//           .newsletter-btn {
//             height: 48px;
//             width: 100%;
//           }
//         }

//         .trust-badges {
//           display: flex;
//           gap: 24px;
//           margin-top: 24px;
//           flex-wrap: wrap;
//         }

//         @media (max-width: 1024px) {
//           .trust-badges {
//             justify-content: center;
//           }
//         }

//         @media (max-width: 480px) {
//           .trust-badges {
//             gap: 16px;
//             justify-content: center;
//           }
//         }

//         .trust-badge {
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           transition: all 0.3s ease;
//           padding: 5px 10px;
//           border-radius: 20px;
//         }

//         .trust-badge:hover {
//           background: #f5f5f5;
//           transform: translateY(-2px);
//           box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
//         }

//         .trust-badge span:first-child {
//           font-size: 1rem;
//           transition: all 0.3s ease;
//         }

//         .trust-badge:hover span:first-child {
//           transform: scale(1.2);
//         }

//         .trust-badge span:last-child {
//           font-size: 0.7rem;
//           color: #999;
//           font-weight: 400;
//           transition: all 0.3s ease;
//         }

//         .trust-badge:hover span:last-child {
//           color: #666;
//         }

//         /* Navigation Grid */
//         .nav-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 30px;
//           padding: 60px 0;
//           border-bottom: 1px solid #f0f0f0;
//           width: 100%;
//         }

//         @media (max-width: 1024px) {
//           .nav-grid {
//             grid-template-columns: repeat(2, 1fr);
//             gap: 40px;
//           }
//         }

//         @media (max-width: 768px) {
//           .nav-grid {
//             grid-template-columns: 1fr;
//             gap: 0;
//             padding: 40px 0;
//           }
//         }

//         .nav-col {
//           width: 100%;
//           transition: all 0.3s ease;
//         }

//         .nav-col:hover {
//           transform: translateY(-5px);
//         }

//         .nav-col-title {
//           font-size: 0.8rem;
//           font-weight: 600;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//           color: #000;
//           margin-bottom: 24px;
//           transition: all 0.3s ease;
//           display: inline-block;
//           position: relative;
//         }

//         .nav-col-title::after {
//           content: '';
//           position: absolute;
//           bottom: -5px;
//           left: 0;
//           width: 0;
//           height: 2px;
//           background: #000;
//           transition: width 0.3s ease;
//         }

//         .nav-col:hover .nav-col-title::after {
//           width: 100%;
//         }

//         .nav-col:hover .nav-col-title {
//           letter-spacing: 2px;
//         }

//         @media (max-width: 768px) {
//           .nav-col-title {
//             display: none;
//           }
//         }

//         .nav-links {
//           display: flex;
//           flex-direction: column;
//           gap: 16px;
//           list-style: none;
//         }

//         @media (max-width: 768px) {
//           .nav-links {
//             max-height: 0;
//             overflow: hidden;
//             margin: 0;
//             padding: 0;
//             transition: max-height 0.3s ease, margin 0.3s ease, padding 0.3s ease;
//           }
//           .nav-links.open {
//             max-height: 300px;
//             margin: 16px 0 20px 0;
//           }
//         }

//         /* Mobile Accordion */
//         .accordion-btn {
//           display: none;
//           width: 100%;
//           background: none;
//           border: none;
//           border-bottom: 1px solid #f0f0f0;
//           padding: 18px 0;
//           align-items: center;
//           justify-content: space-between;
//           cursor: pointer;
//           font-family: 'Inter', sans-serif;
//           font-size: 0.9rem;
//           font-weight: 600;
//           text-transform: uppercase;
//           letter-spacing: 1px;
//           color: #000;
//           transition: all 0.3s ease;
//         }

//         .accordion-btn:hover {
//           background: #fafafa;
//           padding-left: 10px;
//           padding-right: 10px;
//         }

//         @media (max-width: 768px) {
//           .accordion-btn {
//             display: flex;
//           }
//         }

//         .accordion-icon {
//           transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//         }

//         .accordion-icon.open {
//           transform: rotate(180deg);
//         }

//         .accordion-btn:hover .accordion-icon {
//           transform: scale(1.2);
//         }

//         .accordion-btn:hover .accordion-icon.open {
//           transform: rotate(180deg) scale(1.2);
//         }

//         /* App Section */
//         .app-section {
//           padding: 40px 0;
//           border-bottom: 1px solid #f0f0f0;
//           width: 100%;
//         }

//         .app-badges {
//           display: flex;
//           align-items: center;
//           gap: 40px;
//           flex-wrap: wrap;
//         }

//         @media (max-width: 768px) {
//           .app-badges {
//             flex-direction: column;
//             align-items: flex-start;
//             gap: 20px;
//           }
//         }

//         @media (max-width: 480px) {
//           .app-badges {
//             align-items: center;
//             text-align: center;
//           }
//         }

//         .app-badge-title {
//           font-size: 0.7rem;
//           font-weight: 600;
//           letter-spacing: 1.5px;
//           text-transform: uppercase;
//           color: #999;
//           transition: all 0.3s ease;
//         }

//         .app-badges:hover .app-badge-title {
//           letter-spacing: 2px;
//           color: #666;
//         }

//         .badge-group {
//           display: flex;
//           gap: 15px;
//           flex-wrap: wrap;
//         }

//         @media (max-width: 480px) {
//           .badge-group {
//             justify-content: center;
//           }
//         }

//         .app-badge {
//           display: inline-flex;
//           align-items: center;
//           gap: 12px;
//           padding: 10px 20px;
//           border: 1px solid #eaeaea;
//           border-radius: 14px;
//           background: #fff;
//           text-decoration: none;
//           transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//           position: relative;
//           overflow: hidden;
//         }

//         .app-badge::before {
//           content: '';
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           width: 0;
//           height: 0;
//           border-radius: 50%;
//           background: rgba(0, 0, 0, 0.05);
//           transform: translate(-50%, -50%);
//           transition: width 0.6s ease, height 0.6s ease;
//         }

//         .app-badge:hover::before {
//           width: 300px;
//           height: 300px;
//         }

//         .app-badge:hover {
//           border-color: #000;
//           background: #fafafa;
//           transform: translateY(-4px) scale(1.05);
//           box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
//         }

//         .app-badge:active {
//           transform: translateY(-2px) scale(1.02);
//         }

//         .app-badge svg {
//           color: #000;
//           width: 24px;
//           height: 24px;
//           transition: all 0.3s ease;
//         }

//         .app-badge:hover svg {
//           transform: scale(1.1) rotate(-5deg);
//         }

//         .app-badge-content {
//           display: flex;
//           flex-direction: column;
//         }

//         .app-badge-sub {
//           font-size: 0.55rem;
//           color: #999;
//           line-height: 1;
//           transition: all 0.3s ease;
//         }

//         .app-badge:hover .app-badge-sub {
//           color: #666;
//         }

//         .app-badge-store {
//           font-size: 0.9rem;
//           color: #000;
//           font-weight: 500;
//           line-height: 1.3;
//           margin-top: 2px;
//           transition: all 0.3s ease;
//         }

//         .app-badge:hover .app-badge-store {
//           color: #000;
//           letter-spacing: 0.5px;
//         }

//         /* Bottom Bar */
//         .bottom-bar {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           padding: 30px 0;
//           gap: 20px;
//           flex-wrap: wrap;
//           width: 100%;
//         }

//         @media (max-width: 768px) {
//           .bottom-bar {
//             flex-direction: column;
//             align-items: center;
//             text-align: center;
//             gap: 15px;
//           }
//         }

//         .copyright {
//           font-size: 0.75rem;
//           color: #999;
//           transition: all 0.3s ease;
//         }

//         .copyright:hover {
//           color: #666;
//         }

//         .bottom-links {
//           display: flex;
//           align-items: center;
//           gap: 30px;
//           flex-wrap: wrap;
//         }

//         @media (max-width: 768px) {
//           .bottom-links {
//             justify-content: center;
//             gap: 20px;
//           }
//         }

//         .bottom-link {
//           font-size: 0.75rem;
//           color: #999;
//           text-decoration: none;
//           transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
//           position: relative;
//           padding: 5px 0;
//         }

//         .bottom-link::before {
//           content: '';
//           position: absolute;
//           bottom: 0;
//           left: 0;
//           width: 0;
//           height: 1px;
//           background: #666;
//           transition: width 0.3s ease;
//         }

//         .bottom-link::after {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 0;
//           height: 1px;
//           background: #666;
//           transition: width 0.3s ease;
//         }

//         .bottom-link:hover {
//           color: #333;
//           transform: translateY(-2px);
//         }

//         .bottom-link:hover::before,
//         .bottom-link:hover::after {
//           width: 100%;
//         }

//         /* Success Message */
//         .success-message {
//           display: flex;
//           align-items: center;
//           gap: 16px;
//           padding: 16px 20px;
//           background: #f8f8f8;
//           border: 1px solid #eaeaea;
//           border-radius: 12px;
//           animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
//           width: 100%;
//         }

//         @media (max-width: 768px) {
//           .success-message {
//             flex-direction: column;
//             text-align: center;
//             padding: 20px;
//           }
//         }

//         @keyframes slideIn {
//           0% {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           100% {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .success-icon {
//           width: 40px;
//           height: 40px;
//           border-radius: 50%;
//           background: #000;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           flex-shrink: 0;
//           animation: pulse 2s infinite;
//         }

//         .success-icon svg {
//           width: 18px;
//           height: 18px;
//           stroke: #fff;
//           stroke-width: 2.5;
//           animation: bounce 2s infinite;
//         }

//         .success-title {
//           font-size: 0.9rem;
//           font-weight: 500;
//           color: #000;
//         }

//         .success-text {
//           font-size: 0.75rem;
//           color: #999;
//           margin-top: 2px;
//         }

//         /* Mobile Styles */
//         @media (max-width: 480px) {
//           .footer-container {
//             padding: 0 15px;
//           }

//           .stat-value {
//             font-size: 1.6rem;
//           }

//           .stat-label {
//             font-size: 0.7rem;
//           }

//           .stat-note {
//             font-size: 0.65rem;
//           }

//           .brand-description {
//             font-size: 0.85rem;
//           }

//           .newsletter-heading {
//             font-size: 1.4rem;
//           }

//           .newsletter-text {
//             font-size: 0.85rem;
//           }

//           .trust-badge span:last-child {
//             font-size: 0.65rem;
//           }
//         }
//       `}</style>

//       <footer className="footer">
//         <div className="footer-container">
//           {/* Stats Section */}
//           <div ref={statsRef} className="stats-grid">
//             {STATS.map((stat, index) => (
//               <div
//                 key={stat.label}
//                 className="stat-item"
//                 onMouseEnter={() => setHoveredStat(index)}
//                 onMouseLeave={() => setHoveredStat(null)}
//                 style={{
//                   opacity: statsVisible ? 1 : 0,
//                   transform: statsVisible
//                     ? "translateY(0)"
//                     : "translateY(20px)",
//                   transition: `opacity 0.6s ease ${index * 100}ms, transform 0.6s ease ${index * 100}ms, all 0.3s ease`,
//                 }}
//               >
//                 <div className="stat-value">
//                   <Counter
//                     target={stat.value}
//                     suffix={stat.suffix}
//                     run={statsVisible}
//                     delay={index * 100}
//                   />
//                 </div>
//                 <div className="stat-label">{stat.label}</div>
//                 <div className="stat-note">{stat.note}</div>
//               </div>
//             ))}
//           </div>

//           {/* Top Section */}
//           <div ref={topRef} className="top-section">
//             {/* Brand Column */}
//             <div
//               className="brand-col"
//               style={{
//                 opacity: topVisible ? 1 : 0,
//                 transform: topVisible ? "translateX(0)" : "translateX(-20px)",
//                 transition: "opacity 0.7s ease, transform 0.7s ease",
//               }}
//             >
//               <div className="brand-content">
//                 <a href="/" className="logo">
//                   <div className="logo-icon">
//                     <span>S</span>
//                   </div>
//                   <div>
//                     <div className="logo-text">StyleSphere</div>
//                     <div className="logo-tagline">AI Fashion Intelligence</div>
//                   </div>
//                 </a>

//                 <p className="brand-description">
//                   Discover your personal style with the power of AI. Curated
//                   outfits, virtual try-ons, and trend intelligence — all in one
//                   place.
//                 </p>

//                 <div className="social-icons">
//                   {SOCIALS.map((social, index) => (
//                     <a
//                       key={social.label}
//                       href={social.href}
//                       className="social-icon"
//                       title={social.label}
//                       style={{
//                         opacity: topVisible ? 1 : 0,
//                         transform: topVisible
//                           ? "translateY(0)"
//                           : "translateY(10px)",
//                         transition: `opacity 0.5s ease ${300 + index * 50}ms, transform 0.5s ease ${300 + index * 50}ms, all 0.3s ease`,
//                         animationDelay: `${index * 0.2}s`,
//                       }}
//                       onMouseEnter={() => setHoveredSocial(index)}
//                       onMouseLeave={() => setHoveredSocial(null)}
//                     >
//                       {social.icon}
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Newsletter Column */}
//             <div
//               className="newsletter-col"
//               style={{
//                 opacity: topVisible ? 1 : 0,
//                 transform: topVisible ? "translateX(0)" : "translateX(20px)",
//                 transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
//               }}
//             >
//               <div className="newsletter-content">
//                 <div className="newsletter-title">Stay in the loop</div>
//                 <h3 className="newsletter-heading">Style drops & AI updates</h3>
//                 <p className="newsletter-text">
//                   Weekly outfit inspiration, trend reports, and early access to
//                   AI features — straight to your inbox.
//                 </p>

//                 {subscribed ? (
//                   <div className="success-message">
//                     <div className="success-icon">
//                       <svg
//                         viewBox="0 0 24 24"
//                         fill="none"
//                         stroke="currentColor"
//                       >
//                         <polyline points="20 6 9 17 4 12" />
//                       </svg>
//                     </div>
//                     <div>
//                       <div className="success-title">You're subscribed!</div>
//                       <div className="success-text">
//                         Welcome to the StyleSphere community.
//                       </div>
//                     </div>
//                   </div>
//                 ) : (
//                   <>
//                     <div className="newsletter-wrapper">
//                       <input
//                         type="email"
//                         className="newsletter-input"
//                         placeholder="Enter your email address"
//                         value={email}
//                         onChange={(e) => setEmail(e.target.value)}
//                         onFocus={() => setFocused(true)}
//                         onBlur={() => setFocused(false)}
//                         onKeyDown={(e) => e.key === "Enter" && subscribe()}
//                       />
//                       <button className="newsletter-btn" onClick={subscribe}>
//                         Subscribe
//                       </button>
//                     </div>

//                     <div className="trust-badges">
//                       <div className="trust-badge">
//                         <span>🔒</span>
//                         <span>Secure & Private</span>
//                       </div>
//                       <div className="trust-badge">
//                         <span>✨</span>
//                         <span>Weekly Drops</span>
//                       </div>
//                       <div className="trust-badge">
//                         <span>🎁</span>
//                         <span>Exclusive Perks</span>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Navigation Grid */}
//           <div ref={gridRef} className="nav-grid">
//             {NAV_COLS.map((col, colIndex) => {
//               const isOpen = openCol === col.title;
//               return (
//                 <div key={col.title} className="nav-col">
//                   {/* Desktop Title */}
//                   <p
//                     className="nav-col-title"
//                     style={{
//                       opacity: gridVisible ? 1 : 0,
//                       transform: gridVisible
//                         ? "translateY(0)"
//                         : "translateY(10px)",
//                       transition: `opacity 0.5s ease ${colIndex * 80}ms, transform 0.5s ease ${colIndex * 80}ms`,
//                     }}
//                   >
//                     {col.title}
//                   </p>

//                   {/* Mobile Accordion */}
//                   <button
//                     className="accordion-btn"
//                     onClick={() => setOpenCol(isOpen ? null : col.title)}
//                   >
//                     {col.title}
//                     <svg
//                       width="16"
//                       height="16"
//                       viewBox="0 0 24 24"
//                       fill="none"
//                       stroke="currentColor"
//                       strokeWidth="2"
//                       className={`accordion-icon ${isOpen ? "open" : ""}`}
//                     >
//                       <polyline points="6 9 12 15 18 9" />
//                     </svg>
//                   </button>

//                   {/* Links */}
//                   <ul className={`nav-links ${isOpen ? "open" : ""}`}>
//                     {col.links.map((link, linkIndex) => (
//                       <FLink
//                         key={link.label}
//                         label={link.label}
//                         href={link.href}
//                         visible={gridVisible}
//                         delay={colIndex * 70 + linkIndex * 40}
//                       />
//                     ))}
//                   </ul>
//                 </div>
//               );
//             })}
//           </div>

//           {/* App Badges */}
//           <div className="app-section">
//             <div className="app-badges">
//               <span className="app-badge-title">Get the app</span>
//               <div className="badge-group">
//                 <a
//                   href="#"
//                   className="app-badge"
//                   onMouseEnter={() => setHoveredBadge("apple")}
//                   onMouseLeave={() => setHoveredBadge(null)}
//                 >
//                   <svg viewBox="0 0 24 24" fill="currentColor">
//                     <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
//                   </svg>
//                   <div className="app-badge-content">
//                     <span className="app-badge-sub">Download on the</span>
//                     <span className="app-badge-store">App Store</span>
//                   </div>
//                 </a>
//                 <a
//                   href="#"
//                   className="app-badge"
//                   onMouseEnter={() => setHoveredBadge("google")}
//                   onMouseLeave={() => setHoveredBadge(null)}
//                 >
//                   <svg viewBox="0 0 24 24" fill="currentColor">
//                     <path d="M3.18 23.76c.3.17.64.24.99.2l.06-.02L13.5 12 4.23.06l-.05-.02a1.31 1.31 0 0 0-1.31 1.31v21.3c0 .5.12.82.31 1.11zM16.54 8.97l2.29-1.32-2.35-4.07-2.37 2.37 2.43 3zM5.56 1.73l9.28 5.36-2.28 2.28L5.56 1.73zM5.56 22.27l7-7 2.28 2.28-9.28 5.36v-.64zM18.83 10.35l-2.29 1.32-2.43 2.99 2.37 2.37 2.35-4.07c.32-.56.32-2.05 0-2.61z" />
//                   </svg>
//                   <div className="app-badge-content">
//                     <span className="app-badge-sub">Get it on</span>
//                     <span className="app-badge-store">Google Play</span>
//                   </div>
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* Bottom Bar */}
//           <div className="bottom-bar">
//             <p className="copyright">
//               © {new Date().getFullYear()} StyleSphere. All rights reserved.
//             </p>
//             <div className="bottom-links">
//               <a href="#" className="bottom-link">
//                 Privacy Policy
//               </a>
//               <a href="#" className="bottom-link">
//                 Terms of Service
//               </a>
//               <a href="#" className="bottom-link">
//                 Cookie Settings
//               </a>
//               <a href="#" className="bottom-link">
//                 Accessibility
//               </a>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// }

import { useState, useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const STATS = [
  {
    value: 4.8,
    suffix: "/5",
    label: "App Rating",
    note: "Based on 120K+ reviews",
  },
  {
    value: 850,
    suffix: "K+",
    label: "Monthly Users",
    note: "Across 40+ countries",
  },
  {
    value: 2.1,
    suffix: "M+",
    label: "Outfits Created",
    note: "Using our AI engine",
  },
  {
    value: 97,
    suffix: "%",
    label: "Satisfaction",
    note: "From post-purchase surveys",
  },
];

const NAV_COLS = [
  {
    title: "Explore",
    links: [
      { label: "New Arrivals", href: "/shop/new" },
      { label: "Trending Now", href: "/trends" },
      { label: "Collections", href: "/shop/collections" },
      { label: "Sale", href: "/shop/sale" },
      { label: "Premium", href: "/premium" },
    ],
  },
  {
    title: "AI Tools",
    links: [
      { label: "Outfit Generator", href: "/outfit-generator" },
      { label: "Virtual Try-On", href: "/try-on" },
      { label: "Style Quiz", href: "/style-quiz" },
      { label: "Trend Forecast", href: "/trends/forecast" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Centre", href: "/help" },
      { label: "Sizing Guide", href: "/sizing" },
      { label: "Returns", href: "/returns" },
      { label: "Track Order", href: "/track" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Affiliates", href: "/affiliates" },
    ],
  },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.4 9 4.5 0-1 .2-2 1-3 1.4-1.5 4-1.8 6-1 1.2.4 2 1 3 1z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
        <polygon
          points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    ),
  },
];

/* ─────────────────────────────────────────────
   HOOKS
───────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: "50px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ─────────────────────────────────────────────
   ANIMATED COUNTER
───────────────────────────────────────────── */
function Counter({ target, suffix, run, delay = 0 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf;
    const timeout = setTimeout(() => {
      const duration = 2000;
      let start = null;
      const step = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 4);
        setVal(+(ease * target).toFixed(target % 1 !== 0 ? 1 : 0));
        if (p < 1) raf = requestAnimationFrame(step);
        else setVal(target);
      };
      raf = requestAnimationFrame(step);
    }, delay);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [run, target, delay]);
  return (
    <>
      {val}
      {suffix}
    </>
  );
}

/* ─────────────────────────────────────────────
   FOOTER LINK
───────────────────────────────────────────── */
function FLink({ label, href, visible, delay = 0 }) {
  const [hov, setHov] = useState(false);
  const { isDark } = useTheme();

  return (
    <li
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
        listStyle: "none",
      }}
    >
      <a
        href={href}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.9rem",
          fontWeight: 400,
          color: hov ? (isDark ? "#fff" : "#000") : isDark ? "#aaa" : "#666",
          textDecoration: "none",
          transition: "color 0.2s ease",
        }}
      >
        <span
          style={{
            position: "absolute",
            bottom: -2,
            left: 0,
            width: hov ? "100%" : "0",
            height: "1px",
            background: isDark ? "#fff" : "#000",
            transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
        {label}
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          style={{
            opacity: hov ? 1 : 0,
            transform: hov ? "translateX(4px)" : "translateX(0)",
            transition: "all 0.2s ease",
          }}
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </a>
    </li>
  );
}

/* ─────────────────────────────────────────────
   MAIN FOOTER
───────────────────────────────────────────── */
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [focused, setFocused] = useState(false);
  const [openCol, setOpenCol] = useState(null);
  const [hoveredStat, setHoveredStat] = useState(null);
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [hoveredBadge, setHoveredBadge] = useState(null);

  const { isDark } = useTheme();

  const [statsRef, statsVisible] = useInView(0.2);
  const [topRef, topVisible] = useInView(0.1);
  const [gridRef, gridVisible] = useInView(0.08);

  const subscribe = () => {
    if (email.includes("@") && email.includes(".")) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
          100% { transform: translateY(0px); }
        }

        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }

        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .footer {
          background: ${isDark ? "#1a1a1a" : "#ffffff"};
          font-family: 'Inter', sans-serif;
          width: 100%;
          position: relative;
          border-top: 1px solid ${isDark ? "#333" : "#f0f0f0"};
          display: flex;
          justify-content: center;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, ${isDark ? "#fff" : "#000"}, transparent);
          animation: shimmer 3s infinite;
          background-size: 1000px 100%;
        }

        .footer-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          position: relative;
        }

        /* Stats Section */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          background: ${isDark ? "linear-gradient(135deg, #2d2d2d, #1a1a1a)" : "linear-gradient(135deg, #fafafa, #ffffff)"};
          border-radius: 24px;
          margin: 40px 0;
          padding: 20px 0;
          box-shadow: ${isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.02)"};
          width: 100%;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .stats-grid:hover {
          box-shadow: ${isDark ? "0 20px 40px rgba(0,0,0,0.5)" : "0 20px 40px rgba(0,0,0,0.08)"};
          transform: translateY(-5px);
        }

        .stats-grid::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent,
            ${isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.1)"},
            transparent
          );
          transform: rotate(45deg);
          animation: shimmer 6s infinite;
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            margin: 30px 0;
            padding: 10px 0;
            border-radius: 20px;
          }
        }

        .stat-item {
          padding: 30px 20px;
          text-align: center;
          position: relative;
          width: 100%;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          cursor: pointer;
          z-index: 1;
        }

        .stat-item:hover {
          transform: scale(1.05);
          background: ${isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)"};
          box-shadow: ${isDark ? "0 10px 30px rgba(0,0,0,0.3)" : "0 10px 30px rgba(0,0,0,0.1)"};
          border-radius: 20px;
          z-index: 10;
        }

        .stat-item:not(:last-child)::after {
          content: '';
          position: absolute;
          top: 50%;
          right: 0;
          transform: translateY(-50%);
          width: 1px;
          height: 50px;
          background: linear-gradient(to bottom, transparent, ${isDark ? "#444" : "#e0e0e0"}, transparent);
        }

        @media (max-width: 768px) {
          .stat-item {
            padding: 25px 15px;
          }
          .stat-item:nth-child(2)::after,
          .stat-item:nth-child(4)::after {
            display: none;
          }
        }

        .stat-value {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-style: italic;
          color: ${isDark ? "#fff" : "#000"};
          line-height: 1;
          margin-bottom: 8px;
          transition: all 0.3s ease;
          display: inline-block;
        }

        .stat-item:hover .stat-value {
          transform: scale(1.1);
          color: ${isDark ? "#fff" : "#333"};
          text-shadow: ${isDark ? "2px 2px 4px rgba(0,0,0,0.3)" : "2px 2px 4px rgba(0,0,0,0.1)"};
        }

        .stat-label {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: ${isDark ? "#ccc" : "#000"};
          margin-bottom: 4px;
          transition: all 0.3s ease;
        }

        .stat-item:hover .stat-label {
          letter-spacing: 2px;
          color: ${isDark ? "#fff" : "#333"};
        }

        .stat-note {
          font-size: 0.7rem;
          color: ${isDark ? "#888" : "#999"};
          transition: all 0.3s ease;
        }

        .stat-item:hover .stat-note {
          color: ${isDark ? "#aaa" : "#666"};
        }

        /* Top Section */
        .top-section {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 60px;
          padding: 60px 0;
          border-bottom: 1px solid ${isDark ? "#333" : "#f0f0f0"};
          width: 100%;
          position: relative;
        }

        @media (max-width: 1024px) {
          .top-section {
            grid-template-columns: 1fr;
            gap: 50px;
            padding: 50px 0;
          }
        }

        /* Brand Column */
        .brand-col {
          width: 100%;
          display: flex;
          justify-content: flex-start;
          animation: slideInLeft 1s ease;
        }

        .brand-content {
          max-width: 400px;
          width: 100%;
          transition: all 0.3s ease;
        }

        .brand-content:hover {
          transform: translateX(5px);
        }

        @media (max-width: 1024px) {
          .brand-col {
            justify-content: center;
          }
          .brand-content {
            text-align: center;
            max-width: 500px;
          }
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          margin-bottom: 24px;
          transition: all 0.3s ease;
        }

        .logo:hover {
          transform: translateX(5px);
        }

        @media (max-width: 1024px) {
          .logo {
            justify-content: center;
          }
        }

        .logo-icon {
          width: 48px;
          height: 48px;
          background: ${isDark ? "linear-gradient(135deg, #fff, #ccc)" : "linear-gradient(135deg, #000, #333)"};
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          flex-shrink: 0;
          animation: float 3s ease-in-out infinite;
        }

        .logo-icon:hover {
          transform: rotate(-5deg) scale(1.1) !important;
          box-shadow: ${isDark ? "0 10px 25px rgba(255,255,255,0.15)" : "0 10px 25px rgba(0,0,0,0.15)"};
          background: ${isDark ? "linear-gradient(135deg, #ccc, #fff)" : "linear-gradient(135deg, #333, #000)"};
        }

        .logo-icon span {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-style: italic;
          color: ${isDark ? "#1a1a1a" : "#fff"};
          line-height: 1;
          transition: all 0.3s ease;
        }

        .logo-icon:hover span {
          transform: scale(1.1);
        }

        .logo-text {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 600;
          color: ${isDark ? "#fff" : "#000"};
          line-height: 1.2;
          transition: all 0.3s ease;
        }

        .logo:hover .logo-text {
          color: ${isDark ? "#fff" : "#333"};
          text-shadow: ${isDark ? "2px 2px 4px rgba(255,255,255,0.1)" : "2px 2px 4px rgba(0,0,0,0.1)"};
        }

        .logo-tagline {
          font-size: 0.6rem;
          font-weight: 400;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: ${isDark ? "#888" : "#999"};
          margin-top: 2px;
          transition: all 0.3s ease;
        }

        .logo:hover .logo-tagline {
          color: ${isDark ? "#aaa" : "#666"};
          letter-spacing: 3px;
        }

        .brand-description {
          font-size: 0.95rem;
          color: ${isDark ? "#aaa" : "#666"};
          line-height: 1.8;
          margin-bottom: 28px;
          transition: all 0.3s ease;
          position: relative;
        }

        .brand-description::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 50px;
          height: 2px;
          background: ${isDark ? "#fff" : "#000"};
          transition: width 0.3s ease;
        }

        .brand-content:hover .brand-description::after {
          width: 100px;
        }

        @media (max-width: 1024px) {
          .brand-description::after {
            left: 50%;
            transform: translateX(-50%);
          }
        }

        /* Social Icons */
        .social-icons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        @media (max-width: 1024px) {
          .social-icons {
            justify-content: center;
          }
        }

        .social-icon {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid ${isDark ? "#444" : "#eaeaea"};
          background: ${isDark ? "#2d2d2d" : "#fff"};
          color: ${isDark ? "#aaa" : "#666"};
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          overflow: hidden;
          animation: float 3s ease-in-out infinite;
          animation-delay: calc(var(--i) * 0.2s);
        }

        .social-icon::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: ${isDark ? "#fff" : "#000"};
          transform: scale(0);
          border-radius: 50%;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .social-icon:hover {
          border-color: ${isDark ? "#fff" : "#000"};
          transform: translateY(-5px) scale(1.1);
          box-shadow: ${isDark ? "0 10px 25px rgba(255,255,255,0.15)" : "0 10px 25px rgba(0,0,0,0.15)"};
        }

        .social-icon:hover::before {
          transform: scale(1);
        }

        .social-icon:hover svg {
          color: ${isDark ? "#1a1a1a" : "#fff"};
          position: relative;
          z-index: 1;
          animation: rotate 0.5s ease;
        }

        .social-icon svg {
          position: relative;
          z-index: 1;
          transition: all 0.3s ease;
        }

        /* Newsletter Column */
        .newsletter-col {
          width: 100%;
          display: flex;
          justify-content: flex-end;
          animation: slideInRight 1s ease;
        }

        .newsletter-content {
          max-width: 450px;
          width: 100%;
          transition: all 0.3s ease;
        }

        .newsletter-content:hover {
          transform: translateX(-5px);
        }

        @media (max-width: 1024px) {
          .newsletter-col {
            justify-content: center;
          }
          .newsletter-content {
            text-align: center;
            max-width: 500px;
          }
        }

        .newsletter-title {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: ${isDark ? "#888" : "#999"};
          margin-bottom: 12px;
          transition: all 0.3s ease;
          display: inline-block;
        }

        .newsletter-content:hover .newsletter-title {
          letter-spacing: 3px;
          color: ${isDark ? "#aaa" : "#666"};
        }

        .newsletter-heading {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          font-style: italic;
          color: ${isDark ? "#fff" : "#000"};
          line-height: 1.2;
          margin-bottom: 12px;
          transition: all 0.3s ease;
        }

        .newsletter-content:hover .newsletter-heading {
          transform: scale(1.02);
          color: ${isDark ? "#fff" : "#333"};
        }

        .newsletter-text {
          font-size: 0.9rem;
          color: ${isDark ? "#aaa" : "#666"};
          line-height: 1.6;
          margin-bottom: 24px;
          transition: all 0.3s ease;
        }

        .newsletter-wrapper {
          display: flex;
          border: 1px solid ${isDark ? "#444" : "#eaeaea"};
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          background: ${isDark ? "#2d2d2d" : "#fff"};
          width: 100%;
        }

        .newsletter-wrapper:focus-within {
          border-color: ${isDark ? "#fff" : "#000"};
          box-shadow: ${isDark ? "0 0 0 4px rgba(255,255,255,0.1)" : "0 0 0 4px rgba(0,0,0,0.05)"};
          transform: scale(1.02);
        }

        .newsletter-wrapper:hover {
          border-color: ${isDark ? "#fff" : "#000"};
          transform: translateY(-2px);
          box-shadow: ${isDark ? "0 10px 30px rgba(255,255,255,0.1)" : "0 10px 30px rgba(0,0,0,0.1)"};
        }

        @media (max-width: 768px) {
          .newsletter-wrapper {
            flex-direction: column;
          }
        }

        .newsletter-input {
          flex: 1;
          border: none;
          outline: none;
          padding: 0 18px;
          height: 52px;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          color: ${isDark ? "#fff" : "#000"};
          background: transparent;
          width: 100%;
          transition: all 0.3s ease;
        }

        .newsletter-input:focus {
          background: ${isDark ? "#3d3d3d" : "#fafafa"};
        }

        .newsletter-input::placeholder {
          color: ${isDark ? "#666" : "#999"};
        }

        @media (max-width: 768px) {
          .newsletter-input {
            padding: 0 16px;
            height: 48px;
            border-bottom: 1px solid ${isDark ? "#444" : "#eaeaea"};
          }
        }

        .newsletter-btn {
          padding: 0 32px;
          height: 52px;
          background: ${isDark ? "#fff" : "#000"};
          color: ${isDark ? "#1a1a1a" : "#fff"};
          border: none;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.5px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          white-space: nowrap;
          position: relative;
          overflow: hidden;
        }

        .newsletter-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: ${isDark ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.3)"};
          transform: translate(-50%, -50%);
          transition: width 0.6s ease, height 0.6s ease;
        }

        .newsletter-btn:hover::before {
          width: 300px;
          height: 300px;
        }

        .newsletter-btn:hover {
          background: ${isDark ? "#f0f0f0" : "#333"};
          letter-spacing: 1px;
          transform: translateY(-2px);
          box-shadow: ${isDark ? "0 10px 20px rgba(255,255,255,0.2)" : "0 10px 20px rgba(0,0,0,0.2)"};
        }

        .newsletter-btn:active {
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .newsletter-btn {
            height: 48px;
            width: 100%;
          }
        }

        .trust-badges {
          display: flex;
          gap: 24px;
          margin-top: 24px;
          flex-wrap: wrap;
        }

        @media (max-width: 1024px) {
          .trust-badges {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .trust-badges {
            gap: 16px;
            justify-content: center;
          }
        }

        .trust-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s ease;
          padding: 5px 10px;
          border-radius: 20px;
        }

        .trust-badge:hover {
          background: ${isDark ? "#3d3d3d" : "#f5f5f5"};
          transform: translateY(-2px);
          box-shadow: ${isDark ? "0 5px 15px rgba(255,255,255,0.05)" : "0 5px 15px rgba(0,0,0,0.05)"};
        }

        .trust-badge span:first-child {
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .trust-badge:hover span:first-child {
          transform: scale(1.2);
        }

        .trust-badge span:last-child {
          font-size: 0.7rem;
          color: ${isDark ? "#888" : "#999"};
          font-weight: 400;
          transition: all 0.3s ease;
        }

        .trust-badge:hover span:last-child {
          color: ${isDark ? "#aaa" : "#666"};
        }

        /* Navigation Grid */
        .nav-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          padding: 60px 0;
          border-bottom: 1px solid ${isDark ? "#333" : "#f0f0f0"};
          width: 100%;
        }

        @media (max-width: 1024px) {
          .nav-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        @media (max-width: 768px) {
          .nav-grid {
            grid-template-columns: 1fr;
            gap: 0;
            padding: 40px 0;
          }
        }

        .nav-col {
          width: 100%;
          transition: all 0.3s ease;
        }

        .nav-col:hover {
          transform: translateY(-5px);
        }

        .nav-col-title {
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: ${isDark ? "#fff" : "#000"};
          margin-bottom: 24px;
          transition: all 0.3s ease;
          display: inline-block;
          position: relative;
        }

        .nav-col-title::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: ${isDark ? "#fff" : "#000"};
          transition: width 0.3s ease;
        }

        .nav-col:hover .nav-col-title::after {
          width: 100%;
        }

        .nav-col:hover .nav-col-title {
          letter-spacing: 2px;
        }

        @media (max-width: 768px) {
          .nav-col-title {
            display: none;
          }
        }

        .nav-links {
          display: flex;
          flex-direction: column;
          gap: 16px;
          list-style: none;
        }

        @media (max-width: 768px) {
          .nav-links {
            max-height: 0;
            overflow: hidden;
            margin: 0;
            padding: 0;
            transition: max-height 0.3s ease, margin 0.3s ease, padding 0.3s ease;
          }
          .nav-links.open {
            max-height: 300px;
            margin: 16px 0 20px 0;
          }
        }

        /* Mobile Accordion */
        .accordion-btn {
          display: none;
          width: 100%;
          background: none;
          border: none;
          border-bottom: 1px solid ${isDark ? "#333" : "#f0f0f0"};
          padding: 18px 0;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: ${isDark ? "#fff" : "#000"};
          transition: all 0.3s ease;
        }

        .accordion-btn:hover {
          background: ${isDark ? "#2d2d2d" : "#fafafa"};
          padding-left: 10px;
          padding-right: 10px;
        }

        @media (max-width: 768px) {
          .accordion-btn {
            display: flex;
          }
        }

        .accordion-icon {
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .accordion-icon.open {
          transform: rotate(180deg);
        }

        .accordion-btn:hover .accordion-icon {
          transform: scale(1.2);
        }

        .accordion-btn:hover .accordion-icon.open {
          transform: rotate(180deg) scale(1.2);
        }

        /* App Section */
        .app-section {
          padding: 40px 0;
          border-bottom: 1px solid ${isDark ? "#333" : "#f0f0f0"};
          width: 100%;
        }

        .app-badges {
          display: flex;
          align-items: center;
          gap: 40px;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .app-badges {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }
        }

        @media (max-width: 480px) {
          .app-badges {
            align-items: center;
            text-align: center;
          }
        }

        .app-badge-title {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: ${isDark ? "#888" : "#999"};
          transition: all 0.3s ease;
        }

        .app-badges:hover .app-badge-title {
          letter-spacing: 2px;
          color: ${isDark ? "#aaa" : "#666"};
        }

        .badge-group {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        @media (max-width: 480px) {
          .badge-group {
            justify-content: center;
          }
        }

        .app-badge {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 10px 20px;
          border: 1px solid ${isDark ? "#444" : "#eaeaea"};
          border-radius: 14px;
          background: ${isDark ? "#2d2d2d" : "#fff"};
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          overflow: hidden;
        }

        .app-badge::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"};
          transform: translate(-50%, -50%);
          transition: width 0.6s ease, height 0.6s ease;
        }

        .app-badge:hover::before {
          width: 300px;
          height: 300px;
        }

        .app-badge:hover {
          border-color: ${isDark ? "#fff" : "#000"};
          background: ${isDark ? "#3d3d3d" : "#fafafa"};
          transform: translateY(-4px) scale(1.05);
          box-shadow: ${isDark ? "0 15px 35px rgba(255,255,255,0.1)" : "0 15px 35px rgba(0,0,0,0.1)"};
        }

        .app-badge:active {
          transform: translateY(-2px) scale(1.02);
        }

        .app-badge svg {
          color: ${isDark ? "#fff" : "#000"};
          width: 24px;
          height: 24px;
          transition: all 0.3s ease;
        }

        .app-badge:hover svg {
          transform: scale(1.1) rotate(-5deg);
        }

        .app-badge-content {
          display: flex;
          flex-direction: column;
        }

        .app-badge-sub {
          font-size: 0.55rem;
          color: ${isDark ? "#888" : "#999"};
          line-height: 1;
          transition: all 0.3s ease;
        }

        .app-badge:hover .app-badge-sub {
          color: ${isDark ? "#aaa" : "#666"};
        }

        .app-badge-store {
          font-size: 0.9rem;
          color: ${isDark ? "#fff" : "#000"};
          font-weight: 500;
          line-height: 1.3;
          margin-top: 2px;
          transition: all 0.3s ease;
        }

        .app-badge:hover .app-badge-store {
          color: ${isDark ? "#fff" : "#000"};
          letter-spacing: 0.5px;
        }

        /* Bottom Bar */
        .bottom-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 30px 0;
          gap: 20px;
          flex-wrap: wrap;
          width: 100%;
        }

        @media (max-width: 768px) {
          .bottom-bar {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 15px;
          }
        }

        .copyright {
          font-size: 0.75rem;
          color: ${isDark ? "#888" : "#999"};
          transition: all 0.3s ease;
        }

        .copyright:hover {
          color: ${isDark ? "#aaa" : "#666"};
        }

        .bottom-links {
          display: flex;
          align-items: center;
          gap: 30px;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .bottom-links {
            justify-content: center;
            gap: 20px;
          }
        }

        .bottom-link {
          font-size: 0.75rem;
          color: ${isDark ? "#888" : "#999"};
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          padding: 5px 0;
        }

        .bottom-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: ${isDark ? "#fff" : "#666"};
          transition: width 0.3s ease;
        }

        .bottom-link::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: ${isDark ? "#fff" : "#666"};
          transition: width 0.3s ease;
        }

        .bottom-link:hover {
          color: ${isDark ? "#fff" : "#333"};
          transform: translateY(-2px);
        }

        .bottom-link:hover::before,
        .bottom-link:hover::after {
          width: 100%;
        }

        /* Success Message */
        .success-message {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          background: ${isDark ? "#2d2d2d" : "#f8f8f8"};
          border: 1px solid ${isDark ? "#444" : "#eaeaea"};
          border-radius: 12px;
          animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          width: 100%;
        }

        @media (max-width: 768px) {
          .success-message {
            flex-direction: column;
            text-align: center;
            padding: 20px;
          }
        }

        @keyframes slideIn {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .success-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: ${isDark ? "#fff" : "#000"};
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          animation: pulse 2s infinite;
        }

        .success-icon svg {
          width: 18px;
          height: 18px;
          stroke: ${isDark ? "#1a1a1a" : "#fff"};
          stroke-width: 2.5;
          animation: bounce 2s infinite;
        }

        .success-title {
          font-size: 0.9rem;
          font-weight: 500;
          color: ${isDark ? "#fff" : "#000"};
        }

        .success-text {
          font-size: 0.75rem;
          color: ${isDark ? "#888" : "#999"};
          margin-top: 2px;
        }

        /* Mobile Styles */
        @media (max-width: 480px) {
          .footer-container {
            padding: 0 15px;
          }
          
          .stat-value {
            font-size: 1.6rem;
          }
          
          .stat-label {
            font-size: 0.7rem;
          }
          
          .stat-note {
            font-size: 0.65rem;
          }
          
          .brand-description {
            font-size: 0.85rem;
          }
          
          .newsletter-heading {
            font-size: 1.4rem;
          }
          
          .newsletter-text {
            font-size: 0.85rem;
          }
          
          .trust-badge span:last-child {
            font-size: 0.65rem;
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-container">
          {/* Stats Section */}
          <div ref={statsRef} className="stats-grid">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className="stat-item"
                onMouseEnter={() => setHoveredStat(index)}
                onMouseLeave={() => setHoveredStat(null)}
                style={{
                  opacity: statsVisible ? 1 : 0,
                  transform: statsVisible
                    ? "translateY(0)"
                    : "translateY(20px)",
                  transition: `opacity 0.6s ease ${index * 100}ms, transform 0.6s ease ${index * 100}ms, all 0.3s ease`,
                }}
              >
                <div className="stat-value">
                  <Counter
                    target={stat.value}
                    suffix={stat.suffix}
                    run={statsVisible}
                    delay={index * 100}
                  />
                </div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-note">{stat.note}</div>
              </div>
            ))}
          </div>

          {/* Top Section */}
          <div ref={topRef} className="top-section">
            {/* Brand Column */}
            <div
              className="brand-col"
              style={{
                opacity: topVisible ? 1 : 0,
                transform: topVisible ? "translateX(0)" : "translateX(-20px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
              }}
            >
              <div className="brand-content">
                <a href="/" className="logo">
                  <div className="logo-icon">
                    <span>S</span>
                  </div>
                  <div>
                    <div className="logo-text">StyleSphere</div>
                    <div className="logo-tagline">AI Fashion Intelligence</div>
                  </div>
                </a>

                <p className="brand-description">
                  Discover your personal style with the power of AI. Curated
                  outfits, virtual try-ons, and trend intelligence — all in one
                  place.
                </p>

                <div className="social-icons">
                  {SOCIALS.map((social, index) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="social-icon"
                      title={social.label}
                      style={{
                        opacity: topVisible ? 1 : 0,
                        transform: topVisible
                          ? "translateY(0)"
                          : "translateY(10px)",
                        transition: `opacity 0.5s ease ${300 + index * 50}ms, transform 0.5s ease ${300 + index * 50}ms, all 0.3s ease`,
                        animationDelay: `${index * 0.2}s`,
                      }}
                      onMouseEnter={() => setHoveredSocial(index)}
                      onMouseLeave={() => setHoveredSocial(null)}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Newsletter Column */}
            <div
              className="newsletter-col"
              style={{
                opacity: topVisible ? 1 : 0,
                transform: topVisible ? "translateX(0)" : "translateX(20px)",
                transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
              }}
            >
              <div className="newsletter-content">
                <div className="newsletter-title">Stay in the loop</div>
                <h3 className="newsletter-heading">Style drops & AI updates</h3>
                <p className="newsletter-text">
                  Weekly outfit inspiration, trend reports, and early access to
                  AI features — straight to your inbox.
                </p>

                {subscribed ? (
                  <div className="success-message">
                    <div className="success-icon">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div>
                      <div className="success-title">You're subscribed!</div>
                      <div className="success-text">
                        Welcome to the StyleSphere community.
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="newsletter-wrapper">
                      <input
                        type="email"
                        className="newsletter-input"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        onKeyDown={(e) => e.key === "Enter" && subscribe()}
                      />
                      <button className="newsletter-btn" onClick={subscribe}>
                        Subscribe
                      </button>
                    </div>

                    <div className="trust-badges">
                      <div className="trust-badge">
                        <span>🔒</span>
                        <span>Secure & Private</span>
                      </div>
                      <div className="trust-badge">
                        <span>✨</span>
                        <span>Weekly Drops</span>
                      </div>
                      <div className="trust-badge">
                        <span>🎁</span>
                        <span>Exclusive Perks</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Grid */}
          <div ref={gridRef} className="nav-grid">
            {NAV_COLS.map((col, colIndex) => {
              const isOpen = openCol === col.title;
              return (
                <div key={col.title} className="nav-col">
                  {/* Desktop Title */}
                  <p
                    className="nav-col-title"
                    style={{
                      opacity: gridVisible ? 1 : 0,
                      transform: gridVisible
                        ? "translateY(0)"
                        : "translateY(10px)",
                      transition: `opacity 0.5s ease ${colIndex * 80}ms, transform 0.5s ease ${colIndex * 80}ms`,
                    }}
                  >
                    {col.title}
                  </p>

                  {/* Mobile Accordion */}
                  <button
                    className="accordion-btn"
                    onClick={() => setOpenCol(isOpen ? null : col.title)}
                  >
                    {col.title}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`accordion-icon ${isOpen ? "open" : ""}`}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {/* Links */}
                  <ul className={`nav-links ${isOpen ? "open" : ""}`}>
                    {col.links.map((link, linkIndex) => (
                      <FLink
                        key={link.label}
                        label={link.label}
                        href={link.href}
                        visible={gridVisible}
                        delay={colIndex * 70 + linkIndex * 40}
                      />
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* App Badges */}
          <div className="app-section">
            <div className="app-badges">
              <span className="app-badge-title">Get the app</span>
              <div className="badge-group">
                <a
                  href="#"
                  className="app-badge"
                  onMouseEnter={() => setHoveredBadge("apple")}
                  onMouseLeave={() => setHoveredBadge(null)}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="app-badge-content">
                    <span className="app-badge-sub">Download on the</span>
                    <span className="app-badge-store">App Store</span>
                  </div>
                </a>
                <a
                  href="#"
                  className="app-badge"
                  onMouseEnter={() => setHoveredBadge("google")}
                  onMouseLeave={() => setHoveredBadge(null)}
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.18 23.76c.3.17.64.24.99.2l.06-.02L13.5 12 4.23.06l-.05-.02a1.31 1.31 0 0 0-1.31 1.31v21.3c0 .5.12.82.31 1.11zM16.54 8.97l2.29-1.32-2.35-4.07-2.37 2.37 2.43 3zM5.56 1.73l9.28 5.36-2.28 2.28L5.56 1.73zM5.56 22.27l7-7 2.28 2.28-9.28 5.36v-.64zM18.83 10.35l-2.29 1.32-2.43 2.99 2.37 2.37 2.35-4.07c.32-.56.32-2.05 0-2.61z" />
                  </svg>
                  <div className="app-badge-content">
                    <span className="app-badge-sub">Get it on</span>
                    <span className="app-badge-store">Google Play</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="bottom-bar">
            <p className="copyright">
              © {new Date().getFullYear()} StyleSphere. All rights reserved.
            </p>
            <div className="bottom-links">
              <a href="#" className="bottom-link">
                Privacy Policy
              </a>
              <a href="#" className="bottom-link">
                Terms of Service
              </a>
              <a href="#" className="bottom-link">
                Cookie Settings
              </a>
              <a href="#" className="bottom-link">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
