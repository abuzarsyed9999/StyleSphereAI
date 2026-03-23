// src/pages/shop/components/ShopToolbar.jsx
import { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { SORT_OPTIONS } from "../data/shopData";

/* ── Active filter chip ── */
function Chip({ label, onRemove }) {
  const [hov, setHov] = useState(false);
  const { isDark } = useTheme();

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 32,
        padding: "0 12px 0 14px",
        borderRadius: 999,
        border: `2px solid ${hov ? "#e85d04" : isDark ? "#444" : "#d4d2ce"}`,
        background: hov ? "#e85d04" : isDark ? "#1f2937" : "#fff",
        color: hov ? "#fff" : isDark ? "#fff" : "#1a1a1a",
        transition: "all .2s ease",
        cursor: "default",
        transform: hov ? "scale(1.05)" : "scale(1)",
      }}
    >
      <span
        style={{
          fontFamily: "'DM Sans',sans-serif",
          fontSize: ".7rem",
          fontWeight: 500,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
      <button
        onClick={onRemove}
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          border: "none",
          background: hov
            ? "rgba(255,255,255,.2)"
            : isDark
              ? "#4b5563"
              : "#f0f0f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          flexShrink: 0,
          padding: 0,
          color: "inherit",
          transition: "background .15s",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "rgba(255,255,255,.3)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = hov
            ? "rgba(255,255,255,.2)"
            : isDark
              ? "#4b5563"
              : "#f0f0f0")
        }
      >
        <svg
          width="9"
          height="9"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}

/* ── View toggle button ── */
function ViewBtn({ active, onClick, children }) {
  const { isDark } = useTheme();

  return (
    <button
      onClick={onClick}
      style={{
        width: 38,
        height: 38,
        borderRadius: 8,
        border: `2px solid ${active ? "#e85d04" : isDark ? "#444" : "#e5e3df"}`,
        background: active ? "#e85d04" : "transparent",
        color: active ? "#fff" : isDark ? "#aaa" : "#888",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "all .2s ease",
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.background = isDark ? "#374151" : "#f5f5f5";
          e.currentTarget.style.borderColor = "#e85d04";
          e.currentTarget.style.color = "#e85d04";
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.borderColor = isDark ? "#444" : "#e5e3df";
          e.currentTarget.style.color = isDark ? "#aaa" : "#888";
        }
      }}
    >
      {children}
    </button>
  );
}

