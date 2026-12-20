import { httpClient } from './httpClient'

export async function registerUser(userData) {
  const { data } = await httpClient.post('/auth/register', userData)
  return data?.data?.user ?? null
}

export async function loginUser(credentials) {
  const { data } = await httpClient.post('/auth/login', credentials)
  return data?.data?.user ?? null
}

export const logoutUser = () => httpClient.post('/auth/logout')
export const logoutAllUsers = () => httpClient.post('/auth/logoutAll')

/** Current session user from the HttpOnly cookie, or null when signed out. */
export async function fetchCurrentUser({ signal } = {}) {
  const { data } = await httpClient.get('/users/me', { signal })
  return data?.data ?? null
}
