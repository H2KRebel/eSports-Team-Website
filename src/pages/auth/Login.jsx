import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getPostAuthPath } from '../../utils/postAuthRedirect'
import '../admin/Admin.css'

export default function Login() {
  const { login, user, ready } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  useEffect(() => {
    if (ready && user) {
      navigate(getPostAuthPath(user, from), { replace: true })
    }
  }, [ready, user, navigate, from])

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setPending(true)
    try {
      const u = await login(email, password)
      navigate(getPostAuthPath(u, from), { replace: true })
    } catch (err) {
      setError(err.message || 'Sign in failed')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <h1>Sign in</h1>
        <p>Use your team account email and password. Staff with admin access use the same page.</p>
        <form onSubmit={onSubmit}>
          <div className="admin-form-grid" style={{ gridTemplateColumns: '1fr' }}>
            <div className="admin-field">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="admin-field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          {error && <p className="admin-error">{error}</p>}
          <div className="admin-actions">
            <button type="submit" className="admin-btn primary" disabled={pending}>
              {pending ? 'Signing in…' : 'Sign in'}
            </button>
            <Link to="/register" className="admin-btn ghost" state={from ? { from } : undefined}>
              Create account
            </Link>
            <Link to="/" className="admin-btn ghost">
              Back to site
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
