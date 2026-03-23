// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // ✅ Global Context Providers
// import { ThemeProvider } from "./context/ThemeContext";
// import { CartProvider } from "./context/CartContext";
// import { WishlistProvider } from "./context/WishlistContext";
// import { AuthProvider } from "./context/AuthContext";
// import { ToastProvider } from "./context/ToastContext";

// // ✅ Checkout Context Provider (Phase 4)
// import { CheckoutProvider } from "./pages/checkout/context/CheckoutContext";

// // ✅ AI Stylist Context Providers (ALL 5 - Nested Order Matters!)
// import { AIOutfitProvider } from "./pages/ai-stylist/context/AIOutfitContext";
// import { TryOnProvider } from "./pages/ai-stylist/context/TryOnContext";
// import { WardrobeProvider } from "./pages/ai-stylist/context/WardrobeContext";
// import { AICreditProvider } from "./pages/ai-stylist/context/AICreditContext";
// import { SizeProvider } from "./pages/ai-stylist/context/SizeContext";

// // ✅ Main Pages
// import HomePage from "./pages/home/HomePage";
// import ShopPage from "./pages/shop/ShopPage";
// import ProductDetailPage from "./pages/product/ProductDetailPage";
// import WishlistPage from "./pages/WishlistPage";

// // ✅ Checkout Page (Phase 4)
// import CheckoutPage from "./pages/checkout/CheckoutPage";

// // ✅ Payment Pages (Phase 6)
// import PaymentPage from "./pages/payment/pages/PaymentPage";
// import PaymentSuccessPage from "./pages/payment/pages/PaymentSuccessPage";
// import PaymentFailurePage from "./pages/payment/pages/PaymentFailurePage";

// // ✅ Account Page (Phase 6)
// import AccountPage from "./pages/account/AccountPage";

// // ✅ Auth Pages
// import LoginPage from "./pages/auth/LoginPage";
// import SignupPage from "./pages/auth/SignupPage";
// import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
// import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// // ✅ AI Stylist Pages (ALL 11 - Separate Routes)
// import AIOutfitBuilder from "./pages/ai-stylist/AIOutfitBuilder";
// import AIVirtualTryOn from "./pages/ai-stylist/AIVirtualTryOn";
// import AIWardrobe from "./pages/ai-stylist/AIWardrobe";
// import AIStyleQuiz from "./pages/ai-stylist/AIStyleQuiz";
// import AIMoodBoard from "./pages/ai-stylist/AIMoodBoard";
// import AIOccasionPlanner from "./pages/ai-stylist/AIOccasionPlanner";
// import AIWeatherStylist from "./pages/ai-stylist/AIWeatherStylist";
// import AIGiftFinder from "./pages/ai-stylist/AIGiftFinder";
// import AICoupleSync from "./pages/ai-stylist/AICoupleSync";
// import AIBudgetPlanner from "./pages/ai-stylist/AIBudgetPlanner";
// import AISizePredictor from "./pages/ai-stylist/AISizePredictor";

// // ✅ Test Page (for wishlist debugging - can remove after testing)
// import TestWishlist from "./pages/TestWishlist";

// import OrderConfirmationPage from "./pages/order/pages/OrderConfirmationPage";
// import OrderTrackingPage from "./pages/order/pages/OrderTrackingPage";
// import ReturnRequestPage from "./pages/order/pages/ReturnRequestPage";

// import SearchPage from "./pages/search/SearchPage";
// function App() {
//   return (
//     <ThemeProvider>
//       <CartProvider>
//         <WishlistProvider>
//           <AuthProvider>
//             <ToastProvider>
//               <CheckoutProvider>
//                 {/* ✅ AI Stylist Context Providers - Nested in dependency order */}
//                 <AIOutfitProvider>
//                   <TryOnProvider>
//                     <WardrobeProvider>
//                       <AICreditProvider>
//                         <SizeProvider>
//                           <Router>
//                             <div className="App min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
//                               <Routes>
//                                 {/* ===== MAIN PAGES ===== */}
//                                 <Route path="/" element={<HomePage />} />
//                                 <Route path="/shop" element={<ShopPage />} />
//                                 <Route
//                                   path="/product/:id"
//                                   element={<ProductDetailPage />}
//                                 />

//                                 {/* ✅ Wishlist Route */}
//                                 <Route
//                                   path="/wishlist"
//                                   element={<WishlistPage />}
//                                 />

