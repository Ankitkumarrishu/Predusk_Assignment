import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tokens, setTokens] = useState({
    accessToken: localStorage.getItem('accessToken')
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Configure axios defaults
  useEffect(() => {
    if (tokens.accessToken) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${tokens.accessToken}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [tokens.accessToken]);

  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      if (tokens.accessToken) {
        try {
          // Try to fetch profile to verify token is valid
          const response = await axios.get('/api/profile');
          setUser({ email: response.data.email, name: response.data.name });
        } catch (error) {
          if (error.response?.status === 401) {
            logout();
          }
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      setError(null);
      const response = await axios.post('/api/auth/login', { email, password });
      
      const { user: userData, accessToken } = response.data;
      
      // Store token in localStorage
      localStorage.setItem('accessToken', accessToken);
      
      // Update state
      setTokens({ accessToken });
      setUser(userData);
      
      // Set axios default header
      axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      
      return { success: true, user: userData };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Register function
  const register = async (email, password) => {
    try {
      setError(null);
      const response = await axios.post('/api/auth/signup', { email, password });
      
      const { user: userData, accessToken } = response.data;
      
      // Store token in localStorage
      localStorage.setItem('accessToken', accessToken);
      
      // Update state
      setTokens({ accessToken });
      setUser(userData);
      
      // Set axios default header
      axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      
      return { success: true, user: userData };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Logout function
  const logout = async () => {
    // Clear tokens and user data
    localStorage.removeItem('accessToken');
    setTokens({ accessToken: null });
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  // Clear error
  const clearError = () => setError(null);

  const value = {
    user,
    tokens,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
    isAuthenticated: !!user && !!tokens.accessToken
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
