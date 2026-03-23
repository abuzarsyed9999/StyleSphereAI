// src/pages/order/pages/ReturnRequestPage.jsx
import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { useTheme } from "../../../context/ThemeContext";
import Navbar from "../../../components/common/Navbar";
import Footer from "../../../components/common/Footer";
import ReturnReasonForm from "../components/ReturnReasonForm";
import RefundSummary from "../components/RefundSummary";
import {
  getOrderById,
  submitReturnRequest,
  formatCurrency,
  mockReturnReasons,
  refundMethods,
} from "../data/orderData";

const ReturnRequestPage = () => {
  const { isDark } = useTheme();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [returnData, setReturnData] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) {
        setLoading(false);
        return;
      }
      try {
        const orderData = getOrderById(orderId);
        setOrder(orderData);
      } catch (error) {
        console.error("Failed to fetch order", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      const result = await submitReturnRequest({ ...data, orderId });
      if (result.success) {
        setReturnData({
          returnId: result.returnId,
          amount: order.total,
          method: refundMethods[0].label,
          status: "Processing",
        });
        setSubmitted(true);
      } else {
        alert(result.message || "Failed to submit return request");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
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

  if (!orderId) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">No order specified</h2>
            <Link
              to="/account/orders"
              className="text-green-600 hover:text-green-700"
            >
              View your orders
            </Link>
          </div>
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
            <Link
              to="/account/orders"
              className="text-green-600 hover:text-green-700"
            >
              View your orders
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (submitted && returnData) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
          <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8">
            <div className="text-center mb-6">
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
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Return Request Submitted
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                Your return request has been received. We'll process it within
                2-3 business days.
              </p>
            </div>
            <RefundSummary refundDetails={returnData} />
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={`/order/tracking?orderId=${order.id}`}
                className="px-6 py-3 bg-green-600 text-white rounded-lg text-center font-medium hover:bg-green-700 transition-colors"
              >
                Track Return Status
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-center font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Request a Return
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Order #{order.id} - {formatCurrency(order.total)}
          </p>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Select Reason
            </h2>
            <ReturnReasonForm onSubmit={handleSubmit} isLoading={submitting} />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Return Policy
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-400">
              <li>Items must be returned within 30 days of delivery.</li>
              <li>
                Products should be unused, unworn, and in original packaging.
              </li>
              <li>
                Refunds will be processed within 5-7 business days after
                inspection.
              </li>
              <li>Free pickup available for select pincodes.</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ReturnRequestPage;
