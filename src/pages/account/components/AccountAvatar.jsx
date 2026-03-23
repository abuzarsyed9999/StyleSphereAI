// src/pages/account/components/AccountAvatar.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const AccountAvatar = ({ user, size = "md", editable = false, onEdit }) => {
  const { isDark } = useTheme();

  const sizeClasses = {
    sm: "w-10 h-10 text-sm",
    md: "w-16 h-16 text-xl",
    lg: "w-24 h-24 text-2xl",
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <div className="relative inline-block">
      <div
        className={`${sizeClasses[size]} rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700 flex items-center justify-center ${isDark ? "text-gray-300" : "text-gray-600"}`}
      >
        {user?.avatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="font-medium">{initials}</span>
        )}
      </div>
      {editable && (
        <button
          onClick={onEdit}
          className="absolute bottom-0 right-0 bg-green-600 hover:bg-green-700 text-white rounded-full p-1 shadow-md"
          aria-label="Change avatar"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default AccountAvatar;
