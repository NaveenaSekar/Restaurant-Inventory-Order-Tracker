import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

export const menuService = {
  async list() {
    const res = await axios.get(`${API_BASE_URL}/menu`);
    return res.data || [];
  },

  async create(item, token) {
    const res = await axios.post(`${API_BASE_URL}/menu`, item, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    });
    return res.data;
  },

  async update(id, item, token) {
    const res = await axios.put(`${API_BASE_URL}/menu/${id}`, item, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    });
    return res.data;
  },

  async remove(id, token) {
    const res = await axios.delete(`${API_BASE_URL}/menu/${id}`, {
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    });
    return res.data;
  }
};

export default menuService;


