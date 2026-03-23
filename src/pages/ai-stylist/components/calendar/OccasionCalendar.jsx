// src/pages/ai-stylist/components/calendar/OccasionCalendar.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Plus,
  Gift,
  Heart,
  Briefcase,
  PartyPopper,
  Flower2,
  Star,
  Clock,
  MapPin,
  Users,
  Bell,
  BellOff,
  MoreVertical,
  Edit,
  Trash2,
  Check,
  X,
} from "lucide-react";

const OccasionCalendar = ({
  events = [],
  onDateSelect,
  onAddEvent,
  onEditEvent,
  onDeleteEvent,
  onToggleReminder,
  selectedDate = new Date(),
  view = "month", // month, week, day
  onViewChange,
  showWeekends = true,
  showEvents = true,
}) => {
  const { isDark } = useTheme();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showEventModal, setShowEventModal] = useState(false);

  const daysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getEventIcon = (type) => {
    switch (type) {
      case "wedding":
        return <Heart size={12} className="text-pink-500" />;
      case "party":
        return <PartyPopper size={12} className="text-purple-500" />;
      case "festival":
        return <Flower2 size={12} className="text-orange-500" />;
      case "interview":
        return <Briefcase size={12} className="text-blue-500" />;
      case "date":
        return <Heart size={12} className="text-red-500" />;
      default:
        return <Star size={12} className="text-yellow-500" />;
    }
  };

  const getEventsForDate = (date) => {
    const dateStr = date.toISOString().split("T")[0];
    return events.filter((e) => e.date === dateStr);
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
    );
  };

  const renderCalendar = () => {
    const days = [];
    const totalDays = daysInMonth(currentMonth);
    const firstDay = firstDayOfMonth(currentMonth);

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div
          key={`empty-${i}`}
          className="h-24 bg-gray-50 dark:bg-gray-800/50 rounded-lg"
        />,
      );
    }

    // Days of month
    for (let d = 1; d <= totalDays; d++) {
      const date = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        d,
      );
      const dayEvents = getEventsForDate(date);
      const isToday = date.toDateString() === new Date().toDateString();
      const isSelected = selectedDate?.toDateString() === date.toDateString();

      days.push(
        <motion.div
          key={d}
          whileHover={{ scale: 1.02 }}
          onClick={() => onDateSelect?.(date)}
          className={`
            relative h-24 p-2 rounded-lg border-2 cursor-pointer transition-all
            ${
              isSelected
                ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                : isToday
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : isDark
                    ? "border-gray-700 hover:border-gray-600"
                    : "border-gray-200 hover:border-gray-300"
            }
          `}
        >
          <span
            className={`text-sm font-medium ${
              isSelected ? "text-orange-500" : isToday ? "text-blue-500" : ""
            }`}
          >
            {d}
          </span>

          {/* Events */}
          {dayEvents.length > 0 && (
            <div className="mt-1 space-y-1">
              {dayEvents.slice(0, 2).map((event, idx) => (
                <div
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedEvent(event);
                    setShowEventModal(true);
                  }}
                  className="flex items-center gap-1 px-1 py-0.5 bg-white dark:bg-gray-700 rounded text-[8px] hover:bg-orange-50 dark:hover:bg-gray-600 transition-all cursor-pointer"
                >
                  {getEventIcon(event.type)}
                  <span className="truncate flex-1">{event.title}</span>
                  {event.reminder && (
                    <Bell size={6} className="text-orange-500" />
                  )}
                </div>
              ))}
              {dayEvents.length > 2 && (
                <div className="text-[8px] text-gray-500 px-1">
                  +{dayEvents.length - 2} more
                </div>
              )}
            </div>
          )}
        </motion.div>,
      );
    }

    return days;
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-orange-500" />
            <h3 className="text-lg font-semibold">Occasion Calendar</h3>
          </div>
          <div className="flex items-center gap-2">
            {/* View Toggle */}
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => onViewChange?.("month")}
                className={`px-2 py-1 text-xs rounded transition-all ${
                  view === "month" ? "bg-white dark:bg-gray-800 shadow" : ""
                }`}
              >
                Month
              </button>
              <button
                onClick={() => onViewChange?.("week")}
                className={`px-2 py-1 text-xs rounded transition-all ${
                  view === "week" ? "bg-white dark:bg-gray-800 shadow" : ""
                }`}
              >
                Week
              </button>
              <button
                onClick={() => onViewChange?.("day")}
                className={`px-2 py-1 text-xs rounded transition-all ${
                  view === "day" ? "bg-white dark:bg-gray-800 shadow" : ""
                }`}
              >
                Day
              </button>
            </div>

            {/* Month Navigation */}
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrevMonth}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm font-medium min-w-[120px] text-center">
                {monthNames[currentMonth.getMonth()]}{" "}
                {currentMonth.getFullYear()}
              </span>
              <button
                onClick={handleNextMonth}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Add Event Button */}
            <button
              onClick={onAddEvent}
              className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-xs font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
            >
              <Plus size={14} />
              Add Event
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {/* Day Names */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {dayNames.map((day, idx) => (
            <div
              key={day}
              className={`text-center text-xs font-medium py-1 ${
                (idx === 0 || idx === 6) && !showWeekends ? "opacity-50" : ""
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">{renderCalendar()}</div>
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {showEventModal && selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowEventModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className={`max-w-md w-full rounded-2xl ${
                isDark ? "bg-gray-800" : "bg-white"
              } shadow-2xl overflow-hidden`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Event Header */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getEventIcon(selectedEvent.type)}
                    <h3 className="text-lg font-semibold">
                      {selectedEvent.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setShowEventModal(false)}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Event Details */}
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={16} className="text-gray-400" />
                  <span>
                    {new Date(selectedEvent.date).toLocaleDateString("en-IN", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>

                {selectedEvent.time && (
                  <div className="flex items-center gap-2 text-sm">
                    <Clock size={16} className="text-gray-400" />
                    <span>{selectedEvent.time}</span>
                  </div>
                )}

                {selectedEvent.location && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin size={16} className="text-gray-400" />
                    <span>{selectedEvent.location}</span>
                  </div>
                )}

                {selectedEvent.guests && (
                  <div className="flex items-center gap-2 text-sm">
                    <Users size={16} className="text-gray-400" />
                    <span>{selectedEvent.guests} guests</span>
                  </div>
                )}

                {selectedEvent.notes && (
                  <div className="mt-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm">{selectedEvent.notes}</p>
                  </div>
                )}

                {/* Dress Code */}
                {selectedEvent.dressCode && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">Dress Code:</span>
                    <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 rounded-full">
                      {selectedEvent.dressCode}
                    </span>
                  </div>
                )}

                {/* Budget */}
                {selectedEvent.budget && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">Budget:</span>
                    <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-600 rounded-full">
                      ₹{selectedEvent.budget}
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex gap-2">
                <button
                  onClick={() => onToggleReminder?.(selectedEvent.id)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 ${
                    selectedEvent.reminder
                      ? "bg-orange-500 text-white"
                      : "border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  {selectedEvent.reminder ? (
                    <BellOff size={14} />
                  ) : (
                    <Bell size={14} />
                  )}
                  {selectedEvent.reminder ? "Remove Reminder" : "Set Reminder"}
                </button>
                <button
                  onClick={() => onEditEvent?.(selectedEvent)}
                  className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center gap-1"
                >
                  <Edit size={14} />
                  Edit
                </button>
                <button
                  onClick={() => {
                    onDeleteEvent?.(selectedEvent.id);
                    setShowEventModal(false);
                  }}
                  className="px-3 py-2 border border-red-200 dark:border-red-800 text-red-500 rounded-lg text-xs hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span>Today</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-1">
            <Bell size={12} className="text-orange-500" />
            <span>Has Reminder</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OccasionCalendar;
