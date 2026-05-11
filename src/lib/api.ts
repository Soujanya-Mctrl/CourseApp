import axios from 'axios';

// Replace with your actual API base URL
const API_BASE_URL = 'https://api.example.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptors here (e.g., for auth tokens)
api.interceptors.request.use(async (config) => {
  // Example: Add auth token from SecureStore if available
  // const token = await SecureStore.getItemAsync('userToken');
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
