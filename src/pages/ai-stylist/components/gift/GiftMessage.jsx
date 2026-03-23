// src/pages/ai-stylist/components/gift/GiftMessage.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  MessageSquare,
  Heart,
  Sparkles,
  Send,
  Edit,
  Copy,
  Check,
  RefreshCw,
  Smile,
  Hash,
  AtSign,
  Gift,
  Star,
  Music,
  Coffee,
  Camera,
  Book,
} from "lucide-react";

const GiftMessage = ({
  onSave,
  onSend,
  onGenerateAI,
  initialMessage = "",
  recipientName = "",
}) => {
  const { isDark } = useTheme();
  const [message, setMessage] = useState(initialMessage);
  const [signature, setSignature] = useState("");
  const [cardStyle, setCardStyle] = useState("classic");
  const [charCount, setCharCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);

  const cardStyles = [
    { id: "classic", name: "Classic", emoji: "📜" },
    { id: "romantic", name: "Romantic", emoji: "❤️" },
    { id: "funny", name: "Funny", emoji: "😄" },
    { id: "poetic", name: "Poetic", emoji: "📝" },
  ];

  const messageTemplates = [
    {
      id: 1,
      text: "Happy Birthday! Hope your day is as wonderful as you are. Enjoy this little surprise! 🎂",
      emoji: "🎉",
    },
    {
      id: 2,
      text: "Thank you for being amazing! This is just a small token of my appreciation. 🙏",
      emoji: "✨",
    },
    {
      id: 3,
      text: "Thinking of you and hoping this gift brings a smile to your face! 🌟",
      emoji: "💫",
    },
    {
      id: 4,
      text: "Congratulations on your achievement! So proud of you! 🏆",
      emoji: "🎊",
    },
  ];

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
    setCharCount(e.target.value.length);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAIGenerate = () => {
    setAiGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      const aiMessages = [
        "May this gift bring you as much joy as you bring to everyone around you. Wishing you a day filled with love and laughter! ✨",
        "Some gifts are for the hands, but this one is for the heart. Thinking of you always! 💝",
        "Here's a little something to remind you how special you are. Can't wait to see you smile! 🌈",
      ];
      setMessage(aiMessages[Math.floor(Math.random() * aiMessages.length)]);
      setAiGenerating(false);
    }, 1500);
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <MessageSquare size={18} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Gift Message</h3>
        </div>
        <p className="text-sm text-gray-500 mt-1">Add a personal touch</p>
      </div>

      {/* Card Style Selection */}
      <div className="p-4">
        <label className="text-xs font-medium mb-2 block">Card Style</label>
        <div className="flex gap-2 mb-4">
          {cardStyles.map((style) => (
            <button
              key={style.id}
              onClick={() => setCardStyle(style.id)}
              className={`flex-1 py-2 rounded-lg border-2 transition-all ${
                cardStyle === style.id
                  ? "border-orange-500 bg-orange-500/10"
                  : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
              }`}
            >
              <span className="text-lg block mb-1">{style.emoji}</span>
              <span className="text-xs">{style.name}</span>
            </button>
          ))}
        </div>

        {/* Message Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium">Your Message</label>
            <span
              className={`text-[10px] ${charCount > 200 ? "text-red-500" : "text-gray-500"}`}
            >
              {charCount}/200
            </span>
          </div>
          <textarea
            value={message}
            onChange={handleMessageChange}
            placeholder={`Write a message for ${recipientName || "your recipient"}...`}
            maxLength={200}
            rows={4}
            className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none resize-none"
          />
        </div>

        {/* AI Generate Button */}
        <button
          onClick={handleAIGenerate}
          disabled={aiGenerating}
          className="w-full mt-3 py-2 bg-purple-500 text-white rounded-lg text-sm hover:bg-purple-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {aiGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              AI is thinking...
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Generate AI Message
            </>
          )}
        </button>

        {/* Message Templates */}
        <div className="mt-4">
          <label className="text-xs font-medium mb-2 block">
            Quick Templates
          </label>
          <div className="space-y-2">
            {messageTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => setMessage(template.text)}
                className="w-full p-2 text-left text-xs bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-start gap-2"
              >
                <span className="text-lg">{template.emoji}</span>
                <span className="flex-1">{template.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Signature */}
        <div className="mt-4">
          <label className="text-xs font-medium mb-1 block">
            Signature (Optional)
          </label>
          <input
            type="text"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            placeholder="e.g., With love, Priya"
            className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
          />
        </div>

        {/* Preview */}
        {message && (
          <div
            className={`mt-4 p-4 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
          >
            <h4 className="text-xs font-medium mb-2 flex items-center gap-1">
              <Eye size={12} />
              Preview
            </h4>
            <div
              className={`p-3 rounded-lg ${
                cardStyle === "classic"
                  ? "bg-white dark:bg-gray-600"
                  : cardStyle === "romantic"
                    ? "bg-pink-50 dark:bg-pink-900/20"
                    : cardStyle === "funny"
                      ? "bg-yellow-50 dark:bg-yellow-900/20"
                      : "bg-purple-50 dark:bg-purple-900/20"
              }`}
            >
              <p className="text-sm mb-2">{message}</p>
              {signature && (
                <p className="text-sm text-right text-gray-500">{signature}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-all flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check size={14} className="text-green-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy size={14} />
                Copy
              </>
            )}
          </button>
          <button
            onClick={() => onSave?.({ message, signature, cardStyle })}
            className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
          >
            <Send size={16} />
            Save Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiftMessage;
