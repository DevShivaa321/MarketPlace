import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true
});

// Auth APIs
export const signup = (userData) => API.post('/auth/signup', userData);
export const login = (userData) => API.post('/auth/login', userData);
export const logout = () => API.post('/auth/logout');
export const getMe = () => API.get('/auth/me');

// Product APIs
export const createProduct = (formData) => API.post('/products', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const getAllProducts = () => API.get('/products');
export const getProduct = (id) => API.get(`/products/${id}`);
export const deleteProduct = (id) => API.delete(`/products/${id}`);