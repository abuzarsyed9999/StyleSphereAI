// src/pages/shop/data/shopData.js
export const ALL_PRODUCTS = [
  // ===== WOMEN'S DRESSES =====
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
    brand: "Maison Côte",
    name: "Asymmetric Linen Wrap Dress",
    price: 189,
    originalPrice: 265,
    badge: "Sale",
    badgeVariant: "sale",
    rating: 4.7,
    reviewCount: 1284,
    category: "Dresses",
    subCategory: "Wrap Dresses",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["sale", "summer", "linen", "casual"],
    seller: { name: "Maison Côte Official", rating: 4.8 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 29,

    // Variant-specific inventory
    variants: [
      {
        color: "#f5e6d3",
        colorName: "Cream",
        sizes: [
          { size: "XS", stock: 5, sku: "MC-DR-001-CREAM-XS" },
          { size: "S", stock: 8, sku: "MC-DR-001-CREAM-S" },
          { size: "M", stock: 12, sku: "MC-DR-001-CREAM-M" },
          { size: "L", stock: 3, sku: "MC-DR-001-CREAM-L" },
          { size: "XL", stock: 2, sku: "MC-DR-001-CREAM-XL" },
        ],
      },
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 2, sku: "MC-DR-001-BLACK-XS" },
          { size: "S", stock: 6, sku: "MC-DR-001-BLACK-S" },
          { size: "M", stock: 9, sku: "MC-DR-001-BLACK-M" },
          { size: "L", stock: 4, sku: "MC-DR-001-BLACK-L" },
          { size: "XL", stock: 1, sku: "MC-DR-001-BLACK-XL" },
        ],
      },
      {
        color: "#8b6f5e",
        colorName: "Taupe",
        sizes: [
          { size: "XS", stock: 0, sku: "MC-DR-001-TAUPE-XS" },
          { size: "S", stock: 3, sku: "MC-DR-001-TAUPE-S" },
          { size: "M", stock: 7, sku: "MC-DR-001-TAUPE-M" },
          { size: "L", stock: 2, sku: "MC-DR-001-TAUPE-L" },
          { size: "XL", stock: 0, sku: "MC-DR-001-TAUPE-XL" },
        ],
      },
    ],
    colors: ["#f5e6d3", "#2c2c2c", "#8b6f5e"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    brand: "Atelier Nord",
    name: "Structured Blazer in Ivory Wool",
    price: 320,
    originalPrice: 399,
    badge: "AI Pick",
    badgeVariant: "ai",
    rating: 4.9,
    reviewCount: 876,
    category: "Blazers",
    subCategory: "Wool Blazers",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["premium", "wool", "office", "formal"],
    seller: { name: "Atelier Nord", rating: 4.9 },
    deliveryTime: "3-4 days",
    freeShipping: true,
    discount: 20,

    variants: [
      {
        color: "#f9f4ef",
        colorName: "Ivory",
        sizes: [
          { size: "XS", stock: 4, sku: "AN-BLZ-001-IVORY-XS" },
          { size: "S", stock: 7, sku: "AN-BLZ-001-IVORY-S" },
          { size: "M", stock: 10, sku: "AN-BLZ-001-IVORY-M" },
          { size: "L", stock: 2, sku: "AN-BLZ-001-IVORY-L" },
          { size: "XL", stock: 1, sku: "AN-BLZ-001-IVORY-XL" },
        ],
      },
      {
        color: "#1a1a1a",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 1, sku: "AN-BLZ-001-BLACK-XS" },
          { size: "S", stock: 5, sku: "AN-BLZ-001-BLACK-S" },
          { size: "M", stock: 8, sku: "AN-BLZ-001-BLACK-M" },
          { size: "L", stock: 3, sku: "AN-BLZ-001-BLACK-L" },
          { size: "XL", stock: 0, sku: "AN-BLZ-001-BLACK-XL" },
        ],
      },
      {
        color: "#c8beb2",
        colorName: "Stone",
        sizes: [
          { size: "XS", stock: 2, sku: "AN-BLZ-001-STONE-XS" },
          { size: "S", stock: 4, sku: "AN-BLZ-001-STONE-S" },
          { size: "M", stock: 6, sku: "AN-BLZ-001-STONE-M" },
          { size: "L", stock: 2, sku: "AN-BLZ-001-STONE-L" },
          { size: "XL", stock: 0, sku: "AN-BLZ-001-STONE-XL" },
        ],
      },
    ],
    colors: ["#f9f4ef", "#1a1a1a", "#c8beb2"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    brand: "Urban Flux",
    name: "Wide-Leg Tailored Trousers",
    price: 145,
    originalPrice: 195,
    badge: "Trending",
    badgeVariant: "dark",
    rating: 4.5,
    reviewCount: 2341,
    category: "Trousers",
    subCategory: "Tailored Pants",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["trending", "office", "formal", "comfort"],
    seller: { name: "Urban Flux Store", rating: 4.6 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 26,

    variants: [
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 8, sku: "UF-TR-001-BLACK-XS" },
          { size: "S", stock: 12, sku: "UF-TR-001-BLACK-S" },
          { size: "M", stock: 15, sku: "UF-TR-001-BLACK-M" },
          { size: "L", stock: 10, sku: "UF-TR-001-BLACK-L" },
          { size: "XL", stock: 5, sku: "UF-TR-001-BLACK-XL" },
          { size: "XXL", stock: 2, sku: "UF-TR-001-BLACK-XXL" },
        ],
      },
      {
        color: "#6b6b6b",
        colorName: "Gray",
        sizes: [
          { size: "XS", stock: 6, sku: "UF-TR-001-GRAY-XS" },
          { size: "S", stock: 9, sku: "UF-TR-001-GRAY-S" },
          { size: "M", stock: 11, sku: "UF-TR-001-GRAY-M" },
          { size: "L", stock: 7, sku: "UF-TR-001-GRAY-L" },
          { size: "XL", stock: 4, sku: "UF-TR-001-GRAY-XL" },
          { size: "XXL", stock: 1, sku: "UF-TR-001-GRAY-XXL" },
        ],
      },
      {
        color: "#c4a882",
        colorName: "Tan",
        sizes: [
          { size: "XS", stock: 3, sku: "UF-TR-001-TAN-XS" },
          { size: "S", stock: 7, sku: "UF-TR-001-TAN-S" },
          { size: "M", stock: 9, sku: "UF-TR-001-TAN-M" },
          { size: "L", stock: 4, sku: "UF-TR-001-TAN-L" },
          { size: "XL", stock: 2, sku: "UF-TR-001-TAN-XL" },
          { size: "XXL", stock: 0, sku: "UF-TR-001-TAN-XXL" },
        ],
      },
    ],
    colors: ["#2c2c2c", "#6b6b6b", "#c4a882"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80",
    brand: "Beau Monde",
    name: "Satin Slip Midi Skirt",
    price: 210,
    originalPrice: 280,
    badge: null,
    badgeVariant: null,
    rating: 4.6,
    reviewCount: 654,
    category: "Skirts",
    subCategory: "Midi Skirts",
    gender: "Women",
    inStock: true,
    isNew: true,
    isTrending: false,
    tags: ["satin", "evening", "luxury"],
    seller: { name: "Beau Monde", rating: 4.7 },
    deliveryTime: "3-4 days",
    freeShipping: false,
    discount: 25,

    variants: [
      {
        color: "#d4a5a5",
        colorName: "Blush",
        sizes: [
          { size: "XS", stock: 4, sku: "BM-SK-001-BLUSH-XS" },
          { size: "S", stock: 7, sku: "BM-SK-001-BLUSH-S" },
          { size: "M", stock: 9, sku: "BM-SK-001-BLUSH-M" },
          { size: "L", stock: 3, sku: "BM-SK-001-BLUSH-L" },
        ],
      },
      {
        color: "#f5e6d3",
        colorName: "Cream",
        sizes: [
          { size: "XS", stock: 2, sku: "BM-SK-001-CREAM-XS" },
          { size: "S", stock: 5, sku: "BM-SK-001-CREAM-S" },
          { size: "M", stock: 8, sku: "BM-SK-001-CREAM-M" },
          { size: "L", stock: 2, sku: "BM-SK-001-CREAM-L" },
        ],
      },
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 6, sku: "BM-SK-001-BLACK-XS" },
          { size: "S", stock: 10, sku: "BM-SK-001-BLACK-S" },
          { size: "M", stock: 12, sku: "BM-SK-001-BLACK-M" },
          { size: "L", stock: 5, sku: "BM-SK-001-BLACK-L" },
        ],
      },
    ],
    colors: ["#d4a5a5", "#f5e6d3", "#2c2c2c"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    brand: "Studio Six",
    name: "Ribbed Merino Turtleneck",
    price: 98,
    originalPrice: null,
    badge: "New",
    badgeVariant: "light",
    rating: 4.8,
    reviewCount: 3102,
    category: "Knitwear",
    subCategory: "Turtlenecks",
    gender: "Women",
    inStock: true,
    isNew: true,
    isTrending: false,
    tags: ["merino", "winter", "basics"],
    seller: { name: "Studio Six", rating: 4.8 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 0,

    variants: [
      {
        color: "#f9f4ef",
        colorName: "Ivory",
        sizes: [
          { size: "XS", stock: 8, sku: "SS-KN-001-IVORY-XS" },
          { size: "S", stock: 12, sku: "SS-KN-001-IVORY-S" },
          { size: "M", stock: 15, sku: "SS-KN-001-IVORY-M" },
          { size: "L", stock: 10, sku: "SS-KN-001-IVORY-L" },
          { size: "XL", stock: 5, sku: "SS-KN-001-IVORY-XL" },
        ],
      },
      {
        color: "#c4a882",
        colorName: "Tan",
        sizes: [
          { size: "XS", stock: 6, sku: "SS-KN-001-TAN-XS" },
          { size: "S", stock: 9, sku: "SS-KN-001-TAN-S" },
          { size: "M", stock: 11, sku: "SS-KN-001-TAN-M" },
          { size: "L", stock: 7, sku: "SS-KN-001-TAN-L" },
          { size: "XL", stock: 4, sku: "SS-KN-001-TAN-XL" },
        ],
      },
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 10, sku: "SS-KN-001-BLACK-XS" },
          { size: "S", stock: 14, sku: "SS-KN-001-BLACK-S" },
          { size: "M", stock: 18, sku: "SS-KN-001-BLACK-M" },
          { size: "L", stock: 12, sku: "SS-KN-001-BLACK-L" },
          { size: "XL", stock: 7, sku: "SS-KN-001-BLACK-XL" },
        ],
      },
      {
        color: "#8b7355",
        colorName: "Brown",
        sizes: [
          { size: "XS", stock: 3, sku: "SS-KN-001-BROWN-XS" },
          { size: "S", stock: 5, sku: "SS-KN-001-BROWN-S" },
          { size: "M", stock: 8, sku: "SS-KN-001-BROWN-M" },
          { size: "L", stock: 4, sku: "SS-KN-001-BROWN-L" },
          { size: "XL", stock: 2, sku: "SS-KN-001-BROWN-XL" },
        ],
      },
    ],
    colors: ["#f9f4ef", "#c4a882", "#2c2c2c", "#8b7355"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=600&q=80",
    brand: "Forme Pure",
    name: "Oversized Cotton Trench Coat",
    price: 445,
    originalPrice: null,
    badge: "AI Pick",
    badgeVariant: "ai",
    rating: 4.9,
    reviewCount: 421,
    category: "Coats",
    subCategory: "Trench Coats",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["trench", "cotton", "oversized", "luxury"],
    seller: { name: "Forme Pure", rating: 4.9 },
    deliveryTime: "4-5 days",
    freeShipping: true,
    discount: 0,

    variants: [
      {
        color: "#c8beb2",
        colorName: "Stone",
        sizes: [
          { size: "S", stock: 5, sku: "FP-CT-001-STONE-S" },
          { size: "M", stock: 8, sku: "FP-CT-001-STONE-M" },
          { size: "L", stock: 6, sku: "FP-CT-001-STONE-L" },
          { size: "XL", stock: 3, sku: "FP-CT-001-STONE-XL" },
        ],
      },
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "S", stock: 4, sku: "FP-CT-001-BLACK-S" },
          { size: "M", stock: 7, sku: "FP-CT-001-BLACK-M" },
          { size: "L", stock: 5, sku: "FP-CT-001-BLACK-L" },
          { size: "XL", stock: 2, sku: "FP-CT-001-BLACK-XL" },
        ],
      },
      {
        color: "#8b7355",
        colorName: "Brown",
        sizes: [
          { size: "S", stock: 3, sku: "FP-CT-001-BROWN-S" },
          { size: "M", stock: 5, sku: "FP-CT-001-BROWN-M" },
          { size: "L", stock: 4, sku: "FP-CT-001-BROWN-L" },
          { size: "XL", stock: 1, sku: "FP-CT-001-BROWN-XL" },
        ],
      },
    ],
    colors: ["#c8beb2", "#2c2c2c", "#8b7355"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1548624149-f9c3b3917c83?w=600&q=80",
    brand: "Maison Côte",
    name: "Pleated Silk Blouse",
    price: 165,
    originalPrice: 220,
    badge: "Sale",
    badgeVariant: "sale",
    rating: 4.4,
    reviewCount: 887,
    category: "Tops",
    subCategory: "Blouses",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: false,
    tags: ["silk", "pleated", "office"],
    seller: { name: "Maison Côte Official", rating: 4.8 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 25,

    variants: [
      {
        color: "#f9f4ef",
        colorName: "Ivory",
        sizes: [
          { size: "XS", stock: 6, sku: "MC-BL-001-IVORY-XS" },
          { size: "S", stock: 9, sku: "MC-BL-001-IVORY-S" },
          { size: "M", stock: 12, sku: "MC-BL-001-IVORY-M" },
          { size: "L", stock: 5, sku: "MC-BL-001-IVORY-L" },
        ],
      },
      {
        color: "#d4a5a5",
        colorName: "Blush",
        sizes: [
          { size: "XS", stock: 4, sku: "MC-BL-001-BLUSH-XS" },
          { size: "S", stock: 7, sku: "MC-BL-001-BLUSH-S" },
          { size: "M", stock: 9, sku: "MC-BL-001-BLUSH-M" },
          { size: "L", stock: 3, sku: "MC-BL-001-BLUSH-L" },
        ],
      },
      {
        color: "#c4a882",
        colorName: "Tan",
        sizes: [
          { size: "XS", stock: 5, sku: "MC-BL-001-TAN-XS" },
          { size: "S", stock: 8, sku: "MC-BL-001-TAN-S" },
          { size: "M", stock: 10, sku: "MC-BL-001-TAN-M" },
          { size: "L", stock: 4, sku: "MC-BL-001-TAN-L" },
        ],
      },
    ],
    colors: ["#f9f4ef", "#d4a5a5", "#c4a882"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    brand: "Studio Six",
    name: "Cropped Leather Jacket",
    price: 560,
    originalPrice: null,
    badge: "New",
    badgeVariant: "dark",
    rating: 4.8,
    reviewCount: 1123,
    category: "Jackets",
    subCategory: "Leather Jackets",
    gender: "Women",
    inStock: true,
    isNew: true,
    isTrending: true,
    tags: ["leather", "edgy", "biker"],
    seller: { name: "Studio Six", rating: 4.8 },
    deliveryTime: "3-4 days",
    freeShipping: true,
    discount: 0,

    variants: [
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 3, sku: "SS-JK-001-BLACK-XS" },
          { size: "S", stock: 6, sku: "SS-JK-001-BLACK-S" },
          { size: "M", stock: 8, sku: "SS-JK-001-BLACK-M" },
          { size: "L", stock: 5, sku: "SS-JK-001-BLACK-L" },
          { size: "XL", stock: 2, sku: "SS-JK-001-BLACK-XL" },
        ],
      },
      {
        color: "#8b6f5e",
        colorName: "Brown",
        sizes: [
          { size: "XS", stock: 2, sku: "SS-JK-001-BROWN-XS" },
          { size: "S", stock: 4, sku: "SS-JK-001-BROWN-S" },
          { size: "M", stock: 6, sku: "SS-JK-001-BROWN-M" },
          { size: "L", stock: 3, sku: "SS-JK-001-BROWN-L" },
          { size: "XL", stock: 1, sku: "SS-JK-001-BROWN-XL" },
        ],
      },
    ],
    colors: ["#2c2c2c", "#8b6f5e"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    brand: "Atelier Nord",
    name: "Draped Jersey Midi Dress",
    price: 275,
    originalPrice: null,
    badge: "New",
    badgeVariant: "light",
    rating: 4.6,
    reviewCount: 543,
    category: "Dresses",
    subCategory: "Midi Dresses",
    gender: "Women",
    inStock: true,
    isNew: true,
    isTrending: false,
    tags: ["jersey", "draped", "evening"],
    seller: { name: "Atelier Nord", rating: 4.9 },
    deliveryTime: "3-4 days",
    freeShipping: true,
    discount: 0,

    variants: [
      {
        color: "#1a1a1a",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 5, sku: "AN-DR-001-BLACK-XS" },
          { size: "S", stock: 8, sku: "AN-DR-001-BLACK-S" },
          { size: "M", stock: 10, sku: "AN-DR-001-BLACK-M" },
          { size: "L", stock: 4, sku: "AN-DR-001-BLACK-L" },
        ],
      },
      {
        color: "#c8beb2",
        colorName: "Stone",
        sizes: [
          { size: "XS", stock: 4, sku: "AN-DR-001-STONE-XS" },
          { size: "S", stock: 7, sku: "AN-DR-001-STONE-S" },
          { size: "M", stock: 9, sku: "AN-DR-001-STONE-M" },
          { size: "L", stock: 3, sku: "AN-DR-001-STONE-L" },
        ],
      },
      {
        color: "#f5e6d3",
        colorName: "Cream",
        sizes: [
          { size: "XS", stock: 3, sku: "AN-DR-001-CREAM-XS" },
          { size: "S", stock: 6, sku: "AN-DR-001-CREAM-S" },
          { size: "M", stock: 8, sku: "AN-DR-001-CREAM-M" },
          { size: "L", stock: 2, sku: "AN-DR-001-CREAM-L" },
        ],
      },
    ],
    colors: ["#1a1a1a", "#c8beb2", "#f5e6d3"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 10,
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80",
    brand: "Urban Flux",
    name: "High-Waist Straight Jeans",
    price: 125,
    originalPrice: null,
    badge: null,
    badgeVariant: null,
    rating: 4.3,
    reviewCount: 4521,
    category: "Trousers",
    subCategory: "Jeans",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: false,
    tags: ["denim", "basics", "casual"],
    seller: { name: "Urban Flux Store", rating: 4.6 },
    deliveryTime: "2-3 days",
    freeShipping: false,
    discount: 0,

    variants: [
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 12, sku: "UF-JN-001-BLACK-XS" },
          { size: "S", stock: 18, sku: "UF-JN-001-BLACK-S" },
          { size: "M", stock: 22, sku: "UF-JN-001-BLACK-M" },
          { size: "L", stock: 15, sku: "UF-JN-001-BLACK-L" },
          { size: "XL", stock: 10, sku: "UF-JN-001-BLACK-XL" },
          { size: "XXL", stock: 5, sku: "UF-JN-001-BLACK-XXL" },
        ],
      },
      {
        color: "#4a5568",
        colorName: "Dark Blue",
        sizes: [
          { size: "XS", stock: 10, sku: "UF-JN-001-DBLUE-XS" },
          { size: "S", stock: 15, sku: "UF-JN-001-DBLUE-S" },
          { size: "M", stock: 20, sku: "UF-JN-001-DBLUE-M" },
          { size: "L", stock: 12, sku: "UF-JN-001-DBLUE-L" },
          { size: "XL", stock: 8, sku: "UF-JN-001-DBLUE-XL" },
          { size: "XXL", stock: 3, sku: "UF-JN-001-DBLUE-XXL" },
        ],
      },
      {
        color: "#8b7355",
        colorName: "Brown",
        sizes: [
          { size: "XS", stock: 6, sku: "UF-JN-001-BROWN-XS" },
          { size: "S", stock: 10, sku: "UF-JN-001-BROWN-S" },
          { size: "M", stock: 14, sku: "UF-JN-001-BROWN-M" },
          { size: "L", stock: 8, sku: "UF-JN-001-BROWN-L" },
          { size: "XL", stock: 5, sku: "UF-JN-001-BROWN-XL" },
          { size: "XXL", stock: 2, sku: "UF-JN-001-BROWN-XXL" },
        ],
      },
    ],
    colors: ["#2c2c2c", "#4a5568", "#8b7355"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: 11,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    brand: "Beau Monde",
    name: "Tailored Wool Blazer Dress",
    price: 380,
    originalPrice: 450,
    badge: "Sale",
    badgeVariant: "sale",
    rating: 4.7,
    reviewCount: 312,
    category: "Dresses",
    subCategory: "Blazer Dresses",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["wool", "tailored", "formal", "limited"],
    seller: { name: "Beau Monde", rating: 4.7 },
    deliveryTime: "3-4 days",
    freeShipping: true,
    discount: 16,

    variants: [
      {
        color: "#1a1a1a",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 2, sku: "BM-DR-001-BLACK-XS" },
          { size: "S", stock: 5, sku: "BM-DR-001-BLACK-S" },
          { size: "M", stock: 7, sku: "BM-DR-001-BLACK-M" },
          { size: "L", stock: 3, sku: "BM-DR-001-BLACK-L" },
        ],
      },
      {
        color: "#c8beb2",
        colorName: "Stone",
        sizes: [
          { size: "XS", stock: 1, sku: "BM-DR-001-STONE-XS" },
          { size: "S", stock: 4, sku: "BM-DR-001-STONE-S" },
          { size: "M", stock: 6, sku: "BM-DR-001-STONE-M" },
          { size: "L", stock: 2, sku: "BM-DR-001-STONE-L" },
        ],
      },
    ],
    colors: ["#1a1a1a", "#c8beb2"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 12,
    image:
      "https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&q=80",
    brand: "Forme Pure",
    name: "Cocoon Cashmere Cardigan",
    price: 295,
    originalPrice: 395,
    badge: "AI Pick",
    badgeVariant: "ai",
    rating: 4.9,
    reviewCount: 678,
    category: "Knitwear",
    subCategory: "Cardigans",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["cashmere", "luxury", "winter"],
    seller: { name: "Forme Pure", rating: 4.9 },
    deliveryTime: "4-5 days",
    freeShipping: true,
    discount: 25,

    variants: [
      {
        color: "#f9f4ef",
        colorName: "Ivory",
        sizes: [
          { size: "XS", stock: 4, sku: "FP-CG-001-IVORY-XS" },
          { size: "S", stock: 7, sku: "FP-CG-001-IVORY-S" },
          { size: "M", stock: 9, sku: "FP-CG-001-IVORY-M" },
          { size: "L", stock: 5, sku: "FP-CG-001-IVORY-L" },
          { size: "XL", stock: 2, sku: "FP-CG-001-IVORY-XL" },
        ],
      },
      {
        color: "#c4a882",
        colorName: "Tan",
        sizes: [
          { size: "XS", stock: 3, sku: "FP-CG-001-TAN-XS" },
          { size: "S", stock: 6, sku: "FP-CG-001-TAN-S" },
          { size: "M", stock: 8, sku: "FP-CG-001-TAN-M" },
          { size: "L", stock: 4, sku: "FP-CG-001-TAN-L" },
          { size: "XL", stock: 1, sku: "FP-CG-001-TAN-XL" },
        ],
      },
      {
        color: "#8b7355",
        colorName: "Brown",
        sizes: [
          { size: "XS", stock: 2, sku: "FP-CG-001-BROWN-XS" },
          { size: "S", stock: 5, sku: "FP-CG-001-BROWN-S" },
          { size: "M", stock: 7, sku: "FP-CG-001-BROWN-M" },
          { size: "L", stock: 3, sku: "FP-CG-001-BROWN-L" },
          { size: "XL", stock: 1, sku: "FP-CG-001-BROWN-XL" },
        ],
      },
    ],
    colors: ["#f9f4ef", "#c4a882", "#8b7355"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 13,
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80",
    brand: "Maison Côte",
    name: "Belted Linen Trousers",
    price: 155,
    originalPrice: null,
    badge: "New",
    badgeVariant: "light",
    rating: 4.5,
    reviewCount: 291,
    category: "Trousers",
    subCategory: "Linen Pants",
    gender: "Women",
    inStock: true,
    isNew: true,
    isTrending: false,
    tags: ["linen", "summer", "beach"],
    seller: { name: "Maison Côte Official", rating: 4.8 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 0,

    variants: [
      {
        color: "#f5e6d3",
        colorName: "Cream",
        sizes: [
          { size: "XS", stock: 8, sku: "MC-TR-001-CREAM-XS" },
          { size: "S", stock: 12, sku: "MC-TR-001-CREAM-S" },
          { size: "M", stock: 15, sku: "MC-TR-001-CREAM-M" },
          { size: "L", stock: 10, sku: "MC-TR-001-CREAM-L" },
          { size: "XL", stock: 6, sku: "MC-TR-001-CREAM-XL" },
        ],
      },
      {
        color: "#c8beb2",
        colorName: "Stone",
        sizes: [
          { size: "XS", stock: 7, sku: "MC-TR-001-STONE-XS" },
          { size: "S", stock: 10, sku: "MC-TR-001-STONE-S" },
          { size: "M", stock: 13, sku: "MC-TR-001-STONE-M" },
          { size: "L", stock: 8, sku: "MC-TR-001-STONE-L" },
          { size: "XL", stock: 5, sku: "MC-TR-001-STONE-XL" },
        ],
      },
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 9, sku: "MC-TR-001-BLACK-XS" },
          { size: "S", stock: 14, sku: "MC-TR-001-BLACK-S" },
          { size: "M", stock: 18, sku: "MC-TR-001-BLACK-M" },
          { size: "L", stock: 12, sku: "MC-TR-001-BLACK-L" },
          { size: "XL", stock: 7, sku: "MC-TR-001-BLACK-XL" },
        ],
      },
    ],
    colors: ["#f5e6d3", "#c8beb2", "#2c2c2c"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: 14,
    image:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=600&q=80",
    brand: "Studio Six",
    name: "Pleated Midi Skirt in Crepe",
    price: 178,
    originalPrice: 225,
    badge: "Sale",
    badgeVariant: "sale",
    rating: 4.4,
    reviewCount: 445,
    category: "Skirts",
    subCategory: "Pleated Skirts",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: false,
    tags: ["pleated", "crepe", "office"],
    seller: { name: "Studio Six", rating: 4.8 },
    deliveryTime: "3-4 days",
    freeShipping: false,
    discount: 21,

    variants: [
      {
        color: "#1a1a1a",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 6, sku: "SS-SK-001-BLACK-XS" },
          { size: "S", stock: 9, sku: "SS-SK-001-BLACK-S" },
          { size: "M", stock: 12, sku: "SS-SK-001-BLACK-M" },
          { size: "L", stock: 5, sku: "SS-SK-001-BLACK-L" },
        ],
      },
      {
        color: "#d4a5a5",
        colorName: "Blush",
        sizes: [
          { size: "XS", stock: 4, sku: "SS-SK-001-BLUSH-XS" },
          { size: "S", stock: 7, sku: "SS-SK-001-BLUSH-S" },
          { size: "M", stock: 9, sku: "SS-SK-001-BLUSH-M" },
          { size: "L", stock: 3, sku: "SS-SK-001-BLUSH-L" },
        ],
      },
      {
        color: "#f5e6d3",
        colorName: "Cream",
        sizes: [
          { size: "XS", stock: 5, sku: "SS-SK-001-CREAM-XS" },
          { size: "S", stock: 8, sku: "SS-SK-001-CREAM-S" },
          { size: "M", stock: 10, sku: "SS-SK-001-CREAM-M" },
          { size: "L", stock: 4, sku: "SS-SK-001-CREAM-L" },
        ],
      },
    ],
    colors: ["#1a1a1a", "#d4a5a5", "#f5e6d3"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 15,
    image:
      "https://images.unsplash.com/photo-1548624149-f9c3b3917c83?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1467043237213-65f2da53396f?w=600&q=80",
    brand: "Atelier Nord",
    name: "Silk Cowl Neck Top",
    price: 135,
    originalPrice: null,
    badge: null,
    badgeVariant: null,
    rating: 4.6,
    reviewCount: 722,
    category: "Tops",
    subCategory: "Silk Tops",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: false,
    tags: ["silk", "cowl", "evening"],
    seller: { name: "Atelier Nord", rating: 4.9 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 0,

    variants: [
      {
        color: "#f9f4ef",
        colorName: "Ivory",
        sizes: [
          { size: "XS", stock: 10, sku: "AN-TP-001-IVORY-XS" },
          { size: "S", stock: 15, sku: "AN-TP-001-IVORY-S" },
          { size: "M", stock: 18, sku: "AN-TP-001-IVORY-M" },
          { size: "L", stock: 12, sku: "AN-TP-001-IVORY-L" },
        ],
      },
      {
        color: "#d4a5a5",
        colorName: "Blush",
        sizes: [
          { size: "XS", stock: 7, sku: "AN-TP-001-BLUSH-XS" },
          { size: "S", stock: 12, sku: "AN-TP-001-BLUSH-S" },
          { size: "M", stock: 15, sku: "AN-TP-001-BLUSH-M" },
          { size: "L", stock: 9, sku: "AN-TP-001-BLUSH-L" },
        ],
      },
      {
        color: "#1a1a1a",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 12, sku: "AN-TP-001-BLACK-XS" },
          { size: "S", stock: 18, sku: "AN-TP-001-BLACK-S" },
          { size: "M", stock: 22, sku: "AN-TP-001-BLACK-M" },
          { size: "L", stock: 15, sku: "AN-TP-001-BLACK-L" },
        ],
      },
    ],
    colors: ["#f9f4ef", "#d4a5a5", "#1a1a1a"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 16,
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=600&q=80",
    brand: "Forme Pure",
    name: "Chunky Knit Sweater",
    price: 220,
    originalPrice: null,
    badge: "Trending",
    badgeVariant: "dark",
    rating: 4.7,
    reviewCount: 934,
    category: "Knitwear",
    subCategory: "Sweaters",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["chunky", "winter", "cozy"],
    seller: { name: "Forme Pure", rating: 4.9 },
    deliveryTime: "3-4 days",
    freeShipping: true,
    discount: 0,

    variants: [
      {
        color: "#f9f4ef",
        colorName: "Ivory",
        sizes: [
          { size: "XS", stock: 5, sku: "FP-SW-001-IVORY-XS" },
          { size: "S", stock: 8, sku: "FP-SW-001-IVORY-S" },
          { size: "M", stock: 12, sku: "FP-SW-001-IVORY-M" },
          { size: "L", stock: 7, sku: "FP-SW-001-IVORY-L" },
          { size: "XL", stock: 4, sku: "FP-SW-001-IVORY-XL" },
        ],
      },
      {
        color: "#8b7355",
        colorName: "Brown",
        sizes: [
          { size: "XS", stock: 4, sku: "FP-SW-001-BROWN-XS" },
          { size: "S", stock: 7, sku: "FP-SW-001-BROWN-S" },
          { size: "M", stock: 10, sku: "FP-SW-001-BROWN-M" },
          { size: "L", stock: 5, sku: "FP-SW-001-BROWN-L" },
          { size: "XL", stock: 3, sku: "FP-SW-001-BROWN-XL" },
        ],
      },
      {
        color: "#c4a882",
        colorName: "Tan",
        sizes: [
          { size: "XS", stock: 3, sku: "FP-SW-001-TAN-XS" },
          { size: "S", stock: 6, sku: "FP-SW-001-TAN-S" },
          { size: "M", stock: 9, sku: "FP-SW-001-TAN-M" },
          { size: "L", stock: 4, sku: "FP-SW-001-TAN-L" },
          { size: "XL", stock: 2, sku: "FP-SW-001-TAN-XL" },
        ],
      },
    ],
    colors: ["#f9f4ef", "#8b7355", "#c4a882"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },

  // ===== MEN'S PRODUCTS =====
  {
    id: 17,
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    brand: "Urban Flux",
    name: "Linen Blend Relaxed Blazer",
    price: 245,
    originalPrice: 325,
    badge: "Sale",
    badgeVariant: "sale",
    rating: 4.7,
    reviewCount: 342,
    category: "Blazers",
    subCategory: "Linen Blazers",
    gender: "Men",
    inStock: true,
    isNew: false,
    isTrending: false,
    tags: ["summer", "casual", "linen"],
    seller: { name: "Urban Flux", rating: 4.6 },
    deliveryTime: "3-4 days",
    freeShipping: true,
    discount: 25,

    variants: [
      {
        color: "#c8beb2",
        colorName: "Stone",
        sizes: [
          { size: "S", stock: 5, sku: "UF-MB-001-STONE-S" },
          { size: "M", stock: 8, sku: "UF-MB-001-STONE-M" },
          { size: "L", stock: 10, sku: "UF-MB-001-STONE-L" },
          { size: "XL", stock: 6, sku: "UF-MB-001-STONE-XL" },
        ],
      },
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "S", stock: 4, sku: "UF-MB-001-BLACK-S" },
          { size: "M", stock: 7, sku: "UF-MB-001-BLACK-M" },
          { size: "L", stock: 9, sku: "UF-MB-001-BLACK-L" },
          { size: "XL", stock: 5, sku: "UF-MB-001-BLACK-XL" },
        ],
      },
      {
        color: "#8b7355",
        colorName: "Brown",
        sizes: [
          { size: "S", stock: 3, sku: "UF-MB-001-BROWN-S" },
          { size: "M", stock: 6, sku: "UF-MB-001-BROWN-M" },
          { size: "L", stock: 8, sku: "UF-MB-001-BROWN-L" },
          { size: "XL", stock: 4, sku: "UF-MB-001-BROWN-XL" },
        ],
      },
    ],
    colors: ["#c8beb2", "#2c2c2c", "#8b7355"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 18,
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=600&q=80",
    brand: "Studio Six",
    name: "Merino Wool Crewneck",
    price: 135,
    originalPrice: 185,
    badge: "Trending",
    badgeVariant: "trending",
    rating: 4.8,
    reviewCount: 892,
    category: "Knitwear",
    subCategory: "Sweaters",
    gender: "Men",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["wool", "winter", "basics"],
    seller: { name: "Studio Six", rating: 4.8 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 27,

    variants: [
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "S", stock: 12, sku: "SS-MK-001-BLACK-S" },
          { size: "M", stock: 18, sku: "SS-MK-001-BLACK-M" },
          { size: "L", stock: 22, sku: "SS-MK-001-BLACK-L" },
          { size: "XL", stock: 15, sku: "SS-MK-001-BLACK-XL" },
          { size: "XXL", stock: 8, sku: "SS-MK-001-BLACK-XXL" },
        ],
      },
      {
        color: "#6b6b6b",
        colorName: "Gray",
        sizes: [
          { size: "S", stock: 10, sku: "SS-MK-001-GRAY-S" },
          { size: "M", stock: 16, sku: "SS-MK-001-GRAY-M" },
          { size: "L", stock: 20, sku: "SS-MK-001-GRAY-L" },
          { size: "XL", stock: 12, sku: "SS-MK-001-GRAY-XL" },
          { size: "XXL", stock: 6, sku: "SS-MK-001-GRAY-XXL" },
        ],
      },
      {
        color: "#8b7355",
        colorName: "Brown",
        sizes: [
          { size: "S", stock: 8, sku: "SS-MK-001-BROWN-S" },
          { size: "M", stock: 14, sku: "SS-MK-001-BROWN-M" },
          { size: "L", stock: 18, sku: "SS-MK-001-BROWN-L" },
          { size: "XL", stock: 10, sku: "SS-MK-001-BROWN-XL" },
          { size: "XXL", stock: 4, sku: "SS-MK-001-BROWN-XXL" },
        ],
      },
      {
        color: "#1e3a8a",
        colorName: "Navy",
        sizes: [
          { size: "S", stock: 9, sku: "SS-MK-001-NAVY-S" },
          { size: "M", stock: 15, sku: "SS-MK-001-NAVY-M" },
          { size: "L", stock: 19, sku: "SS-MK-001-NAVY-L" },
          { size: "XL", stock: 11, sku: "SS-MK-001-NAVY-XL" },
          { size: "XXL", stock: 5, sku: "SS-MK-001-NAVY-XXL" },
        ],
      },
    ],
    colors: ["#2c2c2c", "#6b6b6b", "#8b7355", "#1e3a8a"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: 19,
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&q=80",
    brand: "Levi's",
    name: "501 Original Fit Jeans",
    price: 89,
    originalPrice: 128,
    badge: "Best Seller",
    badgeVariant: "dark",
    rating: 4.8,
    reviewCount: 15234,
    category: "Denim",
    subCategory: "Jeans",
    gender: "Men",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["denim", "classic", "iconic"],
    seller: { name: "Levi's Official", rating: 4.9 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 30,

    variants: [
      {
        color: "#1a202c",
        colorName: "Dark Blue",
        sizes: [
          { size: "28", stock: 15, sku: "LV-501-DBLUE-28" },
          { size: "29", stock: 18, sku: "LV-501-DBLUE-29" },
          { size: "30", stock: 25, sku: "LV-501-DBLUE-30" },
          { size: "31", stock: 22, sku: "LV-501-DBLUE-31" },
          { size: "32", stock: 30, sku: "LV-501-DBLUE-32" },
          { size: "33", stock: 20, sku: "LV-501-DBLUE-33" },
          { size: "34", stock: 28, sku: "LV-501-DBLUE-34" },
          { size: "36", stock: 15, sku: "LV-501-DBLUE-36" },
          { size: "38", stock: 10, sku: "LV-501-DBLUE-38" },
        ],
      },
      {
        color: "#2d3748",
        colorName: "Medium Blue",
        sizes: [
          { size: "28", stock: 12, sku: "LV-501-MBLUE-28" },
          { size: "29", stock: 15, sku: "LV-501-MBLUE-29" },
          { size: "30", stock: 22, sku: "LV-501-MBLUE-30" },
          { size: "31", stock: 20, sku: "LV-501-MBLUE-31" },
          { size: "32", stock: 28, sku: "LV-501-MBLUE-32" },
          { size: "33", stock: 18, sku: "LV-501-MBLUE-33" },
          { size: "34", stock: 25, sku: "LV-501-MBLUE-34" },
          { size: "36", stock: 12, sku: "LV-501-MBLUE-36" },
          { size: "38", stock: 8, sku: "LV-501-MBLUE-38" },
        ],
      },
      {
        color: "#4a5568",
        colorName: "Light Blue",
        sizes: [
          { size: "28", stock: 10, sku: "LV-501-LBLUE-28" },
          { size: "29", stock: 12, sku: "LV-501-LBLUE-29" },
          { size: "30", stock: 20, sku: "LV-501-LBLUE-30" },
          { size: "31", stock: 18, sku: "LV-501-LBLUE-31" },
          { size: "32", stock: 25, sku: "LV-501-LBLUE-32" },
          { size: "33", stock: 15, sku: "LV-501-LBLUE-33" },
          { size: "34", stock: 22, sku: "LV-501-LBLUE-34" },
          { size: "36", stock: 10, sku: "LV-501-LBLUE-36" },
          { size: "38", stock: 6, sku: "LV-501-LBLUE-38" },
        ],
      },
    ],
    colors: ["#1a202c", "#2d3748", "#4a5568"],
    sizes: ["28", "29", "30", "31", "32", "33", "34", "36", "38"],
  },
  {
    id: 20,
    image:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
    brand: "Nike",
    name: "Air Max 270",
    price: 150,
    originalPrice: 170,
    badge: "Trending",
    badgeVariant: "trending",
    rating: 4.7,
    reviewCount: 8756,
    category: "Footwear",
    subCategory: "Sneakers",
    gender: "Men",
    inStock: true,
    isNew: true,
    isTrending: true,
    tags: ["sneakers", "running", "sports"],
    seller: { name: "Nike Official", rating: 4.8 },
    deliveryTime: "2-3 days",
    freeShipping: false,
    discount: 12,

    variants: [
      {
        color: "#000000",
        colorName: "Black",
        sizes: [
          { size: "7", stock: 8, sku: "NK-270-BLACK-7" },
          { size: "8", stock: 12, sku: "NK-270-BLACK-8" },
          { size: "9", stock: 15, sku: "NK-270-BLACK-9" },
          { size: "10", stock: 10, sku: "NK-270-BLACK-10" },
          { size: "11", stock: 6, sku: "NK-270-BLACK-11" },
          { size: "12", stock: 4, sku: "NK-270-BLACK-12" },
        ],
      },
      {
        color: "#ffffff",
        colorName: "White",
        sizes: [
          { size: "7", stock: 10, sku: "NK-270-WHITE-7" },
          { size: "8", stock: 15, sku: "NK-270-WHITE-8" },
          { size: "9", stock: 18, sku: "NK-270-WHITE-9" },
          { size: "10", stock: 12, sku: "NK-270-WHITE-10" },
          { size: "11", stock: 8, sku: "NK-270-WHITE-11" },
          { size: "12", stock: 5, sku: "NK-270-WHITE-12" },
        ],
      },
      {
        color: "#c8102e",
        colorName: "Red",
        sizes: [
          { size: "7", stock: 5, sku: "NK-270-RED-7" },
          { size: "8", stock: 8, sku: "NK-270-RED-8" },
          { size: "9", stock: 10, sku: "NK-270-RED-9" },
          { size: "10", stock: 7, sku: "NK-270-RED-10" },
          { size: "11", stock: 4, sku: "NK-270-RED-11" },
          { size: "12", stock: 2, sku: "NK-270-RED-12" },
        ],
      },
      {
        color: "#1e40af",
        colorName: "Blue",
        sizes: [
          { size: "7", stock: 6, sku: "NK-270-BLUE-7" },
          { size: "8", stock: 9, sku: "NK-270-BLUE-8" },
          { size: "9", stock: 12, sku: "NK-270-BLUE-9" },
          { size: "10", stock: 8, sku: "NK-270-BLUE-10" },
          { size: "11", stock: 5, sku: "NK-270-BLUE-11" },
          { size: "12", stock: 3, sku: "NK-270-BLUE-12" },
        ],
      },
    ],
    colors: ["#000000", "#ffffff", "#c8102e", "#1e40af"],
    sizes: ["7", "8", "9", "10", "11", "12"],
  },
  {
    id: 21,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80",
    brand: "Clarks",
    name: "Desert Boots",
    price: 120,
    originalPrice: 150,
    badge: "Best Seller",
    badgeVariant: "dark",
    rating: 4.6,
    reviewCount: 4321,
    category: "Footwear",
    subCategory: "Boots",
    gender: "Men",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["boots", "leather", "casual"],
    seller: { name: "Clarks Store", rating: 4.7 },
    deliveryTime: "3-4 days",
    freeShipping: true,
    discount: 20,

    variants: [
      {
        color: "#8b4513",
        colorName: "Brown",
        sizes: [
          { size: "7", stock: 10, sku: "CL-DB-BROWN-7" },
          { size: "8", stock: 15, sku: "CL-DB-BROWN-8" },
          { size: "9", stock: 18, sku: "CL-DB-BROWN-9" },
          { size: "10", stock: 20, sku: "CL-DB-BROWN-10" },
          { size: "11", stock: 12, sku: "CL-DB-BROWN-11" },
          { size: "12", stock: 8, sku: "CL-DB-BROWN-12" },
        ],
      },
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "7", stock: 8, sku: "CL-DB-BLACK-7" },
          { size: "8", stock: 12, sku: "CL-DB-BLACK-8" },
          { size: "9", stock: 15, sku: "CL-DB-BLACK-9" },
          { size: "10", stock: 18, sku: "CL-DB-BLACK-10" },
          { size: "11", stock: 10, sku: "CL-DB-BLACK-11" },
          { size: "12", stock: 6, sku: "CL-DB-BLACK-12" },
        ],
      },
      {
        color: "#6b4423",
        colorName: "Tan",
        sizes: [
          { size: "7", stock: 6, sku: "CL-DB-TAN-7" },
          { size: "8", stock: 10, sku: "CL-DB-TAN-8" },
          { size: "9", stock: 12, sku: "CL-DB-TAN-9" },
          { size: "10", stock: 14, sku: "CL-DB-TAN-10" },
          { size: "11", stock: 8, sku: "CL-DB-TAN-11" },
          { size: "12", stock: 4, sku: "CL-DB-TAN-12" },
        ],
      },
    ],
    colors: ["#8b4513", "#2c2c2c", "#6b4423"],
    sizes: ["7", "8", "9", "10", "11", "12"],
  },
  {
    id: 22,
    image:
      "https://images.unsplash.com/photo-1529374255404-3115e210f448?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&q=80",
    brand: "H&M",
    name: "Cotton Hoodie",
    price: 35,
    originalPrice: 50,
    badge: "Sale",
    badgeVariant: "sale",
    rating: 4.3,
    reviewCount: 6789,
    category: "Activewear",
    subCategory: "Hoodies",
    gender: "Men",
    inStock: true,
    isNew: false,
    isTrending: false,
    tags: ["cotton", "casual", "streetwear"],
    seller: { name: "H&M Store", rating: 4.5 },
    deliveryTime: "2-3 days",
    freeShipping: false,
    discount: 30,

    variants: [
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 20, sku: "HM-HD-BLACK-XS" },
          { size: "S", stock: 30, sku: "HM-HD-BLACK-S" },
          { size: "M", stock: 35, sku: "HM-HD-BLACK-M" },
          { size: "L", stock: 25, sku: "HM-HD-BLACK-L" },
          { size: "XL", stock: 15, sku: "HM-HD-BLACK-XL" },
          { size: "XXL", stock: 10, sku: "HM-HD-BLACK-XXL" },
        ],
      },
      {
        color: "#6b6b6b",
        colorName: "Gray",
        sizes: [
          { size: "XS", stock: 18, sku: "HM-HD-GRAY-XS" },
          { size: "S", stock: 28, sku: "HM-HD-GRAY-S" },
          { size: "M", stock: 32, sku: "HM-HD-GRAY-M" },
          { size: "L", stock: 22, sku: "HM-HD-GRAY-L" },
          { size: "XL", stock: 12, sku: "HM-HD-GRAY-XL" },
          { size: "XXL", stock: 8, sku: "HM-HD-GRAY-XXL" },
        ],
      },
      {
        color: "#c41e3a",
        colorName: "Red",
        sizes: [
          { size: "XS", stock: 12, sku: "HM-HD-RED-XS" },
          { size: "S", stock: 20, sku: "HM-HD-RED-S" },
          { size: "M", stock: 25, sku: "HM-HD-RED-M" },
          { size: "L", stock: 15, sku: "HM-HD-RED-L" },
          { size: "XL", stock: 8, sku: "HM-HD-RED-XL" },
          { size: "XXL", stock: 5, sku: "HM-HD-RED-XXL" },
        ],
      },
      {
        color: "#228b22",
        colorName: "Green",
        sizes: [
          { size: "XS", stock: 10, sku: "HM-HD-GREEN-XS" },
          { size: "S", stock: 18, sku: "HM-HD-GREEN-S" },
          { size: "M", stock: 22, sku: "HM-HD-GREEN-M" },
          { size: "L", stock: 12, sku: "HM-HD-GREEN-L" },
          { size: "XL", stock: 6, sku: "HM-HD-GREEN-XL" },
          { size: "XXL", stock: 4, sku: "HM-HD-GREEN-XXL" },
        ],
      },
    ],
    colors: ["#2c2c2c", "#6b6b6b", "#c41e3a", "#228b22"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: 23,
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&q=80",
    brand: "Adidas",
    name: "Ultraboost 22",
    price: 180,
    originalPrice: 200,
    badge: "New",
    badgeVariant: "new",
    rating: 4.8,
    reviewCount: 3245,
    category: "Footwear",
    subCategory: "Running Shoes",
    gender: "Men",
    inStock: true,
    isNew: true,
    isTrending: true,
    tags: ["running", "boost", "sports"],
    seller: { name: "Adidas Official", rating: 4.8 },
    deliveryTime: "2-3 days",
    freeShipping: false,
    discount: 10,

    variants: [
      {
        color: "#000000",
        colorName: "Black",
        sizes: [
          { size: "7", stock: 8, sku: "AD-UB22-BLACK-7" },
          { size: "8", stock: 12, sku: "AD-UB22-BLACK-8" },
          { size: "9", stock: 15, sku: "AD-UB22-BLACK-9" },
          { size: "10", stock: 10, sku: "AD-UB22-BLACK-10" },
          { size: "11", stock: 7, sku: "AD-UB22-BLACK-11" },
          { size: "12", stock: 5, sku: "AD-UB22-BLACK-12" },
        ],
      },
      {
        color: "#ffffff",
        colorName: "White",
        sizes: [
          { size: "7", stock: 10, sku: "AD-UB22-WHITE-7" },
          { size: "8", stock: 15, sku: "AD-UB22-WHITE-8" },
          { size: "9", stock: 18, sku: "AD-UB22-WHITE-9" },
          { size: "10", stock: 12, sku: "AD-UB22-WHITE-10" },
          { size: "11", stock: 9, sku: "AD-UB22-WHITE-11" },
          { size: "12", stock: 6, sku: "AD-UB22-WHITE-12" },
        ],
      },
      {
        color: "#1e40af",
        colorName: "Blue",
        sizes: [
          { size: "7", stock: 6, sku: "AD-UB22-BLUE-7" },
          { size: "8", stock: 10, sku: "AD-UB22-BLUE-8" },
          { size: "9", stock: 12, sku: "AD-UB22-BLUE-9" },
          { size: "10", stock: 8, sku: "AD-UB22-BLUE-10" },
          { size: "11", stock: 5, sku: "AD-UB22-BLUE-11" },
          { size: "12", stock: 3, sku: "AD-UB22-BLUE-12" },
        ],
      },
    ],
    colors: ["#000000", "#ffffff", "#1e40af"],
    sizes: ["7", "8", "9", "10", "11", "12"],
  },
  {
    id: 24,
    image:
      "https://images.unsplash.com/photo-1583846717397-7b3da7a96d52?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80",
    brand: "Zara",
    name: "Floral Midi Dress",
    price: 89,
    originalPrice: 129,
    badge: "Sale",
    badgeVariant: "sale",
    rating: 4.5,
    reviewCount: 2341,
    category: "Dresses",
    subCategory: "Midi Dresses",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: false,
    tags: ["floral", "summer", "casual"],
    seller: { name: "Zara Official", rating: 4.6 },
    deliveryTime: "3-4 days",
    freeShipping: false,
    discount: 31,

    variants: [
      {
        color: "#d4a5a5",
        colorName: "Blush",
        sizes: [
          { size: "XS", stock: 7, sku: "ZR-DR-BLUSH-XS" },
          { size: "S", stock: 12, sku: "ZR-DR-BLUSH-S" },
          { size: "M", stock: 15, sku: "ZR-DR-BLUSH-M" },
          { size: "L", stock: 8, sku: "ZR-DR-BLUSH-L" },
        ],
      },
      {
        color: "#f5e6d3",
        colorName: "Cream",
        sizes: [
          { size: "XS", stock: 6, sku: "ZR-DR-CREAM-XS" },
          { size: "S", stock: 10, sku: "ZR-DR-CREAM-S" },
          { size: "M", stock: 13, sku: "ZR-DR-CREAM-M" },
          { size: "L", stock: 6, sku: "ZR-DR-CREAM-L" },
        ],
      },
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "XS", stock: 8, sku: "ZR-DR-BLACK-XS" },
          { size: "S", stock: 14, sku: "ZR-DR-BLACK-S" },
          { size: "M", stock: 18, sku: "ZR-DR-BLACK-M" },
          { size: "L", stock: 9, sku: "ZR-DR-BLACK-L" },
        ],
      },
    ],
    colors: ["#d4a5a5", "#f5e6d3", "#2c2c2c"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 25,
    image:
      "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80",
    brand: "Steve Madden",
    name: "Block Heel Sandals",
    price: 79,
    originalPrice: 110,
    badge: "Trending",
    badgeVariant: "trending",
    rating: 4.4,
    reviewCount: 1876,
    category: "Footwear",
    subCategory: "Sandals",
    gender: "Women",
    inStock: true,
    isNew: true,
    isTrending: true,
    tags: ["sandals", "heels", "summer"],
    seller: { name: "Steve Madden", rating: 4.5 },
    deliveryTime: "2-3 days",
    freeShipping: false,
    discount: 28,

    variants: [
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [
          { size: "6", stock: 8, sku: "SM-SD-BLACK-6" },
          { size: "7", stock: 12, sku: "SM-SD-BLACK-7" },
          { size: "8", stock: 15, sku: "SM-SD-BLACK-8" },
          { size: "9", stock: 10, sku: "SM-SD-BLACK-9" },
          { size: "10", stock: 6, sku: "SM-SD-BLACK-10" },
        ],
      },
      {
        color: "#c4a882",
        colorName: "Tan",
        sizes: [
          { size: "6", stock: 6, sku: "SM-SD-TAN-6" },
          { size: "7", stock: 10, sku: "SM-SD-TAN-7" },
          { size: "8", stock: 12, sku: "SM-SD-TAN-8" },
          { size: "9", stock: 8, sku: "SM-SD-TAN-9" },
          { size: "10", stock: 4, sku: "SM-SD-TAN-10" },
        ],
      },
      {
        color: "#d4a5a5",
        colorName: "Blush",
        sizes: [
          { size: "6", stock: 5, sku: "SM-SD-BLUSH-6" },
          { size: "7", stock: 8, sku: "SM-SD-BLUSH-7" },
          { size: "8", stock: 10, sku: "SM-SD-BLUSH-8" },
          { size: "9", stock: 6, sku: "SM-SD-BLUSH-9" },
          { size: "10", stock: 3, sku: "SM-SD-BLUSH-10" },
        ],
      },
    ],
    colors: ["#2c2c2c", "#c4a882", "#d4a5a5"],
    sizes: ["6", "7", "8", "9", "10"],
  },
  {
    id: 26,
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80",
    hoverImage:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
    brand: "Michael Kors",
    name: "Leather Crossbody Bag",
    price: 198,
    originalPrice: 298,
    badge: "Sale",
    badgeVariant: "sale",
    rating: 4.7,
    reviewCount: 892,
    category: "Accessories",
    subCategory: "Bags",
    gender: "Women",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["leather", "designer", "luxury"],
    seller: { name: "Michael Kors Store", rating: 4.8 },
    deliveryTime: "3-4 days",
    freeShipping: true,
    discount: 34,

    variants: [
      {
        color: "#2c2c2c",
        colorName: "Black",
        sizes: [{ size: "One Size", stock: 12, sku: "MK-BG-BLACK-OS" }],
      },
      {
        color: "#8b4513",
        colorName: "Brown",
        sizes: [{ size: "One Size", stock: 8, sku: "MK-BG-BROWN-OS" }],
      },
      {
        color: "#c4a882",
        colorName: "Tan",
        sizes: [{ size: "One Size", stock: 6, sku: "MK-BG-TAN-OS" }],
      },
    ],
    colors: ["#2c2c2c", "#8b4513", "#c4a882"],
    sizes: ["One Size"],
  },

  // ===== Continue adding more products following the same pattern =====
  // You can easily add products 27-100 by following this template:
  /*
  {
    id: 27,
    image: "URL_HERE",
    hoverImage: "URL_HERE",
    brand: "Brand Name",
    name: "Product Name",
    price: 999,
    originalPrice: 999,
    badge: "Badge",
    badgeVariant: "variant",
    rating: 4.5,
    reviewCount: 999,
    category: "Category",
    subCategory: "SubCategory",
    gender: "Men/Women/Unisex",
    inStock: true,
    isNew: false,
    isTrending: true,
    tags: ["tag1", "tag2"],
    seller: { name: "Seller Name", rating: 4.5 },
    deliveryTime: "2-3 days",
    freeShipping: true,
    discount: 20,
    variants: [
      {
        color: "#hexcode",
        colorName: "Color Name",
        sizes: [
          { size: "S", stock: 10, sku: "SKU-S" },
          { size: "M", stock: 15, sku: "SKU-M" },
        ]
      }
    ],
    colors: ["#hexcode"],
    sizes: ["S", "M"],
  },
  */
];

