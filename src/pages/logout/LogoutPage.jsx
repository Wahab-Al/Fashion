import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { logoutUser } from '@/services/authService'
import { useAuth } from '@/features/auth/useAuth'

/**
 * Route kept for backwards compatibility (/logout links).
 * Previously this page cleared a `currentUser` localStorage key that
 * nothing read anymore; it now goes through the real auth flow.
 */
export default function LogoutPage() {
  const navigate = useNavigate()
  const { logout } = useAuth()

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        await logoutUser()
      } catch {
        // Local session is cleared regardless of the network result.
      }
      if (cancelled) return
      logout()
      navigate('/login', { replace: true })
    })()
    return () => { cancelled = true }
  }, [navigate, logout])

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark text-light">
      <div className="text-center">
        <div className="spinner-border text-primary mb-3" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
        <h2 className="fw-bold">Logging out…</h2>
        <p className="text-secondary">Cleaning up your session, please wait.</p>
      </div>
    </div>
  )
}
