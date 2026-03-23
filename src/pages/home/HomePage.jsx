// src/pages/home/HomePage.jsx
import { useEffect } from "react";
import { injectHomeStyles } from "./data/homeUtils";
import { useTheme } from "../../context/ThemeContext";

// ── Common components ──
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

// ── Sections ──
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

export default function HomePage() {
  const { isDark } = useTheme();

  useEffect(() => {
    injectHomeStyles();
  }, []);

  return (
    <>
      <Navbar />
      <main
        style={{
          minHeight: "100vh",
          background: isDark ? "#1a1a1a" : "#ffffff",
          color: isDark ? "#ffffff" : "#1a1a1a",
          transition: "background 0.3s ease, color 0.3s ease",
        }}
      >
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
      </main>
      <Footer />
    </>
  );
}
