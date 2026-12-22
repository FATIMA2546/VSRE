
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Automatically attach token to requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// User Authentication
export const signupUser = (data) => {
  return API.post('/auth/signup', data);
};

export const loginUser = (data) => {
  return API.post('/auth/login', data);
};

// Dashboard
export const fetchDashboard = () => {
  return API.get('/ai/dashboard');
};

// AI Video Processing
export const processVideoAI = (data) => {
  return API.post('/ai/process', data);
};
