// src/pages/shop/components/FiltersSidebar.jsx
import { useState, useMemo } from "react";
import { useTheme } from "../../../context/ThemeContext";
import {
  BRANDS,
  CATEGORIES_LIST,
  SIZES_LIST,
  COLORS_LIST,
  PRICE_RANGES,
} from "../data/shopData";

/* ── Collapsible filter group ── */
function FilterGroup({ title, children, defaultOpen = true, count = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const { isDark } = useTheme();

  return (
    <div
      style={{
        borderBottom: `1px solid ${isDark ? "#333" : "#e8e6e2"}`,
        paddingBottom: open ? 18 : 0,
        marginBottom: 4,
      }}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 0",
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: isDark ? "#fff" : "#1a1a1a",
          transition: "color 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#e85d04")}
        onMouseLeave={(e) =>
          (e.currentTarget.style.color = isDark ? "#fff" : "#1a1a1a")
        }
        aria-expanded={open}
        aria-controls={`filter-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontFamily: "'DM Sans',sans-serif",
              fontSize: ".82rem",
              fontWeight: 600,
              letterSpacing: ".04em",
              textTransform: "uppercase",
            }}
          >
            {title}
          </span>
          {count > 0 && (
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: "#e85d04",
                color: "#fff",
                fontSize: ".6rem",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label={`${count} filters applied`}
            >
              {count}
            </span>
          )}
        </div>
        <svg
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0)",
            transition: "transform .25s ease",
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div
          id={`filter-${title.toLowerCase().replace(/\s+/g, "-")}`}
          style={{ paddingBottom: 4 }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/* ── Checkbox row ── */
function CheckRow({ label, checked, onChange, count, id }) {
  const [hov, setHov] = useState(false);
  const { isDark } = useTheme();

  const checkboxId = `check-${id || label.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <label
      htmlFor={checkboxId}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "6px 0",
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      <input
        id={checkboxId}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
        aria-label={`Filter by ${label}`}
      />
      <div
        role="checkbox"
        aria-checked={checked}
        tabIndex={0}
        onClick={onChange}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onChange();
          }
        }}
        style={{
          width: 18,
          height: 18,
          borderRadius: 4,
          border: `2px solid ${checked ? "#e85d04" : isDark ? "#444" : "#d4d2ce"}`,
          background: checked ? "#e85d04" : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "all .2s ease",
          transform: hov ? "scale(1.1)" : "scale(1)",
          cursor: "pointer",
        }}
      >
        {checked && (
          <svg
            width="10"
            height="10"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </div>
      <span
        style={{
          fontFamily: "'DM Sans',sans-serif",
          fontSize: ".8rem",
          color: hov || checked ? "#e85d04" : isDark ? "#aaa" : "#555",
          flex: 1,
          transition: "color .2s",
        }}
      >
        {label}
      </span>
      {count !== undefined && (
        <span
          style={{
            fontFamily: "'DM Sans',sans-serif",
            fontSize: ".68rem",
            color: isDark ? "#666" : "#aaa",
          }}
          aria-label={`${count} items`}
        >
          {count}
        </span>
      )}
    </label>
  );
}

/* ── Color swatch button ── */
function ColorSwatch({ color, selected, onClick, label }) {
  const { isDark } = useTheme();
  const [hov, setHov] = useState(false);

  // ✅ FIX: Use unique key combining hex + label to avoid duplicates
  const uniqueId = `${color}-${label?.toLowerCase().replace(/\s+/g, "-") || color}`;

  return (
    <button
      key={uniqueId}
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      title={label || color}
      aria-label={`Filter by ${label || color} color`}
      aria-pressed={selected}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        cursor: "pointer",
        background: "none",
        border: "none",
        padding: 0,
      }}
    >
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: color,
          border: selected
            ? "3px solid #e85d04"
            : `2px solid ${isDark ? "#444" : "#e8e6e2"}`,
          outline: selected ? "2px solid #fff" : "none",
          outlineOffset: "-2px",
          transform: selected || hov ? "scale(1.15)" : "scale(1)",
          transition: "all .2s cubic-bezier(.34,1.56,.64,1)",
          boxShadow: "0 2px 8px rgba(0,0,0,.1)",
          position: "relative",
        }}
      >
        {selected && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#fff",
              border: `2px solid ${color}`,
            }}
            aria-hidden="true"
          />
        )}
      </div>
      <span
        style={{
          fontSize: ".58rem",
          color: isDark ? "#888" : "#aaa",
          fontFamily: "'DM Sans',sans-serif",
          textAlign: "center",
        }}
      >
        {label}
      </span>
    </button>
  );
}

