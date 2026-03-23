// src/pages/ai-stylist/components/tryon/TryOnViewer.jsx
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Camera,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  Droplets,
  Sparkles,
  Heart,
  Share2,
  Download,
  X,
  Check,
  AlertCircle,
  RefreshCw,
  Move,
  Eye,
  EyeOff,
} from "lucide-react";

const TryOnViewer = ({
  image,
  processedImage,
  items = [],
  selectedItem,
  onItemChange,
  onCapture,
  onSave,
  onShare,
  onDownload,
  isLoading = false,
  showControls = true,
  fullscreen = false,
  onFullscreenToggle,
}) => {
  const { isDark } = useTheme();
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [showOverlay, setShowOverlay] = useState(true);
  const [activeItem, setActiveItem] = useState(selectedItem);
  const containerRef = useRef(null);

  useEffect(() => {
    setActiveItem(selectedItem);
  }, [selectedItem]);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 2));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.5));
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);
  const handleReset = () => {
    setZoom(1);
    setRotation(0);
    setBrightness(100);
    setContrast(100);
  };

  return (
    <div
      className={`relative rounded-xl overflow-hidden ${isDark ? "bg-gray-800" : "bg-white"} shadow-xl`}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-white">Virtual Try-On</h3>
          <div className="flex items-center gap-2">
            {fullscreen ? (
              <button
                onClick={onFullscreenToggle}
                className="p-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-all text-white"
              >
                <Minimize2 size={16} />
              </button>
            ) : (
              <button
                onClick={onFullscreenToggle}
                className="p-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-all text-white"
              >
                <Maximize2 size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Viewer */}
      <div
        ref={containerRef}
        className="relative aspect-square bg-gray-100 dark:bg-gray-900 overflow-hidden"
        style={{ cursor: zoom > 1 ? "move" : "default" }}
      >
        {/* Base Image */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transform: `scale(${zoom}) rotate(${rotation}deg)`,
            filter: `brightness(${brightness}%) contrast(${contrast}%)`,
            transition: "transform 0.3s ease",
          }}
        >
          <img
            src={processedImage || image}
            alt="Try-on preview"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* Overlay Items */}
        {showOverlay && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              transform: `scale(${zoom}) rotate(${rotation}deg)`,
            }}
          >
            <img
              src={activeItem.overlayImage || activeItem.image}
              alt="Overlay"
              className="w-full h-full object-contain opacity-80 mix-blend-multiply"
            />
          </motion.div>
        )}

        {/* Loading Overlay */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 flex items-center justify-center"
            >
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-sm text-white">
                  AI is processing your image...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      {showControls && (
        <div className="p-4 space-y-4">
          {/* Image Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={handleZoomIn}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                title="Zoom In"
              >
                <ZoomIn size={16} />
              </button>
              <button
                onClick={handleZoomOut}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                title="Zoom Out"
              >
                <ZoomOut size={16} />
              </button>
              <button
                onClick={handleRotate}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                title="Rotate"
              >
                <RotateCw size={16} />
              </button>
              <button
                onClick={handleReset}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                title="Reset"
              >
                <RefreshCw size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowOverlay(!showOverlay)}
                className={`p-2 rounded-lg border transition-all ${
                  showOverlay
                    ? "bg-orange-500 border-orange-500 text-white"
                    : "border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
                title={showOverlay ? "Hide Overlay" : "Show Overlay"}
              >
                {showOverlay ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          </div>

          {/* Brightness/Contrast Sliders */}
          <div className="space-y-2">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="flex items-center gap-1">
                  <Sun size={12} /> Brightness
                </span>
                <span className="text-gray-500">{brightness}%</span>
              </div>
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
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="flex items-center gap-1">
                  <Droplets size={12} /> Contrast
                </span>
                <span className="text-gray-500">{contrast}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="150"
                value={contrast}
                onChange={(e) => setContrast(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          {/* Items Carousel */}
          {items.length > 0 && (
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs font-medium mb-2">Try different items:</p>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveItem(item);
                      onItemChange?.(item);
                    }}
                    className={`flex-shrink-0 w-16 rounded-lg overflow-hidden border-2 transition-all ${
                      activeItem?.id === item.id
                        ? "border-orange-500"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-16 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              onClick={onCapture}
              className="flex-1 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
            >
              <Camera size={16} />
              Capture
            </button>
            <button
              onClick={onSave}
              className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg text-sm font-medium hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
            >
              <Heart size={16} />
              Save
            </button>
            <button
              onClick={onShare}
              className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              title="Share"
            >
              <Share2 size={16} />
            </button>
            <button
              onClick={onDownload}
              className="p-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
              title="Download"
            >
              <Download size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TryOnViewer;
