import { useState } from 'react'
import { uploadMedia, publicUrl } from '../../api/client'
import './Admin.css'

export default function AdminMedia() {
  const [lastUrl, setLastUrl] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function onFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    setPending(true)
    try {
      const data = await uploadMedia(file)
      setLastUrl(data.url)
    } catch (err) {
      setError(err.message || 'Upload failed')
    } finally {
      setPending(false)
      e.target.value = ''
    }
  }

  return (
    <>
      <h1 className="admin-page-title">Media manager</h1>
      <p className="admin-page-sub">Images are stored on the API server under /uploads. Copy the URL into player cards.</p>
      {error && <p className="admin-error">{error}</p>}

      <div className="admin-panel">
        <h3>Upload</h3>
        <div className="admin-field">
          <label htmlFor="media-file">Image file (max ~8MB)</label>
          <input id="media-file" type="file" accept="image/*" onChange={onFile} disabled={pending} />
        </div>
        {lastUrl && (
          <div style={{ marginTop: '0.75rem' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 6 }}>Public URL</p>
            <code
              style={{
                display: 'block',
                padding: '0.5rem 0.65rem',
                background: 'var(--dark-bg)',
                borderRadius: 8,
                border: '1px solid var(--border-color)',
                wordBreak: 'break-all',
              }}
            >
              {lastUrl}
            </code>
            <div style={{ marginTop: 10, display: 'flex', gap: 10, alignItems: 'center' }}>
              <img src={publicUrl(lastUrl)} alt="" width={120} height={120} style={{ borderRadius: 12, objectFit: 'cover' }} />
              <button
                type="button"
                className="admin-btn ghost"
                onClick={() => navigator.clipboard.writeText(lastUrl)}
              >
                Copy URL
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
