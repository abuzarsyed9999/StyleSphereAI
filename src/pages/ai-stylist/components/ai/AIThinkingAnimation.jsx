// src/pages/ai-stylist/components/ai/AIThinkingAnimation.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Brain,
  Sparkles,
  Zap,
  Clock,
  Loader,
  Cpu,
  CircuitBoard,
  Cloud,
  BarChart,
  HeartHandshake,
  Shirt,
  Palette,
  Ruler,
  Target,
  CheckCircle,
} from "lucide-react";

const AIThinkingAnimation = ({
  isThinking = false,
  message = "AI is thinking...",
  steps = [],
  onComplete,
  size = "md",
  variant = "default", // default, minimal, full
  showProgress = true,
  estimatedTime = 3,
}) => {
  const { isDark } = useTheme();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Default thinking steps if none provided
  const defaultSteps = [
    { icon: Brain, text: "Analyzing your preferences...", duration: 1 },
    { icon: Palette, text: "Matching colors and styles...", duration: 1.5 },
    { icon: Shirt, text: "Selecting perfect items...", duration: 1.2 },
    { icon: Ruler, text: "Checking size compatibility...", duration: 1 },
    {
      icon: HeartHandshake,
      text: "Creating stunning combinations...",
      duration: 1.3,
    },
    { icon: Sparkles, text: "Finalizing your outfit...", duration: 0.8 },
  ];

  const thinkingSteps = steps.length > 0 ? steps : defaultSteps;
  const totalDuration = thinkingSteps.reduce(
    (acc, step) => acc + (step.duration || 1),
    0,
  );

  useEffect(() => {
    if (!isThinking) {
      setCurrentStep(0);
      setProgress(0);
      setElapsedTime(0);
      return;
    }

    let stepIndex = 0;
    let timeElapsed = 0;
    const interval = setInterval(() => {
      timeElapsed += 0.1;
      setElapsedTime(Number(timeElapsed.toFixed(1)));

      // Update progress
      const newProgress = (timeElapsed / totalDuration) * 100;
      setProgress(Math.min(newProgress, 100));

      // Update current step
      let accumulatedTime = 0;
      for (let i = 0; i < thinkingSteps.length; i++) {
        accumulatedTime += thinkingSteps[i].duration || 1;
        if (timeElapsed <= accumulatedTime) {
          if (stepIndex !== i) {
            stepIndex = i;
            setCurrentStep(i);
          }
          break;
        }
      }

      // Check if complete
      if (timeElapsed >= totalDuration) {
        clearInterval(interval);
        onComplete?.();
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isThinking, thinkingSteps, totalDuration, onComplete]);

  const sizeClasses = {
    sm: {
      container: "p-3",
      icon: 16,
      text: "text-xs",
      title: "text-sm",
    },
    md: {
      container: "p-4",
      icon: 20,
      text: "text-sm",
      title: "text-base",
    },
    lg: {
      container: "p-6",
      icon: 24,
      text: "text-base",
      title: "text-lg",
    },
  };

  if (!isThinking) return null;

  if (variant === "minimal") {
    return (
      <div className={`flex items-center gap-2 ${sizeClasses[size].container}`}>
        <div className="relative">
          <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
          <Sparkles
            size={10}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-orange-500 animate-pulse"
          />
        </div>
        <span className={sizeClasses[size].text}>{message}</span>
      </div>
    );
  }

  if (variant === "full") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm`}
      >
        <div
          className={`max-w-md w-full rounded-2xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-2xl overflow-hidden`}
        >
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-orange-500/10 to-pink-500/10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center">
                  <Brain size={24} className="text-white" />
                </div>
                <div className="absolute -top-1 -right-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-ping" />
                  <div className="w-3 h-3 bg-green-500 rounded-full absolute inset-0" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold">AI Stylist at Work</h3>
                <p className="text-xs text-gray-500">
                  Creating your perfect outfit
                </p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          {showProgress && (
            <div className="p-4">
              <div className="flex items-center justify-between text-xs mb-1">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
                />
              </div>
            </div>
          )}

          {/* Steps */}
          <div className="p-4 space-y-3">
            {thinkingSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                    isActive ? "bg-orange-50 dark:bg-orange-900/20" : ""
                  }`}
                >
                  <div
                    className={`relative w-8 h-8 rounded-full flex items-center justify-center ${
                      isCompleted
                        ? "bg-green-500"
                        : isActive
                          ? "bg-orange-500 animate-pulse"
                          : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle size={16} className="text-white" />
                    ) : (
                      <Icon
                        size={16}
                        className={isActive ? "text-white" : "text-gray-500"}
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm ${isActive ? "font-medium text-orange-500" : ""}`}
                    >
                      {step.text}
                    </p>
                  </div>
                  {isActive && (
                    <div className="flex items-center gap-1">
                      <div
                        className="w-1 h-1 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0s" }}
                      />
                      <div
                        className="w-1 h-1 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                      <div
                        className="w-1 h-1 bg-orange-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Time Info */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                Estimated time: {estimatedTime}s
              </span>
              <span className="flex items-center gap-1">
                <Zap size={12} className="text-orange-500" />
                AI Processing
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Default variant
  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-3 bg-gradient-to-r from-orange-500/10 to-pink-500/10 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            <Sparkles
              size={10}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-orange-500"
            />
          </div>
          <span className="text-sm font-medium">{message}</span>
        </div>
      </div>

      {/* Progress */}
      {showProgress && (
        <div className="p-3">
          <div className="flex items-center justify-between text-[10px] mb-1">
            <span>Processing...</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"
            />
          </div>
        </div>
      )}

      {/* Current Step */}
      {thinkingSteps[currentStep] && (
        <div className="p-3 pt-0 flex items-center gap-2">
          {(() => {
            const Icon = thinkingSteps[currentStep].icon;
            return <Icon size={14} className="text-orange-500 animate-pulse" />;
          })()}
          <span className="text-xs text-gray-600 dark:text-gray-400">
            {thinkingSteps[currentStep].text}
          </span>
        </div>
      )}
    </div>
  );
};

export default AIThinkingAnimation;
