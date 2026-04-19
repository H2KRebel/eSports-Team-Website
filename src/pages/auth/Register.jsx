import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { getPostAuthPath } from '../../utils/postAuthRedirect'
import '../admin/Admin.css'

export default function Register() {
  const { register, user, ready } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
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
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setPending(true)
    try {
      const u = await register({ email, password, name: name.trim() || undefined })
      navigate(getPostAuthPath(u, from), { replace: true })
    } catch (err) {
      setError(err.message || 'Could not create account')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <h1>Create account</h1>
        <p>New accounts can manage site content as an editor. Admins are invited separately.</p>
        <form onSubmit={onSubmit}>
          <div className="admin-form-grid" style={{ gridTemplateColumns: '1fr' }}>
            <div className="admin-field">
              <label htmlFor="reg-name">Name (optional)</label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="admin-field">
              <label htmlFor="reg-password">Password</label>
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="reg-confirm">Confirm password</label>
              <input
                id="reg-confirm"
                type="password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>
          </div>
          {error && <p className="admin-error">{error}</p>}
          <div className="admin-actions">
            <button type="submit" className="admin-btn primary" disabled={pending}>
              {pending ? 'Creating…' : 'Sign up'}
            </button>
            <Link to="/login" className="admin-btn ghost" state={from ? { from } : undefined}>
              Already have an account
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
