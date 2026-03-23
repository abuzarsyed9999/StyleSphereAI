// src/pages/checkout/components/AddressForm.jsx
import React, { useState } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { ADDRESS_FIELDS } from "../data/checkoutData";

const AddressForm = ({ address, onChange, errors = {} }) => {
  const { isDark } = useTheme();

  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value);
  };

  return (
    <div className="space-y-4">
      {ADDRESS_FIELDS.map((field) => (
        <div key={field.name}>
          <label
            htmlFor={field.name}
            className={`block text-sm font-medium mb-1 ${isDark ? "text-gray-300" : "text-gray-700"}`}
          >
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <input
            type={field.type}
            id={field.name}
            name={field.name}
            value={address[field.name] || ""}
            onChange={handleChange}
            placeholder={field.placeholder}
            autoComplete={field.autoComplete}
            className={`
              w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500
              ${isDark ? "bg-gray-800 border-gray-700 text-white" : "bg-white border-gray-300 text-gray-900"}
              ${errors[field.name] ? "border-red-500" : ""}
            `}
          />
          {errors[field.name] && (
            <p className="mt-1 text-xs text-red-500">{errors[field.name]}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default AddressForm;
