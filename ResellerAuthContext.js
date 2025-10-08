import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ResellerAuthContext = createContext();

export const useResellerAuth = () => {
  return useContext(ResellerAuthContext);
};

export const ResellerAuthProvider = ({ children }) => {
  const [currentReseller, setCurrentReseller] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

  const resellerSignup = async (fullName, email, phone, password, companyName, companyAddress) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/reseller/signup`, {
        fullName,
        email,
        phone,
        password,
        companyName,
        companyAddress
      });

      const resellerData = {
        id: response.data.id,
        fullName: response.data.fullName,
        email: response.data.email,
        phone: response.data.phone,
        companyName: response.data.companyName,
        companyAddress: response.data.companyAddress,
        role: response.data.role,
        isApproved: response.data.isApproved,
        createdAt: response.data.createdAt
      };
      
      localStorage.setItem('reseller', JSON.stringify(resellerData));
      setCurrentReseller(resellerData);
      
      return resellerData;
    } catch (error) {
      console.error('Reseller signup error:', error);
      throw error;
    }
  };

  const resellerLogin = async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/reseller/login`, {
        email,
        password
      });

      const resellerData = {
        id: response.data.reseller.id,
        fullName: response.data.reseller.fullName,
        email: response.data.reseller.email,
        phone: response.data.reseller.phone,
        companyName: response.data.reseller.companyName,
        companyAddress: response.data.reseller.companyAddress,
        role: response.data.reseller.role,
        isApproved: response.data.reseller.isApproved,
        createdAt: response.data.reseller.createdAt,
        token: response.data.token
      };
      
      localStorage.setItem('reseller', JSON.stringify(resellerData));
      localStorage.setItem('resellerToken', response.data.token);
      setCurrentReseller(resellerData);
      
      return resellerData;
    } catch (error) {
      console.error('Reseller login error:', error);
      throw error;
    }
  };

  const resellerLogout = async () => {
    try {
      localStorage.removeItem('reseller');
      localStorage.removeItem('resellerToken');
      setCurrentReseller(null);
    } catch (error) {
      console.error('Reseller logout error:', error);
      throw error;
    }
  };

  const addProduct = async (productData, images) => {
    try {
      const formData = new FormData();
      
      // Add product data
      Object.keys(productData).forEach(key => {
        formData.append(key, productData[key]);
      });
      
      // Add images
      if (images && images.length > 0) {
        images.forEach((image, index) => {
          formData.append('images', image);
        });
      }

      const token = localStorage.getItem('resellerToken');
      const response = await axios.post(`${API_BASE_URL}/reseller/products`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Add product error:', error);
      throw error;
    }
  };

  const getResellerProducts = async () => {
    try {
      const token = localStorage.getItem('resellerToken');
      const response = await axios.get(`${API_BASE_URL}/reseller/products`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response.data;
    } catch (error) {
      console.error('Get products error:', error);
      throw error;
    }
  };

  const updateProduct = async (productId, productData, images) => {
    try {
      const formData = new FormData();
      
      // Add product data
      Object.keys(productData).forEach(key => {
        formData.append(key, productData[key]);
      });
      
      // Add images
      if (images && images.length > 0) {
        images.forEach((image, index) => {
          formData.append('images', image);
        });
      }

      const token = localStorage.getItem('resellerToken');
      const response = await axios.put(`${API_BASE_URL}/reseller/products/${productId}`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Update product error:', error);
      throw error;
    }
  };

  const deleteProduct = async (productId) => {
    try {
      const token = localStorage.getItem('resellerToken');
      const response = await axios.delete(`${API_BASE_URL}/reseller/products/${productId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response.data;
    } catch (error) {
      console.error('Delete product error:', error);
      throw error;
    }
  };

  useEffect(() => {
    // Check for existing reseller session in localStorage
    const storedReseller = localStorage.getItem('reseller');
    const storedToken = localStorage.getItem('resellerToken');
    
    if (storedReseller && storedToken) {
      try {
        const resellerData = JSON.parse(storedReseller);
        setCurrentReseller(resellerData);
      } catch (error) {
        console.error('Error parsing stored reseller data:', error);
        localStorage.removeItem('reseller');
        localStorage.removeItem('resellerToken');
      }
    }
    
    setLoading(false);
  }, []);

  const value = {
    currentReseller,
    resellerSignup,
    resellerLogin,
    resellerLogout,
    addProduct,
    getResellerProducts,
    updateProduct,
    deleteProduct
  };

  return (
    <ResellerAuthContext.Provider value={value}>
      {!loading && children}
    </ResellerAuthContext.Provider>
  );
};
