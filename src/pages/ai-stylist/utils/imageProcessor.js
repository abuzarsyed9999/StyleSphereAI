// src/pages/ai-stylist/utils/imageProcessor.js
// Image handling and optimization utilities

/**
 * Compress image to reduce file size
 * @param {File} file - Image file
 * @param {number} maxWidth - Maximum width
 * @param {number} quality - Compression quality (0-1)
 * @returns {Promise<File>} - Compressed image
 */
export const compressImage = async (file, maxWidth = 800, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            const compressedFile = new File([blob], file.name, {
              type: "image/jpeg",
              lastModified: Date.now(),
            });
            resolve(compressedFile);
          },
          "image/jpeg",
          quality,
        );
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

/**
 * Generate thumbnail from image
 * @param {File} file - Image file
 * @param {number} size - Thumbnail size
 * @returns {Promise<string>} - Thumbnail data URL
 */
export const generateThumbnail = async (file, size = 150) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

/**
 * Resize image to specific dimensions
 * @param {File} file - Image file
 * @param {number} width - Target width
 * @param {number} height - Target height
 * @returns {Promise<string>} - Resized image data URL
 */
export const resizeImage = async (file, width, height) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.9));
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

/**
 * Convert image to different format
 * @param {File} file - Image file
 * @param {string} format - Target format (jpeg, png, webp)
 * @returns {Promise<File>} - Converted image
 */
export const convertImageFormat = async (file, format = "jpeg") => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        let mimeType = "image/jpeg";
        if (format === "png") mimeType = "image/png";
        if (format === "webp") mimeType = "image/webp";

        canvas.toBlob(
          (blob) => {
            const convertedFile = new File(
              [blob],
              file.name.replace(/\.[^/.]+$/, `.${format}`),
              {
                type: mimeType,
                lastModified: Date.now(),
              },
            );
            resolve(convertedFile);
          },
          mimeType,
          0.9,
        );
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

/**
 * Extract dominant colors from image
 * @param {File} file - Image file
 * @param {number} colorCount - Number of colors to extract
 * @returns {Promise<Array>} - Array of color hex codes
 */
export const extractDominantColors = async (file, colorCount = 5) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 100;
        canvas.height = 100;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 100, 100);

        const imageData = ctx.getImageData(0, 0, 100, 100).data;
        const colors = {};

        for (let i = 0; i < imageData.length; i += 4) {
          const r = imageData[i];
          const g = imageData[i + 1];
          const b = imageData[i + 2];
          const hex = rgbToHex(r, g, b);
          colors[hex] = (colors[hex] || 0) + 1;
        }

        const sortedColors = Object.entries(colors)
          .sort((a, b) => b[1] - a[1])
          .slice(0, colorCount)
          .map(([color]) => color);

        resolve(sortedColors);
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

/**
 * Convert RGB to Hex
 * @param {number} r - Red value
 * @param {number} g - Green value
 * @param {number} b - Blue value
 * @returns {string} - Hex color code
 */
const rgbToHex = (r, g, b) => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

/**
 * Validate image file
 * @param {File} file - Image file
 * @param {number} maxSize - Maximum size in MB
 * @returns {Object} - Validation result
 */
export const validateImage = (file, maxSize = 5) => {
  const errors = [];

  // Check file type
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (!allowedTypes.includes(file.type)) {
    errors.push(
      "File type not supported. Please upload JPG, PNG, WEBP, or GIF.",
    );
  }

  // Check file size
  const fileSizeMB = file.size / (1024 * 1024);
  if (fileSizeMB > maxSize) {
    errors.push(`File size too large. Maximum size is ${maxSize}MB.`);
  }

  return {
    valid: errors.length === 0,
    errors,
    fileSize: fileSizeMB.toFixed(2),
    fileType: file.type,
    fileName: file.name,
  };
};

/**
 * Create image preview URL
 * @param {File} file - Image file
 * @returns {Promise<string>} - Preview URL
 */
export const createPreviewUrl = (file) => {
  return URL.createObjectURL(file);
};

/**
 * Revoke preview URL
 * @param {string} url - Preview URL
 */
export const revokePreviewUrl = (url) => {
  URL.revokeObjectURL(url);
};

/**
 * Get image dimensions
 * @param {File} file - Image file
 * @returns {Promise<Object>} - Image dimensions
 */
export const getImageDimensions = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        resolve({
          width: img.width,
          height: img.height,
          aspectRatio: (img.width / img.height).toFixed(2),
        });
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

/**
 * Crop image
 * @param {File} file - Image file
 * @param {Object} cropData - Crop coordinates
 * @returns {Promise<string>} - Cropped image data URL
 */
export const cropImage = async (file, cropData) => {
  const { x, y, width, height } = cropData;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, x, y, width, height, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.9));
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

/**
 * Apply filters to image
 * @param {string} imageData - Image data URL
 * @param {Object} filters - Filter settings
 * @returns {Promise<string>} - Filtered image
 */
export const applyFilters = async (imageData, filters) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = imageData;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      ctx.filter = `
        brightness(${filters.brightness || 100}%)
        contrast(${filters.contrast || 100}%)
        saturate(${filters.saturate || 100}%)
        blur(${filters.blur || 0}px)
      `;
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL("image/jpeg"));
    };
  });
};

export default {
  compressImage,
  generateThumbnail,
  resizeImage,
  convertImageFormat,
  extractDominantColors,
  validateImage,
  createPreviewUrl,
  revokePreviewUrl,
  getImageDimensions,
  cropImage,
  applyFilters,
};
