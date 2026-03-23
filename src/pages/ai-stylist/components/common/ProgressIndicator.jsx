// src/pages/ai-stylist/components/common/ProgressIndicator.jsx
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import { Check, ChevronRight } from "lucide-react";

const ProgressIndicator = ({
  steps = [],
  currentStep = 1,
  onStepClick,
  variant = "default", // default, compact, numbered
  showLabels = true,
  showConnectors = true,
  className = "",
}) => {
  const { isDark } = useTheme();

  const variants = {
    default: {
      container: "flex items-center justify-between",
      step: "flex-1",
      dot: "w-8 h-8",
      label: "text-xs",
    },
    compact: {
      container: "flex items-center gap-1",
      step: "flex-1",
      dot: "w-6 h-6",
      label: "text-[10px]",
    },
    numbered: {
      container: "flex items-center gap-2",
      step: "flex-1",
      dot: "w-10 h-10",
      label: "text-sm",
    },
  };

  const getStepStatus = (index) => {
    const stepNumber = index + 1;
    if (stepNumber < currentStep) return "completed";
    if (stepNumber === currentStep) return "active";
    return "pending";
  };

  const getStepColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500 border-green-500 text-white";
      case "active":
        return "bg-orange-500 border-orange-500 text-white";
      default:
        return isDark
          ? "bg-gray-700 border-gray-600 text-gray-400"
          : "bg-gray-200 border-gray-300 text-gray-500";
    }
  };

  return (
    <div className={`${variants[variant].container} ${className}`}>
      {steps.map((step, index) => {
        const status = getStepStatus(index);
        const isCompleted = status === "completed";
        const isActive = status === "active";
        const stepNumber = index + 1;

        return (
          <React.Fragment key={index}>
            {/* Step */}
            <div
              onClick={() => onStepClick?.(stepNumber)}
              className={`${variants[variant].step} ${
                onStepClick ? "cursor-pointer" : ""
              }`}
            >
              <div className="flex flex-col items-center">
                {/* Step Dot */}
                <motion.div
                  animate={{
                    scale: isActive ? [1, 1.1, 1] : 1,
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: isActive ? Infinity : 0,
                  }}
                  className={`${variants[variant].dot} rounded-full border-2 flex items-center justify-center ${getStepColor(
                    status,
                  )}`}
                >
                  {isCompleted ? (
                    <Check
                      size={variants[variant].dot === "w-10 h-10" ? 18 : 14}
                    />
                  ) : (
                    <span>{stepNumber}</span>
                  )}
                </motion.div>

                {/* Label */}
                {showLabels && (
                  <div className="mt-2 text-center">
                    <p
                      className={`font-medium ${
                        isActive
                          ? "text-orange-500"
                          : isCompleted
                            ? "text-green-500"
                            : "text-gray-500"
                      } ${variants[variant].label}`}
                    >
                      {step.label || `Step ${stepNumber}`}
                    </p>
                    {step.description && (
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {step.description}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Connector */}
            {showConnectors && index < steps.length - 1 && (
              <div className="flex-1 mx-2">
                <div
                  className={`h-0.5 ${
                    index + 1 < currentStep
                      ? "bg-green-500"
                      : isDark
                        ? "bg-gray-700"
                        : "bg-gray-200"
                  }`}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ProgressIndicator;
