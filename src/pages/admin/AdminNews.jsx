import { useEffect, useState } from 'react'
import { apiFetch } from '../../api/client'
import './Admin.css'

const emptyForm = {
  category: '',
  title: '',
  excerpt: '',
  body: '',
  publishedAt: '',
}

export default function AdminNews() {
  const [posts, setPosts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  async function load() {
    const res = await apiFetch('/api/news')
    setPosts(res.posts || [])
  }

  useEffect(() => {
    load().catch((e) => setError(e.message))
  }, [])

  function startEdit(post) {
    setEditingId(post._id)
    setForm({
      category: post.category,
      title: post.title,
      excerpt: post.excerpt || '',
      body: post.body || '',
      publishedAt: post.publishedAt ? post.publishedAt.slice(0, 16) : '',
    })
  }

  function reset() {
    setEditingId(null)
    setForm(emptyForm)
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    const payload = {
      category: form.category,
      title: form.title,
      excerpt: form.excerpt,
      body: form.body,
    }
    if (form.publishedAt) {
      payload.publishedAt = new Date(form.publishedAt).toISOString()
    }
    try {
      if (editingId) {
        await apiFetch(`/api/admin/news/${editingId}`, { method: 'PUT', json: payload })
      } else {
        await apiFetch('/api/admin/news', { method: 'POST', json: payload })
      }
      reset()
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this post?')) return
    setError('')
    try {
      await apiFetch(`/api/admin/news/${id}`, { method: 'DELETE' })
      if (editingId === id) reset()
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <>
      <h1 className="admin-page-title">News posts</h1>
      <p className="admin-page-sub">Public news cards pull from this list.</p>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-panel">
        <h3>{editingId ? 'Edit post' : 'New post'}</h3>
        <form onSubmit={save}>
          <div className="admin-form-grid">
            <div className="admin-field">
              <label>Category</label>
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              />
            </div>
            <div className="admin-field" style={{ gridColumn: '1 / -1' }}>
              <label>Title</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>
            <div className="admin-field" style={{ gridColumn: '1 / -1' }}>
              <label>Excerpt</label>
              <textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              />
            </div>
            <div className="admin-field" style={{ gridColumn: '1 / -1' }}>
              <label>Body (optional)</label>
              <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
            </div>
            <div className="admin-field">
              <label>Publish date (local)</label>
              <input
                type="datetime-local"
                value={form.publishedAt}
                onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
              />
            </div>
          </div>
          <div className="admin-actions">
            <button type="submit" className="admin-btn primary">
              {editingId ? 'Save changes' : 'Publish'}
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
        <h3>All posts ({posts.length})</h3>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Title</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p._id}>
                  <td>{p.category}</td>
                  <td>{p.title}</td>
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
