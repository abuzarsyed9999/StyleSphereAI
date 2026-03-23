// src/pages/home/components/Reveal.jsx
import { useReveal } from "../data/homeUtils";

export function Reveal({ children, delay = 0, y = 26, style: sx = {} }) {
  const [ref, vis] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity .72s ease ${delay}ms, transform .72s cubic-bezier(.4,0,.2,1) ${delay}ms`,
        ...sx,
      }}
    >
      {children}
    </div>
  );
}
