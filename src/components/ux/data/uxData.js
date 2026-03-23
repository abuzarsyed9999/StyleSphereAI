// src/components/ux/data/uxData.js

// Sample notification data for the bell/drawer
export const mockNotifications = [
  {
    id: "notif_1",
    type: "order",
    title: "Order Confirmed",
    message: "Your order #ORD-1001 has been confirmed.",
    time: "2 minutes ago",
    read: false,
    link: "/account/orders",
  },
  {
    id: "notif_2",
    type: "shipping",
    title: "Order Shipped",
    message: "Your order #ORD-1002 is on the way.",
    time: "1 hour ago",
    read: false,
    link: "/account/orders/ORD-1002",
  },
  {
    id: "notif_3",
    type: "promo",
    title: "New Sale!",
    message: "Up to 40% off on summer styles.",
    time: "yesterday",
    read: true,
    link: "/shop?promo=summer",
  },
];

// Animation durations (ms)
export const animations = {
  modal: {
    enter: 200,
    exit: 150,
  },
  drawer: {
    enter: 300,
    exit: 250,
  },
  toast: {
    enter: 300,
    exit: 200,
    duration: 4000,
  },
};

// Skeleton configurations
export const skeletonConfig = {
  card: {
    width: "w-full",
    height: "h-64",
    borderRadius: "rounded-lg",
  },
  text: {
    lineHeight: "h-4",
    margin: "mb-2",
  },
};

// Modal sizes
export const modalSizes = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: "max-w-full",
};

// Toast types and their styles
export const toastStyles = {
  success: "bg-green-500 text-white",
  error: "bg-red-500 text-white",
  warning: "bg-yellow-500 text-white",
  info: "bg-blue-500 text-white",
};
