import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
})

// Add API key to all requests
api.interceptors.request.use((config) => {
  const apiKey = localStorage.getItem('edu_arena_api_key')
  if (apiKey) {
    config.headers['X-API-Key'] = apiKey
  }
  return config
})

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear invalid API key
      localStorage.removeItem('edu_arena_api_key')
      window.location.reload()
    }
    return Promise.reject(error)
  }
)

export const courseService = {
  getCourses: async () => {
    try {
      const response = await api.get('/courses')
      return response.data.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch courses')
    }
  },

  getCourse: async (id) => {
    try {
      const response = await api.get(`/courses/${id}`)
      return response.data.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch course')
    }
  },

  createCourse: async (courseData) => {
    try {
      const response = await api.post('/courses', courseData)
      return response.data.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create course')
    }
  }
}

export default api