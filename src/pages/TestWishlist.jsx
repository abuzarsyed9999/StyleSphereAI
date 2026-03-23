// src/pages/TestWishlist.jsx
import React from "react";
import { ProductGrid } from "../components/common/ProductCard";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { useTheme } from "../context/ThemeContext";

// ✅ Inline demo products (no separate file needed)
const demoProducts = Array.from({ length: 60 }, (_, i) => {
  const categories = ["Fashion", "Electronics", "Home", "Beauty", "Sports"];
  const brands = ["StyleSphere", "Zara", "H&M", "Nike", "Adidas"];
  const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FECA57"];
  const sizes = ["XS", "S", "M", "L", "XL"];

  const category = categories[i % categories.length];
  const brand = brands[i % brands.length];
  const basePrice = 500 + ((i * 123) % 5000);
  const discount = i % 3 === 0 ? 0.3 : i % 5 === 0 ? 0.2 : 0;

  return {
    id: `prod-${i + 1}`,
    name: `${category} Item ${i + 1}`,
    brand,
    price: Math.round(basePrice * (1 - discount)),
    originalPrice: discount > 0 ? basePrice : null,
    image: `https://picsum.photos/seed/${i + 1}/400/500`,
    images: [
      `https://picsum.photos/seed/${i + 1}/400/500`,
      `https://picsum.photos/seed/${i + 100}/400/500`,
    ],
    rating: 3 + (i % 3),
    reviewCount: 50 + ((i * 7) % 200),
    colors: colors.slice(0, 3 + (i % 4)),
    sizes: sizes.slice(0, 3 + (i % 4)),
    stock: 5 + (i % 20),
    badge: i % 10 === 0 ? "New" : i % 7 === 0 ? "Sale" : null,
    badgeVariant: i % 10 === 0 ? "ai" : i % 7 === 0 ? "sale" : "dark",
  };
});

export default function TestWishlist() {
  const { isDark } = useTheme();
  const bg = isDark ? "#0f0f0f" : "#ffffff";
  const ink = isDark ? "#f0f0f0" : "#1a1a1a";

  return (
    <div style={{ minHeight: "100vh", background: bg, color: ink }}>
      <Navbar />
      <main style={{ maxWidth: 1320, margin: "0 auto", padding: "40px 20px" }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: 24 }}>
          🧪 Wishlist Test Page (60 Products)
        </h1>
        <p style={{ marginBottom: 32, color: isDark ? "#a0a0a0" : "#555" }}>
          Click ❤️ on any product to add to wishlist. Then visit{" "}
          <a href="/wishlist" style={{ color: "#e85d04" }}>
            Wishlist Page
          </a>{" "}
          to verify.
        </p>
        <ProductGrid columns={4} gap={20}>
          {demoProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              href={`/product/${product.id}`}
              variant="default"
              showQuickAdd={true}
            />
          ))}
        </ProductGrid>
      </main>
      <Footer />
    </div>
  );
}
