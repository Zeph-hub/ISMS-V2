import axios from 'axios';

// service base URLs
export const STUDENT_BASE = import.meta.env.VITE_STUDENT_BASE || 'http://localhost:8005/api';
export const STAFF_BASE = import.meta.env.VITE_STAFF_BASE || 'http://localhost:8006/api';
export const AUTH_BASE = import.meta.env.VITE_AUTH_BASE || 'http://localhost:8001/api';
export const API_BASE = import.meta.env.VITE_API_BASE || null;

// shared axios instance; callers may specify full URL or rely on base variables
const instance = axios.create();

// attach token header
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;
