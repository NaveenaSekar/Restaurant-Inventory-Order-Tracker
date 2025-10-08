import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const orderService = {
  createOrder: async ({ paymentMethod, shippingAddress }) => {
    const response = await axios.post(
      `${API_BASE_URL}/orders`,
      { paymentMethod, shippingAddress },
      { headers: { 'Content-Type': 'application/json', ...authHeaders() } }
    );
    return response.data;
  },

  getOrders: async () => {
    const response = await axios.get(`${API_BASE_URL}/orders`, {
      headers: authHeaders(),
    });
    return response.data;
  },

  getOrder: async (orderId) => {
    const response = await axios.get(`${API_BASE_URL}/orders/${orderId}`, {
      headers: authHeaders(),
    });
    return response.data;
  },
};

export default orderService;


