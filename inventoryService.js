import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const inventoryService = {
  list: async () => {
    const res = await axios.get(`${API_BASE_URL}/inventory`, { headers: authHeaders() });
    return res.data;
  },
  create: async (payload) => {
    const res = await axios.post(`${API_BASE_URL}/inventory`, payload, { headers: { 'Content-Type': 'application/json', ...authHeaders() } });
    return res.data;
  },
  update: async (id, payload) => {
    const res = await axios.put(`${API_BASE_URL}/inventory/${id}`, payload, { headers: { 'Content-Type': 'application/json', ...authHeaders() } });
    return res.data;
  },
  remove: async (id) => {
    const res = await axios.delete(`${API_BASE_URL}/inventory/${id}`, { headers: authHeaders() });
    return res.data;
  }
};

export default inventoryService;


