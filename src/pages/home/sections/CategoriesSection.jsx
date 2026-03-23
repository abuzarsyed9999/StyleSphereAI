// src/pages/home/sections/CategoriesSection.jsx
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  memo,
  useMemo,
  useTransition,
  startTransition,
  useId,
} from "react";
import { useTheme } from "../../../context/ThemeContext";

// ===== THEME-SAFE UTILITY (Critical Fix) =====
const useThemeSafe = () => {
  try {
    const theme = useTheme();
    return theme?.isDark ?? false;
  } catch {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  }
};

// ===== UTILITIES =====
const debounce = (fn, delay) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), delay);
  };
};

const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

// ✅ Pure functions for random generation
const generateParticles = (count = 60) =>
  Array.from({ length: count }, (_, i) => ({
    id: `p-${i}`,
    size: Math.random() * 6 + 1,
    delay: Math.random() * 8,
    duration: Math.random() * 30 + 20,
    top: Math.random() * 100,
    left: Math.random() * 100,
    opacity: Math.random() * 0.04 + 0.01,
  }));

const generateTrends = () => [
  {
    id: "sustainable",
    label: "Sustainable",
    icon: "🌱",
    color: "from-green-400 to-emerald-500",
  },
  {
    id: "y2k",
    label: "Y2K Revival",
    icon: "💿",
    color: "from-purple-400 to-pink-500",
  },
  {
    id: "quiet-luxury",
    label: "Quiet Luxury",
    icon: "✨",
    color: "from-stone-400 to-amber-500",
  },
  {
    id: "cottagecore",
    label: "Cottagecore",
    icon: "🌸",
    color: "from-rose-400 to-pink-400",
  },
  {
    id: "gorpcore",
    label: "Gorpcore",
    icon: "🏔️",
    color: "from-teal-400 to-cyan-500",
  },
  {
    id: "dark-academia",
    label: "Dark Academia",
    icon: "📚",
    color: "from-amber-700 to-stone-600",
  },
  {
    id: "coastal",
    label: "Coastal",
    icon: "🌊",
    color: "from-sky-400 to-blue-500",
  },
  {
    id: "balletcore",
    label: "Balletcore",
    icon: "🩰",
    color: "from-fuchsia-400 to-pink-400",
  },
];

