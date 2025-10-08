import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const OrdersContext = createContext();

export function useOrders() {
  return useContext(OrdersContext);
}

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { currentUser } = useAuth();

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('orders');
      const existing = raw ? JSON.parse(raw) : [];

      // Also import any locally stored checkout orders (e.g., COD/UPI) to keep Dashboard and Reports in sync
      const localOrdersKey = 'jn_local_orders_v1';
      const rawLocal = localStorage.getItem(localOrdersKey);
      const localOrders = rawLocal ? JSON.parse(rawLocal) : [];

      const normalizedLocal = Array.isArray(localOrders)
        ? localOrders.map(o => ({
            id: o.id,
            orderNumber: o.id,
            items: o.items || [],
            subtotal: o.subtotal || 0,
            total: o.total || 0,
            status: o.status || 'placed',
            createdAt: o.createdAt || new Date().toISOString(),
            customer: { name: 'Guest' },
            paymentMethod: o.method || 'COD'
          }))
        : [];

      // Merge and de-duplicate by id (local orders first so most recent appear first)
      const idSeen = new Set();
      const merged = [...normalizedLocal, ...existing].filter(o => {
        if (!o || !o.id) return false;
        if (idSeen.has(o.id)) return false;
        idSeen.add(o.id);
        return true;
      });

      if (merged.length > 0) setOrders(merged);
    } catch (e) {}
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('orders', JSON.stringify(orders));
    } catch (e) {}
  }, [orders]);

  const generateOrderNumber = () => `ORD-${Date.now().toString().slice(-6)}`;

  const fetchOrders = async () => {
    // Using local orders; keep API hook same signature
    return orders;
  };

  const getOrder = async (id) => orders.find(o => o.id === id);

  const createOrder = async (orderData) => {
    const created = {
      id: `${Date.now()}`,
      orderNumber: generateOrderNumber(),
      items: orderData.items || [],
      total: orderData.total || (orderData.items || []).reduce((s,i)=>s + i.price * i.quantity,0),
      status: 'placed',
      createdAt: new Date().toISOString(),
      customer: orderData.customer || { name: 'Walk-in Guest' },
      paymentMethod: orderData.paymentMethod || 'COD'
    };
    setOrders(prev => [created, ...prev]);
    return created;
  };

  // Allow adding an existing order object (e.g., created by backend) and ensure reports update immediately
  const addOrder = (order) => {
    setOrders(prev => [order, ...prev]);
    return order;
  };

  const createQuickOrderFromMenu = async (menuItem, quantity = 1) => {
    return createOrder({
      items: [{ name: menuItem.name, price: menuItem.price || 0, quantity }],
      total: (menuItem.price || 0) * quantity,
      paymentMethod: 'COD'
    });
  };

  const updateOrder = async (id, orderData) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, ...orderData } : o));
    return orders.find(o => o.id === id);
  };

  // Update only the status while preserving other fields
  const updateOrderStatus = async (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    return orders.find(o => o.id === id);
  };

  const getOrdersByStatus = async (status) => orders.filter(o => o.status === status);

  const getOrdersByDateRange = async (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23,59,59,999);
    return orders.filter(o => new Date(o.createdAt) >= start && new Date(o.createdAt) <= end);
  };

  const value = {
    orders,
    loading,
    error,
    fetchOrders,
    getOrder,
    createOrder,
    addOrder,
    createQuickOrderFromMenu,
    updateOrder,
    updateOrderStatus,
    getOrdersByStatus,
    getOrdersByDateRange
  };

  return (
    <OrdersContext.Provider value={value}>
      {children}
    </OrdersContext.Provider>
  );
}