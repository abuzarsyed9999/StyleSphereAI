// src/pages/home/data/homeUtils.js
// PURE UTILITIES - NO JSX ALLOWED HERE!
import { useState, useEffect, useRef } from "react";

/* ── Inject global keyframes once ── */
let _injected = false;
export function injectHomeStyles() {
  if (_injected || typeof document === "undefined") return;
  _injected = true;
  const s = document.createElement("style");
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
    html { scroll-behavior:smooth; }
    body { font-family:'DM Sans',sans-serif; }
    @keyframes hsFadeUp   { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:none} }
    @keyframes hsFloat    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes hsPulse    { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.8)} }
    @keyframes hsShimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes hsSkeleton { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
    @keyframes hsAdded    { 0%{transform:scale(.86);opacity:0} 60%{transform:scale(1.05)} 100%{transform:scale(1);opacity:1} }
    ::-webkit-scrollbar       { width:5px; }
    ::-webkit-scrollbar-track { background:var(--ss-bg-2,#f8f7f5); }
    ::-webkit-scrollbar-thumb { background:var(--ss-border-2,#d4d2ce); border-radius:3px; }
  `;
  document.head.appendChild(s);
}

/* ── Scroll-reveal hook ── */
export function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVis(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

/* ── Button base styles (as object, not component) ── */
export const buttonBaseStyles = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  height: 50,
  padding: "0 30px",
  borderRadius: 999,
  fontFamily: "'DM Sans',sans-serif",
  fontSize: ".76rem",
  fontWeight: 500,
  letterSpacing: ".1em",
  textTransform: "uppercase",
  cursor: "pointer",
  textDecoration: "none",
  flexShrink: 0,
  transition: "all .26s cubic-bezier(.34,1.56,.64,1)",
};

/* ── Icon SVG strings (for use in components) ── */
export const arrowIconSVG = (size = 14) =>
  `<svg width="${size}" height="${size}" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

export const heartIconSVG = (filled = false, size = 14) =>
  `<svg width="${size}" height="${size}" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

export const cartIconSVG = (size = 13) =>
  `<svg width="${size}" height="${size}" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`;

export const checkIconSVG = (size = 13) =>
  `<svg width="${size}" height="${size}" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`;

export const starIconSVG = (size = 12) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`;

export const PAD = "clamp(20px,5vw,80px)";
