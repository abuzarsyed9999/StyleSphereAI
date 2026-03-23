// src/pages/order/data/orderData.js

export const mockOrder = {
  id: "ORD-1001",
  date: "2025-03-23T12:34:56Z",
  total: 3540,
  subtotal: 3200,
  shipping: 40,
  discount: 0,
  tax: 300,
  currency: "INR",
  status: "confirmed", // confirmed, shipped, delivered, cancelled
  paymentMethod: "card",
  paymentStatus: "paid",
  shippingAddress: {
    fullName: "Alex Morgan",
    phone: "9876543210",
    addressLine1: "123 Fashion Street",
    addressLine2: "Apartment 4B",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
  },
  items: [
    {
      id: 1,
      name: "Structured Blazer",
      quantity: 1,
      price: 3200,
      image: "/images/blazer.jpg",
    },
    {
      id: 2,
      name: "Merino Turtleneck",
      quantity: 1,
      price: 340,
      image: "/images/turtleneck.jpg",
    },
  ],
  tracking: {
    number: "TRK1234567890",
    carrier: "Delhivery",
    url: "https://www.delhivery.com/track/TRK1234567890",
    status: "in_transit", // pending, in_transit, out_for_delivery, delivered
    events: [
      {
        date: "2025-03-23T14:00:00Z",
        status: "Order confirmed",
        location: "Mumbai",
      },
      {
        date: "2025-03-24T10:30:00Z",
        status: "Picked up",
        location: "Mumbai Warehouse",
      },
      {
        date: "2025-03-25T08:00:00Z",
        status: "In transit",
        location: "Mumbai Sorting Center",
      },
    ],
    estimatedDelivery: "2025-03-28",
  },
};

export const mockReturnReasons = [
  { id: "size", label: "Size issue" },
  { id: "damaged", label: "Damaged or defective" },
  { id: "wrong", label: "Wrong item received" },
  { id: "quality", label: "Quality not as expected" },
  { id: "changed", label: "Changed my mind" },
  { id: "other", label: "Other" },
];

export const refundMethods = [
  { id: "original", label: "Refund to original payment method (2-5 days)" },
  { id: "wallet", label: "StyleSphere Wallet (instant)" },
  { id: "coupon", label: "Store credit + 10% bonus" },
];

export const getOrderById = (orderId) => {
  // Simulate API call
  return { ...mockOrder, id: orderId || mockOrder.id };
};

export const getTrackingDetails = (trackingNumber) => {
  // Simulate API call
  return { ...mockOrder.tracking, number: trackingNumber };
};

export const submitReturnRequest = async (returnData) => {
  // Simulate API call
  return {
    success: true,
    returnId: "RET-123",
    message: "Return request submitted successfully",
  };
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
