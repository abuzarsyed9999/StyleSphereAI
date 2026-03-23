// src/pages/shop/components/ShopPagination.jsx
import { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";

function PageBtn({ n, active, onClick, disabled }) {
  const [hov, setHov] = useState(false);
  const { isDark } = useTheme();

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 40,
        height: 40,
        borderRadius: 10,
        border: `2px solid ${active ? "#e85d04" : hov ? "#e85d04" : isDark ? "#444" : "#e5e3df"}`,
        background: active ? "#e85d04" : "transparent",
        color: active
          ? "#fff"
          : disabled
            ? isDark
              ? "#444"
              : "#bbb"
            : isDark
              ? "#aaa"
              : "#555",
        fontFamily: "'DM Sans',sans-serif",
        fontSize: ".8rem",
        fontWeight: active ? 600 : 400,
        cursor: disabled ? "not-allowed" : "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all .2s ease",
        transform: hov && !active && !disabled ? "scale(1.05)" : "scale(1)",
      }}
    >
      {n}
    </button>
  );
}

export default function ShopPagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const { isDark } = useTheme();
  const pages = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("...");
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    )
      pages.push(i);
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  const navButtonStyle = (disabled) => ({
    height: 40,
    padding: "0 18px",
    borderRadius: 10,
    border: `2px solid ${disabled ? (isDark ? "#333" : "#e5e3df") : "#e85d04"}`,
    background: disabled ? "transparent" : "#e85d04",
    color: disabled ? (isDark ? "#444" : "#aaa") : "#fff",
    fontFamily: "'DM Sans',sans-serif",
    fontSize: ".78rem",
    fontWeight: 600,
    cursor: disabled ? "not-allowed" : "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
    transition: "all .2s ease",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        padding: "clamp(30px,5vw,50px) 0 20px",
        flexWrap: "wrap",
      }}
    >
      {/* Prev */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={navButtonStyle(currentPage === 1)}
        onMouseEnter={(e) => {
          if (currentPage !== 1) {
            e.currentTarget.style.background = "#c1440e";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(232,93,4,0.3)";
          }
        }}
        onMouseLeave={(e) => {
          if (currentPage !== 1) {
            e.currentTarget.style.background = "#e85d04";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }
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
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Prev
      </button>

      {/* Pages */}
      {pages.map((p, i) =>
        p === "..." ? (
          <span
            key={`dots-${i}`}
            style={{
              width: 40,
              textAlign: "center",
              color: isDark ? "#666" : "#aaa",
              fontSize: ".9rem",
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            …
          </span>
        ) : (
          <PageBtn
            key={p}
            n={p}
            active={p === currentPage}
            onClick={() => onPageChange(p)}
          />
        ),
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={navButtonStyle(currentPage === totalPages)}
        onMouseEnter={(e) => {
          if (currentPage !== totalPages) {
            e.currentTarget.style.background = "#c1440e";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(232,93,4,0.3)";
          }
        }}
        onMouseLeave={(e) => {
          if (currentPage !== totalPages) {
            e.currentTarget.style.background = "#e85d04";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }
        }}
      >
        Next
        <svg
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}
