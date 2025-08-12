import axios from 'axios';

const API_BASE = process.env.REACT_APP_API || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
});

// Add auth token to headers
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
