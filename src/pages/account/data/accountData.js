// src/pages/account/data/accountData.js

// Mock user profile
export const mockUser = {
  id: "user_123",
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  phone: "9876543210",
  avatar:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format",
  memberSince: "2024-01-15",
  loyaltyPoints: 1250,
  tier: "Gold",
};

// Mock order history
export const mockOrders = [
  {
    id: "ORD-1001",
    date: "2025-02-15",
    status: "Delivered",
    total: 3540,
    items: [
      { id: 1, name: "Structured Blazer", quantity: 1, price: 3200 },
      { id: 2, name: "Merino Turtleneck", quantity: 1, price: 340 },
    ],
    tracking: "DEL1234567890",
  },
  {
    id: "ORD-1002",
    date: "2025-02-20",
    status: "Shipped",
    total: 1890,
    items: [
      { id: 3, name: "Wide-Leg Trousers", quantity: 1, price: 1450 },
      { id: 4, name: "Satin Slip Skirt", quantity: 1, price: 440 },
    ],
    tracking: "SHIP9876543210",
  },
  {
    id: "ORD-1003",
    date: "2025-02-25",
    status: "Processing",
    total: 999,
    items: [{ id: 5, name: "Cashmere Cardigan", quantity: 1, price: 999 }],
    tracking: null,
  },
];

// Mock saved addresses
export const mockAddresses = [
  {
    id: "addr_1",
    fullName: "Alex Morgan",
    phone: "9876543210",
    addressLine1: "123 Fashion Street",
    addressLine2: "Apartment 4B",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    isDefault: true,
  },
  {
    id: "addr_2",
    fullName: "Alex Morgan",
    phone: "9876543210",
    addressLine1: "456 Park Avenue",
    addressLine2: "",
    city: "Delhi",
    state: "Delhi",
    pincode: "110001",
    isDefault: false,
  },
];

// Mock wishlist items (could be fetched from wishlist context, but here for standalone)
export const mockWishlist = [
  {
    id: "prod_101",
    name: "Italian Leather Boots",
    price: 8900,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=150&auto=format",
    brand: "Sole",
    size: "9",
    addedAt: "2025-02-28",
  },
  {
    id: "prod_102",
    name: "Cashmere Scarf",
    price: 3200,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=150&auto=format",
    brand: "Forme Pure",
    size: "One Size",
    addedAt: "2025-02-25",
  },
];

// Notification preferences
export const notificationPreferences = {
  email: true,
  sms: false,
  orderUpdates: true,
  promotions: true,
  newsletter: false,
};

// Loyalty tiers
export const loyaltyTiers = [
  {
    name: "Silver",
    pointsRequired: 0,
    benefits: ["5% off", "Free shipping on orders ₹500+"],
  },
  {
    name: "Gold",
    pointsRequired: 1000,
    benefits: ["10% off", "Free express shipping", "Early access to sales"],
  },
  {
    name: "Platinum",
    pointsRequired: 5000,
    benefits: ["15% off", "Free next-day delivery", "Personal stylist"],
  },
];

// Helper to format currency
export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price);
};

// Helper to format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