//                                 {/* ✅ Checkout Route (Phase 4) */}
//                                 <Route
//                                   path="/checkout"
//                                   element={<CheckoutPage />}
//                                 />

//                                 {/* ✅ Payment Routes (Phase 6) */}
//                                 <Route
//                                   path="/payment"
//                                   element={<PaymentPage />}
//                                 />
//                                 <Route
//                                   path="/payment/success"
//                                   element={<PaymentSuccessPage />}
//                                 />
//                                 <Route
//                                   path="/payment/failure"
//                                   element={<PaymentFailurePage />}
//                                 />

//                                 {/* ✅ Account Routes (Phase 6) */}
//                                 <Route
//                                   path="/account/*"
//                                   element={<AccountPage />}
//                                 />

//                                 {/* ✅ Test Route (for wishlist debugging - optional) */}
//                                 <Route
//                                   path="/test-wishlist"
//                                   element={<TestWishlist />}
//                                 />

//                                 {/* ===== AUTH PAGES ===== */}
//                                 <Route path="/login" element={<LoginPage />} />
//                                 <Route
//                                   path="/signup"
//                                   element={<SignupPage />}
//                                 />
//                                 <Route
//                                   path="/forgot-password"
//                                   element={<ForgotPasswordPage />}
//                                 />
//                                 <Route
//                                   path="/reset-password"
//                                   element={<ResetPasswordPage />}
//                                 />

//                                 {/* ===== AI STYLIST PAGES (ALL 11 SEPARATE ROUTES) ===== */}

//                                 {/* Core AI Features */}
//                                 <Route
//                                   path="/ai/outfit-builder"
//                                   element={<AIOutfitBuilder />}
//                                 />
//                                 <Route
//                                   path="/ai/virtual-tryon"
//                                   element={<AIVirtualTryOn />}
//                                 />
//                                 <Route
//                                   path="/ai/wardrobe"
//                                   element={<AIWardrobe />}
//                                 />
//                                 <Route
//                                   path="/ai/style-quiz"
//                                   element={<AIStyleQuiz />}
//                                 />

//                                 {/* Planning & Discovery */}
//                                 <Route
//                                   path="/ai/mood-board"
//                                   element={<AIMoodBoard />}
//                                 />
//                                 <Route
//                                   path="/ai/occasion-planner"
//                                   element={<AIOccasionPlanner />}
//                                 />
//                                 <Route
//                                   path="/ai/weather-stylist"
//                                   element={<AIWeatherStylist />}
//                                 />

//                                 {/* Specialized Features */}
//                                 <Route
//                                   path="/ai/gift-finder"
//                                   element={<AIGiftFinder />}
//                                 />
//                                 <Route
//                                   path="/ai/couple-sync"
//                                   element={<AICoupleSync />}
//                                 />
//                                 <Route
//                                   path="/ai/budget-planner"
//                                   element={<AIBudgetPlanner />}
//                                 />
//                                 <Route
//                                   path="/ai/size-predictor"
//                                   element={<AISizePredictor />}
//                                 />

//                                 <Route
//                                   path="/order/confirmation"
//                                   element={<OrderConfirmationPage />}
//                                 />
//                                 <Route
//                                   path="/order/tracking"
//                                   element={<OrderTrackingPage />}
//                                 />
//                                 <Route
//                                   path="/order/return"
//                                   element={<ReturnRequestPage />}
//                                 />
//                                 <Route
//                                   path="/search"
//                                   element={<SearchPage />}
//                                 />

//                                 {/* ✅ Fallback Route */}
//                                 <Route
//                                   path="*"
//                                   element={
//                                     <div className="min-h-screen flex items-center justify-center">
//                                       <div className="text-center p-8">
//                                         <h1 className="text-2xl sm:text-3xl font-bold mb-2">
//                                           404 - Page Not Found
//                                         </h1>
//                                         <p className="text-gray-500 mb-4">
//                                           The page you're looking for doesn't
//                                           exist.
//                                         </p>
//                                         <div className="flex flex-col sm:flex-row gap-3 justify-center">
//                                           <a
//                                             href="/"
//                                             className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-all"
//                                           >
//                                             Return to Home
//                                           </a>
//                                           <a
//                                             href="/ai/outfit-builder"
//                                             className="px-4 py-2 border border-purple-500 text-purple-500 rounded-lg hover:bg-purple-500 hover:text-white transition-all"
//                                           >
//                                             Go to AI Stylist
//                                           </a>
//                                         </div>
//                                       </div>
//                                     </div>
//                                   }
//                                 />
//                               </Routes>
//                             </div>
//                           </Router>
//                         </SizeProvider>
//                       </AICreditProvider>
//                     </WardrobeProvider>
//                   </TryOnProvider>
//                 </AIOutfitProvider>
//               </CheckoutProvider>
//             </ToastProvider>
//           </AuthProvider>
//         </WishlistProvider>
//       </CartProvider>
//     </ThemeProvider>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// ✅ Global Context Providers
import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { NotificationProvider } from "./components/ux/context/NotificationContext"; // <-- ADDED

