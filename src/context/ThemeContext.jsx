// src/context/ThemeContext.js
import React, { createContext, useState, useContext, useEffect } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (!savedTheme) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return savedTheme === "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");

    // Update CSS variables for theme
    const root = document.documentElement;

    if (isDark) {
      // Dark theme colors
      root.style.setProperty("--ink", "#ffffff");
      root.style.setProperty("--ink-2", "#cccccc");
      root.style.setProperty("--ink-3", "#888888");
      root.style.setProperty("--ink-4", "#666666");
      root.style.setProperty("--bg", "#1a1a1a");
      root.style.setProperty("--bg-2", "#2d2d2d");
      root.style.setProperty("--bg-3", "#3d3d3d");
      root.style.setProperty("--bg-4", "#4d4d4d");
      root.style.setProperty("--accent", "#ffffff");
      root.style.setProperty("--border", "#333333");
      root.style.setProperty("--border-2", "#404040");
    } else {
      // Light theme colors
      root.style.setProperty("--ink", "#1a1a1a");
      root.style.setProperty("--ink-2", "#555555");
      root.style.setProperty("--ink-3", "#999999");
      root.style.setProperty("--ink-4", "#bbbbbb");
      root.style.setProperty("--bg", "#ffffff");
      root.style.setProperty("--bg-2", "#f8f7f5");
      root.style.setProperty("--bg-3", "#f2f1ef");
      root.style.setProperty("--bg-4", "#e8e6e2");
      root.style.setProperty("--accent", "#1a1a1a");
      root.style.setProperty("--border", "#e8e6e2");
      root.style.setProperty("--border-2", "#d4d2ce");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
