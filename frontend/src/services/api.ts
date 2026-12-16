import axios from 'axios'

type HealthResponse = {
  status: string
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

export const getHealth = () => api.get<HealthResponse>('/health')

export const createMatch = (match: unknown) => api.post('/matches', match)
export const recordBall = (matchId: string, event: unknown) => api.post(`/matches/${matchId}/balls`, event)
export const undoBall = (matchId: string) => api.post(`/matches/${matchId}/undo`)
export const getMatch = (matchId: string) => api.get(`/matches/${matchId}`)

export default api
