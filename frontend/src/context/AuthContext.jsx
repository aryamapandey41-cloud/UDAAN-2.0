import React, { createContext, useContext, useState } from 'react';
import { registerUser, loginUser } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('udaan_token') || '');
  const [user, setUser] = useState(() => localStorage.getItem('udaan_user') || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const register = async (username, password) => {
    setLoading(true);
    setError('');
    try {
      const data = await registerUser(username, password);
      return { success: true, data };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    setLoading(true);
    setError('');
    try {
      const data = await loginUser(username, password);
      const accessToken = data.access_token;
      
      setToken(accessToken);
      setUser(username);

      localStorage.setItem('udaan_token', accessToken);
      localStorage.setItem('udaan_user', username);

      return { success: true, token: accessToken };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken('');
    setUser('');
    setError('');
    localStorage.removeItem('udaan_token');
    localStorage.removeItem('udaan_user');
  };

  const getAuthHeaders = () => {
    if (!token) return {};
    return {
      'Authorization': `Bearer ${token}`
    };
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!token,
        loading,
        error,
        setError,
        register,
        login,
        logout,
        getAuthHeaders,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

