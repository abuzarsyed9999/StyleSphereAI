// src/components/ux/notifications/NotificationBadge.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const NotificationBadge = ({ count, max = 99 }) => {
  const { isDark } = useTheme();

  if (!count || count <= 0) return null;

  const displayCount = count > max ? `${max}+` : count;

  return (
    <span
      className={`absolute -top-1 -right-1 flex items-center justify-center min-w-5 h-5 px-1 text-xs font-bold rounded-full bg-red-600 text-white`}
    >
      {displayCount}
    </span>
  );
};

export default NotificationBadge;
