import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
};

// Artwork endpoints
export const artworkAPI = {
  getAll: (params) => api.get('/artworks', { params }),
  getById: (id) => api.get(`/artworks/${id}`),
  search: (keyword, params) => api.get('/artworks/search', { params: { keyword, ...params } }),
  getByCategory: (category, params) => api.get(`/artworks/category/${category}`, { params }),
  getByMedium: (medium, params) => api.get(`/artworks/medium/${medium}`, { params }),
  getByPriceRange: (minPrice, maxPrice, params) => 
    api.get('/artworks/price-range', { params: { minPrice, maxPrice, ...params } }),
  getFeatured: (params) => api.get('/artworks/featured', { params }),
  getLatest: (params) => api.get('/artworks/latest', { params }),
  getTopRated: (params) => api.get('/artworks/top-rated', { params }),
  getCategories: () => api.get('/artworks/categories'),
  getMediums: () => api.get('/artworks/mediums'),
  create: (artworkData, imageFile, artistId) => {
    const formData = new FormData();
    formData.append('artwork', JSON.stringify(artworkData));
    if (imageFile) {
      formData.append('image', imageFile);
    }
    formData.append('artistId', artistId);
    return api.post('/artworks', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  update: (id, artworkData, imageFile) => {
    const formData = new FormData();
    formData.append('artwork', JSON.stringify(artworkData));
    if (imageFile) {
      formData.append('image', imageFile);
    }
    return api.put(`/artworks/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  delete: (id) => api.delete(`/artworks/${id}`),
};

// Cart endpoints
export const cartAPI = {
  getCart: () => api.get('/cart'),
  addToCart: (artworkId, quantity) => api.post('/cart/add', { artworkId, quantity }),
  updateCartItem: (itemId, quantity) => api.put(`/cart/items/${itemId}`, { quantity }),
  removeFromCart: (itemId) => api.delete(`/cart/items/${itemId}`),
  clearCart: () => api.delete('/cart/clear'),
};

// Order endpoints
export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrders: () => api.get('/orders'),
  getOrderById: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
};

// Review endpoints
export const reviewAPI = {
  getByArtwork: (artworkId) => api.get(`/reviews/artwork/${artworkId}`),
  create: (reviewData) => api.post('/reviews', reviewData),
  update: (id, reviewData) => api.put(`/reviews/${id}`, reviewData),
  delete: (id) => api.delete(`/reviews/${id}`),
};

// Admin endpoints
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  updateUser: (id, userData) => api.put(`/admin/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getOrders: () => api.get('/admin/orders'),
  updateOrder: (id, orderData) => api.put(`/admin/orders/${id}`, orderData),
};

export default api;
