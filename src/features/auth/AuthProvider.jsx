import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchCurrentUser } from '@/services/authService'
import { AuthContext } from './auth-context'

const USER_COOKIE = 'userName'

function clearUserCookie() {
  document.cookie = `${USER_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; samesite=lax`
}

/**
 * Session state. The API owns authentication via an HttpOnly cookie;
 * the readable `userName` cookie is only a display hint for the header.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchCurrentUser()
      .then((currentUser) => setUser(currentUser))
      .catch(() => {
        setUser(null)
        clearUserCookie()
      })
      .finally(() => setIsLoading(false))
  }, [])

  const login = useCallback((userData) => {
    document.cookie = `${USER_COOKIE}=${encodeURIComponent(userData.name)}; path=/; samesite=lax`
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    clearUserCookie()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, isLoading, login, logout }), [user, isLoading, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
