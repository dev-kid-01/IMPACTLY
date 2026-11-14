import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3333'
});

// Automatically inject Authorization header if logged in
api.interceptors.request.use(config => {
  const token = localStorage.getItem('impactly_token') || localStorage.getItem('ongID');
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

export default api;
