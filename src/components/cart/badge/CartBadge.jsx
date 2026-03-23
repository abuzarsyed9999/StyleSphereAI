import React from "react";

const CartBadge = ({ count, color = "bg-green-600", size = "w-5 h-5" }) => {
  if (!count || count <= 0) return null;
  return (
    <span
      className={`absolute -top-2 -right-2 ${size} flex items-center justify-center text-white text-xs font-bold rounded-full ${color}`}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
};

export default CartBadge;
