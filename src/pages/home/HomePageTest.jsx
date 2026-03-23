// src/pages/home/HomePageTest.jsx
import { useTheme } from "../../context/ThemeContext";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import { Link } from "react-router-dom"; // ✅ Add this import

// Import all sections
import HeroSection from "./sections/HeroSection";
import TickerStrip from "./sections/TickerStrip";
import CategoriesSection from "./sections/CategoriesSection";
import FeaturedSection from "./sections/FeaturedSection";
import AIFeatureSection from "./sections/AIFeatureSection";
import LookbookSection from "./sections/LookbookSection";
import StatsSection from "./sections/StatsSection";
import BrandStorySection from "./sections/BrandStorySection";
import TestimonialsSection from "./sections/TestimonialsSection";
import NewsletterSection from "./sections/NewsletterSection";
import InstagramSection from "./sections/InstagramSection";

export default function HomePageTest() {
  const { isDark } = useTheme();

  return (
    <>
      <Navbar />

      {/* ✅ Add a test link to product page */}
      <div
        style={{
          padding: "20px",
          textAlign: "center",
          background: isDark ? "#1a1a1a" : "#f5f5f5",
          borderBottom: `1px solid ${isDark ? "#333" : "#ddd"}`,
        }}
      >
        <Link to="/product/2">
          <button
            style={{
              padding: "12px 24px",
              background: "#e85d04",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            🔍 View Sample Product (ID: 2)
          </button>
        </Link>
      </div>

      <HeroSection />
      <TickerStrip />
      <CategoriesSection />
      <FeaturedSection />
      <AIFeatureSection />
      <LookbookSection />
      <StatsSection />
      <BrandStorySection />
      <TestimonialsSection />
      <NewsletterSection />
      <InstagramSection />

      <Footer />
    </>
  );
}
