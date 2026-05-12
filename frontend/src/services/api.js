import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

// Attach JWT token to every request if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      window.location.href = '/admin';
    }
    return Promise.reject(error);
  }
);

// Helper: normalize NeDB _id to id
const normalizeId = (item) => item ? { ...item, id: item._id || item.id } : item;
const normalizeList = (items) => (items || []).map(normalizeId);

// ─── Reports ──────────────────────────────────────────────────
export const reportsApi = {
  getAll: async (params = {}) => {
    const res = await api.get('/reports', { params });
    res.data.data = normalizeList(res.data.data);
    return res;
  },
  getById: async (id) => {
    const res = await api.get(`/reports/${id}`);
    res.data.data = normalizeId(res.data.data);
    return res;
  },
  create: (formData) => api.post('/reports', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateStatus: (id, data) => api.put(`/reports/${id}`, data),
  delete: (id) => api.delete(`/reports/${id}`),
  getStats: () => api.get('/reports/stats/summary'),
};

// ─── Info ─────────────────────────────────────────────────────
export const infoApi = {
  getAll: async (params = {}) => {
    const res = await api.get('/info', { params });
    res.data.data = normalizeList(res.data.data);
    return res;
  },
  getById: (id) => api.get(`/info/${id}`),
  create: (data) => api.post('/info', data),
  update: (id, data) => api.put(`/info/${id}`, data),
  delete: (id) => api.delete(`/info/${id}`),
  getContacts: async () => {
    const res = await api.get('/info/contacts/all');
    res.data.data = normalizeList(res.data.data);
    return res;
  },
};

// ─── Auth ─────────────────────────────────────────────────────
export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  changePassword: (data) => api.post('/auth/change-password', data),
};

export default api;