// 🎨 Premium categories with rich metadata and additional images
const CATEGORIES_DATA = [
  {
    id: "new-arrivals",
    title: "New Arrivals",
    subtitle: "Just Dropped",
    description:
      "Fresh from the runway – be the first to wear tomorrow's trends today",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=100&q=60",
    count: 142,
    accentColor: "from-amber-400 to-orange-500",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    href: "/shop/new-arrivals",
    trending: true,
    newArrival: true,
    photographer: "Timothy Eberly",
    photographerUrl: "https://unsplash.com/@timothyeberly",
    tags: ["trending", "exclusive", "limited"],
  },
  {
    id: "summer-edit",
    title: "Summer Edit",
    subtitle: "Sun-Soaked Style",
    description:
      "Lightweight linens, vibrant prints, and breezy silhouettes for warm days",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=100&q=60",
    count: 89,
    accentColor: "from-sky-400 to-cyan-500",
    bgColor: "bg-sky-50 dark:bg-sky-950/30",
    href: "/shop/summer",
    trending: true,
    newArrival: false,
    photographer: "Annie Spratt",
    photographerUrl: "https://unsplash.com/@anniespratt",
    tags: ["seasonal", "bestseller"],
  },
  {
    id: "tailored-blazers",
    title: "Tailored Blazers",
    subtitle: "Power Dressing",
    description:
      "Architectural cuts and premium wool blends for the modern professional",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=100&q=60",
    count: 56,
    accentColor: "from-stone-400 to-stone-600",
    bgColor: "bg-stone-50 dark:bg-stone-900/30",
    href: "/shop/blazers",
    trending: false,
    newArrival: true,
    photographer: "Quino Al",
    photographerUrl: "https://unsplash.com/@quinoal",
    tags: ["professional", "tailored"],
  },
  {
    id: "accessories",
    title: "Accessories",
    subtitle: "The Details Matter",
    description:
      "Statement bags, delicate jewelry, and perfect finishing touches",
    image:
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=100&q=60",
    count: 203,
    accentColor: "from-rose-400 to-pink-500",
    bgColor: "bg-rose-50 dark:bg-rose-950/30",
    href: "/shop/accessories",
    trending: true,
    newArrival: false,
    photographer: "Marcel E",
    photographerUrl: "https://unsplash.com/@marcele",
    tags: ["gifts", "essential"],
  },
  {
    id: "knitwear",
    title: "Knitwear",
    subtitle: "Cozy Luxury",
    description:
      "Cashmere blends, chunky knits, and soft textures for ultimate comfort",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?auto=format&fit=crop&w=100&q=60",
    count: 67,
    accentColor: "from-emerald-400 to-teal-500",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
    href: "/shop/knitwear",
    trending: false,
    newArrival: false,
    photographer: "Brooke Cagle",
    photographerUrl: "https://unsplash.com/@brookecagle",
    tags: ["cozy", "winter"],
  },
  {
    id: "evening-wear",
    title: "Evening Wear",
    subtitle: "After Dark",
    description:
      "Sequins, silk, and showstopping silhouettes for unforgettable nights",
    image:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=100&q=60",
    count: 78,
    accentColor: "from-violet-400 to-purple-600",
    bgColor: "bg-violet-50 dark:bg-violet-950/30",
    href: "/shop/evening",
    trending: true,
    newArrival: true,
    photographer: "Hello I'm Nik",
    photographerUrl: "https://unsplash.com/@helloimnik",
    tags: ["luxury", "event"],
  },
  {
    id: "denim",
    title: "Denim Collection",
    subtitle: "Timeless Basics",
    description: "Premium Japanese denim, perfect fits, and sustainable washes",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=100&q=60",
    count: 94,
    accentColor: "from-blue-400 to-indigo-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    href: "/shop/denim",
    trending: false,
    newArrival: false,
    photographer: "Markus Spiske",
    photographerUrl: "https://unsplash.com/@markusspiske",
    tags: ["essential", "sustainable"],
  },
  {
    id: "footwear",
    title: "Footwear",
    subtitle: "Step Up Your Game",
    description:
      "From everyday sneakers to statement heels – walk in confidence",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=100&q=60",
    count: 112,
    accentColor: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    href: "/shop/footwear",
    trending: true,
    newArrival: false,
    photographer: "Kazuend",
    photographerUrl: "https://unsplash.com/@kazuend",
    tags: ["bestseller", "versatile"],
  },
  {
    id: "activewear",
    title: "Activewear",
    subtitle: "Move With Purpose",
    description:
      "Performance fabrics that transition from studio to street seamlessly",
    image:
      "https://images.unsplash.com/photo-1518310383802-640c2de311b6?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1571791362460-0d1e7e7f6d8e?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1518310383802-640c2de311b6?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1518310383802-640c2de311b6?auto=format&fit=crop&w=100&q=60",
    count: 45,
    accentColor: "from-lime-400 to-green-500",
    bgColor: "bg-lime-50 dark:bg-lime-950/30",
    href: "/shop/active",
    trending: false,
    newArrival: true,
    photographer: "Toa Heftiba",
    photographerUrl: "https://unsplash.com/@heftiba",
    tags: ["performance", "wellness"],
  },
  {
    id: "luxury-edit",
    title: "Luxury Edit",
    subtitle: "Investment Pieces",
    description:
      "Exceptional craftsmanship and rare materials from renowned ateliers",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=100&q=60",
    count: 34,
    accentColor: "from-yellow-400 to-amber-500",
    bgColor: "bg-yellow-50 dark:bg-yellow-950/30",
    href: "/shop/luxury",
    trending: true,
    newArrival: false,
    photographer: "JESHOOTS.COM",
    photographerUrl: "https://unsplash.com/@jeshoots",
    tags: ["luxury", "investment"],
  },
  {
    id: "vintage",
    title: "Vintage Finds",
    subtitle: "Curated Archives",
    description:
      "One-of-a-kind pieces from iconic decades – history you can wear",
    image:
      "https://images.unsplash.com/photo-1551163943-3f6a29e39bb7?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1529374255404-3115e210f448?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1551163943-3f6a29e39bb7?auto=format&fit=crop&w=100&q=60",
    count: 28,
    accentColor: "from-orange-400 to-red-500",
    bgColor: "bg-orange-50 dark:bg-orange-950/30",
    href: "/shop/vintage",
    trending: true,
    newArrival: false,
    photographer: "Sincerely Media",
    photographerUrl: "https://unsplash.com/@sincerelymedia",
    tags: ["unique", "collectible"],
  },
  {
    id: "sustainable",
    title: "Sustainable",
    subtitle: "Conscious Choice",
    description:
      "Eco-friendly materials and ethical production – style with purpose",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80",
    imageHover:
      "https://images.unsplash.com/photo-1591696205602-2f950c417e9b?auto=format&fit=crop&w=1200&q=90",
    imageHover2:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90",
    imageHover3:
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=90",
    imageBlur:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=100&q=60",
    count: 51,
    accentColor: "from-green-400 to-emerald-600",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    href: "/shop/sustainable",
    trending: true,
    newArrival: true,
    photographer: "Fakurian Design",
    photographerUrl: "https://unsplash.com/@fakurian",
    tags: ["eco-friendly", "ethical"],
  },
];

