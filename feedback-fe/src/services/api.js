import axios from 'axios'

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

export const feedbackService = {
  getAll: (params = {}) => api.get('/feedback', { params }),
  create: (data) => api.post('/feedback', data),
  getStats: () => api.get('/feedback/stats'),
}
