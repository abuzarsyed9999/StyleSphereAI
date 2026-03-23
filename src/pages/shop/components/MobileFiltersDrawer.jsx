// src/pages/shop/components/MobileFiltersDrawer.jsx
import { useTheme } from "../../../context/ThemeContext";
import FiltersSidebar from "./FiltersSidebar";

export default function MobileFiltersDrawer({
  open,
  onClose,
  filters,
  onChange,
  onClear,
  productCounts,
}) {
  const { isDark } = useTheme();

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
          background: "rgba(0,0,0,.6)",
          backdropFilter: "blur(4px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity .3s ease",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 9999,
          width: "min(85vw, 360px)",
          background: isDark ? "#1a1a1a" : "#ffffff",
          boxShadow: "4px 0 30px rgba(0,0,0,.2)",
          overflowY: "auto",
          transform: open ? "translateX(0)" : "translateX(-100%)",
          transition: "transform .3s cubic-bezier(.4,0,.2,1)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 20px",
            borderBottom: `1px solid ${isDark ? "#333" : "#e8e6e2"}`,
            position: "sticky",
            top: 0,
            background: isDark ? "#1a1a1a" : "#ffffff",
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontFamily: "'DM Sans',sans-serif",
              fontSize: ".9rem",
              fontWeight: 600,
              color: isDark ? "#fff" : "#1a1a1a",
            }}
          >
            Filters
          </span>
          <button
            onClick={onClose}
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              border: `1px solid ${isDark ? "#444" : "#e5e3df"}`,
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: isDark ? "#fff" : "#1a1a1a",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#e85d04";
              e.currentTarget.style.color = "#fff";
              e.currentTarget.style.borderColor = "#e85d04";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a";
              e.currentTarget.style.borderColor = isDark ? "#444" : "#e5e3df";
            }}
          >
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Filters */}
        <div style={{ padding: "8px 20px 100px" }}>
          <FiltersSidebar
            filters={filters}
            onChange={onChange}
            onClear={onClear}
            productCounts={productCounts}
            isMobile={true}
          />
        </div>

        {/* Sticky footer */}
        <div
          style={{
            position: "sticky",
            bottom: 0,
            background: isDark ? "#1a1a1a" : "#ffffff",
            borderTop: `1px solid ${isDark ? "#333" : "#e8e6e2"}`,
            padding: "16px 20px",
            display: "flex",
            gap: 12,
          }}
        >
          <button
            onClick={onClear}
            style={{
              flex: 1,
              height: 44,
              borderRadius: 9,
              border: `1px solid ${isDark ? "#444" : "#e5e3df"}`,
              background: "transparent",
              color: isDark ? "#aaa" : "#555",
              fontFamily: "'DM Sans',sans-serif",
              fontSize: ".78rem",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = isDark ? "#333" : "#f5f5f5";
              e.currentTarget.style.color = "#e85d04";
              e.currentTarget.style.borderColor = "#e85d04";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = isDark ? "#aaa" : "#555";
              e.currentTarget.style.borderColor = isDark ? "#444" : "#e5e3df";
            }}
          >
            Clear All
          </button>
          <button
            onClick={onClose}
            style={{
              flex: 2,
              height: 44,
              borderRadius: 9,
              border: "none",
              background: "#e85d04",
              color: "#fff",
              fontFamily: "'DM Sans',sans-serif",
              fontSize: ".78rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#c1440e";
              e.currentTarget.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#e85d04";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            View Results
          </button>
        </div>
      </div>
    </>
  );
}
