// import { useRef, useEffect, useState } from "react";
import { STATS } from "../data/homeData";
import { useReveal, PAD } from "../data/homeUtils";

function StatItem({ stat, index, visible }) {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "clamp(16px,2.5vw,28px) clamp(10px,2vw,20px)",
        borderRight:
          index < STATS.length - 1 ? "1px solid rgba(255,255,255,.1)" : "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity .7s ease ${index * 120}ms, transform .7s ease ${index * 120}ms`,
      }}
    >
      <p
        style={{
          fontFamily: "'DM Serif Display',serif",
          fontSize: "clamp(1.8rem,4vw,3rem)",
          fontStyle: "italic",
          color: "#fff",
          lineHeight: 1,
          marginBottom: 10,
        }}
      >
        {stat.num}
      </p>
      <p
        style={{
          fontFamily: "'DM Sans',sans-serif",
          fontSize: ".72rem",
          fontWeight: 600,
          letterSpacing: ".16em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,.6)",
          marginBottom: 5,
        }}
      >
        {stat.label}
      </p>
      <p
        style={{
          fontFamily: "'DM Sans',sans-serif",
          fontSize: ".66rem",
          color: "rgba(255,255,255,.35)",
        }}
      >
        {stat.sub}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const [ref, visible] = useReveal(0.2);

  return (
    <section
      ref={ref}
      style={{
        padding: `clamp(44px,6vw,80px) ${PAD}`,
        background: "var(--ss-ink,#1a1a1a)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 0,
        }}
      >
        {STATS.map((stat, i) => (
          <StatItem key={i} stat={stat} index={i} visible={visible} />
        ))}
      </div>

      <style>{`
        @media(max-width:760px){
          #stats-grid { grid-template-columns:repeat(2,1fr) !important; }
          #stats-grid > div:nth-child(2) { border-right:none !important; }
          #stats-grid > div:nth-child(3),
          #stats-grid > div:nth-child(4) { border-top:1px solid rgba(255,255,255,.1); }
        }
        @media(max-width:420px){
          #stats-grid { grid-template-columns:1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
