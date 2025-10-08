import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

export const productService = {
  // Get all products for customers
  getAllProducts: async (params = {}) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products`, {
        params: {
          page: params.page || 1,
          limit: params.limit || 50,
          category: params.category || ''
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Get single product by ID
  getProductById: async (productId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  },

  // Search products
  searchProducts: async (searchTerm, filters = {}) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products`, {
        params: {
          search: searchTerm,
          category: filters.category || '',
          page: filters.page || 1,
          limit: filters.limit || 50
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching products:', error);
      throw error;
    }
  }
};

export default productService;
