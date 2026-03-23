// src/pages/account/hooks/useOrders.js
import { useState, useCallback, useMemo } from "react";
import { useAccount } from "../context/AccountContext";

export const useOrders = () => {
  const { orders, fetchOrders, isLoading, error } = useAccount();
  const [selectedOrder, setSelectedOrder] = useState(null);

  const refreshOrders = useCallback(async () => {
    await fetchOrders();
  }, [fetchOrders]);

  const viewOrderDetails = useCallback((order) => {
    setSelectedOrder(order);
  }, []);

  const closeOrderDetails = useCallback(() => {
    setSelectedOrder(null);
  }, []);

  // Group orders by status (optional)
  const groupedOrders = useMemo(() => {
    const groups = {
      pending: orders.filter(
        (o) => o.status === "Processing" || o.status === "Pending",
      ),
      shipped: orders.filter((o) => o.status === "Shipped"),
      delivered: orders.filter((o) => o.status === "Delivered"),
      cancelled: orders.filter((o) => o.status === "Cancelled"),
    };
    return groups;
  }, [orders]);

  return {
    orders,
    groupedOrders,
    isLoading,
    error,
    selectedOrder,
    refreshOrders,
    viewOrderDetails,
    closeOrderDetails,
  };
};
