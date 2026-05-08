// import axios from 'axios';

// const BASE_URL = 'http://localhost:3000/api';
const BASE_URL = 'https://coaching-website-omyr.onrender.com/api';


/**
 * Centralized fetch helper that automatically attaches the JWT token
 * and formats the request body / headers properly.
 */
const fetchApi = async (endpoint, options = {}) => {
  const token = localStorage.getItem('adminToken');
  const headers = { ...options.headers };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // If we are passing FormData (e.g., uploading images), let the browser 
  // automatically set the Content-Type boundary. Otherwise, assume JSON.
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = headers['Content-Type'] || 'application/json';
    if (options.body && typeof options.body === 'object') {
      options.body = JSON.stringify(options.body);
    }
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API request failed with status ${response.status}`);
  }

  return response.json();
};

// --- ENDPOINTS ---

export const adminAPI = {
  login: (credentials) => fetchApi('/admin/admin-login', { method: 'POST', body: credentials }),
  updatePassword: (data) => fetchApi('/admin/update-password', { method: 'POST', body: data }),
};

export const testimonialAPI = {
  getAll: () => fetchApi('/testimonials/all-testimonials', { method: 'GET' }),
  add: (formData) => fetchApi('/testimonials/add-testimonial', { method: 'POST', body: formData }),
  delete: (id) => fetchApi(`/testimonials/delete-testimonial/${id}`, { method: 'DELETE' }),
  update: (id, formData) => fetchApi(`/testimonials/update-testimonial/${id}`, { method: 'PATCH', body: formData }),
};

export const courseAPI = {
  getAll: () => fetchApi('/course/get-all-courses', { method: 'GET' }), 
  add: (formData) => fetchApi('/course/add-course', { method: 'POST', body: formData }),
  delete: (id) => fetchApi(`/course/delete-course/${id}`, { method: 'DELETE' }),
 update: (id, formData) => fetchApi(`/course/update-course/${id}`, { method: 'PATCH', body: formData }),
};

export const blogAPI = {
  getAll: () => fetchApi('/blog/get-all-blogs', { method: 'GET' }),
  add: (formData) => fetchApi('/blog/add-blog', { method: 'POST', body: formData }),
  delete: (id) => fetchApi(`/blog/delete-blog/${id}`, { method: 'DELETE' }),
  update: (id, formData) => fetchApi(`/blog/update-blog/${id}`, { method: 'PATCH', body: formData }),
};