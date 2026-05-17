import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: (formData) => api.post('/auth/login', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  }),
  signup: (userData) => api.post('/auth/signup', userData),
  me: () => api.get('/auth/me'),
};

export const resumeApi = {
  upload: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  getData: () => api.get('/resume/data'),
};

export const jobsApi = {
  fetchNew: () => api.get('/jobs/fetch'),
  getList: () => api.get('/jobs/list'),
  applyAll: (captcha, expected) => api.post(`/jobs/apply-all?captcha=${captcha}&expected=${expected}`),
};

export default api;
