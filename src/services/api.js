import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  const businessId = localStorage.getItem('businessId');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (businessId) config.headers['x-business-id'] = businessId;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('businessId');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  },
);

export default api;
