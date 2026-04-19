import { useEffect, useState } from 'react'
import { apiFetch, publicUrl } from '../../api/client'
import './Admin.css'

const emptyForm = {
  game: 'Valorant',
  name: '',
  role: '',
  imageUrl: '',
  imageEmoji: '👤',
  achievementsText: '',
  sortOrder: 0,
}

export default function AdminPlayers() {
  const [players, setPlayers] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  async function load() {
    const res = await apiFetch('/api/players')
    setPlayers(res.players || [])
  }

  useEffect(() => {
    load().catch((e) => setError(e.message))
  }, [])

  function startEdit(p) {
    setEditingId(p._id)
    setForm({
      game: p.game,
      name: p.name,
      role: p.role,
      imageUrl: p.imageUrl || '',
      imageEmoji: p.imageEmoji || '👤',
      achievementsText: (p.achievements || []).join('\n'),
      sortOrder: p.sortOrder ?? 0,
    })
  }

  function reset() {
    setEditingId(null)
    setForm(emptyForm)
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    const achievements = form.achievementsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
    const payload = {
      game: form.game,
      name: form.name,
      role: form.role,
      imageUrl: form.imageUrl,
      imageEmoji: form.imageEmoji,
      achievements,
      sortOrder: Number(form.sortOrder) || 0,
    }
    try {
      if (editingId) {
        await apiFetch(`/api/admin/players/${editingId}`, { method: 'PUT', json: payload })
      } else {
        await apiFetch('/api/admin/players', { method: 'POST', json: payload })
      }
      reset()
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this player?')) return
    setError('')
    try {
      await apiFetch(`/api/admin/players/${id}`, { method: 'DELETE' })
      if (editingId === id) reset()
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <h1 className="admin-page-title">Players</h1>
      <p className="admin-page-sub">Roster entries shown on the public team page, grouped by game.</p>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-panel">
        <h3>{editingId ? 'Edit player' : 'Add player'}</h3>
        <form onSubmit={save}>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label>Game</label>
              <input
                value={form.game}
                onChange={(e) => setForm({ ...form, game: e.target.value })}
                required
              />
            </div>
            <div className="admin-field">
              <label>Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="admin-field">
              <label>Role</label>
              <input
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />
            </div>
            <div className="admin-field">
              <label>Sort order</label>
              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Image URL (optional)</label>
              <input
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="/uploads/..."
              />
            </div>
            <div className="admin-field">
              <label>Fallback emoji</label>
              <input
                value={form.imageEmoji}
                onChange={(e) => setForm({ ...form, imageEmoji: e.target.value })}
              />
            </div>
            <div className="admin-field" style={{ gridColumn: '1 / -1' }}>
              <label>Achievements (one per line)</label>
              <textarea
                value={form.achievementsText}
                onChange={(e) => setForm({ ...form, achievementsText: e.target.value })}
              />
            </div>
          </div>
          <div className="admin-actions">
            <button type="submit" className="admin-btn primary">
              {editingId ? 'Save changes' : 'Create player'}
            </button>
            {editingId && (
              <button type="button" className="admin-btn ghost" onClick={reset}>
                Cancel edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-panel">
        <h3>All players ({players.length})</h3>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Game</th>
                <th>Name</th>
                <th>Role</th>
                <th>Preview</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p._id}>
                  <td>{p.game}</td>
                  <td>{p.name}</td>
                  <td>{p.role}</td>
                  <td>
                    {p.imageUrl ? (
                      <img
                        src={publicUrl(p.imageUrl)}
                        alt=""
                        width={36}
                        height={36}
                        style={{ borderRadius: 8, objectFit: 'cover' }}
                      />
                    ) : (
                      <span>{p.imageEmoji || '👤'}</span>
                    )}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button type="button" className="admin-btn ghost" onClick={() => startEdit(p)}>
                        Edit
                      </button>
                      <button type="button" className="admin-btn danger" onClick={() => remove(p._id)}>
                        Delete
                      </button>
                    </div>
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
