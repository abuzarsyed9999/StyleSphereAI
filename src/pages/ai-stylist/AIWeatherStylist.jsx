// // src/pages/ai-stylist/AIWeatherStylist.jsx
// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "../../context/ThemeContext";
// import { useAuth } from "../../context/AuthContext";
// import {
//   // Core Icons
//   Sun,
//   Cloud,
//   CloudRain,
//   CloudSnow,
//   CloudLightning,
//   CloudDrizzle,
//   Wind,
//   Thermometer,
//   Droplets,
//   Eye,
//   Compass,
//   Sunrise,
//   Sunset,
//   Umbrella,
//   UmbrellaOff,
//   Snowflake,
//   Flame,
//   Fan,
//   Waves,
//   CloudFog,
//   CloudSun,
//   CloudMoon,
//   Moon,
//   Star,
//   Sparkles,
//   Heart,
//   Share2,
//   Save,
//   ShoppingBag,
//   RefreshCw,
//   CheckCircle,
//   AlertCircle,
//   Info,
//   ArrowRight,
//   ArrowLeft,
//   Calendar,
//   MapPin,
//   Clock,
//   Bell,
//   BellOff,
//   Settings,
//   Sliders,
//   ChevronDown,
//   ChevronUp,
//   Search,
//   Filter,
//   X,
//   Plus,
//   Minus,
//   Loader,
//   Award,
//   Zap,
//   Gift,
//   Coffee,
//   Briefcase,
//   HeartHandshake,
//   PartyPopper,
//   Flower2,
//   Leaf,
//   Shirt,
//   Footprints,
//   Watch,
//   Gem,
// } from "lucide-react";

// // Components
// import Navbar from "../../components/common/Navbar";
// import Footer from "../../components/common/Footer";
// import Button from "../../components/common/Button";
// import Modal from "../../components/common/Modal";

// // Animation variants
// const animations = {
//   fadeIn: {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       y: -20,
//       transition: { duration: 0.3 },
//     },
//   },
//   scaleIn: {
//     hidden: { opacity: 0, scale: 0.95 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       scale: 0.95,
//       transition: { duration: 0.2 },
//     },
//   },
//   slideIn: {
//     hidden: { opacity: 0, x: -20 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
//     },
//     exit: {
//       opacity: 0,
//       x: 20,
//       transition: { duration: 0.2 },
//     },
//   },
// };

// // Indian cities with weather data (simulated)
// const INDIAN_CITIES = [
//   {
//     id: "mumbai",
//     name: "Mumbai",
//     state: "Maharashtra",
//     lat: 19.076,
//     lon: 72.8777,
//   },
//   { id: "delhi", name: "Delhi", state: "Delhi", lat: 28.6139, lon: 77.209 },
//   {
//     id: "bangalore",
//     name: "Bangalore",
//     state: "Karnataka",
//     lat: 12.9716,
//     lon: 77.5946,
//   },
//   {
//     id: "chennai",
//     name: "Chennai",
//     state: "Tamil Nadu",
//     lat: 13.0827,
//     lon: 80.2707,
//   },
//   {
//     id: "kolkata",
//     name: "Kolkata",
//     state: "West Bengal",
//     lat: 22.5726,
//     lon: 88.3639,
//   },
//   {
//     id: "hyderabad",
//     name: "Hyderabad",
//     state: "Telangana",
//     lat: 17.385,
//     lon: 78.4867,
//   },
//   {
//     id: "pune",
//     name: "Pune",
//     state: "Maharashtra",
//     lat: 18.5204,
//     lon: 73.8567,
//   },
//   {
//     id: "ahmedabad",
//     name: "Ahmedabad",
//     state: "Gujarat",
//     lat: 23.0225,
//     lon: 72.5714,
//   },
//   {
//     id: "jaipur",
//     name: "Jaipur",
//     state: "Rajasthan",
//     lat: 26.9124,
//     lon: 75.7873,
//   },
//   {
//     id: "lucknow",
//     name: "Lucknow",
//     state: "Uttar Pradesh",
//     lat: 26.8467,
//     lon: 80.9462,
//   },
//   {
//     id: "chandigarh",
//     name: "Chandigarh",
//     state: "Punjab",
//     lat: 30.7333,
//     lon: 76.7794,
//   },
//   {
//     id: "bhopal",
//     name: "Bhopal",
//     state: "Madhya Pradesh",
//     lat: 23.2599,
//     lon: 77.4126,
//   },
//   { id: "patna", name: "Patna", state: "Bihar", lat: 25.5941, lon: 85.1376 },
//   {
//     id: "guwahati",
//     name: "Guwahati",
//     state: "Assam",
//     lat: 26.1445,
//     lon: 91.7362,
//   },
//   {
//     id: "bhubaneswar",
//     name: "Bhubaneswar",
//     state: "Odisha",
//     lat: 20.2961,
//     lon: 85.8245,
//   },
//   {
//     id: "indore",
//     name: "Indore",
//     state: "Madhya Pradesh",
//     lat: 22.7196,
//     lon: 75.8577,
//   },
//   {
//     id: "nagpur",
//     name: "Nagpur",
//     state: "Maharashtra",
//     lat: 21.1458,
//     lon: 79.0882,
//   },
//   { id: "surat", name: "Surat", state: "Gujarat", lat: 21.1702, lon: 72.8311 },
//   {
//     id: "visakhapatnam",
//     name: "Visakhapatnam",
//     state: "Andhra Pradesh",
//     lat: 17.6868,
//     lon: 83.2185,
//   },
//   { id: "kochi", name: "Kochi", state: "Kerala", lat: 9.9312, lon: 76.2673 },
// ];

