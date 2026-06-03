import api from './api.js';

// ── Auth API ──────────────────────────────────────────────

export const authAPI = {
  register: (data) => api.post('/auth/register', data).then((res) => res.data),
  login: (data) => api.post('/auth/login', data).then((res) => res.data),
  getMe: () => api.get('/auth/me').then((res) => res.data),
};

// ── Posts API ─────────────────────────────────────────────

export const postsAPI = {
  getAll: (params) => api.get('/posts', { params }).then((res) => res.data),
  getBySlug: (slug) => api.get(`/posts/slug/${slug}`).then((res) => res.data),
  getById: (id) => api.get(`/posts/${id}`).then((res) => res.data),
  getMyPosts: (params) => api.get('/posts/user/my', { params }).then((res) => res.data),
  create: (data) => api.post('/posts', data).then((res) => res.data),
  update: (id, data) => api.put(`/posts/${id}`, data).then((res) => res.data),
  delete: (id) => api.delete(`/posts/${id}`).then((res) => res.data),
};

// ── Comments API ──────────────────────────────────────────

export const commentsAPI = {
  getByPost: (postId) => api.get(`/posts/${postId}/comments`).then((res) => res.data),
  create: (postId, data) => api.post(`/posts/${postId}/comments`, data).then((res) => res.data),
  delete: (postId, commentId) => api.delete(`/posts/${postId}/comments/${commentId}`).then((res) => res.data),
};
