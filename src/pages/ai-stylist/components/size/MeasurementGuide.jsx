// src/pages/ai-stylist/components/size/MeasurementGuide.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Ruler,
  HelpCircle,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  Info,
  Check,
  Play,
  Pause,
} from "lucide-react";

const MeasurementGuide = ({
  bodyPart = "chest",
  onSelectPart,
  showVideo = true,
}) => {
  const { isDark } = useTheme();
  const [expanded, setExpanded] = useState({});
  const [selectedPart, setSelectedPart] = useState(bodyPart);

  const measurementParts = [
    {
      id: "chest",
      name: "Chest",
      icon: "👕",
      description: "Measure around the fullest part of your chest",
      steps: [
        "Stand straight with arms relaxed at sides",
        "Wrap tape around the fullest part of your chest",
        "Keep tape parallel to floor",
        "Ensure tape is snug but not tight",
        "Breathe normally and take measurement",
      ],
      tips: [
        "Measure over bare skin or thin clothing",
        "Ask someone to help for accuracy",
        "Take measurement multiple times",
      ],
      video: "chest-measurement.mp4",
    },
    {
      id: "waist",
      name: "Waist",
      icon: "📏",
      description: "Measure around your natural waistline",
      steps: [
        "Find your natural waist (above belly button)",
        "Wrap tape around the narrowest part",
        "Keep tape parallel to floor",
        "Stand straight, don't suck in stomach",
        "Measure after breathing out",
      ],
      tips: [
        "Bend sideways to find natural crease",
        "Keep tape snug but not tight",
        "Measure at the end of a normal breath",
      ],
    },
    {
      id: "hips",
      name: "Hips",
      icon: "🍑",
      description: "Measure around the fullest part of your hips",
      steps: [
        "Stand with feet together",
        "Wrap tape around the fullest part of hips",
        "Usually 7-9 inches below waist",
        "Keep tape parallel to floor",
        "Include the fullest part of buttocks",
      ],
      tips: [
        "Look in mirror to ensure tape is level",
        "Measure over thin clothing",
        "Stand relaxed, not tensed",
      ],
    },
    {
      id: "inseam",
      name: "Inseam",
      icon: "👖",
      description: "Measure from crotch to ankle",
      steps: [
        "Stand straight with feet slightly apart",
        "Measure from crotch seam to ankle bone",
        "Keep tape straight along leg",
        "Best measured with help",
        "Use well-fitting pants as reference",
      ],
      tips: [
        "Measure barefoot",
        "Wear pants you like the length of",
        "Measure both legs, use longer measurement",
      ],
    },
    {
      id: "sleeve",
      name: "Sleeve Length",
      icon: "💪",
      description: "Measure from shoulder to wrist",
      steps: [
        "Bend arm slightly at 90 degrees",
        "Start at center back of neck",
        "Go over shoulder and down arm",
        "End at wrist bone",
        "Keep tape following arm curve",
      ],
      tips: [
        "Wear a well-fitting shirt",
        "Measure with arm relaxed",
        "Include slight bend for movement",
      ],
    },
    {
      id: "neck",
      name: "Neck",
      icon: "👔",
      description: "Measure around the base of your neck",
      steps: [
        "Look straight ahead",
        "Place tape around neck base",
        "Tape should be just below Adam's apple",
        "Keep one finger between tape and neck",
        "Measure at level where collar would sit",
      ],
      tips: [
        "Tilt head back to find base",
        "Add half inch for comfort",
        "Measure over shirt collar",
      ],
    },
  ];

  const toggleExpand = (id) => {
    setExpanded({ ...expanded, [id]: !expanded[id] });
  };

  const currentPart =
    measurementParts.find((p) => p.id === selectedPart) || measurementParts[0];

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
        <div className="flex items-center gap-2">
          <Ruler size={18} className="text-orange-500" />
          <h3 className="text-lg font-semibold">Measurement Guide</h3>
        </div>
        <p className="text-sm text-gray-500 mt-1">How to measure correctly</p>
      </div>

      {/* Part Selector */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex overflow-x-auto gap-2 pb-1">
          {measurementParts.map((part) => (
            <button
              key={part.id}
              onClick={() => setSelectedPart(part.id)}
              className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-all flex items-center gap-1 ${
                selectedPart === part.id
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              <span>{part.icon}</span>
              {part.name}
            </button>
          ))}
        </div>
      </div>

      {/* Current Part Guide */}
      <div className="p-4">
        <h4 className="text-base font-semibold mb-2">
          {currentPart.name} Measurement
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {currentPart.description}
        </p>

        {/* Illustration Placeholder */}
        <div className="relative h-48 bg-gray-100 dark:bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
          <Ruler size={48} className="text-gray-400" />
          <p className="absolute bottom-2 text-xs text-gray-500">
            Illustration guide
          </p>
          {showVideo && (
            <button className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition-opacity rounded-lg">
              <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center">
                <Play size={20} className="text-white ml-1" />
              </div>
            </button>
          )}
        </div>

        {/* Steps */}
        <div className="space-y-2 mb-4">
          <h5 className="text-sm font-medium">Steps:</h5>
          {currentPart.steps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-2 text-sm">
              <div className="w-5 h-5 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-orange-500">{idx + 1}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400">{step}</p>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <h5 className="text-xs font-medium mb-2 flex items-center gap-1">
            <Info size={12} className="text-blue-500" />
            Pro Tips
          </h5>
          <ul className="space-y-1">
            {currentPart.tips.map((tip, idx) => (
              <li
                key={idx}
                className="text-[10px] text-blue-600 dark:text-blue-400 flex items-start gap-1"
              >
                <Check size={8} className="mt-0.5" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <p className="text-[10px] text-gray-500 text-center">
          For best results, have someone help you measure and take measurements
          twice
        </p>
      </div>
    </div>
  );
};

export default MeasurementGuide;