// // Weather conditions with Indian context
// const WEATHER_CONDITIONS = [
//   {
//     id: "sunny",
//     name: "Sunny",
//     icon: Sun,
//     color: "#fbbf24",
//     bgColor: "rgba(251, 191, 36, 0.1)",
//     tempRange: "30-38°C",
//     advice: "Light cotton fabrics, sunglasses, hat",
//     uvIndex: "High",
//     humidity: "40-50%",
//     wind: "5-10 km/h",
//   },
//   {
//     id: "partly-cloudy",
//     name: "Partly Cloudy",
//     icon: CloudSun,
//     color: "#94a3b8",
//     bgColor: "rgba(148, 163, 184, 0.1)",
//     tempRange: "28-35°C",
//     advice: "Comfortable cotton, light jacket optional",
//     uvIndex: "Moderate",
//     humidity: "50-60%",
//     wind: "8-15 km/h",
//   },
//   {
//     id: "cloudy",
//     name: "Cloudy",
//     icon: Cloud,
//     color: "#64748b",
//     bgColor: "rgba(100, 116, 139, 0.1)",
//     tempRange: "25-32°C",
//     advice: "Light layers, comfortable fabrics",
//     uvIndex: "Low",
//     humidity: "60-70%",
//     wind: "10-20 km/h",
//   },
//   {
//     id: "rainy",
//     name: "Rainy",
//     icon: CloudRain,
//     color: "#3b82f6",
//     bgColor: "rgba(59, 130, 246, 0.1)",
//     tempRange: "22-28°C",
//     advice: "Waterproof jacket, umbrella, water-resistant shoes",
//     uvIndex: "Low",
//     humidity: "80-90%",
//     wind: "15-25 km/h",
//   },
//   {
//     id: "heavy-rain",
//     name: "Heavy Rain",
//     icon: CloudLightning,
//     color: "#2563eb",
//     bgColor: "rgba(37, 99, 235, 0.1)",
//     tempRange: "20-25°C",
//     advice: "Raincoat, gumboots, avoid heavy fabrics",
//     uvIndex: "Very Low",
//     humidity: "90-100%",
//     wind: "20-35 km/h",
//   },
//   {
//     id: "thunderstorm",
//     name: "Thunderstorm",
//     icon: CloudLightning,
//     color: "#4b5563",
//     bgColor: "rgba(75, 85, 99, 0.1)",
//     tempRange: "18-24°C",
//     advice: "Stay indoors if possible, waterproof gear",
//     uvIndex: "Very Low",
//     humidity: "85-95%",
//     wind: "30-50 km/h",
//   },
//   {
//     id: "hazy",
//     name: "Hazy",
//     icon: CloudFog,
//     color: "#9ca3af",
//     bgColor: "rgba(156, 163, 175, 0.1)",
//     tempRange: "26-33°C",
//     advice: "Light mask, sunglasses, light fabrics",
//     uvIndex: "Moderate",
//     humidity: "55-65%",
//     wind: "5-10 km/h",
//   },
//   {
//     id: "foggy",
//     name: "Foggy",
//     icon: CloudFog,
//     color: "#6b7280",
//     bgColor: "rgba(107, 114, 128, 0.1)",
//     tempRange: "15-22°C",
//     advice: "Warm layers, reflective clothing, scarf",
//     uvIndex: "Low",
//     humidity: "85-95%",
//     wind: "0-5 km/h",
//   },
//   {
//     id: "cold",
//     name: "Cold",
//     icon: Snowflake,
//     color: "#a5f3fc",
//     bgColor: "rgba(165, 243, 252, 0.1)",
//     tempRange: "8-15°C",
//     advice: "Sweaters, jackets, warm layers, gloves",
//     uvIndex: "Low",
//     humidity: "40-50%",
//     wind: "10-20 km/h",
//   },
//   {
//     id: "very-cold",
//     name: "Very Cold",
//     icon: CloudSnow,
//     color: "#7dd3fc",
//     bgColor: "rgba(125, 211, 252, 0.1)",
//     tempRange: "2-8°C",
//     advice: "Heavy winter wear, woolens, thermals",
//     uvIndex: "Very Low",
//     humidity: "30-40%",
//     wind: "15-25 km/h",
//   },
//   {
//     id: "hot",
//     name: "Hot",
//     icon: Flame,
//     color: "#f97316",
//     bgColor: "rgba(249, 115, 22, 0.1)",
//     tempRange: "35-42°C",
//     advice: "Loose cotton, linen, avoid dark colors",
//     uvIndex: "Very High",
//     humidity: "30-40%",
//     wind: "5-15 km/h",
//   },
//   {
//     id: "very-hot",
//     name: "Very Hot",
//     icon: Flame,
//     color: "#ef4444",
//     bgColor: "rgba(239, 68, 68, 0.1)",
//     tempRange: "38-45°C",
//     advice: "Light cotton, stay hydrated, avoid outdoor",
//     uvIndex: "Extreme",
//     humidity: "20-30%",
//     wind: "5-10 km/h",
//   },
//   {
//     id: "windy",
//     name: "Windy",
//     icon: Wind,
//     color: "#64748b",
//     bgColor: "rgba(100, 116, 139, 0.1)",
//     tempRange: "20-30°C",
//     advice: "Secure clothing, avoid loose items",
//     uvIndex: "Moderate",
//     humidity: "40-50%",
//     wind: "30-50 km/h",
//   },
// ];

// // Sample outfit recommendations based on weather
// const WEATHER_OUTFITS = {
//   sunny: [
//     {
//       id: 1,
//       name: "Summer Breeze",
//       items: [
//         {
//           type: "shirt",
//           name: "White Linen Shirt",
//           brand: "H&M",
//           price: 899,
//           image:
//             "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         },
//         {
//           type: "pants",
//           name: "Beige Chinos",
//           brand: "Zara",
//           price: 1299,
//           image:
//             "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//         },
//         {
//           type: "shoes",
//           name: "Espadrilles",
//           brand: "Bata",
//           price: 599,
//           image:
//             "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         },
//         {
//           type: "accessory",
//           name: "Aviator Sunglasses",
//           brand: "Fastrack",
//           price: 399,
//           image:
//             "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
//         },
//       ],
//       total: 3196,
//       breathability: 95,
//       uvProtection: 80,
//     },
//     {
//       id: 2,
//       name: "Cool Cotton",
//       items: [
//         {
//           type: "shirt",
//           name: "Cotton Kurta",
//           brand: "FabIndia",
//           price: 1299,
//           image:
//             "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         },
//         {
//           type: "pants",
//           name: "Cotton Pajama",
//           brand: "Khadi",
//           price: 899,
//           image:
//             "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//         },
//         {
//           type: "shoes",
//           name: "Kolhapuri Chappal",
//           brand: "Khadi",
//           price: 499,
//           image:
//             "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         },
//       ],
//       total: 2697,
//       breathability: 98,
//       uvProtection: 75,
//     },
//   ],
//   rainy: [
//     {
//       id: 3,
//       name: "Monsoon Ready",
//       items: [
//         {
//           type: "jacket",
//           name: "Waterproof Raincoat",
//           brand: "Wildcraft",
//           price: 1999,
//           image:
//             "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         },
//         {
//           type: "shoes",
//           name: "Rain Boots",
//           brand: "Bata",
//           price: 899,
//           image:
//             "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         },
//         {
//           type: "accessory",
//           name: "Umbrella",
//           brand: "Stylish",
//           price: 299,
//           image:
//             "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
//         },
//       ],
//       total: 3197,
//       waterproof: 95,
//       comfort: 85,
//     },
//     {
//       id: 4,
//       name: "Stylish Wet Look",
//       items: [
//         {
//           type: "jacket",
//           name: "Denim Jacket",
//           brand: "Levi's",
//           price: 2499,
//           image:
//             "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         },
//         {
//           type: "pants",
//           name: "Dark Jeans",
//           brand: "Levi's",
//           price: 1999,
//           image:
//             "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
//         },
//         {
//           type: "shoes",
//           name: "Waterproof Sneakers",
//           brand: "Nike",
//           price: 2999,
//           image:
//             "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         },
//       ],
//       total: 7497,
//       waterproof: 90,
//       style: 95,
//     },
//   ],
//   cold: [
//     {
//       id: 5,
//       name: "Winter Warmth",
//       items: [
//         {
//           type: "sweater",
//           name: "Wool Sweater",
//           brand: "H&M",
//           price: 1999,
//           image:
//             "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         },
//         {
//           type: "jacket",
//           name: "Puffer Jacket",
//           brand: "Decathlon",
//           price: 2999,
//           image:
//             "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         },
//         {
//           type: "accessory",
//           name: "Wool Scarf",
//           brand: "Handloom",
//           price: 499,
//           image:
//             "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
//         },
//         {
//           type: "shoes",
//           name: "Winter Boots",
//           brand: "Woodland",
//           price: 3999,
//           image:
//             "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
//         },
//       ],
//       total: 9496,
//       warmth: 98,
//       comfort: 92,
//     },
//   ],
//   hot: [
//     {
//       id: 6,
//       name: "Desert Cool",
//       items: [
//         {
//           type: "shirt",
//           name: "Linen Shirt",
//           brand: "H&M",
//           price: 899,
//           image:
//             "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
//         },
//         {
//           type: "pants",
//           name: "Linen Trousers",
//           brand: "Zara",
//           price: 1299,
//           image:
//             "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
//         },
//         {
//           type: "accessory",
//           name: "Sun Hat",
//           brand: "Fastrack",
//           price: 399,
//           image:
//             "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
//         },
//       ],
//       total: 2597,
//       breathability: 96,
//       uvProtection: 85,
//     },
//   ],
// };

// // Weather alerts for Indian cities
// const WEATHER_ALERTS = [
//   {
//     city: "Mumbai",
//     alert: "Heavy rainfall expected",
//     severity: "high",
//     time: "6:00 PM",
//   },
//   {
//     city: "Delhi",
//     alert: "Heat wave warning",
//     severity: "high",
//     time: "2:00 PM",
//   },
//   {
//     city: "Chennai",
//     alert: "Thunderstorm likely",
//     severity: "medium",
//     time: "4:00 PM",
//   },
//   {
//     city: "Bangalore",
//     alert: "Light drizzle",
//     severity: "low",
//     time: "5:00 PM",
//   },
// ];

