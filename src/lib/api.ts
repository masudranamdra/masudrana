import axios from 'axios';

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Crucial for cookie transmission
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach Bearer tokens from localStorage as a fallback
API.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Helper to format local asset URLs or Cloudinary URLs
export const getAssetUrl = (url: string | undefined): string => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const host = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
  return `${host}${url}`;
};

export default API;