// ✅ Checkout Context Provider (Phase 4)
import { CheckoutProvider } from "./pages/checkout/context/CheckoutContext";

// ✅ AI Stylist Context Providers (ALL 5 - Nested Order Matters!)
import { AIOutfitProvider } from "./pages/ai-stylist/context/AIOutfitContext";
import { TryOnProvider } from "./pages/ai-stylist/context/TryOnContext";
import { WardrobeProvider } from "./pages/ai-stylist/context/WardrobeContext";
import { AICreditProvider } from "./pages/ai-stylist/context/AICreditContext";
import { SizeProvider } from "./pages/ai-stylist/context/SizeContext";

// ✅ Main Pages
import HomePage from "./pages/home/HomePage";
import ShopPage from "./pages/shop/ShopPage";
import ProductDetailPage from "./pages/product/ProductDetailPage";
import WishlistPage from "./pages/WishlistPage";

// ✅ Checkout Page (Phase 4)
import CheckoutPage from "./pages/checkout/CheckoutPage";

// ✅ Payment Pages (Phase 6)
import PaymentPage from "./pages/payment/pages/PaymentPage";
import PaymentSuccessPage from "./pages/payment/pages/PaymentSuccessPage";
import PaymentFailurePage from "./pages/payment/pages/PaymentFailurePage";

// ✅ Account Page (Phase 6)
import AccountPage from "./pages/account/AccountPage";

// ✅ Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// ✅ AI Stylist Pages (ALL 11 - Separate Routes)
import AIOutfitBuilder from "./pages/ai-stylist/AIOutfitBuilder";
import AIVirtualTryOn from "./pages/ai-stylist/AIVirtualTryOn";
import AIWardrobe from "./pages/ai-stylist/AIWardrobe";
import AIStyleQuiz from "./pages/ai-stylist/AIStyleQuiz";
import AIMoodBoard from "./pages/ai-stylist/AIMoodBoard";
import AIOccasionPlanner from "./pages/ai-stylist/AIOccasionPlanner";
import AIWeatherStylist from "./pages/ai-stylist/AIWeatherStylist";
import AIGiftFinder from "./pages/ai-stylist/AIGiftFinder";
import AICoupleSync from "./pages/ai-stylist/AICoupleSync";
import AIBudgetPlanner from "./pages/ai-stylist/AIBudgetPlanner";
import AISizePredictor from "./pages/ai-stylist/AISizePredictor";

// ✅ Test Page (for wishlist debugging - can remove after testing)
import TestWishlist from "./pages/TestWishlist";

import OrderConfirmationPage from "./pages/order/pages/OrderConfirmationPage";
import OrderTrackingPage from "./pages/order/pages/OrderTrackingPage";
import ReturnRequestPage from "./pages/order/pages/ReturnRequestPage";

