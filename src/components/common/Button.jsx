import { useState, useRef, useEffect, useCallback, forwardRef } from "react";
import { Link } from "react-router-dom";

/* ─────────────────────────────────────────────
   STYLE CONFIGURATION
───────────────────────────────────────────── */
const SIZE = {
  xs: {
    height: 30,
    px: 12,
    fontSize: "0.62rem",
    gap: 5,
    iconSize: 12,
    letterSpacing: "0.04em",
  },
  sm: {
    height: 36,
    px: 16,
    fontSize: "0.70rem",
    gap: 6,
    iconSize: 14,
    letterSpacing: "0.04em",
  },
  md: {
    height: 44,
    px: 22,
    fontSize: "0.76rem",
    gap: 7,
    iconSize: 15,
    letterSpacing: "0.05em",
  },
  lg: {
    height: 52,
    px: 28,
    fontSize: "0.82rem",
    gap: 8,
    iconSize: 16,
    letterSpacing: "0.05em",
  },
  xl: {
    height: 60,
    px: 36,
    fontSize: "0.88rem",
    gap: 10,
    iconSize: 18,
    letterSpacing: "0.06em",
  },
};

const VARIANT = {
  primary: {
    bg: "#1a1a1a",
    color: "#fff",
    border: "1px solid #1a1a1a",
    hoverBg: "#2e2e2e",
    hoverColor: "#fff",
    hoverBorder: "#2e2e2e",
    hoverShadow: "0 8px 28px rgba(26,26,26,0.22)",
    rippleColor: "rgba(255,255,255,0.18)",
    focusRing: "2px solid #1a1a1a",
  },
  secondary: {
    bg: "#f6f5f3",
    color: "#1a1a1a",
    border: "1px solid #e5e3df",
    hoverBg: "#eceae6",
    hoverColor: "#1a1a1a",
    hoverBorder: "#d4d2ce",
    hoverShadow: "0 6px 20px rgba(0,0,0,0.07)",
    rippleColor: "rgba(26,26,26,0.08)",
    focusRing: "2px solid #1a1a1a",
  },
  outline: {
    bg: "transparent",
    color: "#1a1a1a",
    border: "1px solid #1a1a1a",
    hoverBg: "#1a1a1a",
    hoverColor: "#fff",
    hoverBorder: "#1a1a1a",
    hoverShadow: "0 6px 22px rgba(26,26,26,0.16)",
    rippleColor: "rgba(255,255,255,0.15)",
    focusRing: "2px solid #1a1a1a",
  },
  ghost: {
    bg: "transparent",
    color: "#555",
    border: "1px solid transparent",
    hoverBg: "#f6f5f3",
    hoverColor: "#1a1a1a",
    hoverBorder: "transparent",
    hoverShadow: "none",
    rippleColor: "rgba(26,26,26,0.06)",
    focusRing: "2px solid #1a1a1a",
  },
  danger: {
    bg: "#fff",
    color: "#c0392b",
    border: "1px solid #e8c4c0",
    hoverBg: "#c0392b",
    hoverColor: "#fff",
    hoverBorder: "#c0392b",
    hoverShadow: "0 6px 22px rgba(192,57,43,0.22)",
    rippleColor: "rgba(255,255,255,0.18)",
    focusRing: "2px solid #c0392b",
  },
  ai: {
    bg: "linear-gradient(135deg, #1a1a1a 0%, #3a3a3a 100%)",
    color: "#fff",
    border: "1px solid transparent",
    hoverBg: "linear-gradient(135deg, #111 0%, #2a2a2a 100%)",
    hoverColor: "#fff",
    hoverBorder: "transparent",
    hoverShadow: "0 10px 32px rgba(26,26,26,0.28)",
    rippleColor: "rgba(255,255,255,0.15)",
    focusRing: "2px solid #1a1a1a",
    shimmer: true,
  },
};

/* ─────────────────────────────────────────────
   RIPPLE HOOK
───────────────────────────────────────────── */
function useRipple() {
  const [ripples, setRipples] = useState([]);
  const containerRef = useRef(null);

  const addRipple = useCallback((e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX || rect.left + rect.width / 2) - rect.left;
    const y = (e.clientY || rect.top + rect.height / 2) - rect.top;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 700);
  }, []);

  return { ripples, addRipple, containerRef };
}

