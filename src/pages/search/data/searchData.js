// src/pages/search/data/searchData.js

// Mock products – you can reuse your existing product data or create new ones
export const mockProducts = [
  {
    id: 1,
    name: "Structured Blazer in Ivory Wool",
    brand: "Atelier Nord",
    price: 320,
    originalPrice: 399,
    discount: 20,
    rating: 4.9,
    reviewCount: 876,
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&q=80",
    category: "Blazers",
    gender: "Women",
    inStock: true,
    tags: ["premium", "wool", "office"],
  },
  {
    id: 2,
    name: "Ribbed Merino Turtleneck",
    brand: "Studio Six",
    price: 98,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 3102,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=300&q=80",
    category: "Knitwear",
    gender: "Women",
    inStock: true,
    tags: ["merino", "winter", "basics"],
  },
  {
    id: 3,
    name: "Wide-Leg Tailored Trousers",
    brand: "Urban Flux",
    price: 145,
    originalPrice: 195,
    discount: 26,
    rating: 4.5,
    reviewCount: 2341,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&q=80",
    category: "Trousers",
    gender: "Women",
    inStock: true,
    tags: ["trending", "office", "formal"],
  },
  {
    id: 4,
    name: "Satin Slip Midi Skirt",
    brand: "Beau Monde",
    price: 210,
    originalPrice: 280,
    discount: 25,
    rating: 4.6,
    reviewCount: 654,
    image:
      "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=300&q=80",
    category: "Skirts",
    gender: "Women",
    inStock: true,
    tags: ["satin", "evening", "luxury"],
  },
  {
    id: 5,
    name: "Cropped Leather Jacket",
    brand: "Studio Six",
    price: 560,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 1123,
    image:
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=300&q=80",
    category: "Jackets",
    gender: "Women",
    inStock: true,
    tags: ["leather", "edgy", "biker"],
  },
  // Add more products as needed
];

// Categories for filtering
export const categories = [
  "All",
  "Blazers",
  "Knitwear",
  "Trousers",
  "Skirts",
  "Jackets",
  "Dresses",
  "Tops",
];

// Gender options
export const genders = ["All", "Women", "Men", "Unisex"];

// Sort options
export const sortOptions = [
  { value: "relevance", label: "Relevance" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest First" },
];

// Price ranges
export const priceRanges = [
  { label: "Under ₹500", min: 0, max: 500 },
  { label: "₹500 – ₹1,000", min: 500, max: 1000 },
  { label: "₹1,000 – ₹2,500", min: 1000, max: 2500 },
  { label: "₹2,500 – ₹5,000", min: 2500, max: 5000 },
  { label: "Over ₹5,000", min: 5000, max: Infinity },
];

// Helper: filter products based on query and filters
export const filterProducts = (products, query, filters) => {
  let filtered = [...products];

  // Search by name or brand
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags?.some((tag) => tag.includes(q)),
    );
  }

  // Category filter
  if (filters.category && filters.category !== "All") {
    filtered = filtered.filter((p) => p.category === filters.category);
  }

  // Gender filter
  if (filters.gender && filters.gender !== "All") {
    filtered = filtered.filter((p) => p.gender === filters.gender);
  }

  // Price range
  if (filters.priceRange) {
    filtered = filtered.filter(
      (p) =>
        p.price >= filters.priceRange.min && p.price <= filters.priceRange.max,
    );
  }

  // In stock only
  if (filters.inStockOnly) {
    filtered = filtered.filter((p) => p.inStock);
  }

  return filtered;
};

// Helper: sort products
export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  switch (sortBy) {
    case "price_asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price_desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "newest":
      return sorted.sort((a, b) => b.id - a.id); // assuming higher id = newer
    default:
      return sorted;
  }
};

// Helper: format price
export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price);
};