// const AIWeatherStylist = () => {
//   const { isDark } = useTheme();
//   const { user } = useAuth();

//   // State
//   const [selectedCity, setSelectedCity] = useState("mumbai");
//   const [currentWeather, setCurrentWeather] = useState(null);
//   const [forecast, setForecast] = useState([]);
//   const [outfits, setOutfits] = useState([]);
//   const [selectedOutfit, setSelectedOutfit] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [notifications, setNotifications] = useState(true);
//   const [showSettings, setShowSettings] = useState(false);
//   const [temperatureUnit, setTemperatureUnit] = useState("celsius"); // celsius/fahrenheit
//   const [savedOutfits, setSavedOutfits] = useState([]);
//   const [weatherHistory, setWeatherHistory] = useState([]);
//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showAlert, setShowAlert] = useState(true);
//   const [alertDismissed, setAlertDismissed] = useState({});

//   // Simulate weather data based on city
//   useEffect(() => {
//     const fetchWeather = () => {
//       setLoading(true);

//       // Simulate API call
//       setTimeout(() => {
//         const city = INDIAN_CITIES.find((c) => c.id === selectedCity);

//         // Generate random weather for demo
//         const weatherTypes = [
//           "sunny",
//           "partly-cloudy",
//           "cloudy",
//           "rainy",
//           "hot",
//           "cold",
//         ];
//         const randomWeather =
//           weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
//         const weatherData = WEATHER_CONDITIONS.find(
//           (w) => w.id === randomWeather,
//         );

//         // Generate temperature based on weather
//         let temp;
//         switch (randomWeather) {
//           case "sunny":
//             temp = Math.floor(Math.random() * 8) + 30;
//             break;
//           case "hot":
//             temp = Math.floor(Math.random() * 7) + 38;
//             break;
//           case "cold":
//             temp = Math.floor(Math.random() * 7) + 10;
//             break;
//           case "rainy":
//             temp = Math.floor(Math.random() * 6) + 22;
//             break;
//           default:
//             temp = Math.floor(Math.random() * 10) + 25;
//         }

//         const current = {
//           ...weatherData,
//           city: city.name,
//           temperature: temp,
//           feelsLike: temp - 2,
//           humidity: Math.floor(Math.random() * 30) + 40,
//           windSpeed: Math.floor(Math.random() * 20) + 5,
//           uvIndex: Math.floor(Math.random() * 8) + 3,
//           visibility: Math.floor(Math.random() * 5) + 8,
//           pressure: Math.floor(Math.random() * 20) + 1000,
//           sunrise: "6:30 AM",
//           sunset: "6:45 PM",
//           airQuality: Math.floor(Math.random() * 100) + 50,
//         };

//         // Generate 5-day forecast
//         const forecastData = [];
//         for (let i = 1; i <= 5; i++) {
//           const dayWeather =
//             weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
//           const dayData = WEATHER_CONDITIONS.find((w) => w.id === dayWeather);
//           forecastData.push({
//             day: i === 0 ? "Today" : i === 1 ? "Tomorrow" : `Day ${i}`,
//             date: new Date(
//               Date.now() + i * 24 * 60 * 60 * 1000,
//             ).toLocaleDateString("en-IN", { weekday: "short" }),
//             ...dayData,
//             temp: {
//               min: Math.floor(Math.random() * 5) + 20,
//               max: Math.floor(Math.random() * 8) + 28,
//             },
//           });
//         }

//         setCurrentWeather(current);
//         setForecast(forecastData);

//         // Get outfit recommendations
//         const weatherOutfits =
//           WEATHER_OUTFITS[randomWeather] || WEATHER_OUTFITS.sunny;
//         setOutfits(weatherOutfits);

//         setLoading(false);
//       }, 1500);
//     };

//     fetchWeather();
//   }, [selectedCity]);

//   // Check for weather alerts
//   useEffect(() => {
//     const cityName = INDIAN_CITIES.find((c) => c.id === selectedCity)?.name;
//     const cityAlert = WEATHER_ALERTS.find((a) => a.city === cityName);

//     if (cityAlert && !alertDismissed[cityName]) {
//       setShowAlert(true);
//     }
//   }, [selectedCity, alertDismissed]);

//   // Save outfit
//   const saveOutfit = (outfit) => {
//     if (!user) {
//       setError("Please login to save outfits");
//       return;
//     }

//     if (savedOutfits.includes(outfit.id)) {
//       setSavedOutfits((prev) => prev.filter((id) => id !== outfit.id));
//       setSuccess("❌ Outfit removed from saved");
//     } else {
//       setSavedOutfits((prev) => [...prev, outfit.id]);
//       setSuccess("✅ Outfit saved to your collection!");
//     }
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Convert temperature
//   const convertTemp = (celsius) => {
//     if (temperatureUnit === "fahrenheit") {
//       return Math.round((celsius * 9) / 5 + 32);
//     }
//     return celsius;
//   };

//   // Get UV index label
//   const getUVLabel = (index) => {
//     if (index <= 2) return "Low";
//     if (index <= 5) return "Moderate";
//     if (index <= 7) return "High";
//     if (index <= 10) return "Very High";
//     return "Extreme";
//   };

//   // Get air quality label
//   const getAirQualityLabel = (aqi) => {
//     if (aqi <= 50) return "Good";
//     if (aqi <= 100) return "Moderate";
//     if (aqi <= 150) return "Unhealthy for Sensitive";
//     if (aqi <= 200) return "Unhealthy";
//     if (aqi <= 300) return "Very Unhealthy";
//     return "Hazardous";
//   };

//   // Handle notification toggle
//   const toggleNotifications = () => {
//     setNotifications(!notifications);
//     if (!notifications) {
//       setSuccess("🔔 Daily weather notifications enabled");
//     } else {
//       setSuccess("🔕 Notifications disabled");
//     }
//     setTimeout(() => setSuccess(""), 2000);
//   };

//   // Handle alert dismiss
//   const dismissAlert = (city) => {
//     setAlertDismissed((prev) => ({ ...prev, [city]: true }));
//     setShowAlert(false);
//   };

//   return (
//     <div
//       className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
//     >
//       <Navbar />

//       <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
//         {/* Header Section */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-6 sm:mb-8 lg:mb-12"
//         >
//           <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
//             <Cloud size={14} className="sm:w-4 sm:h-4" />
//             <span>WEATHER-SMART STYLIST</span>
//           </div>

//           <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
//             <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
//               Dress for the Weather
//             </span>
//           </h1>

//           <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
//             Get daily outfit recommendations based on your local weather. Never
//             be underdressed or overdressed again!
//           </p>

//           {/* City Selector and Controls */}
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6">
//             <div className="relative w-full sm:w-64">
//               <MapPin
//                 size={14}
//                 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//               />
//               <select
//                 value={selectedCity}
//                 onChange={(e) => setSelectedCity(e.target.value)}
//                 className={`w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-lg border appearance-none ${
//                   isDark
//                     ? "bg-gray-700 border-gray-600 text-white"
//                     : "bg-white border-gray-200"
//                 } focus:border-blue-500 focus:outline-none`}
//               >
//                 {INDIAN_CITIES.map((city) => (
//                   <option key={city.id} value={city.id}>
//                     {city.name}, {city.state}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex items-center gap-2">
//               <button
//                 onClick={toggleNotifications}
//                 className={`p-2 rounded-lg transition-all ${
//                   notifications
//                     ? "bg-blue-500 text-white"
//                     : isDark
//                       ? "bg-gray-700 hover:bg-gray-600"
//                       : "bg-gray-100 hover:bg-gray-200"
//                 }`}
//                 title={notifications ? "Notifications On" : "Notifications Off"}
//               >
//                 {notifications ? <Bell size={16} /> : <BellOff size={16} />}
//               </button>

