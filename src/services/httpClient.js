import axios from 'axios'
import { env } from '@/config/env'

/**
 * The one Axios instance for the whole app.
 * The API authenticates with an HttpOnly cookie, so cross-port local
 * requests must explicitly include browser credentials.
 */
export const httpClient = axios.create({
  baseURL: env.apiUrl,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // React StrictMode intentionally aborts the first effect request in
    // development - preserve cancellations so callers can ignore them.
    if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
      return Promise.reject(error)
    }
    if (!error.response) {
      console.error('Network error, no response from server')
      return Promise.reject(new Error('Network error, check your connection'))
    }
    return Promise.reject(error)
  },
)

/** Best human-readable message from an API/network error. */
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.error || error?.message || fallback
}

export function isAbortError(error) {
  return error?.name === 'CanceledError' || error?.name === 'AbortError' || error?.code === 'ERR_CANCELED'
}
