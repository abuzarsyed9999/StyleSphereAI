// src/pages/ai-stylist/components/tryon/CameraCapture.jsx
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../context/ThemeContext";
import {
  Camera,
  Video,
  StopCircle,
  RefreshCw,
  SwitchCamera,
  Sun,
  Moon,
  Zap,
  Settings,
  Check,
  X,
  AlertCircle,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
} from "lucide-react";

const CameraCapture = ({
  onCapture,
  onClose,
  facingMode = "user",
  showControls = true,
  autoCapture = false,
  countdown = 3,
}) => {
  const { isDark } = useTheme();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentFacingMode, setCurrentFacingMode] = useState(facingMode);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [countdownValue, setCountdownValue] = useState(countdown);
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [flash, setFlash] = useState(false);
  const [torch, setTorch] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [availableCameras, setAvailableCameras] = useState([]);

  // Initialize camera
  useEffect(() => {
    startCamera();
    getAvailableCameras();

    return () => {
      stopCamera();
    };
  }, [currentFacingMode]);

  const startCamera = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: currentFacingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
        setIsActive(true);
      }
    } catch (err) {
      setError("Unable to access camera. Please check permissions.");
      console.error("Camera error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      setIsActive(false);
    }
  };

  const getAvailableCameras = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cameras = devices.filter((device) => device.kind === "videoinput");
      setAvailableCameras(cameras);
    } catch (err) {
      console.error("Error getting cameras:", err);
    }
  };

  const switchCamera = () => {
    setCurrentFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    if (autoCapture) {
      startCountdown();
    } else {
      takePhoto();
    }
  };

  const startCountdown = () => {
    setIsCountingDown(true);
    setCountdownValue(countdown);
  };

  useEffect(() => {
    if (isCountingDown && countdownValue > 0) {
      const timer = setTimeout(() => {
        setCountdownValue((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (isCountingDown && countdownValue === 0) {
      takePhoto();
      setIsCountingDown(false);
    }
  }, [isCountingDown, countdownValue]);

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    // Flash effect
    setFlash(true);
    setTimeout(() => setFlash(false), 100);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Apply zoom
    context.drawImage(
      video,
      (video.videoWidth - video.videoWidth / zoom) / 2,
      (video.videoHeight - video.videoHeight / zoom) / 2,
      video.videoWidth / zoom,
      video.videoHeight / zoom,
      0,
      0,
      canvas.width,
      canvas.height,
    );

    const imageData = canvas.toDataURL("image/png");
    onCapture(imageData);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const toggleTorch = async () => {
    if (stream) {
      const track = stream.getVideoTracks()[0];
      try {
        await track.applyConstraints({
          advanced: [{ torch: !torch }],
        });
        setTorch(!torch);
      } catch (err) {
        console.error("Torch not supported:", err);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`relative rounded-xl overflow-hidden ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-2xl`}
    >
      {/* Camera View */}
      <div className="relative aspect-video bg-black">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm text-white">Starting camera...</p>
            </div>
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-red-500">
              <AlertCircle size={48} className="mx-auto mb-3" />
              <p className="text-sm">{error}</p>
              <button
                onClick={startCamera}
                className="mt-3 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm hover:bg-orange-600"
              >
                Retry
              </button>
            </div>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted={isMuted}
              className="w-full h-full object-cover"
              style={{ transform: `scale(${zoom})` }}
            />

            {/* Countdown Overlay */}
            <AnimatePresence>
              {isCountingDown && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/50 flex items-center justify-center"
                >
                  <motion.div
                    key={countdownValue}
                    initial={{ scale: 2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="text-8xl font-bold text-white"
                  >
                    {countdownValue}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Flash Effect */}
            <AnimatePresence>
              {flash && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white"
                />
              )}
            </AnimatePresence>

            {/* Camera Controls Overlay */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-all text-white"
                >
                  <X size={16} />
                </button>
                <span className="px-2 py-1 bg-black/50 text-white text-xs rounded-lg">
                  {currentFacingMode === "user" ? "Front" : "Back"} Camera
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTorch}
                  className={`p-2 rounded-lg transition-all ${
                    torch
                      ? "bg-yellow-500 text-white"
                      : "bg-black/50 text-white hover:bg-black/70"
                  }`}
                  disabled={currentFacingMode === "user"}
                >
                  <Zap size={16} />
                </button>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-all text-white"
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <button
                  onClick={toggleFullscreen}
                  className="p-2 bg-black/50 rounded-lg hover:bg-black/70 transition-all text-white"
                >
                  {isFullscreen ? (
                    <Minimize2 size={16} />
                  ) : (
                    <Maximize2 size={16} />
                  )}
                </button>
              </div>
            </div>

            {/* Zoom Indicator */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-black/50 text-white px-2 py-1 rounded-full text-xs">
              {zoom.toFixed(1)}x
            </div>
          </>
        )}
      </div>

      {/* Controls */}
      {showControls && isActive && !error && (
        <div className="p-4">
          {/* Zoom Slider */}
          <div className="mb-4">
            <input
              type="range"
              min="1"
              max="3"
              step="0.1"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Main Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={switchCamera}
              className="p-3 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              <SwitchCamera size={20} />
            </button>

            <button
              onClick={capturePhoto}
              className="relative w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 transition-all flex items-center justify-center"
            >
              <div className="w-14 h-14 rounded-full bg-white" />
              <Camera className="absolute text-orange-500" size={24} />
            </button>

            <button
              onClick={stopCamera}
              className="p-3 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all text-red-500"
            >
              <StopCircle size={20} />
            </button>
          </div>

          {/* Timer Options */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {[3, 5, 10].map((sec) => (
              <button
                key={sec}
                onClick={() => setCountdownValue(sec)}
                className={`px-3 py-1 text-xs rounded-full transition-all ${
                  countdownValue === sec
                    ? "bg-orange-500 text-white"
                    : "border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {sec}s
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hidden canvas for capture */}
      <canvas ref={canvasRef} style={{ display: "none" }} />
    </motion.div>
  );
};

export default CameraCapture;
