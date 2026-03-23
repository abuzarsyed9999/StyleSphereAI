// src/pages/account/AccountPage.jsx
import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { AccountProvider } from "./context/AccountContext";
import AccountSidebar from "./components/AccountSidebar";
import AccountHeader from "./components/AccountHeader";
import OverviewTab from "./tabs/OverviewTab";
import OrdersTab from "./tabs/OrdersTab";
import ProfileTab from "./tabs/ProfileTab";
import AddressTab from "./tabs/AddressTab";
import WishlistTab from "./tabs/WishlistTab";
import NotificationsTab from "./tabs/NotificationsTab";
import LoyaltyTab from "./tabs/LoyaltyTab";
import { useAccount } from "./context/AccountContext";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

// Wrapper component that provides the account context and layout
const AccountLayout = () => {
  const { isDark } = useTheme();
  const { user } = useAccount();
  const location = useLocation();

  // Get the active tab from the path (e.g., /account/orders -> 'orders')
  const activeTab = location.pathname.split("/").pop() || "overview";

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <AccountHeader user={user} />
          <div className="mt-6 flex flex-col md:flex-row gap-6">
            <div className="md:w-64">
              <AccountSidebar activeTab={activeTab} />
            </div>
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<OverviewTab />} />
                <Route path="/orders" element={<OrdersTab />} />
                <Route path="/profile" element={<ProfileTab />} />
                <Route path="/addresses" element={<AddressTab />} />
                <Route path="/wishlist" element={<WishlistTab />} />
                <Route path="/notifications" element={<NotificationsTab />} />
                <Route path="/loyalty" element={<LoyaltyTab />} />
                <Route path="*" element={<Navigate to="/account" replace />} />
              </Routes>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

// Main AccountPage that wraps everything with the provider
const AccountPage = () => {
  return (
    <AccountProvider>
      <AccountLayout />
    </AccountProvider>
  );
};

export default AccountPage;
