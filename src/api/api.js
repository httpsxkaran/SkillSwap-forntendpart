import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
})

// Auto-attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('ss_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Auto-handle 401 — token expired
API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ss_token')
      localStorage.removeItem('ss_user')
    }
    return Promise.reject(err)
  }
)

export default API
