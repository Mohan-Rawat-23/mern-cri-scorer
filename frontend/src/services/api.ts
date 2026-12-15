import axios from 'axios'

type HealthResponse = {
  status: string
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

export const getHealth = () => api.get<HealthResponse>('/health')

export default api
