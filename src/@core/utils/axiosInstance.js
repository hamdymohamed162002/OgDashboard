import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL, // Adjust this to your API base URL
  headers: {
    'Content-Type': 'application/json',
    'account-id': '2',
    'api-key': process.env.NEXT_API_KEY || ''
  }
})

// Add an interceptor to include the Authorization header dynamically
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response Interceptor for Error Handling
axiosInstance.interceptors.response.use(
  (response) => {
    // Check if response succeeded as per your API structure
    if (response.status === 200 && response.data?.succeeded === false) {
      return Promise.reject(new Error(response.data.message))
    }
    return response
  },
  (error) => {
    const errorMessage = error.response?.data?.message || error.message
    return Promise.reject(new Error(errorMessage))
  }
)

export default axiosInstance
