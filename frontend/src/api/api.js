import axios from 'axios';

// 🌐 عنوان الباك اند - عدله في ملف .env بتاع الفرونت (VITE_API_URL)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_URL });

// 🔐 نضيف الـ token تلقائي مع كل request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
