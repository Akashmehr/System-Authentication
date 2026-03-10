import axios from 'axios';

// Axios instance — base URL from .env
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Auto-attach JWT to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Auth Calls ─────────────────────────────────────────────────
export const registerUser   = (data)          => API.post('/auth/register', data);
export const loginUser      = (data)          => API.post('/auth/login', data);
export const forgotPassword = (data)          => API.post('/auth/forgot-password', data);
export const resetPassword  = (token, data)   => API.put(`/auth/reset-password/${token}`, data);
export const getMe          = ()              => API.get('/auth/me');

export default API;