import SearchPage from "./pages/search/SearchPage";

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <WishlistProvider>
          <AuthProvider>
            <ToastProvider>
              <NotificationProvider>
                {" "}
                {/* <-- ADDED */}
                <CheckoutProvider>
                  {/* ✅ AI Stylist Context Providers - Nested in dependency order */}
                  <AIOutfitProvider>
                    <TryOnProvider>
                      <WardrobeProvider>
                        <AICreditProvider>
                          <SizeProvider>
                            <Router>
                              <div className="App min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
                                <Routes>
                                  {/* ===== MAIN PAGES ===== */}
                                  <Route path="/" element={<HomePage />} />
                                  <Route path="/shop" element={<ShopPage />} />
                                  <Route
                                    path="/product/:id"
                                    element={<ProductDetailPage />}
                                  />

                                  {/* ✅ Wishlist Route */}
                                  <Route
                                    path="/wishlist"
                                    element={<WishlistPage />}
                                  />

                                  {/* ✅ Checkout Route (Phase 4) */}
                                  <Route
                                    path="/checkout"
                                    element={<CheckoutPage />}
                                  />

                                  {/* ✅ Payment Routes (Phase 6) */}
                                  <Route
                                    path="/payment"
                                    element={<PaymentPage />}
                                  />
                                  <Route
                                    path="/payment/success"
                                    element={<PaymentSuccessPage />}
                                  />
                                  <Route
                                    path="/payment/failure"
                                    element={<PaymentFailurePage />}
                                  />

                                  {/* ✅ Account Routes (Phase 6) */}
                                  <Route
                                    path="/account/*"
                                    element={<AccountPage />}
                                  />

                                  {/* ✅ Test Route (for wishlist debugging - optional) */}
                                  <Route
                                    path="/test-wishlist"
                                    element={<TestWishlist />}
                                  />

                                  {/* ===== AUTH PAGES ===== */}
                                  <Route
                                    path="/login"
                                    element={<LoginPage />}
                                  />
                                  <Route
                                    path="/signup"
                                    element={<SignupPage />}
                                  />
                                  <Route
                                    path="/forgot-password"
                                    element={<ForgotPasswordPage />}
                                  />
                                  <Route
                                    path="/reset-password"
                                    element={<ResetPasswordPage />}
                                  />

                                  {/* ===== AI STYLIST PAGES (ALL 11 SEPARATE ROUTES) ===== */}

                                  {/* Core AI Features */}
                                  <Route
                                    path="/ai/outfit-builder"
                                    element={<AIOutfitBuilder />}
                                  />
                                  <Route
                                    path="/ai/virtual-tryon"
                                    element={<AIVirtualTryOn />}
                                  />
                                  <Route
                                    path="/ai/wardrobe"
                                    element={<AIWardrobe />}
                                  />
                                  <Route
                                    path="/ai/style-quiz"
                                    element={<AIStyleQuiz />}
                                  />

                                  {/* Planning & Discovery */}
                                  <Route
                                    path="/ai/mood-board"
                                    element={<AIMoodBoard />}
                                  />
                                  <Route
                                    path="/ai/occasion-planner"
                                    element={<AIOccasionPlanner />}
                                  />
                                  <Route
                                    path="/ai/weather-stylist"
                                    element={<AIWeatherStylist />}
                                  />

                                  {/* Specialized Features */}
                                  <Route
                                    path="/ai/gift-finder"
                                    element={<AIGiftFinder />}
                                  />
                                  <Route
                                    path="/ai/couple-sync"
                                    element={<AICoupleSync />}
                                  />
                                  <Route
                                    path="/ai/budget-planner"
                                    element={<AIBudgetPlanner />}
                                  />
                                  <Route
                                    path="/ai/size-predictor"
                                    element={<AISizePredictor />}
                                  />

                                  <Route
                                    path="/order/confirmation"
                                    element={<OrderConfirmationPage />}
                                  />
                                  <Route
                                    path="/order/tracking"
                                    element={<OrderTrackingPage />}
                                  />
                                  <Route
                                    path="/order/return"
                                    element={<ReturnRequestPage />}
                                  />
                                  <Route
                                    path="/search"
                                    element={<SearchPage />}
                                  />

                                  {/* ✅ Fallback Route */}
                                  <Route
                                    path="*"
                                    element={
                                      <div className="min-h-screen flex items-center justify-center">
                                        <div className="text-center p-8">
                                          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                                            404 - Page Not Found
                                          </h1>
                                          <p className="text-gray-500 mb-4">
                                            The page you're looking for doesn't
                                            exist.
                                          </p>
                                          <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                            <a
                                              href="/"
                                              className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-all"
                                            >
                                              Return to Home
                                            </a>
                                            <a
                                              href="/ai/outfit-builder"
                                              className="px-4 py-2 border border-purple-500 text-purple-500 rounded-lg hover:bg-purple-500 hover:text-white transition-all"
                                            >
                                              Go to AI Stylist
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    }
                                  />
                                </Routes>
                              </div>
                            </Router>
                          </SizeProvider>
                        </AICreditProvider>
                      </WardrobeProvider>
                    </TryOnProvider>
                  </AIOutfitProvider>
                </CheckoutProvider>
              </NotificationProvider>{" "}
              {/* <-- ADDED */}
            </ToastProvider>
          </AuthProvider>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
