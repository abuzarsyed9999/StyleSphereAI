// src/pages/order/pages/OrderConfirmationPage.jsx
import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import Navbar from "../../../components/common/Navbar";
import Footer from "../../../components/common/Footer";
import ConfettiAnimation from "../components/ConfettiAnimation";
import InvoiceDownload from "../components/InvoiceDownload";
import { formatCurrency, formatDate } from "../data/orderData";
import { getOrderById } from "../data/orderData";

const OrderConfirmationPage = () => {
  const { isDark } = useTheme();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get order ID from URL params or location state
    const orderId =
      new URLSearchParams(location.search).get("orderId") ||
      location.state?.orderId;
    if (orderId) {
      fetchOrder(orderId);
    } else {
      // Fallback to mock data for demo
      setOrder(getOrderById());
      setLoading(false);
    }
  }, [location]);

  const fetchOrder = async (id) => {
    setLoading(true);
    try {
      // In real app: fetch from API
      const orderData = getOrderById(id);
      setOrder(orderData);
    } catch (error) {
      console.error("Failed to fetch order", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600" />
        </div>
        <Footer />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Order not found</h2>
            <Link to="/shop" className="text-green-600 hover:text-green-700">
              Continue Shopping
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <ConfettiAnimation duration={3000} />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Order Confirmed!
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                Thank you for your purchase. Your order has been placed
                successfully.
              </p>
            </div>

            <div className="border-t border-b border-gray-200 dark:border-gray-700 py-4 mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  Order Number
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {order.id}
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  Order Date
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatDate(order.date)}
                </span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  Payment Method
                </span>
                <span className="font-medium text-gray-900 dark:text-white capitalize">
                  {order.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">
                  Total Amount
                </span>
                <span className="font-bold text-gray-900 dark:text-white">
                  {formatCurrency(order.total)}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Items
              </h2>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {item.name}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 ml-2">
                        x {item.quantity}
                      </span>
                    </div>
                    <span className="text-gray-900 dark:text-white">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Shipping Address
              </h2>
              <div className="text-gray-600 dark:text-gray-400">
                <p>{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && (
                  <p>{order.shippingAddress.addressLine2}</p>
                )}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} -{" "}
                  {order.shippingAddress.pincode}
                </p>
                <p>Phone: {order.shippingAddress.phone}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-center font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                to={`/order/tracking?orderId=${order.id}`}
                className="px-6 py-3 bg-green-600 text-white rounded-lg text-center font-medium hover:bg-green-700 transition-colors"
              >
                Track Order
              </Link>
              <InvoiceDownload order={order} />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OrderConfirmationPage;