// ===== Helper Functions for Variant Management =====

// Get available sizes for a specific color
export const getAvailableSizes = (product, colorHex) => {
  const variant = product.variants?.find((v) => v.color === colorHex);
  if (!variant) return [];
  return variant.sizes.filter((s) => s.stock > 0).map((s) => s.size);
};

// Check if a specific size/color combination is in stock
export const isInStock = (product, colorHex, size) => {
  const variant = product.variants?.find((v) => v.color === colorHex);
  if (!variant) return false;
  const sizeVariant = variant.sizes.find((s) => s.size === size);
  return sizeVariant?.stock > 0;
};

// Get stock count for a specific size/color
export const getStockCount = (product, colorHex, size) => {
  const variant = product.variants?.find((v) => v.color === colorHex);
  if (!variant) return 0;
  const sizeVariant = variant.sizes.find((s) => s.size === size);
  return sizeVariant?.stock || 0;
};

// Get all available colors (colors that have at least one size in stock)
export const getAvailableColors = (product) => {
  return (
    product.variants
      ?.filter((v) => v.sizes.some((s) => s.stock > 0))
      .map((v) => v.color) || []
  );
};

// Get SKU for a specific size/color
export const getSKU = (product, colorHex, size) => {
  const variant = product.variants?.find((v) => v.color === colorHex);
  if (!variant) return null;
  const sizeVariant = variant.sizes.find((s) => s.size === size);
  return sizeVariant?.sku || null;
};

