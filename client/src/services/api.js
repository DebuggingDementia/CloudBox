import axios from 'axios'

// Central Axios instance. The real backend will live at VITE_API_URL; until
// then the services fall back to mock data so the UI is fully functional.
const baseURL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})

// Attach JWT (when real auth lands) to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cloudbox_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Normalize errors for callers.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      message: error?.response?.data?.message || error?.message || 'Request failed',
      status: error?.response?.status || 0,
      data: error?.response?.data || null,
    }
    return Promise.reject(normalized)
  },
)

export default api
