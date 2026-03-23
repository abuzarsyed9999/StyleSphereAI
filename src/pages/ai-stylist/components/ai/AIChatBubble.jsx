// src/pages/ai-stylist/components/ai/AIChatBubble.jsx
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Bot,
  User,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  Volume2,
  VolumeX,
  MoreHorizontal,
  Clock,
  Calendar,
  Shirt,
  Palette,
  Ruler,
  Heart,
  Star,
  Zap,
  MessageCircle,
  X,
} from "lucide-react";

const AIChatBubble = ({
  message,
  isUser = false,
  timestamp,
  suggestions = [],
  onSuggestionClick,
  onFeedback,
  onCopy,
  onSpeak,
  showActions = true,
  animate = true,
  variant = "default", // default, compact, detailed
  status = "sent", // sent, delivered, read, error
}) => {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const messageRef = useRef(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onCopy?.();
  };

  const handleSpeak = () => {
    if ("speechSynthesis" in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      } else {
        const utterance = new SpeechSynthesisUtterance(message.text);
        utterance.onend = () => setIsSpeaking(false);
        utterance.lang = "en-US";
        utterance.rate = 1;
        utterance.pitch = 1;
        window.speechSynthesis.speak(utterance);
        setIsSpeaking(true);
        onSpeak?.();
      }
    }
  };

  const formatTime = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusIcon = () => {
    switch (status) {
      case "sent":
        return <Check size={10} className="text-gray-400" />;
      case "delivered":
        return <Check size={10} className="text-blue-500" />;
      case "read":
        return <Check size={10} className="text-green-500" />;
      case "error":
        return <X size={10} className="text-red-500" />;
      default:
        return null;
    }
  };

  const MessageContent = () => (
    <div className="space-y-2">
      {/* Text */}
      <p
        className={`text-sm ${isUser ? "text-white" : isDark ? "text-gray-200" : "text-gray-800"}`}
      >
        {message.text}
      </p>

      {/* Image if present */}
      {message.image && (
        <img
          src={message.image}
          alt="Message attachment"
          className="max-w-full rounded-lg"
        />
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && !isUser && (
        <div className="mt-2 space-y-1">
          <p className="text-xs text-gray-500">Suggested for you:</p>
          <div className="flex flex-wrap gap-1">
            {suggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => onSuggestionClick?.(suggestion)}
                className="px-2 py-1 text-xs bg-white/20 hover:bg-white/30 rounded-full transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* AI Confidence (for AI messages) */}
      {!isUser && message.confidence && (
        <div className="flex items-center gap-1 mt-1">
          <Zap size={10} className="text-yellow-500" />
          <span className="text-[8px] text-gray-500">
            AI Confidence: {message.confidence}%
          </span>
        </div>
      )}
    </div>
  );

  if (variant === "compact") {
    return (
      <motion.div
        initial={animate ? { opacity: 0, y: 10 } : {}}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${isUser ? "justify-end" : "justify-start"} mb-2`}
      >
        {!isUser && (
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center mr-2 flex-shrink-0">
            <Bot size={12} className="text-white" />
          </div>
        )}
        <div
          className={`max-w-[80%] p-2 rounded-lg ${
            isUser
              ? "bg-orange-500 text-white rounded-br-none"
              : isDark
                ? "bg-gray-700"
                : "bg-gray-100"
          }`}
        >
          <p className="text-xs">{message.text}</p>
          <div className="flex items-center justify-end gap-1 mt-1">
            <span className="text-[8px] opacity-70">
              {formatTime(timestamp)}
            </span>
            {isUser && getStatusIcon()}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={messageRef}
      initial={animate ? { opacity: 0, y: 20 } : {}}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4 group`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center mr-3 flex-shrink-0 shadow-lg">
          <Bot size={16} className="text-white" />
        </div>
      )}

      {/* Message Bubble */}
      <div className={`max-w-[70%] ${isUser ? "order-1" : "order-2"}`}>
        {/* Sender Name (for AI) */}
        {!isUser && (
          <div className="flex items-center gap-1 mb-1 ml-1">
            <span className="text-xs font-medium">AI Stylist</span>
            <Sparkles size={10} className="text-orange-500" />
          </div>
        )}

        {/* Bubble */}
        <div
          className={`relative p-3 rounded-2xl shadow-lg ${
            isUser
              ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-br-none"
              : isDark
                ? "bg-gray-700"
                : "bg-white"
          }`}
        >
          <MessageContent />

          {/* Timestamp & Status */}
          <div
            className={`flex items-center justify-end gap-1 mt-2 ${
              isUser ? "text-white/70" : "text-gray-500"
            }`}
          >
            <span className="text-[10px]">{formatTime(timestamp)}</span>
            {isUser && getStatusIcon()}
          </div>
        </div>

        {/* Actions */}
        {showActions && !isUser && (
          <div className="flex items-center gap-1 mt-1 ml-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleCopy}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all"
              title="Copy"
            >
              {copied ? (
                <Check size={12} className="text-green-500" />
              ) : (
                <Copy size={12} />
              )}
            </button>
            <button
              onClick={handleSpeak}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all"
              title={isSpeaking ? "Stop" : "Listen"}
            >
              {isSpeaking ? <VolumeX size={12} /> : <Volume2 size={12} />}
            </button>
            <button
              onClick={() => setShowFeedback(!showFeedback)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-all"
              title="Feedback"
            >
              <MoreHorizontal size={12} />
            </button>
          </div>
        )}

        {/* Feedback Options */}
        <AnimatePresence>
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2 mt-2 ml-1"
            >
              <button
                onClick={() => onFeedback?.("helpful")}
                className="flex items-center gap-1 px-2 py-1 text-xs bg-green-100 dark:bg-green-900/20 text-green-600 rounded-full hover:bg-green-200"
              >
                <ThumbsUp size={10} />
                Helpful
              </button>
              <button
                onClick={() => onFeedback?.("not-helpful")}
                className="flex items-center gap-1 px-2 py-1 text-xs bg-red-100 dark:bg-red-900/20 text-red-600 rounded-full hover:bg-red-200"
              >
                <ThumbsDown size={10} />
                Not Helpful
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center ml-3 flex-shrink-0 shadow-lg">
          <User size={16} className="text-white" />
        </div>
      )}
    </motion.div>
  );
};

export default AIChatBubble;
