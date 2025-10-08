import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';
import { ADMIN_CONFIG } from '../config/adminConfig';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

// Mock authentication for development
const mockUsers = [
  {
    uid: 'admin-1',
    email: 'admin@example.com',
    phone: '+1234567890',
    displayName: 'Admin User',
    role: 'admin',
    emailVerified: true,
    phoneVerified: true,
    createdAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
    loginHistory: [
      { timestamp: new Date().toISOString(), action: 'login' }
    ]
  },
  {
    uid: 'user-1',
    email: 'user@example.com',
    phone: '+1987654321',
    displayName: 'Test User',
    role: 'customer',
    emailVerified: true,
    phoneVerified: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    lastLogin: new Date(Date.now() - 3600000).toISOString(),
    loginHistory: [
      { timestamp: new Date(Date.now() - 3600000).toISOString(), action: 'login' },
      { timestamp: new Date(Date.now() - 7200000).toISOString(), action: 'logout' }
    ]
  }
];

const mockAuth = {
  currentUser: null,
  signup: async (email, password, displayName, phone, role = 'customer') => {
    const newUser = {
      uid: `user-${Date.now()}`,
      email,
      phone: phone || null,
      displayName,
      role,
      emailVerified: false,
      phoneVerified: false,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      loginHistory: [
        { timestamp: new Date().toISOString(), action: 'signup' }
      ]
    };
    mockUsers.push(newUser);
    return newUser;
  },
  login: async (email, password) => {
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      user.lastLogin = new Date().toISOString();
      user.loginHistory.push({
        timestamp: new Date().toISOString(),
        action: 'login'
      });
      mockAuth.currentUser = user;
      return user;
    }
    throw new Error('Invalid email or password');
  },
  logout: async () => {
    if (mockAuth.currentUser) {
      const user = mockUsers.find(u => u.uid === mockAuth.currentUser.uid);
      if (user) {
        user.loginHistory.push({
          timestamp: new Date().toISOString(),
          action: 'logout'
        });
      }
    }
    mockAuth.currentUser = null;
  },
  
  // Real verification functions with OTP
  sendEmailVerification: async () => {
    return new Promise((resolve, reject) => {
      // Simulate sending email verification
      setTimeout(() => {
        if (mockAuth.currentUser) {
          const user = mockUsers.find(u => u.uid === mockAuth.currentUser.uid);
          if (user) {
            // Generate a 6-digit OTP
            const emailOTP = Math.floor(100000 + Math.random() * 900000).toString();
            user.emailOTP = emailOTP;
            user.emailOTPExpiry = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 minutes
            
            // In a real app, this would send an email
            console.log(`📧 Email verification OTP for ${user.email}: ${emailOTP}`);
            alert(`📧 Email verification OTP sent to ${user.email}: ${emailOTP}`);
          }
        }
        resolve();
      }, 1000);
    });
  },
  
  sendPhoneVerification: async (phone) => {
    return new Promise((resolve, reject) => {
      // Simulate sending SMS verification
      setTimeout(() => {
        if (mockAuth.currentUser) {
          const user = mockUsers.find(u => u.uid === mockAuth.currentUser.uid);
          if (user) {
            // Generate a 6-digit OTP
            const phoneOTP = Math.floor(100000 + Math.random() * 900000).toString();
            user.phoneOTP = phoneOTP;
            user.phoneOTPExpiry = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 minutes
            user.phone = phone;
            
            // In a real app, this would send an SMS
            console.log(`📱 SMS verification OTP for ${phone}: ${phoneOTP}`);
            alert(`📱 SMS verification OTP sent to ${phone}: ${phoneOTP}`);
          }
        }
        resolve();
      }, 1000);
    });
  },
  
  verifyEmailOTP: async (otp) => {
    return new Promise((resolve, reject) => {
      if (mockAuth.currentUser) {
        const user = mockUsers.find(u => u.uid === mockAuth.currentUser.uid);
        if (user && user.emailOTP === otp && new Date() < new Date(user.emailOTPExpiry)) {
          user.emailVerified = true;
          user.emailOTP = null;
          user.emailOTPExpiry = null;
          resolve();
        } else {
          reject(new Error('Invalid or expired OTP'));
        }
      } else {
        reject(new Error('No user found'));
      }
    });
  },
  
  verifyPhoneOTP: async (otp) => {
    return new Promise((resolve, reject) => {
      if (mockAuth.currentUser) {
        const user = mockUsers.find(u => u.uid === mockAuth.currentUser.uid);
        if (user && user.phoneOTP === otp && new Date() < new Date(user.phoneOTPExpiry)) {
          user.phoneVerified = true;
          user.phoneOTP = null;
          user.phoneOTPExpiry = null;
          resolve();
        } else {
          reject(new Error('Invalid or expired OTP'));
        }
      } else {
        reject(new Error('No user found'));
      }
    });
  },
  
  updateProfile: async (updates) => {
    if (mockAuth.currentUser) {
      const user = mockUsers.find(u => u.uid === mockAuth.currentUser.uid);
      if (user) {
        Object.assign(user, updates);
        mockAuth.currentUser = { ...mockAuth.currentUser, ...updates };
      }
    }
  }
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [useMockAuth, setUseMockAuth] = useState(true); // Start with mock auth for development
  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4000/api';

  const signup = async (email, password, displayName, phone, role = 'customer') => {
    try {
      // Create user in backend MongoDB
      const response = await axios.post(`${API_BASE_URL}/signup`, {
        displayName,
        email,
        phone: phone || null,
        password
      });

      // Store user data and token in localStorage for session management
      const userData = {
        id: response.data.id,
        displayName: response.data.displayName,
        email: response.data.email,
        phone: response.data.phone,
        role: response.data.role,
        createdAt: response.data.createdAt
      };
      
      localStorage.setItem('user', JSON.stringify(userData));
      setCurrentUser(userData);
      
      return userData;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      // Use database authentication
      const response = await axios.post(`${API_BASE_URL}/login`, {
        email,
        password
      });

      // Store user data and token in localStorage for session management
      const userData = {
        id: response.data.user.id,
        displayName: response.data.user.displayName,
        email: response.data.user.email,
        phone: response.data.user.phone,
        role: response.data.user.role,
        createdAt: response.data.user.createdAt,
        token: response.data.token
      };
      
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('token', response.data.token);
      setCurrentUser(userData);
      
      return userData;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Track logout activity if user is logged in
      if (currentUser?.id) {
        try {
          await axios.post(`${API_BASE_URL}${ADMIN_CONFIG.endpoints.logout}`, {
            userId: currentUser.id
          });
        } catch (error) {
          console.error('Error tracking logout:', error);
          // Don't throw error, just log it
        }
      }

      // Clear user data and token from localStorage
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      setCurrentUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  useEffect(() => {
    // Check for existing session in localStorage
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    if (storedUser && storedToken) {
      try {
        const userData = JSON.parse(storedUser);
        setCurrentUser(userData);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    
    setLoading(false);
  }, []);


  const value = {
    currentUser,
    signup,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