//               <button
//                 onClick={() => setShowSettings(true)}
//                 className={`p-2 rounded-lg transition-all ${
//                   isDark
//                     ? "bg-gray-700 hover:bg-gray-600"
//                     : "bg-gray-100 hover:bg-gray-200"
//                 }`}
//               >
//                 <Settings size={16} />
//               </button>

//               <button
//                 onClick={() => window.location.reload()}
//                 className={`p-2 rounded-lg transition-all ${
//                   isDark
//                     ? "bg-gray-700 hover:bg-gray-600"
//                     : "bg-gray-100 hover:bg-gray-200"
//                 }`}
//               >
//                 <RefreshCw size={16} />
//               </button>
//             </div>
//           </div>
//         </motion.div>

//         {/* Toast Messages */}
//         <AnimatePresence>
//           {success && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="fixed top-20 right-4 z-50 max-w-sm"
//             >
//               <div className="bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
//                 <CheckCircle
//                   size={16}
//                   className="text-green-500 flex-shrink-0"
//                 />
//                 <span className="text-xs sm:text-sm text-green-700 dark:text-green-300">
//                   {success}
//                 </span>
//               </div>
//             </motion.div>
//           )}

//           {error && (
//             <motion.div
//               initial={{ opacity: 0, y: -20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               className="fixed top-20 right-4 z-50 max-w-sm"
//             >
//               <div className="bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
//                 <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
//                 <span className="text-xs sm:text-sm text-red-700 dark:text-red-300">
//                   {error}
//                 </span>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Weather Alert Banner */}
//         <AnimatePresence>
//           {showAlert &&
//             WEATHER_ALERTS.find(
//               (a) =>
//                 a.city ===
//                 INDIAN_CITIES.find((c) => c.id === selectedCity)?.name,
//             ) && (
//               <motion.div
//                 initial={{ opacity: 0, y: -20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -20 }}
//                 className="mb-6"
//               >
//                 <div
//                   className={`p-3 rounded-lg flex items-center justify-between ${
//                     WEATHER_ALERTS.find(
//                       (a) =>
//                         a.city ===
//                         INDIAN_CITIES.find((c) => c.id === selectedCity)?.name,
//                     )?.severity === "high"
//                       ? "bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
//                       : "bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800"
//                   }`}
//                 >
//                   <div className="flex items-center gap-2">
//                     <AlertCircle
//                       size={16}
//                       className={
//                         WEATHER_ALERTS.find(
//                           (a) =>
//                             a.city ===
//                             INDIAN_CITIES.find((c) => c.id === selectedCity)
//                               ?.name,
//                         )?.severity === "high"
//                           ? "text-red-500"
//                           : "text-yellow-500"
//                       }
//                     />
//                     <span className="text-xs sm:text-sm">
//                       {
//                         WEATHER_ALERTS.find(
//                           (a) =>
//                             a.city ===
//                             INDIAN_CITIES.find((c) => c.id === selectedCity)
//                               ?.name,
//                         )?.alert
//                       }
//                     </span>
//                   </div>
//                   <button
//                     onClick={() =>
//                       dismissAlert(
//                         INDIAN_CITIES.find((c) => c.id === selectedCity)?.name,
//                       )
//                     }
//                     className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
//                   >
//                     <X size={14} />
//                   </button>
//                 </div>
//               </motion.div>
//             )}
//         </AnimatePresence>

//         {/* Loading State */}
//         {loading ? (
//           <div className="flex items-center justify-center py-12">
//             <div className="text-center">
//               <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
//               <p className="text-sm text-gray-500">Fetching weather data...</p>
//             </div>
//           </div>
//         ) : (
//           <>
//             {/* Current Weather Card */}
//             {currentWeather && (
//               <motion.div
//                 variants={animations.fadeIn}
//                 initial="hidden"
//                 animate="visible"
//                 className={`mb-6 p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//               >
//                 <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
//                   {/* Weather Icon and Temp */}
//                   <div className="flex items-center gap-4">
//                     <div
//                       className={`p-3 rounded-xl`}
//                       style={{ backgroundColor: currentWeather.bgColor }}
//                     >
//                       <currentWeather.icon
//                         size={32}
//                         style={{ color: currentWeather.color }}
//                       />
//                     </div>
//                     <div>
//                       <div className="flex items-center gap-2">
//                         <span className="text-3xl sm:text-4xl font-bold">
//                           {convertTemp(currentWeather.temperature)}°
//                           {temperatureUnit === "celsius" ? "C" : "F"}
//                         </span>
//                         <span className="text-sm text-gray-500">
//                           Feels like {convertTemp(currentWeather.feelsLike)}°
//                         </span>
//                       </div>
//                       <p className="text-sm text-gray-500">
//                         {currentWeather.name} • {currentWeather.city}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Weather Details */}
//                   <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
//                     <div className="text-center">
//                       <Droplets
//                         size={16}
//                         className="mx-auto mb-1 text-blue-500"
//                       />
//                       <p className="text-xs font-medium">
//                         {currentWeather.humidity}%
//                       </p>
//                       <p className="text-[10px] text-gray-500">Humidity</p>
//                     </div>
//                     <div className="text-center">
//                       <Wind size={16} className="mx-auto mb-1 text-cyan-500" />
//                       <p className="text-xs font-medium">
//                         {currentWeather.windSpeed} km/h
//                       </p>
//                       <p className="text-[10px] text-gray-500">Wind</p>
//                     </div>
//                     <div className="text-center">
//                       <Sun size={16} className="mx-auto mb-1 text-yellow-500" />
//                       <p className="text-xs font-medium">
//                         {getUVLabel(currentWeather.uvIndex)}
//                       </p>
//                       <p className="text-[10px] text-gray-500">UV Index</p>
//                     </div>
//                     <div className="text-center">
//                       <Eye size={16} className="mx-auto mb-1 text-purple-500" />
//                       <p className="text-xs font-medium">
//                         {currentWeather.visibility} km
//                       </p>
//                       <p className="text-[10px] text-gray-500">Visibility</p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Air Quality */}
//                 <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-xs font-medium">
//                       Air Quality Index
//                     </span>
//                     <span
//                       className="text-xs"
//                       style={{
//                         color:
//                           currentWeather.airQuality <= 100
//                             ? "#10b981"
//                             : "#f59e0b",
//                       }}
//                     >
//                       {getAirQualityLabel(currentWeather.airQuality)}
//                     </span>
//                   </div>
//                   <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-full"
//                       style={{
//                         width: `${(currentWeather.airQuality / 500) * 100}%`,
//                       }}
//                     />
//                   </div>
//                 </div>

//                 {/* Styling Advice */}
//                 <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
//                   <p className="text-xs text-blue-600 dark:text-blue-400">
//                     <Info size={12} className="inline mr-1" />
//                     {currentWeather.advice}
//                   </p>
//                 </div>
//               </motion.div>
//             )}

//             {/* 5-Day Forecast */}
//             <motion.div
//               variants={animations.fadeIn}
//               className={`mb-6 p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <h2 className="text-sm font-semibold mb-3">5-Day Forecast</h2>
//               <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
//                 {forecast.map((day, index) => (
//                   <div
//                     key={index}
//                     className="text-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                   >
//                     <p className="text-xs font-medium">{day.date}</p>
//                     <day.icon
//                       size={20}
//                       className="mx-auto my-1"
//                       style={{ color: day.color }}
//                     />
//                     <p className="text-xs">
//                       {day.temp.max}° / {day.temp.min}°
//                     </p>
//                     <p className="text-[10px] text-gray-500">{day.name}</p>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             {/* Outfit Recommendations */}
//             <motion.div variants={animations.fadeIn} className="mb-6">
//               <h2 className="text-lg font-semibold mb-3">
//                 Recommended Outfits for Today
//               </h2>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 {outfits.map((outfit) => (
//                   <motion.div
//                     key={outfit.id}
//                     whileHover={{ y: -2 }}
//                     className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//                   >
//                     {/* Outfit Header */}
//                     <div className="flex items-start justify-between mb-3">
//                       <h3 className="text-sm font-semibold">{outfit.name}</h3>
//                       <button
//                         onClick={() => saveOutfit(outfit)}
//                         className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
//                       >
//                         <Heart
//                           size={14}
//                           className={
//                             savedOutfits.includes(outfit.id)
//                               ? "fill-red-500 text-red-500"
//                               : ""
//                           }
//                         />
//                       </button>
//                     </div>