export default function FiltersSidebar({
  filters,
  onChange,
  onClear,
  productCounts,
  isMobile = false,
}) {
  const { isDark } = useTheme();

  const toggle = (key, val) => {
    const arr = filters[key] || [];
    onChange(
      key,
      arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val],
    );
  };

  const totalActive = useMemo(
    () =>
      (filters.categories?.length || 0) +
      (filters.brands?.length || 0) +
      (filters.sizes?.length || 0) +
      (filters.colors?.length || 0) +
      (filters.priceRanges?.length || 0) +
      (filters.minRating ? 1 : 0) +
      (filters.maxPrice && filters.maxPrice < 600 ? 1 : 0),
    [filters],
  );

  return (
    <aside
      style={{
        width: "100%",
        fontFamily: "'DM Sans',sans-serif",
        background: isDark ? "#1a1a1a" : "#ffffff",
        padding: isMobile ? "0" : "0 10px",
      }}
      aria-label="Product filters"
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 16,
          borderBottom: `1px solid ${isDark ? "#333" : "#e8e6e2"}`,
          marginBottom: 4,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg
            width="16"
            height="16"
            fill="none"
            stroke={isDark ? "#fff" : "#1a1a1a"}
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="8" y1="12" x2="16" y2="12" />
            <line x1="11" y1="18" x2="13" y2="18" />
          </svg>
          <span
            style={{
              fontSize: ".82rem",
              fontWeight: 600,
              color: isDark ? "#fff" : "#1a1a1a",
            }}
          >
            Filters
          </span>
          {totalActive > 0 && (
            <span
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: "#e85d04",
                color: "#fff",
                fontSize: ".6rem",
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label={`${totalActive} filters active`}
            >
              {totalActive}
            </span>
          )}
        </div>
        {totalActive > 0 && (
          <button
            onClick={onClear}
            style={{
              fontSize: ".72rem",
              color: "#e85d04",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'DM Sans',sans-serif",
              fontWeight: 600,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            aria-label="Clear all filters"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <FilterGroup title="Category" count={filters.categories?.length || 0}>
        {CATEGORIES_LIST.filter((c) => c !== "All").map((cat, index) => (
          <CheckRow
            key={`category-${index}-${cat}`}
            label={cat}
            checked={filters.categories?.includes(cat)}
            onChange={() => toggle("categories", cat)}
            count={productCounts?.categories?.[cat]}
            id={`category-${cat}`}
          />
        ))}
      </FilterGroup>

      {/* Price Range */}
      <FilterGroup title="Price" count={filters.priceRanges?.length || 0}>
        {PRICE_RANGES.map((pr, index) => (
          <CheckRow
            key={`price-${index}-${pr.label}`}
            label={pr.label}
            checked={filters.priceRanges?.includes(pr.label)}
            onChange={() => toggle("priceRanges", pr.label)}
            id={`price-${pr.label}`}
          />
        ))}
        {/* Custom price slider */}
        <div style={{ marginTop: 14 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span
              style={{ fontSize: ".72rem", color: isDark ? "#888" : "#666" }}
            >
              ₹0
            </span>
            <span
              style={{
                fontSize: ".74rem",
                fontWeight: 600,
                color: isDark ? "#fff" : "#1a1a1a",
              }}
            >
              ₹{filters.maxPrice ?? 600}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={600}
            step={10}
            value={filters.maxPrice ?? 600}
            onChange={(e) => onChange("maxPrice", Number(e.target.value))}
            style={{
              width: "100%",
              height: 4,
              borderRadius: 2,
              background: isDark ? "#444" : "#e5e3df",
              accentColor: "#e85d04",
              cursor: "pointer",
            }}
            aria-label="Maximum price filter"
          />
        </div>
      </FilterGroup>

      {/* Brand */}
      <FilterGroup title="Brand" count={filters.brands?.length || 0}>
        {BRANDS.map((b, index) => (
          <CheckRow
            key={`brand-${index}-${b}`}
            label={b}
            checked={filters.brands?.includes(b)}
            onChange={() => toggle("brands", b)}
            count={productCounts?.brands?.[b]}
            id={`brand-${b}`}
          />
        ))}
      </FilterGroup>

      {/* Size */}
      <FilterGroup title="Size" count={filters.sizes?.length || 0}>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}
          role="group"
          aria-label="Size filters"
        >
          {SIZES_LIST.map((sz, index) => {
            const sel = filters.sizes?.includes(sz);
            return (
              <button
                key={`size-${index}-${sz}`}
                onClick={() => toggle("sizes", sz)}
                role="checkbox"
                aria-checked={sel}
                aria-label={`Filter by size ${sz}`}
                style={{
                  height: 36,
                  minWidth: 42,
                  padding: "0 12px",
                  borderRadius: 8,
                  border: `2px solid ${sel ? "#e85d04" : isDark ? "#444" : "#e5e3df"}`,
                  background: sel ? "#e85d04" : "transparent",
                  color: sel ? "#fff" : isDark ? "#aaa" : "#555",
                  fontFamily: "'DM Sans',sans-serif",
                  fontSize: ".74rem",
                  fontWeight: sel ? 600 : 500,
                  cursor: "pointer",
                  transition: "all .2s ease",
                  transform: sel ? "scale(1.05)" : "scale(1)",
                }}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      {/* Color - ✅ FIXED: Unique keys for duplicate hex values */}
      <FilterGroup title="Colour" count={filters.colors?.length || 0}>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}
          role="group"
          aria-label="Color filters"
        >
          {COLORS_LIST.map((c, index) => {
            const sel = filters.colors?.includes(c.hex);
            // ✅ FIX: Use index + hex + label for unique key
            return (
              <ColorSwatch
                key={`color-${index}-${c.hex}-${c.label}`}
                color={c.hex}
                label={c.label}
                selected={sel}
                onClick={() => toggle("colors", c.hex)}
              />
            );
          })}
        </div>
      </FilterGroup>

      {/* Rating */}
      <FilterGroup title="Rating" defaultOpen={false}>
        {[5, 4, 3].map((r) => {
          const sel = filters.minRating === r;
          return (
            <label
              key={`rating-${r}`}
              onClick={() => onChange("minRating", sel ? null : r)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 0",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  border: `2px solid ${sel ? "#e85d04" : isDark ? "#444" : "#d4d2ce"}`,
                  background: sel ? "#e85d04" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all .2s",
                }}
              >
                {sel && (
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#fff",
                    }}
                  />
                )}
              </div>
              <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={`star-${r}-${i}`}
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill={i < r ? "#f59e0b" : isDark ? "#444" : "#d4d2ce"}
                    aria-hidden="true"
                  >
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                  </svg>
                ))}
                <span
                  style={{
                    fontSize: ".72rem",
                    color: isDark ? "#888" : "#666",
                    marginLeft: 3,
                  }}
                >
                  & up
                </span>
              </div>
            </label>
          );
        })}
      </FilterGroup>
    </aside>
  );
}
