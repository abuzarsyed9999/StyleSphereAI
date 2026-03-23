// src/pages/ai-stylist/components/social/ChallengeEntry.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Trophy,
  Award,
  Medal,
  Star,
  Heart,
  Share2,
  Eye,
  Clock,
  Calendar,
  Users,
  Sparkles,
  Check,
  X,
  Upload,
  Camera,
  Image,
  Video,
  Music,
  Hash,
  TrendingUp,
  ThumbsUp,
  MessageCircle,
} from "lucide-react";

const ChallengeEntry = ({
  challenge,
  entries = [],
  onSubmit,
  onVote,
  onShare,
  onLike,
  userEntry = null,
  isOpen = false,
  onClose,
}) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState("overview"); // overview, entries, submit
  const [entryForm, setEntryForm] = useState({
    title: "",
    description: "",
    image: null,
    tags: [],
  });
  const [selectedEntry, setSelectedEntry] = useState(null);

  if (!challenge) return null;

  const {
    id,
    title,
    description,
    prize,
    startDate,
    endDate,
    participants,
    entries: entryCount,
    rules,
    theme,
    sponsors,
    trending,
  } = challenge;

  const daysLeft = Math.ceil(
    (new Date(endDate) - new Date()) / (1000 * 60 * 60 * 24),
  );
  const isActive = daysLeft > 0;

  const tabs = [
    { id: "overview", label: "Overview", icon: Trophy },
    { id: "entries", label: "Entries", icon: Eye },
    { id: "submit", label: "Submit", icon: Upload },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className={`relative max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 p-4 border-b border-gray-200 dark:border-gray-700 bg-inherit">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy size={18} className="text-orange-500" />
              <h3 className="text-lg font-semibold">{title}</h3>
              {trending && (
                <span className="px-2 py-0.5 bg-purple-500 text-white text-[10px] rounded-full flex items-center gap-1">
                  <TrendingUp size={8} />
                  Trending
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              <X size={20} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mt-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-2 px-1 text-sm font-medium border-b-2 transition-all flex items-center gap-1 ${
                    activeTab === tab.id
                      ? "border-orange-500 text-orange-500"
                      : "border-transparent text-gray-500 hover:text-orange-500"
                  }`}
                >
                  <Icon size={14} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-4">
              {/* Challenge Image */}
              <img
                src={challenge.image}
                alt={title}
                className="w-full h-48 object-cover rounded-lg"
              />

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div
                  className={`p-3 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <Trophy size={16} className="mx-auto mb-1 text-orange-500" />
                  <p className="text-xs font-bold">₹{prize}</p>
                  <p className="text-[8px] text-gray-500">Prize Pool</p>
                </div>
                <div
                  className={`p-3 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <Users size={16} className="mx-auto mb-1 text-blue-500" />
                  <p className="text-xs font-bold">{participants}</p>
                  <p className="text-[8px] text-gray-500">Participants</p>
                </div>
                <div
                  className={`p-3 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <Eye size={16} className="mx-auto mb-1 text-green-500" />
                  <p className="text-xs font-bold">{entryCount}</p>
                  <p className="text-[8px] text-gray-500">Entries</p>
                </div>
                <div
                  className={`p-3 rounded-lg text-center ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <Clock size={16} className="mx-auto mb-1 text-purple-500" />
                  <p className="text-xs font-bold">{daysLeft}d</p>
                  <p className="text-[8px] text-gray-500">Left</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-sm font-medium mb-2">
                  About the Challenge
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              </div>

              {/* Theme */}
              <div
                className={`p-3 rounded-lg ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
              >
                <h4 className="text-xs font-medium mb-2">
                  Theme: {theme.name}
                </h4>
                <p className="text-xs text-gray-500 mb-2">
                  {theme.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {theme.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[8px] px-2 py-0.5 bg-orange-100 dark:bg-orange-900/20 text-orange-600 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Rules */}
              <div>
                <h4 className="text-sm font-medium mb-2">Rules</h4>
                <ul className="list-disc list-inside space-y-1">
                  {rules.map((rule, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-gray-600 dark:text-gray-400"
                    >
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sponsors */}
              {sponsors && sponsors.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Sponsored by</h4>
                  <div className="flex gap-2">
                    {sponsors.map((sponsor, idx) => (
                      <img
                        key={idx}
                        src={sponsor.logo}
                        alt={sponsor.name}
                        className="h-8 object-contain"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Dates */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Starts: {new Date(startDate).toLocaleDateString()}</span>
                <span>Ends: {new Date(endDate).toLocaleDateString()}</span>
              </div>
            </div>
          )}

          {/* Entries Tab */}
          {activeTab === "entries" && (
            <div className="space-y-4">
              {/* Filters */}
              <div className="flex items-center justify-between">
                <select className="px-2 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded-lg">
                  <option>Most Recent</option>
                  <option>Most Liked</option>
                  <option>Most Viewed</option>
                </select>
                <span className="text-xs text-gray-500">
                  {entries.length} entries
                </span>
              </div>

              {/* Entries Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {entries.map((entry) => (
                  <motion.div
                    key={entry.id}
                    whileHover={{ y: -2 }}
                    onClick={() => setSelectedEntry(entry)}
                    className={`p-3 rounded-lg border-2 cursor-pointer ${
                      isDark
                        ? "border-gray-700 hover:border-orange-500"
                        : "border-gray-200 hover:border-orange-500"
                    } transition-all`}
                  >
                    <img
                      src={entry.image}
                      alt={entry.title}
                      className="w-full aspect-square object-cover rounded-lg mb-2"
                    />
                    <h4 className="text-xs font-medium">{entry.title}</h4>
                    <p className="text-[10px] text-gray-500">
                      by {entry.userName}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button className="flex items-center gap-1 text-[10px] text-gray-500">
                          <Heart size={10} />
                          {entry.likes}
                        </button>
                        <button className="flex items-center gap-1 text-[10px] text-gray-500">
                          <Eye size={10} />
                          {entry.views}
                        </button>
                      </div>
                      {entry.rank && (
                        <span className="text-[8px] px-1.5 py-0.5 bg-orange-500 text-white rounded-full">
                          #{entry.rank}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Submit Tab */}
          {activeTab === "submit" && (
            <div className="space-y-4">
              {userEntry ? (
                <div className="text-center py-8">
                  <Check size={48} className="mx-auto mb-3 text-green-500" />
                  <h4 className="text-lg font-semibold mb-2">
                    You've Entered!
                  </h4>
                  <p className="text-sm text-gray-500 mb-4">
                    Your entry is submitted
                  </p>
                  <div className="max-w-sm mx-auto">
                    <img
                      src={userEntry.image}
                      alt={userEntry.title}
                      className="w-full rounded-lg mb-3"
                    />
                    <p className="text-sm font-medium">{userEntry.title}</p>
                    <div className="flex items-center justify-center gap-4 mt-3">
                      <span className="text-xs">❤️ {userEntry.likes}</span>
                      <span className="text-xs">👁️ {userEntry.views}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Upload Area */}
                  <div
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer ${
                      isDark ? "border-gray-700" : "border-gray-300"
                    } hover:border-orange-500 transition-all`}
                  >
                    <input type="file" accept="image/*" className="hidden" />
                    <Upload size={32} className="mx-auto mb-2 text-gray-400" />
                    <p className="text-sm font-medium mb-1">
                      Upload your entry
                    </p>
                    <p className="text-xs text-gray-500">JPG, PNG up to 5MB</p>
                  </div>

                  {/* Entry Form */}
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Title your creation"
                      value={entryForm.title}
                      onChange={(e) =>
                        setEntryForm({ ...entryForm, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg"
                    />

                    <textarea
                      placeholder="Describe your entry"
                      value={entryForm.description}
                      onChange={(e) =>
                        setEntryForm({
                          ...entryForm,
                          description: e.target.value,
                        })
                      }
                      rows={3}
                      className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg"
                    />

                    <div>
                      <label className="text-xs block mb-1">Tags</label>
                      <input
                        type="text"
                        placeholder="Add tags separated by commas"
                        className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={() => onSubmit?.(entryForm)}
                      className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-medium hover:from-orange-600 hover:to-pink-600 transition-all"
                    >
                      Submit Entry
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award size={14} className="text-orange-500" />
              <span className="text-xs text-gray-500">1st Prize: ₹{prize}</span>
            </div>
            <div className="flex items-center gap-2">
              <Medal size={14} className="text-gray-400" />
              <span className="text-xs text-gray-500">2nd: ₹{prize / 2}</span>
              <Medal size={14} className="text-gray-400" />
              <span className="text-xs text-gray-500">3rd: ₹{prize / 4}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ChallengeEntry;
