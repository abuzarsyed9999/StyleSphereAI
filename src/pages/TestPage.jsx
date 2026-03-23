// src/pages/TestPage.jsx
import React from "react";
import { useTheme } from "../context/ThemeContext";

export default function TestPage() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: isDark ? "#1a1a1a" : "#ffffff",
        color: isDark ? "#ffffff" : "#1a1a1a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        transition: "all 0.3s ease",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "2rem" }}>
        ✅ TEST PAGE IS WORKING!
      </h1>

      <p style={{ marginBottom: "1rem" }}>
        Current theme: <strong>{isDark ? "DARK" : "LIGHT"}</strong>
      </p>

      <button
        onClick={toggleTheme}
        style={{
          padding: "12px 24px",
          fontSize: "1rem",
          background: isDark ? "#ffffff" : "#1a1a1a",
          color: isDark ? "#1a1a1a" : "#ffffff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "1rem",
        }}
      >
        Toggle Theme
      </button>

      <div
        style={{
          marginTop: "2rem",
          padding: "1rem",
          border: `2px solid ${isDark ? "#ffffff" : "#1a1a1a"}`,
          borderRadius: "8px",
        }}
      >
        <p>Theme variables test:</p>
        <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
          <div
            style={{ width: "50px", height: "50px", background: "var(--ink)" }}
            title="--ink"
          />
          <div
            style={{ width: "50px", height: "50px", background: "var(--bg)" }}
            title="--bg"
          />
          <div
            style={{
              width: "50px",
              height: "50px",
              background: "var(--accent)",
            }}
            title="--accent"
          />
          <div
            style={{
              width: "50px",
              height: "50px",
              background: "var(--border)",
            }}
            title="--border"
          />
        </div>
      </div>
    </div>
  );
}
