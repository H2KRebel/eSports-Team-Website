import { useEffect, useState } from 'react'
import { apiFetch } from '../../api/client'
import './Admin.css'

const emptyForm = {
  section: 'upcoming',
  dateLabel: '',
  game: '',
  opponent: '',
  event: '',
  status: 'upcoming',
  scoreTeam: '',
  scoreOpponent: '',
  resultLabel: '',
  bracketTitle: '',
  bracketBody: '',
  sortOrder: 0,
}

export default function AdminMatches() {
  const [matches, setMatches] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  async function load() {
    const res = await apiFetch('/api/matches')
    setMatches(res.matches || [])
  }

  useEffect(() => {
    load().catch((e) => setError(e.message))
  }, [])

  function startEdit(m) {
    setEditingId(m._id)
    setForm({
      section: m.section,
      dateLabel: m.dateLabel || '',
      game: m.game || '',
      opponent: m.opponent || '',
      event: m.event || '',
      status: m.status || 'upcoming',
      scoreTeam: m.scoreTeam ?? '',
      scoreOpponent: m.scoreOpponent ?? '',
      resultLabel: m.resultLabel || '',
      bracketTitle: m.bracketTitle || '',
      bracketBody: m.bracketBody || '',
      sortOrder: m.sortOrder ?? 0,
    })
  }

  function reset() {
    setEditingId(null)
    setForm(emptyForm)
  }

  function buildPayload() {
    const payload = {
      section: form.section,
      dateLabel: form.dateLabel,
      game: form.game,
      opponent: form.opponent,
      event: form.event,
      status: form.status,
      sortOrder: Number(form.sortOrder) || 0,
      bracketTitle: form.bracketTitle,
      bracketBody: form.bracketBody,
      resultLabel: form.resultLabel,
    }
    if (form.scoreTeam !== '' && form.scoreTeam != null) {
      payload.scoreTeam = Number(form.scoreTeam)
    }
    if (form.scoreOpponent !== '' && form.scoreOpponent != null) {
      payload.scoreOpponent = Number(form.scoreOpponent)
    }
    return payload
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    const payload = buildPayload()
    try {
      if (editingId) {
        await apiFetch(`/api/admin/matches/${editingId}`, { method: 'PUT', json: payload })
      } else {
        await apiFetch('/api/admin/matches', { method: 'POST', json: payload })
      }
      reset()
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this match row?')) return
    setError('')
    try {
      await apiFetch(`/api/admin/matches/${id}`, { method: 'DELETE' })
      if (editingId === id) reset()
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  const liveRows = matches.filter((m) => m.status === 'live' || m.section === 'upcoming')

  return (
    <>
      <h1 className="admin-page-title">Match manager</h1>
      <p className="admin-page-sub">
        Upcoming fixtures, results, and bracket notes. Set status to <strong>live</strong> and scores to mirror a match
        in progress.
      </p>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-panel">
        <h3>Live & upcoming focus</h3>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Section</th>
                <th>Game</th>
                <th>Opponent</th>
                <th>Status</th>
                <th>Score</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {liveRows.map((m) => (
                <tr key={m._id}>
                  <td>{m.section}</td>
                  <td>{m.game}</td>
                  <td>{m.opponent || '—'}</td>
                  <td>{m.status}</td>
                  <td>
                    {m.scoreTeam != null && m.scoreOpponent != null
                      ? `${m.scoreTeam} – ${m.scoreOpponent}`
                      : '—'}
                  </td>
                  <td>
                    <button type="button" className="admin-btn ghost" onClick={() => startEdit(m)}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="admin-panel">
        <h3>{editingId ? 'Edit row' : 'Add row'}</h3>
        <form onSubmit={save}>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label>Section</label>
              <select
                value={form.section}
                onChange={(e) => setForm({ ...form, section: e.target.value })}
              >
                <option value="upcoming">Upcoming</option>
                <option value="result">Result</option>
                <option value="bracket">Bracket</option>
              </select>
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
              <label>Date label</label>
              <input
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                placeholder="Apr 18"
              />
            </div>
            <div className="admin-field">
              <label>Game</label>
              <input
                value={form.game}
                onChange={(e) => setForm({ ...form, game: e.target.value })}
                required
              />
            </div>
            <div className="admin-field">
              <label>Opponent</label>
              <input
                value={form.opponent}
                onChange={(e) => setForm({ ...form, opponent: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Event</label>
              <input value={form.event} onChange={(e) => setForm({ ...form, event: e.target.value })} />
            </div>
            <div className="admin-field">
              <label>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="upcoming">upcoming</option>
                <option value="live">live</option>
                <option value="finished">finished</option>
              </select>
            </div>
            <div className="admin-field">
              <label>Our score</label>
              <input
                type="number"
                value={form.scoreTeam}
                onChange={(e) => setForm({ ...form, scoreTeam: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Their score</label>
              <input
                type="number"
                value={form.scoreOpponent}
                onChange={(e) => setForm({ ...form, scoreOpponent: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>Result label</label>
              <input
                value={form.resultLabel}
                onChange={(e) => setForm({ ...form, resultLabel: e.target.value })}
                placeholder="W 3-1"
              />
            </div>
            <div className="admin-field" style={{ gridColumn: '1 / -1' }}>
              <label>Bracket title</label>
              <input
                value={form.bracketTitle}
                onChange={(e) => setForm({ ...form, bracketTitle: e.target.value })}
              />
            </div>
            <div className="admin-field" style={{ gridColumn: '1 / -1' }}>
              <label>Bracket body</label>
              <textarea
                value={form.bracketBody}
                onChange={(e) => setForm({ ...form, bracketBody: e.target.value })}
              />
            </div>
          </div>
          <div className="admin-actions">
            <button type="submit" className="admin-btn primary">
              {editingId ? 'Save changes' : 'Create'}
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
        <h3>All rows ({matches.length})</h3>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Section</th>
                <th>Game</th>
                <th>Detail</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {matches.map((m) => (
                <tr key={m._id}>
                  <td>{m.section}</td>
                  <td>{m.game}</td>
                  <td style={{ maxWidth: 320 }}>
                    {m.section === 'bracket' ? m.bracketTitle : `${m.dateLabel || ''} vs ${m.opponent || ''}`}
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <button type="button" className="admin-btn ghost" onClick={() => startEdit(m)}>
                        Edit
                      </button>
                      <button type="button" className="admin-btn danger" onClick={() => remove(m._id)}>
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