export default function ShopToolbar({
  total,
  view,
  onViewChange,
  sort,
  onSortChange,
  filters,
  onRemoveFilter,
  onClearAll,
  onMobileFilterOpen,
}) {
  const { isDark } = useTheme();
  const [sortOpen, setSortOpen] = useState(false);

  /* Build chip list from active filters */
  const chips = [];
  (filters.categories || []).forEach((c) =>
    chips.push({ label: c, key: "categories", val: c }),
  );
  (filters.brands || []).forEach((b) =>
    chips.push({ label: b, key: "brands", val: b }),
  );
  (filters.sizes || []).forEach((s) =>
    chips.push({ label: `Size ${s}`, key: "sizes", val: s }),
  );
  (filters.priceRanges || []).forEach((p) =>
    chips.push({ label: p, key: "priceRanges", val: p }),
  );
  if (filters.minRating)
    chips.push({
      label: `${filters.minRating}★ & up`,
      key: "minRating",
      val: null,
    });
  if (filters.maxPrice && filters.maxPrice < 600)
    chips.push({
      label: `Under $${filters.maxPrice}`,
      key: "maxPrice",
      val: 600,
    });

  const currentSort =
    SORT_OPTIONS.find((o) => o.value === sort) || SORT_OPTIONS[0];

  return (
    <div style={{ marginBottom: "clamp(20px, 3vw, 28px)" }}>
      {/* ── Top row ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 15,
          flexWrap: "wrap",
        }}
      >
        {/* Left: count + mobile filter btn */}
        <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
          {/* Mobile filter button */}
          <button
            onClick={onMobileFilterOpen}
            style={{
              display: "none",
              alignItems: "center",
              gap: 8,
              height: 38,
              padding: "0 18px",
              borderRadius: 8,
              border: `2px solid ${isDark ? "#444" : "#e5e3df"}`,
              background: "transparent",
              color: isDark ? "#fff" : "#1a1a1a",
              fontFamily: "'DM Sans',sans-serif",
              fontSize: ".74rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all .2s",
            }}
            className="mobile-filter-btn"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#e85d04";
              e.currentTarget.style.color = "#e85d04";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = isDark ? "#444" : "#e5e3df";
              e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a";
            }}
          >
            <svg
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="8" y1="12" x2="16" y2="12" />
              <line x1="11" y1="18" x2="13" y2="18" />
            </svg>
            Filters {chips.length > 0 && `(${chips.length})`}
          </button>

          <p
            style={{
              fontFamily: "'DM Sans',sans-serif",
              fontSize: ".82rem",
              color: isDark ? "#aaa" : "#666",
            }}
          >
            <span
              style={{ fontWeight: 700, color: isDark ? "#fff" : "#1a1a1a" }}
            >
              {total}
            </span>{" "}
            products found
          </p>
        </div>

        {/* Right: sort + view toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Sort dropdown */}
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setSortOpen((o) => !o)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                height: 38,
                padding: "0 16px",
                borderRadius: 8,
                border: `2px solid ${isDark ? "#444" : "#e5e3df"}`,
                background: "transparent",
                color: isDark ? "#fff" : "#1a1a1a",
                fontFamily: "'DM Sans',sans-serif",
                fontSize: ".76rem",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all .2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = "#e85d04")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = isDark
                  ? "#444"
                  : "#e5e3df")
              }
            >
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M3 6h18M7 12h10M11 18h2" />
              </svg>
              {currentSort.label}
              <svg
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                style={{
                  transform: sortOpen ? "rotate(180deg)" : "none",
                  transition: "transform .2s",
                }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {sortOpen && (
              <>
                <div
                  onClick={() => setSortOpen(false)}
                  style={{ position: "fixed", inset: 0, zIndex: 10 }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 8px)",
                    right: 0,
                    zIndex: 20,
                    background: isDark ? "#1f2937" : "#fff",
                    border: `1px solid ${isDark ? "#374151" : "#e8e6e2"}`,
                    borderRadius: 12,
                    overflow: "hidden",
                    boxShadow: "0 8px 32px rgba(0,0,0,.15)",
                    minWidth: 200,
                  }}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        onSortChange(opt.value);
                        setSortOpen(false);
                      }}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 16px",
                        border: "none",
                        background:
                          sort === opt.value
                            ? isDark
                              ? "#374151"
                              : "#f8f7f5"
                            : "transparent",
                        color:
                          sort === opt.value
                            ? "#e85d04"
                            : isDark
                              ? "#d1d5db"
                              : "#555",
                        fontFamily: "'DM Sans',sans-serif",
                        fontSize: ".78rem",
                        fontWeight: sort === opt.value ? 600 : 400,
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all .15s",
                      }}
                      onMouseEnter={(e) => {
                        if (sort !== opt.value) {
                          e.currentTarget.style.background = isDark
                            ? "#374151"
                            : "#f8f7f5";
                          e.currentTarget.style.color = "#e85d04";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (sort !== opt.value) {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.color = isDark
                            ? "#d1d5db"
                            : "#555";
                        }
                      }}
                    >
                      {opt.label}
                      {sort === opt.value && (
                        <svg
                          width="14"
                          height="14"
                          fill="none"
                          stroke="#e85d04"
                          strokeWidth="2.5"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* View toggle */}
          <div style={{ display: "flex", gap: 5 }}>
            <ViewBtn
              active={view === "grid2"}
              onClick={() => onViewChange("grid2")}
            >
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="3" width="8" height="8" />
                <rect x="13" y="3" width="8" height="8" />
                <rect x="3" y="13" width="8" height="8" />
                <rect x="13" y="13" width="8" height="8" />
              </svg>
            </ViewBtn>
            <ViewBtn
              active={view === "grid3"}
              onClick={() => onViewChange("grid3")}
            >
              <svg
                width="14"
                height="14"
                fill="currentColor"
                viewBox="0 0 14 14"
              >
                <rect x="0" y="0" width="4" height="4" rx="0.5" />
                <rect x="5" y="0" width="4" height="4" rx="0.5" />
                <rect x="10" y="0" width="4" height="4" rx="0.5" />
                <rect x="0" y="5" width="4" height="4" rx="0.5" />
                <rect x="5" y="5" width="4" height="4" rx="0.5" />
                <rect x="10" y="5" width="4" height="4" rx="0.5" />
                <rect x="0" y="10" width="4" height="4" rx="0.5" />
                <rect x="5" y="10" width="4" height="4" rx="0.5" />
                <rect x="10" y="10" width="4" height="4" rx="0.5" />
              </svg>
            </ViewBtn>
            <ViewBtn
              active={view === "list"}
              onClick={() => onViewChange("list")}
            >
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </ViewBtn>
          </div>
        </div>
      </div>

      {/* ── Active filter chips ── */}
      {chips.length > 0 && (
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}
        >
          {chips.map((chip, i) => (
            <Chip
              key={i}
              label={chip.label}
              onRemove={() => onRemoveFilter(chip.key, chip.val)}
            />
          ))}
          {chips.length > 1 && (
            <button
              onClick={onClearAll}
              style={{
                height: 32,
                padding: "0 14px",
                borderRadius: 999,
                border: "none",
                background: "transparent",
                color: "#e85d04",
                fontFamily: "'DM Sans',sans-serif",
                fontSize: ".7rem",
                fontWeight: 600,
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Clear all
            </button>
          )}
        </div>
      )}

      <style>{`
        @media(max-width:860px) { 
          .mobile-filter-btn { 
            display: flex !important; 
          }
        }
      `}</style>
    </div>
  );
}
