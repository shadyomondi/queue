import axios from 'axios';
// @ts-ignore - AsyncStorage types are included in the package
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Base API URL - Update this for production
// IMPORTANT: Update LOCAL_NETWORK_IP with your computer's IP address
const LOCAL_NETWORK_IP = '10.1.145.122';

const getApiUrl = () => {
  if (__DEV__) {
    if (Platform.OS === 'android') {
      // Try network IP first (works for physical devices and some emulators)
      // If using emulator with adb reverse, change to 'http://localhost:5000/api'
      return `http://${LOCAL_NETWORK_IP}:5000/api`;
    }
    // iOS simulator or web
    return `http://${LOCAL_NETWORK_IP}:5000/api`;
  }
  // Production URL
  return 'https://your-production-api.com/api';
};

const API_BASE_URL = getApiUrl();

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear storage and redirect to login
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('user');
      // You can emit an event here to navigate to login
    }
    return Promise.reject(error);
  }
);

export default api;
export { API_BASE_URL };
