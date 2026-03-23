// src/pages/ai-stylist/components/gift/RecipientProfile.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  User,
  Heart,
  Briefcase,
  GraduationCap,
  Coffee,
  Music,
  Book,
  Camera,
  Gamepad,
  Plane,
  Dumbbell,
  Palette,
  Utensils,
  ChevronRight,
  Check,
  X,
  Sparkles,
} from "lucide-react";

const RecipientProfile = ({ onSave, onNext, initialData = {} }) => {
  const { isDark } = useTheme();
  const [profile, setProfile] = useState({
    name: "",
    age: "",
    gender: "",
    relationship: "",
    occupation: "",
    interests: [],
    personality: [],
    ...initialData,
  });

  const relationships = [
    { id: "spouse", label: "Spouse", emoji: "💑" },
    { id: "partner", label: "Partner", emoji: "💕" },
    { id: "parent", label: "Parent", emoji: "👪" },
    { id: "child", label: "Child", emoji: "👶" },
    { id: "sibling", label: "Sibling", emoji: "👥" },
    { id: "friend", label: "Friend", emoji: "🤝" },
    { id: "colleague", label: "Colleague", emoji: "💼" },
    { id: "boss", label: "Boss", emoji: "👔" },
  ];

  const interests = [
    { id: "fashion", label: "Fashion", icon: Heart },
    { id: "tech", label: "Technology", icon: Camera },
    { id: "books", label: "Reading", icon: Book },
    { id: "music", label: "Music", icon: Music },
    { id: "sports", label: "Sports", icon: Gamepad },
    { id: "travel", label: "Travel", icon: Plane },
    { id: "fitness", label: "Fitness", icon: Dumbbell },
    { id: "art", label: "Art", icon: Palette },
    { id: "cooking", label: "Cooking", icon: Utensils },
    { id: "coffee", label: "Coffee", icon: Coffee },
  ];

  const personalityTraits = [
    { id: "practical", label: "Practical", emoji: "🔧" },
    { id: "sentimental", label: "Sentimental", emoji: "💝" },
    { id: "adventurous", label: "Adventurous", emoji: "🧗" },
    { id: "creative", label: "Creative", emoji: "🎨" },
    { id: "minimalist", label: "Minimalist", emoji: "⚪" },
    { id: "luxury", label: "Loves Luxury", emoji: "💎" },
    { id: "fun", label: "Fun-loving", emoji: "🎉" },
    { id: "relaxed", label: "Relaxed", emoji: "😌" },
  ];

  const toggleInterest = (interestId) => {
    setProfile((prev) => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter((i) => i !== interestId)
        : [...prev.interests, interestId],
    }));
  };

  const togglePersonality = (traitId) => {
    setProfile((prev) => ({
      ...prev,
      personality: prev.personality.includes(traitId)
        ? prev.personality.filter((p) => p !== traitId)
        : [...prev.personality, traitId],
    }));
  };

  const handleSubmit = () => {
    onSave?.(profile);
    onNext?.();
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <User size={18} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Recipient Profile</h3>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Tell us who you're buying for
        </p>
      </div>

      {/* Form */}
      <div className="p-4 space-y-4">
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium mb-1 block">Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              placeholder="e.g., Priya"
              className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-medium mb-1 block">Age</label>
            <input
              type="number"
              value={profile.age}
              onChange={(e) => setProfile({ ...profile, age: e.target.value })}
              placeholder="e.g., 28"
              className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Gender */}
        <div>
          <label className="text-xs font-medium mb-2 block">Gender</label>
          <div className="flex gap-2">
            {["male", "female", "non-binary", "prefer not to say"].map((g) => (
              <button
                key={g}
                onClick={() => setProfile({ ...profile, gender: g })}
                className={`flex-1 py-2 rounded-lg text-xs capitalize transition-all ${
                  profile.gender === g
                    ? "bg-orange-500 text-white"
                    : "border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Relationship */}
        <div>
          <label className="text-xs font-medium mb-2 block">Relationship</label>
          <div className="grid grid-cols-4 gap-2">
            {relationships.map((rel) => (
              <button
                key={rel.id}
                onClick={() => setProfile({ ...profile, relationship: rel.id })}
                className={`p-2 rounded-lg border-2 transition-all ${
                  profile.relationship === rel.id
                    ? "border-orange-500 bg-orange-500/10"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
              >
                <span className="text-lg block mb-1">{rel.emoji}</span>
                <span className="text-[10px]">{rel.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Occupation */}
        <div>
          <label className="text-xs font-medium mb-1 block">Occupation</label>
          <input
            type="text"
            value={profile.occupation}
            onChange={(e) =>
              setProfile({ ...profile, occupation: e.target.value })
            }
            placeholder="e.g., Software Engineer"
            className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg focus:border-orange-500 focus:outline-none"
          />
        </div>

        {/* Interests */}
        <div>
          <label className="text-xs font-medium mb-2 block">
            Interests (Select multiple)
          </label>
          <div className="flex flex-wrap gap-2">
            {interests.map((interest) => {
              const Icon = interest.icon;
              const isSelected = profile.interests.includes(interest.id);
              return (
                <button
                  key={interest.id}
                  onClick={() => toggleInterest(interest.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all flex items-center gap-1 ${
                    isSelected
                      ? "bg-orange-500 text-white"
                      : "border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                  }`}
                >
                  <Icon size={12} />
                  {interest.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Personality */}
        <div>
          <label className="text-xs font-medium mb-2 block">
            Personality Traits
          </label>
          <div className="flex flex-wrap gap-2">
            {personalityTraits.map((trait) => {
              const isSelected = profile.personality.includes(trait.id);
              return (
                <button
                  key={trait.id}
                  onClick={() => togglePersonality(trait.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                    isSelected
                      ? "bg-orange-500 text-white"
                      : "border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                  }`}
                >
                  {trait.emoji} {trait.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Insight */}
        {profile.interests.length > 0 && (
          <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <div className="flex items-start gap-2">
              <Sparkles size={14} className="text-purple-500 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-purple-700 dark:text-purple-300">
                  AI Insight
                </p>
                <p className="text-[10px] text-purple-600 dark:text-purple-400">
                  Based on interests, they might love personalized gifts related
                  to {profile.interests.slice(0, 2).join(" and ")}.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <button
          onClick={handleSubmit}
          disabled={!profile.name || !profile.relationship}
          className="w-full py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          Continue
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default RecipientProfile;
