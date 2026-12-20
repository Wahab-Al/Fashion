import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { loginUser, registerUser } from '@/services/authService'
import { getErrorMessage } from '@/services/httpClient'
import { notifyDone } from '@/lib/notify'
import { useAuth } from '@/features/auth/useAuth'

const FIELDS = {
  login: [
    { name: 'email', label: 'Email address', type: 'email', placeholder: 'Enter email', autoComplete: 'email' },
    { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter password', autoComplete: 'current-password' },
  ],
  register: [
    { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter name', autoComplete: 'given-name', colClass: 'col-12 col-sm-6' },
    { name: 'surname', label: 'Surname', type: 'text', placeholder: 'Enter surname', autoComplete: 'family-name', colClass: 'col-12 col-sm-6' },
    { name: 'email', label: 'Email address', type: 'email', placeholder: 'Enter email', autoComplete: 'email' },
    { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter password', autoComplete: 'new-password' },
  ],
}

const CONFIG = {
  login: {
    title: 'Welcome Back',
    submitLabel: 'Sign In',
    successTitle: 'Login successful!',
    fallbackError: 'Invalid email or password',
    footerText: 'No account yet?',
    footerLink: { to: '/register', label: 'Sign Up' },
    submit: loginUser,
    initialValues: { email: '', password: '' },
  },
  register: {
    title: 'Create Account',
    submitLabel: 'Sign Up',
    successTitle: 'Registration successful!',
    successText: 'Welcome to Fashion Store',
    fallbackError: 'Registration failed. Please try again',
    footerText: 'Already have an account?',
    footerLink: { to: '/login', label: 'Sign In' },
    submit: registerUser,
    initialValues: { name: '', surname: '', email: '', password: '' },
  },
}

/**
 * One form component for both auth pages (previously two full copies
 * of the same state/submit/error/JSX logic).
 */
export default function AuthForm({ mode }) {
  const config = CONFIG[mode]
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [values, setValues] = useState(config.initialValues)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const from = location.state?.from || '/'

  const handleChange = (field) => (event) => {
    const value = field.name === 'email' ? event.target.value.toLowerCase() : event.target.value
    setValues((prev) => ({ ...prev, [field.name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      const user = await config.submit(values)
      login(user)
      await notifyDone(config.successTitle, config.successText)
      navigate(from)
    } catch (err) {
      setError(getErrorMessage(err, config.fallbackError))
    } finally {
      setIsSubmitting(false)
    }
  }

  const nameFields = FIELDS[mode].filter((field) => field.colClass)
  const otherFields = FIELDS[mode].filter((field) => !field.colClass)

  const renderField = (field) => (
    <div className={field.colClass ?? 'mb-3 auth-input-group'}>
      <label htmlFor={`auth-${field.name}`} className="form-label">{field.label}</label>
      <input
        id={`auth-${field.name}`}
        type={field.type}
        className="form-control auth-inp"
        placeholder={field.placeholder}
        autoComplete={field.autoComplete}
        required
        value={values[field.name]}
        onChange={handleChange(field)}
      />
    </div>
  )

  return (
    <form
      className={`border border-1 m-auto p-4 rounded-4 auth-form-box shadow-lg ${mode === 'register' ? 'auth-form-box--wide text-light fw-bolder' : ''}`}
      onSubmit={handleSubmit}
    >
      <h2 className="text-center mb-4 auth-title">{config.title}</h2>
      {error && (
        <div className="alert alert-danger py-2 mb-3 text-center small" role="alert">
          {error}
        </div>
      )}

      {nameFields.length > 0 && (
        <div className="row g-3 mb-3 auth-input-group">{nameFields.map(renderField)}</div>
      )}
      {otherFields.map(renderField)}

      {mode === 'login' && (
        <div className="mb-3 form-check auth-input-group d-flex align-items-center">
          <input type="checkbox" className="form-check-input bg-dark me-2" id="rememberMe" />
          <label className="form-check-label fw-normal text-secondary" htmlFor="rememberMe">Remember Me</label>
        </div>
      )}

      <button type="submit" disabled={isSubmitting} className="btn btn-dark w-100 text-uppercase auth-submit-btn py-2">
        {isSubmitting ? 'Please wait…' : config.submitLabel}
      </button>
      <div className="mt-3 text-center text-secondary fw-normal">
        {config.footerText}{' '}
        <Link to={config.footerLink.to} className="auth-link text-decoration-none">{config.footerLink.label}</Link>
      </div>
    </form>
  )
}