//                     {/* Items Grid */}
//                     <div className="grid grid-cols-2 gap-2 mb-3">
//                       {outfit.items.map((item, idx) => (
//                         <div key={idx} className="flex items-center gap-2">
//                           <div
//                             className="w-10 h-10 rounded bg-cover bg-center"
//                             style={{ backgroundImage: `url(${item.image})` }}
//                           />
//                           <div className="flex-1 min-w-0">
//                             <p className="text-xs truncate">{item.name}</p>
//                             <p className="text-[10px] text-gray-500">
//                               {item.brand}
//                             </p>
//                             <p className="text-[10px] font-bold text-blue-500">
//                               ₹{item.price}
//                             </p>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Total and Actions */}
//                     <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
//                       <div>
//                         <p className="text-xs text-gray-500">Total</p>
//                         <p className="text-sm font-bold">₹{outfit.total}</p>
//                       </div>
//                       <div className="flex gap-2">
//                         <button className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-all">
//                           Buy Look
//                         </button>
//                         <button className="px-3 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
//                           Save
//                         </button>
//                       </div>
//                     </div>

//                     {/* Weather Match Score */}
//                     <div className="mt-2 flex items-center gap-1">
//                       <Sparkles size={10} className="text-blue-500" />
//                       <span className="text-[10px] text-gray-500">
//                         {outfit.breathability ||
//                           outfit.warmth ||
//                           outfit.waterproof}
//                         % match for today's weather
//                       </span>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>

//             {/* Sunrise/Sunset Times */}
//             <motion.div
//               variants={animations.fadeIn}
//               className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
//             >
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="flex items-center gap-3">
//                   <Sunrise size={20} className="text-orange-500" />
//                   <div>
//                     <p className="text-xs text-gray-500">Sunrise</p>
//                     <p className="text-sm font-semibold">
//                       {currentWeather?.sunrise}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Sunset size={20} className="text-purple-500" />
//                   <div>
//                     <p className="text-xs text-gray-500">Sunset</p>
//                     <p className="text-sm font-semibold">
//                       {currentWeather?.sunset}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}

//         {/* Footer Spacer */}
//         <div className="h-8 sm:h-12" />
//       </main>

//       {/* Settings Modal */}
//       <AnimatePresence>
//         {showSettings && (
//           <Modal isOpen={showSettings} onClose={() => setShowSettings(false)}>
//             <h2 className="text-lg font-bold mb-4">Settings</h2>

//             <div className="space-y-4">
//               {/* Temperature Unit */}
//               <div>
//                 <label className="text-xs font-medium mb-2 block">
//                   Temperature Unit
//                 </label>
//                 <div className="flex gap-2">
//                   <button
//                     onClick={() => setTemperatureUnit("celsius")}
//                     className={`flex-1 py-2 rounded-lg text-sm transition-all ${
//                       temperatureUnit === "celsius"
//                         ? "bg-blue-500 text-white"
//                         : isDark
//                           ? "bg-gray-700 hover:bg-gray-600"
//                           : "bg-gray-100 hover:bg-gray-200"
//                     }`}
//                   >
//                     Celsius (°C)
//                   </button>
//                   <button
//                     onClick={() => setTemperatureUnit("fahrenheit")}
//                     className={`flex-1 py-2 rounded-lg text-sm transition-all ${
//                       temperatureUnit === "fahrenheit"
//                         ? "bg-blue-500 text-white"
//                         : isDark
//                           ? "bg-gray-700 hover:bg-gray-600"
//                           : "bg-gray-100 hover:bg-gray-200"
//                     }`}
//                   >
//                     Fahrenheit (°F)
//                   </button>
//                 </div>
//               </div>

//               {/* Notification Time */}
//               <div>
//                 <label className="text-xs font-medium mb-2 block">
//                   Daily Notification Time
//                 </label>
//                 <input
//                   type="time"
//                   defaultValue="08:00"
//                   className={`w-full p-2 rounded-lg border ${
//                     isDark
//                       ? "bg-gray-700 border-gray-600 text-white"
//                       : "bg-white border-gray-200"
//                   }`}
//                 />
//               </div>

//               {/* Save Button */}
//               <button
//                 onClick={() => setShowSettings(false)}
//                 className="w-full py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-all"
//               >
//                 Save Settings
//               </button>
//             </div>
//           </Modal>
//         )}
//       </AnimatePresence>

//       <Footer />
//     </div>
//   );
// };

// export default AIWeatherStylist;

// src/pages/ai-stylist/AIWeatherStylist.jsx
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

// Icons
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  Wind,
  Thermometer,
  Droplets,
  Eye,
  Compass,
  Sunrise,
  Sunset,
  Umbrella,
  UmbrellaOff,
  Snowflake,
  Flame,
  Fan,
  Waves,
  CloudFog,
  CloudSun,
  CloudMoon,
  Moon,
  Star,
  Sparkles,
  Heart,
  Share2,
  Save,
  ShoppingBag,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Info,
  ArrowRight,
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  Bell,
  BellOff,
  Settings,
  Sliders,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  X,
  Plus,
  Minus,
  Loader,
  Award,
  Zap,
  Gift,
  Coffee,
  Briefcase,
  HeartHandshake,
  PartyPopper,
  Flower2,
  Leaf,
  Shirt,
  Footprints,
  Watch,
  Gem,
} from "lucide-react";

// ✅ Common Components - Fixed Paths
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";

// Animation variants
const animations = {
  fadeIn: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3 },
    },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  },
  slideIn: {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: { duration: 0.2 },
    },
  },
};

// Indian cities with weather data (simulated)
const INDIAN_CITIES = [
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    lat: 19.076,
    lon: 72.8777,
  },
  { id: "delhi", name: "Delhi", state: "Delhi", lat: 28.6139, lon: 77.209 },
  {
    id: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    lat: 12.9716,
    lon: 77.5946,
  },
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    lat: 13.0827,
    lon: 80.2707,
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    lat: 22.5726,
    lon: 88.3639,
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    lat: 17.385,
    lon: 78.4867,
  },
  {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    lat: 18.5204,
    lon: 73.8567,
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    lat: 23.0225,
    lon: 72.5714,
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    lat: 26.9124,
    lon: 75.7873,
  },
  {
    id: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    lat: 26.8467,
    lon: 80.9462,
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    state: "Punjab",
    lat: 30.7333,
    lon: 76.7794,
  },
  {
    id: "bhopal",
    name: "Bhopal",
    state: "Madhya Pradesh",
    lat: 23.2599,
    lon: 77.4126,
  },
  { id: "patna", name: "Patna", state: "Bihar", lat: 25.5941, lon: 85.1376 },
  {
    id: "guwahati",
    name: "Guwahati",
    state: "Assam",
    lat: 26.1445,
    lon: 91.7362,
  },
  {
    id: "bhubaneswar",
    name: "Bhubaneswar",
    state: "Odisha",
    lat: 20.2961,
    lon: 85.8245,
  },
  {
    id: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    lat: 22.7196,
    lon: 75.8577,
  },
  {
    id: "nagpur",
    name: "Nagpur",
    state: "Maharashtra",
    lat: 21.1458,
    lon: 79.0882,
  },
  { id: "surat", name: "Surat", state: "Gujarat", lat: 21.1702, lon: 72.8311 },
  {
    id: "visakhapatnam",
    name: "Visakhapatnam",
    state: "Andhra Pradesh",
    lat: 17.6868,
    lon: 83.2185,
  },
  { id: "kochi", name: "Kochi", state: "Kerala", lat: 9.9312, lon: 76.2673 },
];

