import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('impactly_user');
      if (savedUser) {
        return JSON.parse(savedUser);
      }
      // Backward compatibility with previous schema
      const legacyId = localStorage.getItem('ongID');
      const legacyName = localStorage.getItem('ong_name');
      if (legacyId && legacyName) {
        return {
          id: legacyId,
          name: legacyName,
          email: `${legacyName.toLowerCase().replace(/\s+/g, '')}@impactly.org`,
          username: legacyName.toLowerCase().replace(/\s+/g, '')
        };
      }
    } catch (e) {
      console.error('Failed to parse saved user:', e);
    }
    return null;
  });

  const [loading, setLoading] = useState(false);

  const isAuthenticated = !!user;

  const login = async (identifier, password) => {
    setLoading(true);
    try {
      const payload = { email: identifier, password };
      // Also support legacy ID login if password not provided
      if (!password) {
        payload.id = identifier;
      }
      const response = await api.post('/sessions', payload);
      const userData = response.data;

      // Persist to localStorage
      localStorage.setItem('impactly_token', userData.id);
      localStorage.setItem('impactly_user', JSON.stringify(userData));
      // Backward compatibility keys
      localStorage.setItem('ongID', userData.id);
      localStorage.setItem('ong_name', userData.name);

      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
      const message =
        error.response?.data?.error || 'Invalid credentials. Please verify your details.';
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const response = await api.post('/ongs', formData);
      const userData = response.data;

      // Persist to localStorage
      localStorage.setItem('impactly_token', userData.id);
      localStorage.setItem('impactly_user', JSON.stringify(userData));
      localStorage.setItem('ongID', userData.id);
      localStorage.setItem('ong_name', userData.name);

      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
      const message =
        error.response?.data?.error || 'Failed to create account. Please try again.';
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const updateUser = (updatedFields) => {
    setUser((prev) => {
      const next = { ...prev, ...updatedFields };
      localStorage.setItem('impactly_user', JSON.stringify(next));
      if (next.name) {
        localStorage.setItem('ong_name', next.name);
      }
      return next;
    });
  };

  const logout = () => {
    localStorage.removeItem('impactly_token');
    localStorage.removeItem('impactly_user');
    localStorage.removeItem('ongID');
    localStorage.removeItem('ong_name');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        updateUser,
        logout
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