// ===== INTERACTIVE CARD COMPONENT =====
const CategoryCard = memo(function CategoryCard({
  category,
  index,
  isLarge = false,
  onQuickView,
  onWishlistToggle,
  isWishlisted,
  onHoverTime,
}) {
  const isDark = useThemeSafe();

  const [isHovered, setIsHovered] = useState(false);
  const [loadState, setLoadState] = useState("idle");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isPressed, setIsPressed] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [currentHoverImage, setCurrentHoverImage] = useState(0);
  const cardRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const imageRotationRef = useRef(null);
  const uniqueId = useId();

  // Preload all hover images
  useEffect(() => {
    const images = [
      category.imageHover,
      category.imageHover2,
      category.imageHover3,
    ].filter(Boolean);
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, [category]);

  // Rotate hover images on hover
  useEffect(() => {
    if (isHovered) {
      imageRotationRef.current = setInterval(() => {
        setCurrentHoverImage((prev) => (prev + 1) % 3);
      }, 1200);
    } else {
      clearInterval(imageRotationRef.current);
      setCurrentHoverImage(0);
    }
    return () => clearInterval(imageRotationRef.current);
  }, [isHovered]);

  // Track hover time for analytics
  useEffect(() => {
    if (isHovered) {
      hoverTimerRef.current = setTimeout(() => {
        onHoverTime?.(category.id, 3000);
      }, 3000);
    } else {
      clearTimeout(hoverTimerRef.current);
    }
    return () => clearTimeout(hoverTimerRef.current);
  }, [isHovered, category.id, onHoverTime]);

  // 3D Parallax with rAF + debouncing
  const handleMouseMove = useCallback(
    debounce((e) => {
      if (!cardRef.current) return;
      requestAnimationFrame(() => {
        const rect = cardRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        const rotateX = (e.clientY - rect.top - rect.height / 2) / 20;
        const rotateY = (e.clientX - rect.left - rect.width / 2) / -20;
        setMousePos({ x, y });
        setRotate({ x: rotateX, y: rotateY });
      });
    }, 10),
    [],
  );

  const handlePressStart = useCallback(() => setIsPressed(true), []);
  const handlePressEnd = useCallback(() => setIsPressed(false), []);
  const handleImageLoad = useCallback(() => setLoadState("loaded"), []);
  const handleImageError = useCallback(() => setLoadState("error"), []);

  const getHoverImage = () => {
    if (!isHovered) return category.image;
    const hoverImages = [
      category.imageHover,
      category.imageHover2,
      category.imageHover3,
    ].filter(Boolean);
    return (
      hoverImages[currentHoverImage] || category.imageHover || category.image
    );
  };

  const getFallbackImage = () => {
    const encoded = encodeURIComponent(category.title);
    const bg = isDark ? "1f2937" : "f3f4f6";
    const fg = isDark ? "f9fafb" : "1f2937";
    return `https://via.placeholder.com/600x800/${bg}/${fg}?text=${encoded}`;
  };

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.location.href = category.href;
      }
      if (e.key === "w" || e.key === "W") {
        e.preventDefault();
        onWishlistToggle?.(category.id);
      }
      if (e.key === "q" || e.key === "Q") {
        e.preventDefault();
        onQuickView?.(category);
      }
    },
    [category.href, category.id, onWishlistToggle, onQuickView],
  );

  const handleQuickView = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      onQuickView?.(category);
    },
    [category, onQuickView],
  );

  const handleWishlist = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      onWishlistToggle?.(category.id);
    },
    [category.id, onWishlistToggle],
  );

  return (
    <a
      ref={cardRef}
      href={category.href}
      id={`category-${category.id}-${uniqueId}`}
      className={`group relative block overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] 
        hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-xl sm:hover:shadow-2xl hover:z-20 
        focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 
        ${isDark ? "dark:focus:ring-offset-gray-950" : "focus:ring-offset-white"}
        active:scale-[0.98] active:shadow-lg
        ${isLarge ? "lg:col-span-2 lg:row-span-2" : ""}
        ${isPressed ? "scale-[0.99]" : ""}
        ${isDark ? "bg-gray-900" : "bg-gray-100"}
        w-full
      `}
      data-category={category.id}
      aria-label={`Explore ${category.title} collection - ${category.count} items. Press Q for quick view, W to wishlist`}
      onMouseEnter={() => {
        setIsHovered(true);
        setShowActions(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
        setRotate({ x: 0, y: 0 });
        setShowActions(false);
      }}
      onMouseMove={handleMouseMove}
      onFocus={() => {
        setIsHovered(true);
        setShowActions(true);
      }}
      onBlur={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
        setRotate({ x: 0, y: 0 });
        setShowActions(false);
      }}
      onKeyDown={handleKeyDown}
      onMouseDown={handlePressStart}
      onMouseUp={handlePressEnd}
      onMouseLeave={handlePressEnd}
      onTouchStart={handlePressStart}
      onTouchEnd={handlePressEnd}
      tabIndex={0}
      style={{
        aspectRatio: isLarge ? "3/4" : "4/5",
        "--hover-x": `${mousePos.x}px`,
        "--hover-y": `${mousePos.y}px`,
        "--rotate-x": `${rotate.x}deg`,
        "--rotate-y": `${rotate.y}deg`,
        "--anim-delay": `${index * 80}ms`,
      }}
    >
      {/* Interactive Action Bar */}
      <div
        className={`absolute top-2 sm:top-4 right-2 sm:right-4 z-40 flex flex-col gap-1.5 sm:gap-2 transition-all duration-300 ${
          showActions
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-4 pointer-events-none"
        }`}
      >
        <button
          onClick={handleQuickView}
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm 
            border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200
            flex items-center justify-center shadow-md sm:shadow-lg
            hover:bg-white hover:scale-110 active:scale-95 transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label={`Quick view ${category.title}`}
          title="Quick View (Q)"
        >
          <svg
            className="w-3 h-3 sm:w-4 sm:h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>

        <button
          onClick={handleWishlist}
          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full backdrop-blur-sm border flex items-center justify-center 
            shadow-md sm:shadow-lg transition-all duration-300 hover:scale-110 active:scale-95
            focus:outline-none focus:ring-2 focus:ring-pink-400
            ${
              isWishlisted
                ? "bg-pink-500 border-pink-500 text-white animate-heartbeat"
                : "bg-white/90 dark:bg-gray-800/90 border-gray-200 dark:border-gray-700 text-gray-400 hover:text-pink-500"
            }`}
          aria-label={
            isWishlisted
              ? `Remove ${category.title} from wishlist`
              : `Add ${category.title} to wishlist`
          }
          title="Wishlist (W)"
          aria-pressed={isWishlisted}
        >
          <svg
            className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-200 ${isWishlisted ? "scale-110" : ""}`}
            viewBox="0 0 24 24"
            fill={isWishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Trending & New Badges */}
      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-30 flex flex-wrap gap-1 sm:gap-2">
        {category.trending && (
          <span
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full 
            bg-gradient-to-r from-amber-400 to-orange-500 text-white 
            text-[8px] sm:text-[10px] font-bold tracking-wide uppercase shadow-md"
          >
            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white animate-pulse" />
            Trending
          </span>
        )}
        {category.newArrival && (
          <span
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full 
            bg-gradient-to-r from-emerald-400 to-teal-500 text-white 
            text-[8px] sm:text-[10px] font-bold tracking-wide uppercase shadow-md"
          >
            New
          </span>
        )}
      </div>

      {/* Tag Pills */}
      <div className="absolute bottom-16 sm:bottom-20 left-2 sm:left-4 z-30 flex flex-wrap gap-1 sm:gap-1.5">
        {category.tags?.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full bg-black/30 backdrop-blur-sm 
            text-white/90 text-[7px] sm:text-[9px] font-medium uppercase tracking-wider border border-white/20"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Blur-up Placeholder */}
      {loadState !== "loaded" && (
        <img
          src={category.imageBlur}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover blur-xl sm:blur-2xl scale-110 transition-opacity duration-300"
          loading="lazy"
        />
      )}

      {/* Skeleton Loader */}
      {loadState === "idle" && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 
          dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 bg-[length:200%_100%] 
          animate-shimmer z-10"
        />
      )}

      {/* Image Container with 3D Parallax */}
      <div
        className="relative h-full w-full overflow-hidden"
        style={{ perspective: "2000px" }}
      >
        <img
          src={loadState === "error" ? getFallbackImage() : getHoverImage()}
          alt={category.title}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] 
            ${loadState === "loaded" ? "opacity-100" : "opacity-0"} 
            ${loadState === "error" ? "blur-sm grayscale-50" : ""}`}
          style={{
            transform: isHovered
              ? `scale(1.15) translate(var(--hover-x), var(--hover-y)) rotateX(var(--rotate-x)) rotateY(var(--rotate-y))`
              : "scale(1.08)",
          }}
          onLoad={handleImageLoad}
          onError={handleImageError}
          loading="lazy"
          width={isLarge ? 800 : 600}
          height={isLarge ? 1066 : 750}
          decoding="async"
          fetchPriority={index === 0 ? "high" : "auto"}
        />

        {/* Dynamic gradient overlay */}
        <div
          className={`absolute inset-0 transition-opacity duration-400 ${isHovered ? "opacity-100" : "opacity-80"}`}
          style={{
            background: isHovered
              ? `linear-gradient(180deg, transparent 20%, ${isDark ? "rgba(10,10,10,0.95)" : "rgba(0,0,0,0.85)"} 100%)`
              : `linear-gradient(180deg, transparent 30%, ${isDark ? "rgba(10,10,10,0.8)" : "rgba(0,0,0,0.6)"} 100%)`,
          }}
        />

        {/* Accent Glow */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
          style={{
            background: `radial-gradient(600px circle at ${mousePos.x + 50}% ${mousePos.y + 50}%, rgba(255,255,255,0.15), transparent 70%)`,
          }}
        />

        {/* Shine Effect */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shine pointer-events-none z-10" />
        )}
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-5 lg:p-6 transition-transform duration-400 group-hover:-translate-y-0.5 sm:group-hover:-translate-y-1 z-20">
        <span
          className="inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 bg-white/15 backdrop-blur-md rounded-full 
          border border-white/20 text-[8px] sm:text-[10px] font-bold tracking-widest uppercase text-white/95 mb-1 sm:mb-2 
          transition-transform duration-300 group-hover:translate-x-0.5 sm:group-hover:translate-x-1"
        >
          {category.subtitle}
        </span>

        <h3 className="font-serif italic text-white text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-tight mb-1 sm:mb-2 drop-shadow-lg">
          <span
            className={`bg-clip-text text-transparent ${
              isDark
                ? "bg-gradient-to-r from-white via-gray-200 to-white"
                : "bg-gradient-to-r from-white via-gray-100 to-white"
            }`}
          >
            {category.title}
          </span>
        </h3>

        <div
          className={`overflow-hidden transition-all duration-400 ${isHovered ? "max-h-12 sm:max-h-20 opacity-100 mb-1 sm:mb-2" : "max-h-0 opacity-0"}`}
        >
          <p className="text-white/85 text-[10px] sm:text-xs font-sans leading-relaxed line-clamp-2">
            {category.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-white/80 text-[10px] sm:text-xs font-sans flex items-center gap-1 sm:gap-2">
            <span
              className={`inline-block w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r ${category.accentColor} animate-pulse-dot shadow-lg`}
              style={{
                boxShadow: `0 0 8px sm:0 0 12px ${isHovered ? "rgba(255,255,255,0.8)" : "transparent"}`,
              }}
            />
            {category.count} items
          </span>

          <span
            className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center 
            opacity-85 border border-white/25 transition-all duration-400 
            group-hover:opacity-100 group-hover:scale-105 sm:group-hover:scale-110 group-hover:rotate-0 -rotate-45"
          >
            <svg
              className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>

      {/* Animated Border Glow */}
      <div
        className={`absolute inset-0 rounded-2xl sm:rounded-3xl p-0.5 pointer-events-none z-30 opacity-0 
        group-hover:opacity-100 transition-opacity duration-300 ${isHovered ? "animate-rotate-gradient" : ""}`}
        style={{
          background: `linear-gradient(135deg, rgba(255,255,255,0.9), rgba(255,255,255,0.3), rgba(255,255,255,0.9))`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Image Credit */}
      <span
        className="absolute bottom-1 sm:bottom-2 right-2 sm:right-3 text-[6px] sm:text-[8px] md:text-[9px] lg:text-[10px] text-white/60 font-sans z-40 
        opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-1 transition-all duration-300"
      >
        <a
          href={
            category.photographerUrl + "?utm_source=app&utm_medium=referral"
          }
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline hover:text-white/90 transition-colors"
          onClick={(e) => e.stopPropagation()}
          tabIndex={-1}
        >
          📷 {category.photographer}
        </a>
      </span>

      {/* Keyboard Shortcut Hints - Hidden on mobile */}
      <div
        className="hidden sm:block absolute top-4 left-1/2 -translate-x-1/2 z-50 opacity-0 group-hover:opacity-100 
        transition-opacity duration-300 pointer-events-none"
      >
        <div
          className="flex items-center gap-2 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-black/60 backdrop-blur-md 
          text-white/90 text-[8px] sm:text-[10px] font-mono border border-white/20"
        >
          <kbd className="px-1 py-0.5 rounded bg-white/20">Q</kbd>
          <span className="hidden sm:inline">Quick View</span>
          <span className="mx-0.5 sm:mx-1">•</span>
          <kbd className="px-1 py-0.5 rounded bg-white/20">W</kbd>
          <span className="hidden sm:inline">Wishlist</span>
        </div>
      </div>
    </a>
  );
});

// ===== QUICK VIEW MODAL =====
function QuickViewModal({ category, isOpen, onClose, onAddToCart }) {
  const isDark = useThemeSafe();
  const modalRef = useRef(null);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        handleClose();
      }
    };

    const handleFocus = (e) => {
      if (!modalRef.current?.contains(e.target)) {
        e.preventDefault();
        const focusable = modalRef.current?.querySelector(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        focusable?.focus();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("focusin", handleFocus);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("focusin", handleFocus);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose?.();
    }, 300);
  }, [onClose]);

  if (!isOpen && !isClosing) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 transition-all duration-300 ${
        isOpen && !isClosing
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div
        ref={modalRef}
        className={`relative w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-4xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-300 ${
          isDark ? "bg-gray-900" : "bg-white"
        } ${isOpen && !isClosing ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
      >
        <button
          onClick={handleClose}
          className="absolute top-2 sm:top-4 right-2 sm:right-4 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 dark:bg-gray-800/90 
            backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200
            flex items-center justify-center shadow-md sm:shadow-lg hover:scale-110 active:scale-95 transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-400"
          aria-label="Close quick view"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col md:flex-row">
          <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto md:h-96 overflow-hidden">
            <img
              src={category?.imageHover || category?.image}
              alt={category?.title}
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          <div className="w-full md:w-1/2 p-4 sm:p-5 md:p-6 lg:p-8 flex flex-col">
            <span
              className={`inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium mb-2 sm:mb-3 w-fit ${
                isDark
                  ? "bg-gray-800 text-gray-200"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {category?.subtitle}
            </span>

            <h3
              id="quick-view-title"
              className={`font-serif italic text-xl sm:text-2xl md:text-3xl mb-2 sm:mb-3 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {category?.title}
            </h3>

            <p
              className={`text-sm sm:text-base mb-4 sm:mb-5 leading-relaxed ${isDark ? "text-gray-300" : "text-gray-600"}`}
            >
              {category?.description}
            </p>

            <div
              className={`flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5 pb-4 sm:pb-5 border-b ${isDark ? "border-gray-700" : "border-gray-200"}`}
            >
              <div className="text-center">
                <div
                  className={`text-xl sm:text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  {category?.count}
                </div>
                <div
                  className={`text-xs sm:text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
                >
                  Items
                </div>
              </div>
              <div className="text-center">
                <div
                  className={`text-xl sm:text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  4.9★
                </div>
                <div
                  className={`text-xs sm:text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
                >
                  Rating
                </div>
              </div>
              <div className="text-center">
                <div
                  className={`text-xl sm:text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                >
                  +200
                </div>
                <div
                  className={`text-xs sm:text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}
                >
                  Reviews
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 sm:gap-2 mb-4 sm:mb-5">
              {category?.tags?.map((tag) => (
                <span
                  key={tag}
                  className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                    isDark
                      ? "bg-gray-800 text-gray-200"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                onClick={() => {
                  onAddToCart?.(category);
                  handleClose();
                }}
                className={`flex-1 py-2 sm:py-3 px-4 sm:px-6 rounded-xl bg-gradient-to-r ${category?.accentColor} 
                  text-white text-sm sm:text-base font-medium shadow-md sm:shadow-lg hover:shadow-xl transition-all duration-200 
                  hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 
                  focus:ring-blue-400 ${isDark ? "dark:focus:ring-offset-gray-900" : ""}`}
              >
                Add to Cart
              </button>
              <button
                onClick={handleClose}
                className={`py-2 sm:py-3 px-4 sm:px-6 rounded-xl border text-sm sm:text-base font-medium transition-all duration-200 
                  focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    isDark
                      ? "border-gray-600 text-gray-200 hover:bg-gray-800 focus:ring-gray-400 dark:focus:ring-offset-gray-900"
                      : "border-gray-300 text-gray-700 hover:bg-gray-100 focus:ring-gray-400"
                  }`}
              >
                Browse
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== MAIN SECTION =====
export default function CategoriesSection() {
  const isDark = useThemeSafe();

  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeTrend, setActiveTrend] = useState(null);
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist") || "[]");
    } catch {
      return [];
    }
  });
  const [quickViewCategory, setQuickViewCategory] = useState(null);
  const [isPending, startTransition] = useTransition();

  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [touchStart, setTouchStart] = useState(null);

  const particles = useMemo(() => generateParticles(60), []);
  const trends = useMemo(() => generateTrends(), []);

  const filteredCategories = useMemo(() => {
    if (selectedFilter === "featured")
      return CATEGORIES_DATA.filter((c) => c.trending);
    if (selectedFilter === "new")
      return CATEGORIES_DATA.filter((c) => c.newArrival);
    if (activeTrend)
      return CATEGORIES_DATA.filter((c) => c.tags?.includes(activeTrend));
    return CATEGORIES_DATA;
  }, [selectedFilter, activeTrend]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = useCallback((categoryId) => {
    startTransition(() => {
      setWishlist((prev) =>
        prev.includes(categoryId)
          ? prev.filter((id) => id !== categoryId)
          : [...prev, categoryId],
      );
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startTransition(() => setIsVisible(true));
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = debounce(() => {
      if (!scrollContainerRef.current) return;
      const container = scrollContainerRef.current;
      const maxScroll = container.scrollWidth - container.clientWidth;
      const progress =
        maxScroll > 0 ? (container.scrollLeft / maxScroll) * 100 : 0;
      setScrollProgress(clamp(progress, 0, 100));
    }, 50);

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll, { passive: true });
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!sectionRef.current) return;
    let frame;
    const update = () => {
      const rect = sectionRef.current.getBoundingClientRect();
      const x = clamp(((e.clientX - rect.left) / rect.width) * 100, 10, 90);
      const y = clamp(((e.clientY - rect.top) / rect.height) * 100, 10, 90);
      setMousePosition({ x, y });
      frame = null;
    };
    if (!frame) frame = requestAnimationFrame(update);
  }, []);

  const handleTouchStart = useCallback((e) => {
    setTouchStart(e.touches[0].clientX);
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (!touchStart || !scrollContainerRef.current) return;
      const touchEnd = e.changedTouches[0].clientX;
      const diff = touchStart - touchEnd;

      if (Math.abs(diff) > 30) {
        const container = scrollContainerRef.current;
        container.scrollBy({
          left:
            diff > 0
              ? container.clientWidth * 0.6
              : -container.clientWidth * 0.6,
          behavior: "smooth",
        });
      }
      setTouchStart(null);
    },
    [touchStart],
  );

  const scroll = useCallback((direction) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const amount = container.clientWidth * 0.7;
    container.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }, []);

  const scrollToIndex = useCallback((index) => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const items = container.querySelectorAll("[data-category]");
    if (items[index]) {
      items[index].scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
    }
  }, []);

  const trackHoverTime = useCallback((categoryId, duration) => {
    // In production: send to analytics
    console.log(`[Analytics] ${categoryId} hovered for ${duration}ms`);
  }, []);

  const structuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Shop by Category",
      description:
        "Explore curated fashion collections from new arrivals to sustainable luxury",
      itemListElement: CATEGORIES_DATA.map((cat, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "ProductCollection",
          name: cat.title,
          description: cat.description,
          url:
            typeof window !== "undefined"
              ? new URL(cat.href, window.location.origin).href
              : cat.href,
          image: cat.image,
          numberOfItems: cat.count,
        },
      })),
    }),
    [],
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!sectionRef.current?.contains(document.activeElement)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        scroll("left");
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        scroll("right");
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [scroll]);

  return (
    <>
      <style>{`
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes shine { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        @keyframes pulse-dot { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.6; transform:scale(1.3); } }
        @keyframes rotate-gradient { 0% { filter: hue-rotate(0deg); } 100% { filter: hue-rotate(360deg); } }
        @keyframes float-particle { 
          0%,100% { transform: translate(0,0) rotate(0deg); }
          25% { transform: translate(30px,-20px) rotate(90deg); }
          50% { transform: translate(60px,0) rotate(180deg); }
          75% { transform: translate(30px,20px) rotate(270deg); }
        }
        @keyframes fade-in-up { 
          0% { opacity: 0; transform: translateY(20px); } 
          100% { opacity: 1; transform: translateY(0); } 
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1); }
          50% { transform: scale(1); }
          75% { transform: scale(1.15); }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes slide-in-right {
          0% { opacity: 0; transform: translateX(30px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-in-left {
          0% { opacity: 0; transform: translateX(-30px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes scale-in {
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes rotate-in {
          0% { opacity: 0; transform: rotate(-10deg) scale(0.9); }
          100% { opacity: 1; transform: rotate(0) scale(1); }
        }
        .animate-shimmer { animation: shimmer 1.5s ease-in-out infinite; }
        .animate-shine { animation: shine 0.7s ease-out forwards; }
        .animate-pulse-dot { animation: pulse-dot 2s ease-in-out infinite; }
        .animate-rotate-gradient { animation: rotate-gradient 3s linear infinite; }
        .animate-float-particle { animation: float-particle var(--duration) linear infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.6s cubic-bezier(0.4,0,0.2,1) forwards; }
        .animate-heartbeat { animation: heartbeat 0.6s ease-in-out; }
        .animate-gradient-shift { animation: gradient-shift 4s ease infinite; background-size: 200% 200%; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-slide-in-right { animation: slide-in-right 0.5s ease-out forwards; }
        .animate-slide-in-left { animation: slide-in-left 0.5s ease-out forwards; }
        .animate-scale-in { animation: scale-in 0.4s ease-out forwards; }
        .animate-rotate-in { animation: rotate-in 0.5s ease-out forwards; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @media (prefers-reduced-motion: reduce) {
          *,*::before,*::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      <section
        ref={sectionRef}
        id="categories-section"
        className={`relative overflow-hidden py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32 px-3 sm:px-4 md:px-6 lg:px-8 
          ${isDark ? "bg-gray-950 text-white" : "bg-white text-gray-900"}
          transition-colors duration-300
        `}
        onMouseMove={handleMouseMove}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          "--mouse-x": `${mousePosition.x}%`,
          "--mouse-y": `${mousePosition.y}%`,
        }}
        aria-labelledby="categories-heading"
        data-theme={isDark ? "dark" : "light"}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* Theme-aware background */}
        <div
          className={`absolute inset-0 pointer-events-none transition-colors duration-300 ${
            isDark
              ? "bg-gradient-to-b from-blue-900/10 via-transparent to-transparent"
              : "bg-gradient-to-b from-blue-500/5 via-transparent to-transparent"
          }`}
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 pointer-events-none transition-all duration-200 ease-out"
          style={{
            background: `radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), 
              ${isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)"} 0%, transparent 75%)`,
          }}
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 pointer-events-none z-10"
          aria-hidden="true"
        >
          {particles.map((p) => (
            <span
              key={p.id}
              className={`absolute rounded-full animate-float-particle ${isDark ? "bg-white" : "bg-gray-900"}`}
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                top: `${p.top}%`,
                left: `${p.left}%`,
                opacity: p.opacity,
                "--duration": `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-20 max-w-7xl mx-auto">
          {/* Header */}
          <header
            className={`mb-10 sm:mb-12 md:mb-16 lg:mb-20 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8">
              <div className="max-w-2xl">
                <nav aria-label="Category navigation" className="mb-3 sm:mb-4">
                  <span
                    className={`inline-flex items-center gap-2 sm:gap-3 text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase font-sans ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    <span
                      className={`w-8 sm:w-10 md:w-12 h-0.5 bg-gradient-to-r from-current to-transparent animate-pulse ${
                        isDark ? "bg-gray-400" : "bg-gray-500"
                      }`}
                    />
                    Curated Collections
                  </span>
                </nav>

                <h2
                  id="categories-heading"
                  className={`font-serif italic text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal leading-tight mb-2 sm:mb-3 ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  Discover Your
                  <span className="block mt-1">
                    <span
                      className={`bg-clip-text text-transparent ${
                        isDark
                          ? "bg-gradient-to-r from-white via-gray-200 to-white"
                          : "bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900"
                      } animate-gradient-shift`}
                    >
                      Style Universe
                    </span>
                  </span>
                </h2>

                <p
                  className={`text-sm sm:text-base md:text-lg font-sans leading-relaxed max-w-xl ${
                    isDark ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Explore our meticulously curated collections — each piece
                  tells a story, each category defines a mood. Find what
                  resonates with your unique style.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <div
                  className="flex flex-wrap gap-1.5 sm:gap-2"
                  role="tablist"
                  aria-label="Filter categories"
                >
                  {[
                    { id: "all", label: "All" },
                    { id: "featured", label: "🔥 Trending" },
                    { id: "new", label: "✨ New" },
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() =>
                        startTransition(() => setSelectedFilter(filter.id))
                      }
                      role="tab"
                      aria-selected={selectedFilter === filter.id}
                      className={`px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs sm:text-sm font-medium font-sans transition-all duration-200 
                        focus:outline-none focus:ring-2 focus:ring-blue-400
                        ${
                          selectedFilter === filter.id
                            ? isDark
                              ? "bg-white text-gray-900 shadow-md scale-105"
                              : "bg-gray-900 text-white shadow-md scale-105"
                            : isDark
                              ? "bg-gray-800 text-gray-200 hover:bg-gray-700"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>

                <div
                  className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pb-1 scrollbar-hide max-w-[280px] sm:max-w-md lg:max-w-lg"
                  role="listbox"
                >
                  {trends.map((trend) => (
                    <button
                      key={trend.id}
                      onClick={() =>
                        setActiveTrend(
                          activeTrend === trend.id ? null : trend.id,
                        )
                      }
                      role="option"
                      aria-selected={activeTrend === trend.id}
                      className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-medium whitespace-nowrap transition-all duration-200 flex items-center gap-0.5 sm:gap-1
                        focus:outline-none focus:ring-2 focus:ring-blue-400
                        ${
                          activeTrend === trend.id
                            ? `bg-gradient-to-r ${trend.color} text-white shadow-md scale-105`
                            : isDark
                              ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                      <span className="text-xs sm:text-sm">{trend.icon}</span>
                      <span className="hidden xs:inline">{trend.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 md:mt-10 flex items-center gap-2 sm:gap-3">
              <div
                className={`flex-1 h-1 sm:h-1.5 rounded-full overflow-hidden ${
                  isDark ? "bg-gray-800" : "bg-gray-200"
                }`}
                role="progressbar"
                aria-valuenow={Math.round(scrollProgress)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 transition-all duration-150 ease-out animate-shimmer"
                  style={{
                    width: `${scrollProgress}%`,
                    backgroundSize: "200% 100%",
                  }}
                />
              </div>
              <span
                className={`text-[10px] sm:text-xs font-medium font-sans min-w-[40px] sm:min-w-[50px] text-right ${
                  isDark ? "text-gray-400" : "text-gray-500"
                }`}
                aria-live="polite"
              >
                {Math.round(scrollProgress)}%
              </span>
            </div>
          </header>

          {/* Categories Carousel */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-3 sm:gap-4 md:gap-5 pb-4 sm:pb-5 md:pb-6 -mx-3 sm:-mx-4 px-3 sm:px-4 scrollbar-hide"
            role="list"
            aria-label="Product categories"
            tabIndex={0}
          >
            {isPending
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="snap-start shrink-0 w-56 sm:w-64 md:w-72 lg:w-80 xl:w-96 animate-pulse"
                  >
                    <div
                      className={`aspect-[4/5] rounded-2xl sm:rounded-3xl ${isDark ? "bg-gray-800" : "bg-gray-200"}`}
                    />
                  </div>
                ))
              : filteredCategories.map((category, index) => (
                  <article
                    key={category.id}
                    className="snap-start shrink-0 w-56 sm:w-64 md:w-72 lg:w-80 xl:w-96 animate-fade-in-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                    role="listitem"
                  >
                    <CategoryCard
                      category={category}
                      index={index}
                      isLarge={category.id === "new-arrivals"}
                      onQuickView={setQuickViewCategory}
                      onWishlistToggle={toggleWishlist}
                      isWishlisted={wishlist.includes(category.id)}
                      onHoverTime={trackHoverTime}
                    />
                  </article>
                ))}
          </div>

          {/* Navigation Controls */}
          <div className="mt-4 sm:mt-6 md:mt-8 flex items-center justify-between">
            <div
              className="flex items-center gap-1 sm:gap-1.5 md:gap-2"
              role="tablist"
              aria-label="Browse categories"
            >
              {filteredCategories.slice(0, 6).map((cat, i) => {
                const isActive =
                  Math.abs(i - Math.round((scrollProgress / 100) * 5)) < 0.6;
                return (
                  <button
                    key={cat.id}
                    onClick={() => scrollToIndex(i)}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`category-${cat.id}`}
                    className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                      isActive
                        ? `w-4 sm:w-5 md:w-6 lg:w-8 bg-gradient-to-r ${cat.accentColor} shadow-lg`
                        : isDark
                          ? "w-1.5 sm:w-2 bg-gray-700 hover:bg-gray-600"
                          : "w-1.5 sm:w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {["left", "right"].map((dir) => (
                <button
                  key={dir}
                  onClick={() => scroll(dir)}
                  className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center transition-all duration-200 
                    hover:scale-105 sm:hover:scale-110 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 active:scale-95
                    ${
                      isDark
                        ? "border-gray-700 bg-gray-900 text-gray-200 hover:border-gray-600"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                    }`}
                  aria-label={`Scroll ${dir}`}
                >
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    {dir === "left" ? (
                      <path d="M15 18l-6-6 6-6" />
                    ) : (
                      <path d="M9 18l6-6-6-6" />
                    )}
                  </svg>
                </button>
              ))}
            </div>
          </div>

          {/* Trust Badges */}
          <div
            className={`mt-10 sm:mt-12 md:mt-14 lg:mt-16 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 p-3 sm:p-4 md:p-5 lg:p-6 rounded-xl sm:rounded-2xl border ${
              isDark
                ? "bg-gray-900/50 border-gray-800"
                : "bg-gray-50 border-gray-200"
            }`}
            role="list"
            aria-label="Shopping benefits"
          >
            {[
              {
                icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
                text: "Free Shipping $50+",
                desc: "On all orders",
              },
              {
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                text: "Secure Checkout",
                desc: "256-bit SSL",
              },
              {
                icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
                text: "30-Day Returns",
                desc: "Hassle-free",
              },
              {
                icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
                text: "24/7 Support",
                desc: "Live chat",
              },
            ].map((badge, i) => (
              <div
                key={i}
                className="flex items-start gap-2 sm:gap-3"
                role="listitem"
              >
                <div
                  className={`w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isDark ? "bg-blue-500/10" : "bg-blue-500/5"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 ${isDark ? "text-blue-400" : "text-blue-600"}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d={badge.icon} />
                  </svg>
                </div>
                <div>
                  <span
                    className={`text-xs sm:text-sm font-semibold font-sans ${isDark ? "text-white" : "text-gray-900"}`}
                  >
                    {badge.text}
                  </span>
                  <span
                    className={`block text-[10px] sm:text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}
                  >
                    {badge.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Scroll Progress */}
        <div
          className="fixed top-0 left-0 right-0 h-0.5 bg-transparent z-50 pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 transition-all duration-100 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        category={quickViewCategory}
        isOpen={!!quickViewCategory}
        onClose={() => setQuickViewCategory(null)}
        onAddToCart={(cat) => console.log("Added to cart:", cat)}
      />

      {/* Wishlist Toast Notification */}
      {wishlist.length > 0 && (
        <div
          className="fixed bottom-3 sm:bottom-4 md:bottom-5 lg:bottom-6 right-3 sm:right-4 md:right-5 lg:right-6 z-50 animate-fade-in-up"
          role="status"
          aria-live="polite"
        >
          <div
            className={`flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl shadow-lg border ${
              isDark
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-pink-500"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span
              className={`text-xs sm:text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}
            >
              {wishlist.length} item{wishlist.length > 1 ? "s" : ""}
            </span>
            <button
              onClick={() => (window.location.href = "/wishlist")}
              className="text-[10px] sm:text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              View
            </button>
          </div>
        </div>
      )}
    </>
  );
}
