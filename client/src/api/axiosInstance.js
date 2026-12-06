import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
})

api.interceptors.request.use((config) => {
  const token = window.localStorage.getItem('northstar_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => {
    if (
      typeof response.data === 'string' &&
      /^\s*(<!doctype html|<html)/i.test(response.data)
    ) {
      return Promise.reject(new Error(
        'The API returned an HTML page. Set VITE_API_BASE_URL to the deployed backend URL ending in /api, then redeploy the client.',
      ))
    }
    return response
  },
  (error) => {
    const requestUrl = error.config?.url || ''
    if (
      error.response?.status === 401 &&
      !requestUrl.includes('/auth/login') &&
      window.localStorage.getItem('northstar_token')
    ) {
      window.localStorage.removeItem('northstar_token')
      window.localStorage.removeItem('northstar_user')
      window.dispatchEvent(new Event('northstar:session-expired'))
    }
    return Promise.reject(error)
  },
)

export const getErrorMessage = (error, fallback = 'Something went wrong. Please try again.') =>
  error.response?.data?.message || error.message || fallback

export default api