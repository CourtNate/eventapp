import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user from localStorage on initial render
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
      // Set axios default headers
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    
    setIsLoading(false);
  }, []);

  // Register user
  const register = async (userData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, this would be a call to your backend API
      // const res = await axios.post('/api/users/register', userData);
      
      // For demo purposes, simulate a successful registration
      const res = {
        data: {
          user: {
            id: 'user_' + Date.now(),
            name: userData.name,
            email: userData.email,
            createdAt: new Date().toISOString()
          },
          token: 'demo_token_' + Math.random().toString(36).substring(2)
        }
      };
      
      // Store user data and token in localStorage
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('token', res.data.token);
      
      // Set axios default headers
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      
      setUser(res.data.user);
      setIsAuthenticated(true);
      setIsLoading(false);
      
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      setIsLoading(false);
      throw err;
    }
  };

  // Login user
  const login = async (userData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real app, this would be a call to your backend API
      // const res = await axios.post('/api/users/login', userData);
      
      // For demo purposes, simulate a successful login
      const res = {
        data: {
          user: {
            id: 'user_' + Date.now(),
            name: 'Demo User',
            email: userData.email,
            createdAt: new Date().toISOString()
          },
          token: 'demo_token_' + Math.random().toString(36).substring(2)
        }
      };
      
      // Store user data and token in localStorage
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('token', res.data.token);
      
      // Set axios default headers
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      
      setUser(res.data.user);
      setIsAuthenticated(true);
      setIsLoading(false);
      
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      setIsLoading(false);
      throw err;
    }
  };

  // Logout user
  const logout = () => {
    // Remove user data and token from localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    
    // Remove axios default headers
    delete axios.defaults.headers.common['Authorization'];
    
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        error,
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;