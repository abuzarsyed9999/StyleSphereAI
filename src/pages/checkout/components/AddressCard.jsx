import React from "react";
import { useTheme } from "../../../context/ThemeContext";

const AddressCard = ({
  address,
  isSelected,
  onSelect,
  onEdit,
  showActions = true,
}) => {
  const { isDark } = useTheme();

  const handleSelect = () => {
    if (onSelect) onSelect(address);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    if (onEdit) onEdit(address);
  };

  return (
    <div
      onClick={handleSelect}
      className={`
        relative p-4 rounded-lg border-2 cursor-pointer transition-all
        ${
          isSelected
            ? "border-green-500 bg-green-50 dark:bg-green-900/20"
            : `${isDark ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"} hover:border-gray-300 dark:hover:border-gray-600`
        }
      `}
    >
      {/* Address content */}
      <div className="space-y-1 text-sm">
        <p className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>
          {address.fullName}
        </p>
        <p className={isDark ? "text-gray-300" : "text-gray-600"}>
          {address.addressLine1}
          {address.addressLine2 && `, ${address.addressLine2}`}
        </p>
        <p className={isDark ? "text-gray-300" : "text-gray-600"}>
          {address.city}, {address.state} - {address.pincode}
        </p>
        <p className={isDark ? "text-gray-400" : "text-gray-500"}>
          📞 {address.phone}
        </p>
      </div>

      {/* Action buttons */}
      {showActions && (
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={handleEdit}
            className={`text-xs px-2 py-1 rounded ${
              isDark
                ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Edit
          </button>
        </div>
      )}

      {/* Selection indicator (radio style) */}
      {isSelected && (
        <div className="absolute top-3 left-3 w-4 h-4 rounded-full border-2 border-green-500 bg-green-500" />
      )}
    </div>
  );
};

export default AddressCard;
