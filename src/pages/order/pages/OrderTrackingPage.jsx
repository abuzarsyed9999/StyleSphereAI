// src/pages/order/pages/OrderTrackingPage.jsx
import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import Navbar from "../../../components/common/Navbar";
import Footer from "../../../components/common/Footer";
import TrackingTimeline from "../components/TrackingTimeline";
import TrackingMap from "../components/TrackingMap";
import {
  getOrderById,
  getTrackingDetails,
  formatCurrency,
  formatDate,
} from "../data/orderData";

const OrderTrackingPage = () => {
  const { isDark } = useTheme();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");
  const trackingNumber = searchParams.get("tracking");
  const [order, setOrder] = useState(null);
  const [tracking, setTracking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (orderId) {
          const orderData = getOrderById(orderId);
          setOrder(orderData);
          if (orderData.tracking) {
            setTracking(orderData.tracking);
          }
        } else if (trackingNumber) {
          const trackingData = getTrackingDetails(trackingNumber);
          setTracking(trackingData);
        }
      } catch (error) {
        console.error("Failed to fetch tracking", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [orderId, trackingNumber]);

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

  const trackingData = tracking || order?.tracking;
  const shipmentStatus = trackingData?.status || "pending";
  const statusMessage =
    {
      pending: "Order confirmed, waiting for pickup",
      in_transit: "Your package is on the way",
      out_for_delivery: "Out for delivery",
      delivered: "Delivered",
    }[shipmentStatus] || "Processing";

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Track Your Order
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            {order ? `Order #${order.id}` : `Tracking #${trackingNumber}`}
          </p>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Current Status
              </h2>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  shipmentStatus === "delivered"
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                    : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                }`}
              >
                {statusMessage}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Estimated delivery:{" "}
              {trackingData?.estimatedDelivery
                ? new Date(trackingData.estimatedDelivery).toLocaleDateString()
                : "Not available"}
            </p>
          </div>

          {trackingData?.events && trackingData.events.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Tracking Timeline
              </h2>
              <TrackingTimeline
                events={trackingData.events}
                currentStatus={shipmentStatus}
              />
            </div>
          )}

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Live Map
            </h2>
            <TrackingMap
              origin="Mumbai Warehouse"
              destination={order?.shippingAddress?.city || "Destination"}
              currentLocation={
                trackingData?.events?.[trackingData.events.length - 1]?.location
              }
            />
          </div>

          {order && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Order Summary
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Order Total
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(order.total)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Items
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {order.items.length} items
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">
                    Shipping Address
                  </span>
                  <span className="text-gray-900 dark:text-white text-right">
                    {order.shippingAddress.addressLine1},{" "}
                    {order.shippingAddress.city}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <Link
                  to="/account/orders"
                  className="text-green-600 hover:text-green-700 text-sm font-medium"
                >
                  View all orders →
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OrderTrackingPage;