/* ─────────────────────────────────────────────
   SPINNER COMPONENT
───────────────────────────────────────────── */
function Spinner({ size = 15, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      style={{ animation: "ss-btn-spin 0.75s linear infinite", flexShrink: 0 }}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
      <path d="M12 3a9 9 0 0 1 9 9" strokeOpacity="1" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   MAIN BUTTON COMPONENT
───────────────────────────────────────────── */
const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    loading = false,
    disabled = false,
    fullWidth = false,
    pill = false,
    onClick,
    href,
    className = "",
    style: extraStyle = {},
    "aria-label": ariaLabel,
    ...rest
  },
  ref,
) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const { ripples, addRipple, containerRef } = useRipple();

  const v = VARIANT[variant] || VARIANT.primary;
  const s = SIZE[size] || SIZE.md;
  const isDisabled = disabled || loading;
  const borderRadius = pill ? 999 : size === "xs" || size === "sm" ? 7 : 9;

  const handleClick = useCallback(
    (e) => {
      if (isDisabled) return;
      addRipple(e);
      onClick?.(e);
    },
    [isDisabled, addRipple, onClick],
  );

  const handleKeyDown = useCallback(
    (e) => {
      if ((e.key === "Enter" || e.key === " ") && !isDisabled) {
        e.preventDefault();
        addRipple(e);
        onClick?.(e);
      }
    },
    [isDisabled, addRipple, onClick],
  );

  const baseStyle = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    height: s.height,
    paddingLeft: s.px,
    paddingRight: s.px,
    width: fullWidth ? "100%" : "auto",
    minWidth: fullWidth ? "100%" : undefined,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: s.fontSize,
    fontWeight: 500,
    letterSpacing: s.letterSpacing,
    textTransform: "uppercase",
    textDecoration: "none",
    color: hovered && !isDisabled ? v.hoverColor : v.color,
    border:
      hovered && !isDisabled
        ? `1px solid ${v.hoverBorder.replace("1px solid ", "")}`
        : v.border,
    borderRadius,
    cursor: isDisabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    overflow: "hidden",
    outline: "none",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxShadow: hovered && !isDisabled ? v.hoverShadow : "none",
    transform: pressed && !isDisabled ? "scale(0.97)" : "scale(1)",
    transition: [
      "background 0.22s ease",
      "color 0.22s ease",
      "border-color 0.22s ease",
      "box-shadow 0.25s ease",
      "transform 0.15s cubic-bezier(0.34,1.56,0.64,1)",
      "opacity 0.2s ease",
      "letter-spacing 0.25s ease",
    ].join(", "),
    background: hovered && !isDisabled ? v.hoverBg : v.bg,
    ...extraStyle,
  };

  const Tag = href && !isDisabled ? Link : "button";
  const tagProps =
    href && !isDisabled
      ? { to: href, ...rest }
      : { type: "button", disabled: isDisabled, ...rest };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

        @keyframes ss-btn-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes ss-ripple {
          from { transform: scale(0); opacity: 1; }
          to   { transform: scale(4); opacity: 0; }
        }
        @keyframes ss-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        /* Focus styles for accessibility */
        .ss-btn:focus-visible {
          outline: ${v.focusRing};
          outline-offset: 2px;
        }
      `}</style>

      <Tag
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={`ss-btn ${className}`}
        style={baseStyle}
        onMouseEnter={() => !isDisabled && setHovered(true)}
        onMouseLeave={() => {
          if (!isDisabled) {
            setHovered(false);
            setPressed(false);
          }
        }}
        onMouseDown={() => !isDisabled && setPressed(true)}
        onMouseUp={() => !isDisabled && setPressed(false)}
        onTouchStart={() => !isDisabled && setPressed(true)}
        onTouchEnd={() => !isDisabled && setPressed(false)}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-label={loading ? `${ariaLabel || children} - Loading` : ariaLabel}
        aria-busy={loading}
        aria-disabled={isDisabled}
        {...tagProps}
      >
        {/* AI shimmer overlay */}
        {variant === "ai" && !isDisabled && (
          <span
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              background:
                "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)",
              backgroundSize: "200% 100%",
              animation: "ss-shimmer 2.4s linear infinite",
              borderRadius: "inherit",
              pointerEvents: "none",
            }}
            aria-hidden="true"
          />
        )}

        {/* Ripple effects */}
        {ripples.map((rp) => (
          <span
            key={rp.id}
            style={{
              position: "absolute",
              left: rp.x,
              top: rp.y,
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: v.rippleColor,
              transform: "scale(0)",
              transformOrigin: "center",
              animation: "ss-ripple 0.65s ease-out forwards",
              pointerEvents: "none",
              zIndex: 1,
              marginLeft: -5,
              marginTop: -5,
            }}
            aria-hidden="true"
          />
        ))}

        {/* Content wrapper */}
        <span
          style={{
            position: "relative",
            zIndex: 2,
            display: "inline-flex",
            alignItems: "center",
            gap: s.gap,
            opacity: loading ? 0 : 1,
            transition: "opacity 0.15s",
          }}
        >
          {leftIcon && !loading && (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
                width: s.iconSize,
                height: s.iconSize,
              }}
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}
          <span className="ss-btn-text">{children}</span>
          {rightIcon && !loading && (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
                width: s.iconSize,
                height: s.iconSize,
                transform:
                  hovered && !isDisabled ? "translateX(3px)" : "translateX(0)",
                transition: "transform 0.22s ease",
              }}
              aria-hidden="true"
            >
              {rightIcon}
            </span>
          )}
        </span>

        {/* Loading overlay */}
        {loading && (
          <span
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
            aria-hidden="true"
          >
            <Spinner size={s.iconSize + 1} color={baseStyle.color} />
            <span
              style={{
                fontFamily: "'DM Sans',sans-serif",
                fontSize: s.fontSize,
                fontWeight: 500,
                letterSpacing: s.letterSpacing,
                textTransform: "uppercase",
              }}
            >
              Loading…
            </span>
          </span>
        )}
      </Tag>
    </>
  );
});

/* ─────────────────────────────────────────────
   ICON BUTTON (Square/Circle Icon-Only)
───────────────────────────────────────────── */
export function IconButton({
  icon,
  variant = "secondary",
  size = "md",
  pill = false,
  disabled = false,
  loading = false,
  onClick,
  title,
  "aria-label": ariaLabel,
  style: extraStyle = {},
  ...rest
}) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const { ripples, addRipple, containerRef } = useRipple();

  const v = VARIANT[variant] || VARIANT.secondary;
  const dim = { xs: 28, sm: 34, md: 40, lg: 48, xl: 56 }[size] || 40;
  const iconSize = { xs: 12, sm: 13, md: 15, lg: 17, xl: 20 }[size] || 15;
  const isDisabled = disabled || loading;

  return (
    <button
      ref={containerRef}
      title={title}
      disabled={isDisabled}
      aria-label={ariaLabel || title}
      aria-busy={loading}
      onClick={(e) => {
        if (!isDisabled) {
          addRipple(e);
          onClick?.(e);
        }
      }}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !isDisabled) {
          e.preventDefault();
          addRipple(e);
          onClick?.(e);
        }
      }}
      onMouseEnter={() => !isDisabled && setHovered(true)}
      onMouseLeave={() => {
        if (!isDisabled) {
          setHovered(false);
          setPressed(false);
        }
      }}
      onMouseDown={() => !isDisabled && setPressed(true)}
      onMouseUp={() => !isDisabled && setPressed(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        width: dim,
        height: dim,
        flexShrink: 0,
        borderRadius: pill ? 999 : Math.round(dim * 0.24),
        border:
          hovered && !isDisabled
            ? `1px solid ${v.hoverBorder.replace("1px solid ", "")}`
            : v.border,
        background: hovered && !isDisabled ? v.hoverBg : v.bg,
        color: hovered && !isDisabled ? v.hoverColor : v.color,
        cursor: isDisabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: hovered && !isDisabled ? v.hoverShadow : "none",
        transform:
          pressed && !isDisabled
            ? "scale(0.92)"
            : hovered && !isDisabled
              ? "scale(1.06)"
              : "scale(1)",
        transition: "all 0.22s cubic-bezier(0.34,1.56,0.64,1)",
        outline: "none",
        WebkitTapHighlightColor: "transparent",
        ...extraStyle,
      }}
      {...rest}
    >
      {ripples.map((rp) => (
        <span
          key={rp.id}
          style={{
            position: "absolute",
            left: rp.x,
            top: rp.y,
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: v.rippleColor,
            transform: "scale(0)",
            transformOrigin: "center",
            animation: "ss-ripple 0.6s ease-out forwards",
            pointerEvents: "none",
            zIndex: 1,
            marginLeft: -4,
            marginTop: -4,
          }}
          aria-hidden="true"
        />
      ))}
      <span
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: iconSize,
          height: iconSize,
        }}
      >
        {loading ? <Spinner size={iconSize} /> : icon}
      </span>
    </button>
  );
}

/* ─────────────────────────────────────────────
   BUTTON GROUP (Connected Row)
───────────────────────────────────────────── */
export function ButtonGroup({ children, size = "md", fullWidth = false }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        width: fullWidth ? "100%" : "auto",
      }}
    >
      {Array.isArray(children)
        ? children.map((child, i) => {
            if (!child) return null;
            const isFirst = i === 0;
            const isLast = i === children.length - 1;
            return (
              <div
                key={i}
                style={{ flex: fullWidth ? 1 : "none", display: "flex" }}
              >
                <div
                  style={{
                    display: "contents",
                    borderRadius: isFirst
                      ? "9px 0 0 9px"
                      : isLast
                        ? "0 9px 9px 0"
                        : "0",
                    marginLeft: isFirst ? 0 : -1,
                  }}
                >
                  {child}
                </div>
              </div>
            );
          })
        : children}
    </div>
  );
}

export default Button;
