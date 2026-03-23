// src/data/demoProducts.js
export const demoProducts = Array.from({ length: 60 }, (_, i) => {
  const categories = ["Fashion", "Electronics", "Home", "Beauty", "Sports"];
  const brands = [
    "StyleSphere",
    "Zara",
    "H&M",
    "Nike",
    "Adidas",
    "Apple",
    "Samsung",
  ];
  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FECA57",
    "#FF9FF3",
    "#54A0FF",
  ];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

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
    category,
    description: `Premium ${category.toLowerCase()} product with modern design. Perfect for everyday use.`,
  };
});
