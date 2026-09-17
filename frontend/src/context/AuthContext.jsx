import React, { createContext, useContext, useState, useEffect } from 'react';
import { registerUser, loginUser, logoutUser, getCurrentUser } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('udaan_token') || '');
  const [user, setUser] = useState(() => localStorage.getItem('udaan_user') || '');
  const [loading, setLoading] = useState(false);
  const [initialCheckDone, setInitialCheckDone] = useState(false);
  const [error, setError] = useState('');

  // Check existing session on mount via /auth/me
  useEffect(() => {
    async function checkExistingSession() {
      try {
        const savedToken = localStorage.getItem('udaan_token');
        const res = await getCurrentUser(savedToken || undefined);
        if (res && res.success && res.user) {
          setUser(res.user.username);
          localStorage.setItem('udaan_user', res.user.username);
        }
      } catch (err) {
        // Session not active or cookie missing
        if (!localStorage.getItem('udaan_token')) {
          setUser('');
          setToken('');
        }
      } finally {
        setInitialCheckDone(true);
      }
    }
    checkExistingSession();
  }, []);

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
      const accessToken = data.access_token || '';
      const loggedUser = data.user?.username || username;

      setToken(accessToken);
      setUser(loggedUser);

      if (accessToken) {
        localStorage.setItem('udaan_token', accessToken);
      }
      localStorage.setItem('udaan_user', loggedUser);

      return { success: true, token: accessToken, user: loggedUser };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await logoutUser(token).catch(() => {});
    } finally {
      setToken('');
      setUser('');
      setError('');
      localStorage.removeItem('udaan_token');
      localStorage.removeItem('udaan_user');
      setLoading(false);
    }
  };

  const getAuthHeaders = () => {
    if (!token) return {};
    return {
      Authorization: `Bearer ${token}`,
    };
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!user || !!token,
        loading,
        initialCheckDone,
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
