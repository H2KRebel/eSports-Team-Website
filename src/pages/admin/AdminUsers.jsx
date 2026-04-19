import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { apiFetch } from '../../api/client'
import './Admin.css'

export default function AdminUsers() {
  const { isAdmin } = useAuth()
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({ email: '', password: '', role: 'editor', name: '' })
  const [error, setError] = useState('')

  async function load() {
    const res = await apiFetch('/api/admin/users')
    setUsers(res.users || [])
  }

  useEffect(() => {
    if (!isAdmin) return
    load().catch((e) => setError(e.message))
  }, [isAdmin])

  if (!isAdmin) {
    return <Navigate to="/admin" replace />
  }

  async function createUser(e) {
    e.preventDefault()
    setError('')
    try {
      await apiFetch('/api/admin/users', { method: 'POST', json: form })
      setForm({ email: '', password: '', role: 'editor', name: '' })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function setRole(id, role) {
    setError('')
    try {
      await apiFetch(`/api/admin/users/${id}`, { method: 'PATCH', json: { role } })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this user?')) return
    setError('')
    try {
      await apiFetch(`/api/admin/users/${id}`, { method: 'DELETE' })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <h1 className="admin-page-title">Users</h1>
      <p className="admin-page-sub">Admins can invite editors. Editors can manage content but not accounts.</p>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-panel">
        <h3>Create user</h3>
        <form onSubmit={createUser}>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div className="admin-field">
              <label>Temporary password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            <div className="admin-field">
              <label>Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="editor">editor</option>
                <option value="admin">admin</option>
              </select>
            </div>
            <div className="admin-field">
              <label>Name (optional)</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
          </div>
          <div className="admin-actions">
            <button type="submit" className="admin-btn primary">
              Create
            </button>
          </div>
        </form>
      </div>

      <div className="admin-panel">
        <h3>Accounts ({users.length})</h3>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Role</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.email}</td>
                  <td>
                    <select
                      value={u.role}
                      onChange={(e) => setRole(u._id, e.target.value)}
                      style={{
                        background: 'var(--dark-bg)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 8,
                        padding: '0.35rem 0.5rem',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <option value="editor">editor</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    <button type="button" className="admin-btn danger" onClick={() => remove(u._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
