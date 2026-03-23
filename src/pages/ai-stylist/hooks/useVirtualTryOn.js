// src/pages/ai-stylist/hooks/useVirtualTryOn.js
import { useState, useCallback, useRef, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";

export const useVirtualTryOn = () => {
  const { user } = useAuth();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [stream, setStream] = useState(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [processedImage, setProcessedImage] = useState(null);
  const [credits, setCredits] = useState(10);
  const [history, setHistory] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [availableCameras, setAvailableCameras] = useState([]);
  const [currentCamera, setCurrentCamera] = useState(null);

  // Load user's try-on history and credits
  useEffect(() => {
    if (user) {
      loadHistory();
      loadCredits();
    }
  }, [user]);

  // Get available cameras
  useEffect(() => {
    const getCameras = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cameras = devices.filter(
          (device) => device.kind === "videoinput",
        );
        setAvailableCameras(cameras);
        if (cameras.length > 0) {
          setCurrentCamera(cameras[0].deviceId);
        }
      } catch (err) {
        console.error("Error getting cameras:", err);
      }
    };
    getCameras();
  }, []);

  const loadHistory = () => {
    try {
      const saved = localStorage.getItem(`tryon_history_${user?.id}`);
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to load history:", err);
    }
  };

  const loadCredits = () => {
    try {
      const saved = localStorage.getItem(`tryon_credits_${user?.id}`);
      if (saved) {
        setCredits(parseInt(saved));
      } else {
        // Default free credits
        setCredits(10);
        localStorage.setItem(`tryon_credits_${user?.id}`, "10");
      }
    } catch (err) {
      console.error("Failed to load credits:", err);
    }
  };

  // Start camera
  const startCamera = useCallback(
    async (facingMode = "user", deviceId = null) => {
      setLoading(true);
      setError(null);

      try {
        const constraints = {
          video: deviceId ? { deviceId: { exact: deviceId } } : { facingMode },
          audio: false,
        };

        const mediaStream =
          await navigator.mediaDevices.getUserMedia(constraints);

        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }

        setStream(mediaStream);
        setCameraActive(true);

        return mediaStream;
      } catch (err) {
        setError("Unable to access camera. Please check permissions.");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [videoRef],
  );

  // Stop camera
  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
      setCameraActive(false);
    }
  }, [stream]);

  // Switch camera
  const switchCamera = useCallback(async () => {
    if (availableCameras.length < 2) return;

    const currentIndex = availableCameras.findIndex(
      (cam) => cam.deviceId === currentCamera,
    );
    const nextIndex = (currentIndex + 1) % availableCameras.length;
    const nextCamera = availableCameras[nextIndex];

    stopCamera();
    setCurrentCamera(nextCamera.deviceId);
    await startCamera("user", nextCamera.deviceId);
  }, [availableCameras, currentCamera, startCamera, stopCamera]);

  // Capture photo
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return null;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = canvas.toDataURL("image/png");
    setCapturedImage(imageData);

    return imageData;
  }, []);

  // Apply virtual try-on
  const applyTryOn = useCallback(
    async (item) => {
      if (!capturedImage) {
        setError("Please capture or upload a photo first");
        return null;
      }

      if (credits <= 0) {
        setError("Insufficient credits. Please purchase more.");
        return null;
      }

      setLoading(true);
      setSelectedItem(item);

      try {
        // Simulate AI processing
        await new Promise((resolve) => setTimeout(resolve, 3000));

        // Mock processed image (in real app, this would be API call)
        const processed = capturedImage; // Replace with actual AI processing
        setProcessedImage(processed);

        // Deduct credit
        const newCredits = credits - 1;
        setCredits(newCredits);
        if (user) {
          localStorage.setItem(
            `tryon_credits_${user.id}`,
            newCredits.toString(),
          );
        }

        // Save to history
        const tryOnEntry = {
          id: Date.now(),
          item,
          image: processed,
          date: new Date().toISOString(),
        };

        const newHistory = [tryOnEntry, ...history].slice(0, 20);
        setHistory(newHistory);

        if (user) {
          localStorage.setItem(
            `tryon_history_${user.id}`,
            JSON.stringify(newHistory),
          );
        }

        return processed;
      } catch (err) {
        setError(err.message || "Failed to apply virtual try-on");
        return null;
      } finally {
        setLoading(false);
      }
    },
    [capturedImage, credits, history, user],
  );

  // Upload image
  const uploadImage = useCallback(async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        setCapturedImage(e.target.result);
        resolve(e.target.result);
      };

      reader.onerror = () => {
        setError("Failed to read file");
        reject();
      };

      reader.readAsDataURL(file);
    });
  }, []);

  // Save try-on result
  const saveResult = useCallback(async () => {
    if (!processedImage) return false;

    try {
      const saved = JSON.parse(
        localStorage.getItem(`saved_tryon_${user?.id}`) || "[]",
      );
      const newSaved = [
        ...saved,
        {
          id: Date.now(),
          image: processedImage,
          item: selectedItem,
          date: new Date().toISOString(),
        },
      ];
      localStorage.setItem(`saved_tryon_${user?.id}`, JSON.stringify(newSaved));
      return true;
    } catch (err) {
      setError("Failed to save result");
      return false;
    }
  }, [processedImage, selectedItem, user]);

  // Share result
  const shareResult = useCallback(async () => {
    if (!processedImage) return false;

    if (navigator.share) {
      try {
        const blob = await (await fetch(processedImage)).blob();
        const file = new File([blob], "tryon-result.png", {
          type: "image/png",
        });

        await navigator.share({
          title: "My StyleSphere Try-On",
          text: "Check out this outfit on me!",
          files: [file],
        });
        return true;
      } catch (err) {
        console.error("Share failed:", err);
        return false;
      }
    } else {
      // Fallback to copy link
      try {
        await navigator.clipboard.writeText(processedImage);
        return true;
      } catch (err) {
        setError("Failed to copy to clipboard");
        return false;
      }
    }
  }, [processedImage]);

  // Purchase credits
  const purchaseCredits = useCallback(
    async (package_) => {
      setLoading(true);
      try {
        // Simulate payment processing
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const newCredits = credits + package_.credits;
        setCredits(newCredits);

        if (user) {
          localStorage.setItem(
            `tryon_credits_${user.id}`,
            newCredits.toString(),
          );
        }

        return true;
      } catch (err) {
        setError("Failed to purchase credits");
        return false;
      } finally {
        setLoading(false);
      }
    },
    [credits, user],
  );

  // Clear history
  const clearHistory = useCallback(() => {
    setHistory([]);
    if (user) {
      localStorage.removeItem(`tryon_history_${user.id}`);
    }
  }, [user]);

  // Reset try-on
  const resetTryOn = useCallback(() => {
    setCapturedImage(null);
    setProcessedImage(null);
    setSelectedItem(null);
  }, []);

  return {
    videoRef,
    canvasRef,
    loading,
    error,
    cameraActive,
    stream,
    capturedImage,
    processedImage,
    credits,
    history,
    selectedItem,
    availableCameras,
    currentCamera,
    startCamera,
    stopCamera,
    switchCamera,
    capturePhoto,
    applyTryOn,
    uploadImage,
    saveResult,
    shareResult,
    purchaseCredits,
    clearHistory,
    resetTryOn,
    setError,
  };
};

export default useVirtualTryOn;