// Weather conditions with Indian context
const WEATHER_CONDITIONS = [
  {
    id: "sunny",
    name: "Sunny",
    icon: Sun,
    color: "#fbbf24",
    bgColor: "rgba(251, 191, 36, 0.1)",
    tempRange: "30-38°C",
    advice: "Light cotton fabrics, sunglasses, hat",
    uvIndex: "High",
    humidity: "40-50%",
    wind: "5-10 km/h",
  },
  {
    id: "partly-cloudy",
    name: "Partly Cloudy",
    icon: CloudSun,
    color: "#94a3b8",
    bgColor: "rgba(148, 163, 184, 0.1)",
    tempRange: "28-35°C",
    advice: "Comfortable cotton, light jacket optional",
    uvIndex: "Moderate",
    humidity: "50-60%",
    wind: "8-15 km/h",
  },
  {
    id: "cloudy",
    name: "Cloudy",
    icon: Cloud,
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    tempRange: "25-32°C",
    advice: "Light layers, comfortable fabrics",
    uvIndex: "Low",
    humidity: "60-70%",
    wind: "10-20 km/h",
  },
  {
    id: "rainy",
    name: "Rainy",
    icon: CloudRain,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    tempRange: "22-28°C",
    advice: "Waterproof jacket, umbrella, water-resistant shoes",
    uvIndex: "Low",
    humidity: "80-90%",
    wind: "15-25 km/h",
  },
  {
    id: "heavy-rain",
    name: "Heavy Rain",
    icon: CloudLightning,
    color: "#2563eb",
    bgColor: "rgba(37, 99, 235, 0.1)",
    tempRange: "20-25°C",
    advice: "Raincoat, gumboots, avoid heavy fabrics",
    uvIndex: "Very Low",
    humidity: "90-100%",
    wind: "20-35 km/h",
  },
  {
    id: "thunderstorm",
    name: "Thunderstorm",
    icon: CloudLightning,
    color: "#4b5563",
    bgColor: "rgba(75, 85, 99, 0.1)",
    tempRange: "18-24°C",
    advice: "Stay indoors if possible, waterproof gear",
    uvIndex: "Very Low",
    humidity: "85-95%",
    wind: "30-50 km/h",
  },
  {
    id: "hazy",
    name: "Hazy",
    icon: CloudFog,
    color: "#9ca3af",
    bgColor: "rgba(156, 163, 175, 0.1)",
    tempRange: "26-33°C",
    advice: "Light mask, sunglasses, light fabrics",
    uvIndex: "Moderate",
    humidity: "55-65%",
    wind: "5-10 km/h",
  },
  {
    id: "foggy",
    name: "Foggy",
    icon: CloudFog,
    color: "#6b7280",
    bgColor: "rgba(107, 114, 128, 0.1)",
    tempRange: "15-22°C",
    advice: "Warm layers, reflective clothing, scarf",
    uvIndex: "Low",
    humidity: "85-95%",
    wind: "0-5 km/h",
  },
  {
    id: "cold",
    name: "Cold",
    icon: Snowflake,
    color: "#a5f3fc",
    bgColor: "rgba(165, 243, 252, 0.1)",
    tempRange: "8-15°C",
    advice: "Sweaters, jackets, warm layers, gloves",
    uvIndex: "Low",
    humidity: "40-50%",
    wind: "10-20 km/h",
  },
  {
    id: "very-cold",
    name: "Very Cold",
    icon: CloudSnow,
    color: "#7dd3fc",
    bgColor: "rgba(125, 211, 252, 0.1)",
    tempRange: "2-8°C",
    advice: "Heavy winter wear, woolens, thermals",
    uvIndex: "Very Low",
    humidity: "30-40%",
    wind: "15-25 km/h",
  },
  {
    id: "hot",
    name: "Hot",
    icon: Flame,
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.1)",
    tempRange: "35-42°C",
    advice: "Loose cotton, linen, avoid dark colors",
    uvIndex: "Very High",
    humidity: "30-40%",
    wind: "5-15 km/h",
  },
  {
    id: "very-hot",
    name: "Very Hot",
    icon: Flame,
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    tempRange: "38-45°C",
    advice: "Light cotton, stay hydrated, avoid outdoor",
    uvIndex: "Extreme",
    humidity: "20-30%",
    wind: "5-10 km/h",
  },
  {
    id: "windy",
    name: "Windy",
    icon: Wind,
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    tempRange: "20-30°C",
    advice: "Secure clothing, avoid loose items",
    uvIndex: "Moderate",
    humidity: "40-50%",
    wind: "30-50 km/h",
  },
];