// Calculate total stock across all variants
export const getTotalStock = (product) => {
  return (
    product.variants?.reduce((total, variant) => {
      return total + variant.sizes.reduce((sum, size) => sum + size.stock, 0);
    }, 0) || 0
  );
};

// ===== Filter Lists =====
export const BRANDS = [
  "Maison Côte",
  "Atelier Nord",
  "Urban Flux",
  "Beau Monde",
  "Studio Six",
  "Forme Pure",
  "Levi's",
  "Nike",
  "Adidas",
  "Clarks",
  "H&M",
  "Zara",
  "Steve Madden",
  "Michael Kors",
];

export const CATEGORIES_LIST = [
  "All",
  "Dresses",
  "Blazers",
  "Trousers",
  "Skirts",
  "Tops",
  "Knitwear",
  "Coats",
  "Jackets",
  "Denim",
  "Footwear",
  "Accessories",
  "Activewear",
];

export const SIZES_LIST = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "28",
  "29",
  "30",
  "31",
  "32",
  "33",
  "34",
  "36",
  "38",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
  "One Size",
];

export const COLORS_LIST = [
  { label: "Ivory", hex: "#f9f4ef" },
  { label: "Cream", hex: "#f5e6d3" },
  { label: "Blush", hex: "#d4a5a5" },
  { label: "Camel", hex: "#c4a882" },
  { label: "Tan", hex: "#8b7355" },
  { label: "Mocha", hex: "#8b6f5e" },
  { label: "Stone", hex: "#c8beb2" },
  { label: "Black", hex: "#2c2c2c" },
  { label: "Charcoal", hex: "#4a5568" },
  { label: "Slate", hex: "#6b6b6b" },
  { label: "Navy", hex: "#1e3a8a" },
  { label: "Red", hex: "#c41e3a" },
  { label: "Green", hex: "#228b22" },
  { label: "Brown", hex: "#8b4513" },
  { label: "Dark Blue", hex: "#1a202c" },
  { label: "Medium Blue", hex: "#2d3748" },
  { label: "Light Blue", hex: "#4a5568" },
  { label: "Gray", hex: "#6b6b6b" },
];

export const PRICE_RANGES = [
  { label: "Under $50", min: 0, max: 50 },
  { label: "$50 – $100", min: 50, max: 100 },
  { label: "$100 – $200", min: 100, max: 200 },
  { label: "$200 – $350", min: 200, max: 350 },
  { label: "$350 – $500", min: 350, max: 500 },
  { label: "Over $500", min: 500, max: 9999 },
];

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "popular", label: "Most Popular" },
  { value: "discount", label: "Biggest Discount" },
];

export const BANNER = {
  title: "Summer Sale — Up to 40% Off",
  sub: "Limited time. Selected styles only.",
  cta: "Shop Sale",
  bg: "#1a1a1a",
  image:
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80",
  discount: "40% OFF",
  endDate: "2025-06-30",
};
