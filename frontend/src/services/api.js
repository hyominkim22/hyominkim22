import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Scrapbook API
export const scrapbookAPI = {
  // Get all scrapbooks with optional filters
  getAll: (params = {}) => api.get('/scrapbook/', { params }),

  // Get single scrapbook
  getById: (id) => api.get(`/scrapbook/${id}`),

  // Update scrapbook
  update: (id, data) => api.put(`/scrapbook/${id}`, data),

  // Delete scrapbook
  delete: (id) => api.delete(`/scrapbook/${id}`),

  // Reclassify scrapbook
  reclassify: (id) => api.post(`/scrapbook/${id}/reclassify`),

  // Get categories
  getCategories: () => api.get('/scrapbook/categories/list'),
};

// Upload API
export const uploadAPI = {
  // Upload new scrapbook with image
  upload: (formData) => api.post('/upload/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),

  // Re-run OCR
  rerunOCR: (id) => api.post(`/upload/${id}/reocr`),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;
