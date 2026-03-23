// src/pages/account/components/AccountHeader.jsx
import React from "react";
import { useTheme } from "../../../context/ThemeContext";
import AccountAvatar from "./AccountAvatar";

const AccountHeader = ({ user, onEditAvatar }) => {
  const { isDark } = useTheme();

  return (
    <div
      className={`p-6 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"} shadow-sm`}
    >
      <div className="flex items-center gap-4">
        <AccountAvatar user={user} size="lg" editable onEdit={onEditAvatar} />
        <div>
          <h1
            className={`text-xl font-semibold ${isDark ? "text-white" : "text-gray-900"}`}
          >
            {user?.name}
          </h1>
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            Member since{" "}
            {new Date(user?.memberSince).toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </p>
          <p
            className={`text-xs mt-1 ${isDark ? "text-gray-500" : "text-gray-400"}`}
          >
            {user?.email} • {user?.phone}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccountHeader;
