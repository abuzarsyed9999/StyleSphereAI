// src/pages/home/components/SectionHead.jsx
export function SectionHead({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
}) {
  return (
    <div
      style={{
        marginBottom: "clamp(24px,4vw,44px)",
        textAlign: center ? "center" : "left",
      }}
    >
      {eyebrow && (
        <p
          style={{
            fontSize: ".54rem",
            fontWeight: 600,
            letterSpacing: ".44em",
            textTransform: "uppercase",
            marginBottom: 10,
            fontFamily: "'DM Sans',sans-serif",
            color: light ? "rgba(255,255,255,.45)" : "var(--ss-ink-4,#aaa)",
          }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        style={{
          fontFamily: "'DM Serif Display',serif",
          fontSize: "clamp(1.65rem,3.5vw,2.7rem)",
          fontStyle: "italic",
          fontWeight: 400,
          color: light ? "#fff" : "var(--ss-ink,#1a1a1a)",
          lineHeight: 1.08,
          marginBottom: subtitle ? 12 : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: "clamp(.82rem,1.2vw,.94rem)",
            fontWeight: 300,
            lineHeight: 1.72,
            maxWidth: 540,
            fontFamily: "'DM Sans',sans-serif",
            color: light ? "rgba(255,255,255,.6)" : "var(--ss-ink-3,#888)",
            margin: center ? "0 auto" : 0,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
