// src/pages/ai-stylist/components/tryon/TryOnControls.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Shirt,
  RotateCw,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  Droplets,
  Sparkles,
  RefreshCw,
  Check,
  X,
  ArrowLeft,
  ArrowRight,
  Move,
  Eye,
  EyeOff,
  Layers,
  Palette,
  Scissors,
  Ruler,
} from "lucide-react";

const TryOnControls = ({
  items = [],
  selectedItem,
  onItemChange,
  onAdjustSize,
  onAdjustPosition,
  onRotate,
  onScale,
  onReset,
  onApply,
  onCancel,
  showAdvanced = true,
}) => {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState("items"); // items, adjust, color
  const [size, setSize] = useState(100);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [opacity, setOpacity] = useState(80);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);

  const tabs = [
    { id: "items", label: "Items", icon: Shirt },
    { id: "adjust", label: "Adjust", icon: Move },
    { id: "color", label: "Color", icon: Palette },
  ];

  const handleSizeChange = (value) => {
    setSize(value);
    onScale?.(value / 100);
  };

  const handleRotationChange = (value) => {
    setRotation(value);
    onRotate?.(value);
  };

  const handlePositionChange = (axis, value) => {
    const newPosition = { ...position, [axis]: value };
    setPosition(newPosition);
    onAdjustPosition?.(newPosition);
  };

  const handleReset = () => {
    setSize(100);
    setPosition({ x: 0, y: 0 });
    setRotation(0);
    setOpacity(80);
    setBrightness(100);
    setContrast(100);
    onReset?.();
  };

  return (
    <div
      className={`rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg overflow-hidden`}
    >
      {/* Header */}
      <div className="p-3 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-semibold">Try-On Controls</h3>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 text-xs font-medium transition-all flex items-center justify-center gap-1 ${
                activeTab === tab.id
                  ? "text-orange-500 border-b-2 border-orange-500"
                  : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="p-3">
        {/* Items Tab */}
        {activeTab === "items" && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onItemChange?.(item)}
                  className={`p-2 rounded-lg border-2 transition-all ${
                    selectedItem?.id === item.id
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-12 object-cover rounded mb-1"
                  />
                  <p className="text-[8px] truncate">{item.name}</p>
                </button>
              ))}
            </div>

            {showAdvanced && (
              <div className="pt-2">
                <label className="text-xs block mb-1">Opacity</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={opacity}
                  onChange={(e) => setOpacity(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
            )}
          </div>
        )}

        {/* Adjust Tab */}
        {activeTab === "adjust" && (
          <div className="space-y-3">
            <div>
              <label className="text-xs block mb-1">Size</label>
              <input
                type="range"
                min="50"
                max="150"
                value={size}
                onChange={(e) => handleSizeChange(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-xs block mb-1">Rotation</label>
              <input
                type="range"
                min="0"
                max="360"
                value={rotation}
                onChange={(e) => handleRotationChange(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs block mb-1">X Position</label>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={position.x}
                  onChange={(e) =>
                    handlePositionChange("x", parseInt(e.target.value))
                  }
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs block mb-1">Y Position</label>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={position.y}
                  onChange={(e) =>
                    handlePositionChange("y", parseInt(e.target.value))
                  }
                  className="w-full"
                />
              </div>
            </div>

            {showAdvanced && (
              <>
                <div>
                  <label className="text-xs block mb-1">Brightness</label>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={brightness}
                    onChange={(e) => setBrightness(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-xs block mb-1">Contrast</label>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={contrast}
                    onChange={(e) => setContrast(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Color Tab */}
        {activeTab === "color" && (
          <div className="space-y-3">
            <div className="grid grid-cols-5 gap-1">
              {[
                "#FF0000",
                "#00FF00",
                "#0000FF",
                "#FFFF00",
                "#FF00FF",
                "#00FFFF",
                "#000000",
                "#FFFFFF",
                "#FFA500",
                "#800080",
              ].map((color) => (
                <button
                  key={color}
                  className="w-8 h-8 rounded-full border-2 border-transparent hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>

            <div>
              <label className="text-xs block mb-1">Custom Color</label>
              <input
                type="color"
                className="w-full h-10 rounded cursor-pointer"
              />
            </div>

            {showAdvanced && (
              <>
                <div>
                  <label className="text-xs block mb-1">Hue</label>
                  <input type="range" min="0" max="360" className="w-full" />
                </div>
                <div>
                  <label className="text-xs block mb-1">Saturation</label>
                  <input type="range" min="0" max="100" className="w-full" />
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex gap-2">
        <button
          onClick={onApply}
          className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-xs font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-1"
        >
          <Check size={14} />
          Apply
        </button>
        <button
          onClick={handleReset}
          className="flex-1 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-1"
        >
          <RefreshCw size={14} />
          Reset
        </button>
        <button
          onClick={onCancel}
          className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

export default TryOnControls;