// Sample outfit recommendations based on weather
const WEATHER_OUTFITS = {
  sunny: [
    {
      id: 1,
      name: "Summer Breeze",
      items: [
        {
          type: "shirt",
          name: "White Linen Shirt",
          brand: "H&M",
          price: 899,
          image:
            "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        },
        {
          type: "pants",
          name: "Beige Chinos",
          brand: "Zara",
          price: 1299,
          image:
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
        },
        {
          type: "shoes",
          name: "Espadrilles",
          brand: "Bata",
          price: 599,
          image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        },
        {
          type: "accessory",
          name: "Aviator Sunglasses",
          brand: "Fastrack",
          price: 399,
          image:
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
        },
      ],
      total: 3196,
      breathability: 95,
      uvProtection: 80,
    },
    {
      id: 2,
      name: "Cool Cotton",
      items: [
        {
          type: "shirt",
          name: "Cotton Kurta",
          brand: "FabIndia",
          price: 1299,
          image:
            "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        },
        {
          type: "pants",
          name: "Cotton Pajama",
          brand: "Khadi",
          price: 899,
          image:
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
        },
        {
          type: "shoes",
          name: "Kolhapuri Chappal",
          brand: "Khadi",
          price: 499,
          image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        },
      ],
      total: 2697,
      breathability: 98,
      uvProtection: 75,
    },
  ],
  rainy: [
    {
      id: 3,
      name: "Monsoon Ready",
      items: [
        {
          type: "jacket",
          name: "Waterproof Raincoat",
          brand: "Wildcraft",
          price: 1999,
          image:
            "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        },
        {
          type: "shoes",
          name: "Rain Boots",
          brand: "Bata",
          price: 899,
          image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        },
        {
          type: "accessory",
          name: "Umbrella",
          brand: "Stylish",
          price: 299,
          image:
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
        },
      ],
      total: 3197,
      waterproof: 95,
      comfort: 85,
    },
    {
      id: 4,
      name: "Stylish Wet Look",
      items: [
        {
          type: "jacket",
          name: "Denim Jacket",
          brand: "Levi's",
          price: 2499,
          image:
            "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        },
        {
          type: "pants",
          name: "Dark Jeans",
          brand: "Levi's",
          price: 1999,
          image:
            "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
        },
        {
          type: "shoes",
          name: "Waterproof Sneakers",
          brand: "Nike",
          price: 2999,
          image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        },
      ],
      total: 7497,
      waterproof: 90,
      style: 95,
    },
  ],
  cold: [
    {
      id: 5,
      name: "Winter Warmth",
      items: [
        {
          type: "sweater",
          name: "Wool Sweater",
          brand: "H&M",
          price: 1999,
          image:
            "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        },
        {
          type: "jacket",
          name: "Puffer Jacket",
          brand: "Decathlon",
          price: 2999,
          image:
            "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        },
        {
          type: "accessory",
          name: "Wool Scarf",
          brand: "Handloom",
          price: 499,
          image:
            "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
        },
        {
          type: "shoes",
          name: "Winter Boots",
          brand: "Woodland",
          price: 3999,
          image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
        },
      ],
      total: 9496,
      warmth: 98,
      comfort: 92,
    },
  ],
  hot: [
    {
      id: 6,
      name: "Desert Cool",
      items: [
        {
          type: "shirt",
          name: "Linen Shirt",
          brand: "H&M",
          price: 899,
          image:
            "https://images.unsplash.com/photo-1598033129876-9e3c6b3b1f4e?w=500",
        },
        {
          type: "pants",
          name: "Linen Trousers",
          brand: "Zara",
          price: 1299,
          image:
            "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500",
        },
        {
          type: "accessory",
          name: "Sun Hat",
          brand: "Fastrack",
          price: 399,
          image:
            "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
        },
      ],
      total: 2597,
      breathability: 96,
      uvProtection: 85,
    },
  ],
};

// Weather alerts for Indian cities
const WEATHER_ALERTS = [
  {
    city: "Mumbai",
    alert: "Heavy rainfall expected",
    severity: "high",
    time: "6:00 PM",
  },
  {
    city: "Delhi",
    alert: "Heat wave warning",
    severity: "high",
    time: "2:00 PM",
  },
  {
    city: "Chennai",
    alert: "Thunderstorm likely",
    severity: "medium",
    time: "4:00 PM",
  },
  {
    city: "Bangalore",
    alert: "Light drizzle",
    severity: "low",
    time: "5:00 PM",
  },
];

const AIWeatherStylist = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();

  // State
  const [selectedCity, setSelectedCity] = useState("mumbai");
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [outfits, setOutfits] = useState([]);
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [notifications, setNotifications] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [temperatureUnit, setTemperatureUnit] = useState("celsius");
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [weatherHistory, setWeatherHistory] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showAlert, setShowAlert] = useState(true);
  const [alertDismissed, setAlertDismissed] = useState({});

  // Simulate weather data based on city
  useEffect(() => {
    const fetchWeather = () => {
      setLoading(true);
      setTimeout(() => {
        const city = INDIAN_CITIES.find((c) => c.id === selectedCity);
        const weatherTypes = [
          "sunny",
          "partly-cloudy",
          "cloudy",
          "rainy",
          "hot",
          "cold",
        ];
        const randomWeather =
          weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
        const weatherData = WEATHER_CONDITIONS.find(
          (w) => w.id === randomWeather,
        );

        let temp;
        switch (randomWeather) {
          case "sunny":
            temp = Math.floor(Math.random() * 8) + 30;
            break;
          case "hot":
            temp = Math.floor(Math.random() * 7) + 38;
            break;
          case "cold":
            temp = Math.floor(Math.random() * 7) + 10;
            break;
          case "rainy":
            temp = Math.floor(Math.random() * 6) + 22;
            break;
          default:
            temp = Math.floor(Math.random() * 10) + 25;
        }

        const current = {
          ...weatherData,
          city: city.name,
          temperature: temp,
          feelsLike: temp - 2,
          humidity: Math.floor(Math.random() * 30) + 40,
          windSpeed: Math.floor(Math.random() * 20) + 5,
          uvIndex: Math.floor(Math.random() * 8) + 3,
          visibility: Math.floor(Math.random() * 5) + 8,
          pressure: Math.floor(Math.random() * 20) + 1000,
          sunrise: "6:30 AM",
          sunset: "6:45 PM",
          airQuality: Math.floor(Math.random() * 100) + 50,
        };

        const forecastData = [];
        for (let i = 1; i <= 5; i++) {
          const dayWeather =
            weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
          const dayData = WEATHER_CONDITIONS.find((w) => w.id === dayWeather);
          forecastData.push({
            day: i === 0 ? "Today" : i === 1 ? "Tomorrow" : `Day ${i}`,
            date: new Date(
              Date.now() + i * 24 * 60 * 60 * 1000,
            ).toLocaleDateString("en-IN", { weekday: "short" }),
            ...dayData,
            temp: {
              min: Math.floor(Math.random() * 5) + 20,
              max: Math.floor(Math.random() * 8) + 28,
            },
          });
        }

        setCurrentWeather(current);
        setForecast(forecastData);
        const weatherOutfits =
          WEATHER_OUTFITS[randomWeather] || WEATHER_OUTFITS.sunny;
        setOutfits(weatherOutfits);
        setLoading(false);
      }, 1500);
    };

    fetchWeather();
  }, [selectedCity]);

  // Check for weather alerts
  useEffect(() => {
    const cityName = INDIAN_CITIES.find((c) => c.id === selectedCity)?.name;
    const cityAlert = WEATHER_ALERTS.find((a) => a.city === cityName);
    if (cityAlert && !alertDismissed[cityName]) {
      setShowAlert(true);
    }
  }, [selectedCity, alertDismissed]);

  // Save outfit
  const saveOutfit = (outfit) => {
    if (!user) {
      setError("Please login to save outfits");
      return;
    }
    if (savedOutfits.includes(outfit.id)) {
      setSavedOutfits((prev) => prev.filter((id) => id !== outfit.id));
      setSuccess("❌ Outfit removed from saved");
    } else {
      setSavedOutfits((prev) => [...prev, outfit.id]);
      setSuccess("✅ Outfit saved to your collection!");
    }
    setTimeout(() => setSuccess(""), 2000);
  };

  // Convert temperature
  const convertTemp = (celsius) => {
    if (temperatureUnit === "fahrenheit") {
      return Math.round((celsius * 9) / 5 + 32);
    }
    return celsius;
  };

  // Get UV index label
  const getUVLabel = (index) => {
    if (index <= 2) return "Low";
    if (index <= 5) return "Moderate";
    if (index <= 7) return "High";
    if (index <= 10) return "Very High";
    return "Extreme";
  };

  // Get air quality label
  const getAirQualityLabel = (aqi) => {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive";
    if (aqi <= 200) return "Unhealthy";
    if (aqi <= 300) return "Very Unhealthy";
    return "Hazardous";
  };

  // Handle notification toggle
  const toggleNotifications = () => {
    setNotifications(!notifications);
    if (!notifications) {
      setSuccess("🔔 Daily weather notifications enabled");
    } else {
      setSuccess("🔕 Notifications disabled");
    }
    setTimeout(() => setSuccess(""), 2000);
  };

  // Handle alert dismiss
  const dismissAlert = (city) => {
    setAlertDismissed((prev) => ({ ...prev, [city]: true }));
    setShowAlert(false);
  };

  return (
    <div
      className={`min-h-screen ${isDark ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12 max-w-7xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-8 lg:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            <Cloud size={14} className="sm:w-4 sm:h-4" />
            <span>WEATHER-SMART STYLIST</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4">
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Dress for the Weather
            </span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
            Get daily outfit recommendations based on your local weather. Never
            be underdressed or overdressed again!
          </p>
          {/* City Selector and Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6">
            <div className="relative w-full sm:w-64">
              <MapPin
                size={14}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className={`w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-lg border appearance-none ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"} focus:border-blue-500 focus:outline-none`}
              >
                {INDIAN_CITIES.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.name}, {city.state}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleNotifications}
                className={`p-2 rounded-lg transition-all ${notifications ? "bg-blue-500 text-white" : isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
                title={notifications ? "Notifications On" : "Notifications Off"}
              >
                {notifications ? <Bell size={16} /> : <BellOff size={16} />}
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className={`p-2 rounded-lg transition-all ${isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
              >
                <Settings size={16} />
              </button>
              <button
                onClick={() => window.location.reload()}
                className={`p-2 rounded-lg transition-all ${isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
              >
                <RefreshCw size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Toast Messages */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 z-50 max-w-sm"
            >
              <div className="bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
                <CheckCircle
                  size={16}
                  className="text-green-500 flex-shrink-0"
                />
                <span className="text-xs sm:text-sm text-green-700 dark:text-green-300">
                  {success}
                </span>
              </div>
            </motion.div>
          )}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-20 right-4 z-50 max-w-sm"
            >
              <div className="bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg shadow-lg p-3 flex items-center gap-2">
                <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
                <span className="text-xs sm:text-sm text-red-700 dark:text-red-300">
                  {error}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Weather Alert Banner */}
        <AnimatePresence>
          {showAlert &&
            WEATHER_ALERTS.find(
              (a) =>
                a.city ===
                INDIAN_CITIES.find((c) => c.id === selectedCity)?.name,
            ) && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mb-6"
              >
                <div
                  className={`p-3 rounded-lg flex items-center justify-between ${WEATHER_ALERTS.find((a) => a.city === INDIAN_CITIES.find((c) => c.id === selectedCity)?.name)?.severity === "high" ? "bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800" : "bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800"}`}
                >
                  <div className="flex items-center gap-2">
                    <AlertCircle
                      size={16}
                      className={
                        WEATHER_ALERTS.find(
                          (a) =>
                            a.city ===
                            INDIAN_CITIES.find((c) => c.id === selectedCity)
                              ?.name,
                        )?.severity === "high"
                          ? "text-red-500"
                          : "text-yellow-500"
                      }
                    />
                    <span className="text-xs sm:text-sm">
                      {
                        WEATHER_ALERTS.find(
                          (a) =>
                            a.city ===
                            INDIAN_CITIES.find((c) => c.id === selectedCity)
                              ?.name,
                        )?.alert
                      }
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      dismissAlert(
                        INDIAN_CITIES.find((c) => c.id === selectedCity)?.name,
                      )
                    }
                    className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    <X size={14} />
                  </button>
                </div>
              </motion.div>
            )}
        </AnimatePresence>

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm text-gray-500">Fetching weather data...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Current Weather Card */}
            {currentWeather && (
              <motion.div
                variants={animations.fadeIn}
                initial="hidden"
                animate="visible"
                className={`mb-6 p-4 sm:p-6 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="p-3 rounded-xl"
                      style={{ backgroundColor: currentWeather.bgColor }}
                    >
                      <currentWeather.icon
                        size={32}
                        style={{ color: currentWeather.color }}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-3xl sm:text-4xl font-bold">
                          {convertTemp(currentWeather.temperature)}°
                          {temperatureUnit === "celsius" ? "C" : "F"}
                        </span>
                        <span className="text-sm text-gray-500">
                          Feels like {convertTemp(currentWeather.feelsLike)}°
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {currentWeather.name} • {currentWeather.city}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
                    <div className="text-center">
                      <Droplets
                        size={16}
                        className="mx-auto mb-1 text-blue-500"
                      />
                      <p className="text-xs font-medium">
                        {currentWeather.humidity}%
                      </p>
                      <p className="text-[10px] text-gray-500">Humidity</p>
                    </div>
                    <div className="text-center">
                      <Wind size={16} className="mx-auto mb-1 text-cyan-500" />
                      <p className="text-xs font-medium">
                        {currentWeather.windSpeed} km/h
                      </p>
                      <p className="text-[10px] text-gray-500">Wind</p>
                    </div>
                    <div className="text-center">
                      <Sun size={16} className="mx-auto mb-1 text-yellow-500" />
                      <p className="text-xs font-medium">
                        {getUVLabel(currentWeather.uvIndex)}
                      </p>
                      <p className="text-[10px] text-gray-500">UV Index</p>
                    </div>
                    <div className="text-center">
                      <Eye size={16} className="mx-auto mb-1 text-purple-500" />
                      <p className="text-xs font-medium">
                        {currentWeather.visibility} km
                      </p>
                      <p className="text-[10px] text-gray-500">Visibility</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium">
                      Air Quality Index
                    </span>
                    <span
                      className="text-xs"
                      style={{
                        color:
                          currentWeather.airQuality <= 100
                            ? "#10b981"
                            : "#f59e0b",
                      }}
                    >
                      {getAirQualityLabel(currentWeather.airQuality)}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-full"
                      style={{
                        width: `${(currentWeather.airQuality / 500) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-xs text-blue-600 dark:text-blue-400">
                    <Info size={12} className="inline mr-1" />
                    {currentWeather.advice}
                  </p>
                </div>
              </motion.div>
            )}

            {/* 5-Day Forecast */}
            <motion.div
              variants={animations.fadeIn}
              className={`mb-6 p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <h2 className="text-sm font-semibold mb-3">5-Day Forecast</h2>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {forecast.map((day, index) => (
                  <div
                    key={index}
                    className="text-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                  >
                    <p className="text-xs font-medium">{day.date}</p>
                    <day.icon
                      size={20}
                      className="mx-auto my-1"
                      style={{ color: day.color }}
                    />
                    <p className="text-xs">
                      {day.temp.max}° / {day.temp.min}°
                    </p>
                    <p className="text-[10px] text-gray-500">{day.day}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Outfit Recommendations */}
            <motion.div variants={animations.fadeIn} className="mb-6">
              <h2 className="text-lg font-semibold mb-3">
                Recommended Outfits for Today
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {outfits.map((outfit) => (
                  <motion.div
                    key={outfit.id}
                    whileHover={{ y: -2 }}
                    className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-sm font-semibold">{outfit.name}</h3>
                      <button
                        onClick={() => saveOutfit(outfit)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                      >
                        <Heart
                          size={14}
                          className={
                            savedOutfits.includes(outfit.id)
                              ? "fill-red-500 text-red-500"
                              : ""
                          }
                        />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {outfit.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div
                            className="w-10 h-10 rounded bg-cover bg-center"
                            style={{ backgroundImage: `url(${item.image})` }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs truncate">{item.name}</p>
                            <p className="text-[10px] text-gray-500">
                              {item.brand}
                            </p>
                            <p className="text-[10px] font-bold text-blue-500">
                              ₹{item.price}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <div>
                        <p className="text-xs text-gray-500">Total</p>
                        <p className="text-sm font-bold">₹{outfit.total}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-all">
                          Buy Look
                        </button>
                        <button className="px-3 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all">
                          Save
                        </button>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center gap-1">
                      <Sparkles size={10} className="text-blue-500" />
                      <span className="text-[10px] text-gray-500">
                        {outfit.breathability ||
                          outfit.warmth ||
                          outfit.waterproof}
                        % match for today's weather
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Sunrise/Sunset Times */}
            <motion.div
              variants={animations.fadeIn}
              className={`p-4 rounded-xl ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg`}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Sunrise size={20} className="text-orange-500" />
                  <div>
                    <p className="text-xs text-gray-500">Sunrise</p>
                    <p className="text-sm font-semibold">
                      {currentWeather?.sunrise}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Sunset size={20} className="text-purple-500" />
                  <div>
                    <p className="text-xs text-gray-500">Sunset</p>
                    <p className="text-sm font-semibold">
                      {currentWeather?.sunset}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}

        {/* Footer Spacer */}
        <div className="h-8 sm:h-12" />
      </main>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <Modal isOpen={showSettings} onClose={() => setShowSettings(false)}>
            <h2 className="text-lg font-bold mb-4">Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium mb-2 block">
                  Temperature Unit
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setTemperatureUnit("celsius")}
                    className={`flex-1 py-2 rounded-lg text-sm transition-all ${temperatureUnit === "celsius" ? "bg-blue-500 text-white" : isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
                  >
                    Celsius (°C)
                  </button>
                  <button
                    onClick={() => setTemperatureUnit("fahrenheit")}
                    className={`flex-1 py-2 rounded-lg text-sm transition-all ${temperatureUnit === "fahrenheit" ? "bg-blue-500 text-white" : isDark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
                  >
                    Fahrenheit (°F)
                  </button>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium mb-2 block">
                  Daily Notification Time
                </label>
                <input
                  type="time"
                  defaultValue="08:00"
                  className={`w-full p-2 rounded-lg border ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-200"}`}
                />
              </div>
              <button
                onClick={() => setShowSettings(false)}
                className="w-full py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-all"
              >
                Save Settings
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default AIWeatherStylist;
