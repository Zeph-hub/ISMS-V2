import React, { createContext, useState, useEffect } from 'react';
import axios, { AUTH_BASE } from './api';

export const AuthContext = createContext(null);

function parseUserIdFromToken(token) {
  if (!token) return null;
  const parts = token.split('_');
  if (parts.length < 3) return null;
  const id = parseInt(parts[2], 10);
  return Number.isNaN(id) ? null : id;
}

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('access_token') || '');
  const [user, setUser] = useState(null);
  const [permissions, setPermissions] = useState([]);

  // attach token to axios default header when it changes
  useEffect(() => {
    if (token) {
      localStorage.setItem('access_token', token);
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      localStorage.removeItem('access_token');
      delete axios.defaults.headers.common.Authorization;
    }
  }, [token]);

  useEffect(() => {
    // if token present but user not loaded, fetch profile
    const loadUser = async () => {
      const userId = parseUserIdFromToken(token);
      if (userId && !user) {
        try {
          const res = await axios.get(`${AUTH_BASE}/auth/users/${userId}`);
          setUser(res.data);
          setPermissions(res.data.permissions || []);
        } catch (err) {
          console.error('Failed to fetch user profile', err);
          setToken('');
        }
      }
    };
    if (token) loadUser();
  }, [token, user]);

  const login = async (email, password) => {
    // call auth service via axios (token automatically applied)
    const res = await axios.post(`${AUTH_BASE}/auth/login`, { email, password });
    const { access_token, user: userData } = res.data;
    setToken(access_token);
    if (userData) {
      setUser(userData);
      setPermissions(userData.permissions || []);
    }
    return res.data;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    setPermissions([]);
  };

  return (
    <AuthContext.Provider value={{ token, user, permissions, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
