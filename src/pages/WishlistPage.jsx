// src/pages/WishlistPage.jsx
import React, { useEffect } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import WishlistView from "../components/wishlist/WishlistView";
import { useTheme } from "../context/ThemeContext";

export default function WishlistPage() {
  const { isDark } = useTheme();
  const bg = isDark ? "#0f0f0f" : "#ffffff";
  const ink = isDark ? "#f0f0f0" : "#1a1a1a";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: bg,
        color: ink,
        transition: "background 0.3s, color 0.3s",
      }}
    >
      <Navbar />
      <main>
        <WishlistView />
      </main>
      <Footer />
    </div>
  );
}
