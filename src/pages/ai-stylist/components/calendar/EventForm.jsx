// src/pages/ai-stylist/components/calendar/EventForm.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Gift,
  Heart,
  Briefcase,
  PartyPopper,
  Flower2,
  Star,
  Bell,
  Tag,
  FileText,
  X,
  Check,
  AlertCircle,
} from "lucide-react";

const EventForm = ({ event = null, onSubmit, onCancel, isOpen = false }) => {
  const { isDark } = useTheme();

  // ✅ FIXED: Initialize formData with empty strings for ALL text inputs
  const [formData, setFormData] = useState({
    title: "", // ✅ Empty string, not undefined
    type: "other",
    date: "", // ✅ Empty string
    time: "", // ✅ Empty string
    location: "", // ✅ Empty string
    guests: "", // ✅ Empty string
    dressCode: "", // ✅ Empty string
    budget: "", // ✅ Empty string (for number input, empty string is valid)
    notes: "", // ✅ Empty string
    reminder: true,
    reminderDays: 3,
  });

  const [errors, setErrors] = useState({});

  const eventTypes = [
    { id: "wedding", label: "Wedding", icon: Heart, color: "#ec4899" },
    { id: "party", label: "Party", icon: PartyPopper, color: "#8b5cf6" },
    { id: "festival", label: "Festival", icon: Flower2, color: "#f59e0b" },
    { id: "interview", label: "Interview", icon: Briefcase, color: "#3b82f6" },
    { id: "date", label: "Date Night", icon: Heart, color: "#ef4444" },
    { id: "anniversary", label: "Anniversary", icon: Gift, color: "#ec4899" },
    { id: "other", label: "Other", icon: Star, color: "#64748b" },
  ];

  // ✅ FIXED: Safely merge event data with fallbacks to prevent undefined values
  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title || "",
        type: event.type || "other",
        date: event.date || "",
        time: event.time || "",
        location: event.location || "",
        guests: event.guests || "",
        dressCode: event.dressCode || "",
        budget: event.budget || "",
        notes: event.notes || "",
        reminder: event.reminder ?? true,
        reminderDays: event.reminderDays || 3,
      });
    } else {
      // Set default date to today
      const today = new Date().toISOString().split("T")[0];
      setFormData((prev) => ({ ...prev, date: today }));
    }
  }, [event]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = "Title is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.type) newErrors.type = "Event type is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className={`max-w-lg w-full max-h-[90vh] overflow-y-auto rounded-2xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-4 border-b border-gray-200 dark:border-gray-700 bg-inherit">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              {event ? "Edit Event" : "Add New Event"}
            </h3>
            <button
              onClick={onCancel}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Title - FIXED: value always has fallback */}
          <div>
            <label className="text-xs font-medium mb-1 block">
              Event Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.title || ""}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="e.g., Cousin's Wedding"
              className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                errors.title
                  ? "border-red-500"
                  : "border-gray-200 dark:border-gray-700"
              } ${isDark ? "bg-gray-700" : "bg-white"}`}
            />
            {errors.title && (
              <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                <AlertCircle size={10} />
                {errors.title}
              </p>
            )}
          </div>

          {/* Event Type */}
          <div>
            <label className="text-xs font-medium mb-1 block">
              Event Type <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {eventTypes.map((type) => {
                const Icon = type.icon;
                const isSelected = formData.type === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handleChange("type", type.id)}
                    className={`p-2 rounded-lg border-2 transition-all ${
                      isSelected
                        ? "border-orange-500"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <Icon
                      size={20}
                      className="mx-auto mb-1"
                      style={{ color: type.color }}
                    />
                    <span className="text-[10px] block">{type.label}</span>
                  </button>
                );
              })}
            </div>
            {errors.type && (
              <p className="text-xs text-red-500 mt-1">{errors.type}</p>
            )}
          </div>

          {/* Date and Time - FIXED: values always have fallback */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium mb-1 block">Date *</label>
              <input
                type="date"
                value={formData.date || ""}
                onChange={(e) => handleChange("date", e.target.value)}
                className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                  isDark
                    ? "bg-gray-700 border-gray-600"
                    : "bg-white border-gray-200"
                }`}
              />
            </div>
            <div>
              <label className="text-xs font-medium mb-1 block">Time</label>
              <input
                type="time"
                value={formData.time || ""}
                onChange={(e) => handleChange("time", e.target.value)}
                className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                  isDark
                    ? "bg-gray-700 border-gray-600"
                    : "bg-white border-gray-200"
                }`}
              />
            </div>
          </div>

          {/* Location and Guests - FIXED: values always have fallback */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium mb-1 block">Location</label>
              <div className="relative">
                <MapPin
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={formData.location || ""}
                  onChange={(e) => handleChange("location", e.target.value)}
                  placeholder="City/Venue"
                  className={`w-full pl-8 pr-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                    isDark
                      ? "bg-gray-700 border-gray-600"
                      : "bg-white border-gray-200"
                  }`}
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium mb-1 block">Guests</label>
              <div className="relative">
                <Users
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={formData.guests || ""}
                  onChange={(e) => handleChange("guests", e.target.value)}
                  placeholder="e.g., 50"
                  className={`w-full pl-8 pr-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                    isDark
                      ? "bg-gray-700 border-gray-600"
                      : "bg-white border-gray-200"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Dress Code and Budget - FIXED: values always have fallback */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium mb-1 block">
                Dress Code
              </label>
              <input
                type="text"
                value={formData.dressCode || ""}
                onChange={(e) => handleChange("dressCode", e.target.value)}
                placeholder="e.g., Traditional"
                className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                  isDark
                    ? "bg-gray-700 border-gray-600"
                    : "bg-white border-gray-200"
                }`}
              />
            </div>
            <div>
              <label className="text-xs font-medium mb-1 block">
                Budget (₹)
              </label>
              <input
                type="number"
                value={formData.budget || ""}
                onChange={(e) => handleChange("budget", e.target.value)}
                placeholder="e.g., 5000"
                className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                  isDark
                    ? "bg-gray-700 border-gray-600"
                    : "bg-white border-gray-200"
                }`}
              />
            </div>
          </div>

          {/* Reminder Settings */}
          <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <label className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={formData.reminder}
                onChange={(e) => handleChange("reminder", e.target.checked)}
                className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
              />
              <span className="text-sm font-medium">Set reminder</span>
            </label>

            {formData.reminder && (
              <div className="flex items-center gap-2">
                <Bell size={14} className="text-orange-500" />
                <select
                  value={formData.reminderDays}
                  onChange={(e) =>
                    handleChange("reminderDays", parseInt(e.target.value))
                  }
                  className={`flex-1 px-2 py-1 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                    isDark
                      ? "bg-gray-700 border-gray-600"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <option value={1}>1 day before</option>
                  <option value={2}>2 days before</option>
                  <option value={3}>3 days before</option>
                  <option value={7}>1 week before</option>
                  <option value={14}>2 weeks before</option>
                </select>
              </div>
            )}
          </div>

          {/* Notes - FIXED: value always has fallback */}
          <div>
            <label className="text-xs font-medium mb-1 block">Notes</label>
            <textarea
              value={formData.notes || ""}
              onChange={(e) => handleChange("notes", e.target.value)}
              rows={3}
              placeholder="Additional details..."
              className={`w-full px-3 py-2 text-sm border rounded-lg focus:border-orange-500 focus:outline-none ${
                isDark
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white border-gray-200"
              }`}
            />
          </div>

          {/* Form Actions */}
          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
            >
              {event ? "Update Event" : "Add Event"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default EventForm;
