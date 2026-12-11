
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { BookOpen, LockKeyhole, Mail, User } from 'lucide-react'
import { registerUser } from '../services/authService'
import { useAuth } from '../context/useAuth'

function RegisterPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    setLoading(true)

    try {
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      })

      navigate('/login', {
        replace: true,
        state: {
          message: 'Registration successful. Please sign in.',
        },
      })
    } catch (err) {
      setError(err.message || 'Unable to create your account.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-brand">
          <BookOpen size={25} />
          <span>Chapter & Co.</span>
        </Link>

        <div className="auth-heading">
          <p className="section-eyebrow">JOIN OUR COMMUNITY</p>
          <h1>Create your account</h1>
          <p>Start discovering and saving books you love.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <label htmlFor="name">Full name</label>
          <div className="auth-input-wrap">
            <User size={18} />
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              autoComplete="name"
              maxLength={100}
              required
            />
          </div>

          <label htmlFor="email">Email address</label>
          <div className="auth-input-wrap">
            <Mail size={18} />
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              maxLength={150}
              required
            />
          </div>

          <label htmlFor="password">Password</label>
          <div className="auth-input-wrap">
            <LockKeyhole size={18} />
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="At least 8 characters"
              autoComplete="new-password"
              minLength={8}
              maxLength={72}
              required
            />
          </div>

          <label htmlFor="confirmPassword">Confirm password</label>
          <div className="auth-input-wrap">
            <LockKeyhole size={18} />
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Enter your password again"
              autoComplete="new-password"
              minLength={8}
              maxLength={72}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>

        <Link to="/" className="auth-back-link">
          Back to the library
        </Link>
      </div>
    </main>
  )
}

export default RegisterPage
