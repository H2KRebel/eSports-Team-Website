import { useEffect, useState } from 'react'
import { apiFetch } from '../../api/client'
import './Admin.css'

export default function AdminDashboard() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await apiFetch('/api/admin/analytics')
        if (!cancelled) setData(res.analytics)
      } catch (e) {
        if (!cancelled) setError(e.message || 'Could not load analytics')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <h1 className="admin-page-title">Analytics overview</h1>
      <p className="admin-page-sub">Page traffic and fan signups (stored when the API is available).</p>

      {error && <p className="admin-error">{error}</p>}

      {data && (
        <>
          <div className="admin-card-grid">
            <div className="admin-stat-card">
              <div className="admin-stat-value">{data.pageViewsLast7Days}</div>
              <div className="admin-stat-label">Page views (last 7 days)</div>
            </div>
            <div className="admin-stat-card">
              <div className="admin-stat-value">{data.pageViewsTotal}</div>
              <div className="admin-stat-label">Page views (all time)</div>
            </div>
            <div className="admin-stat-card">
              <div className="admin-stat-value">{data.fanSignupsTotal}</div>
              <div className="admin-stat-label">Fan email signups</div>
            </div>
          </div>

          <div className="admin-panel">
            <h3>Top paths (7 days)</h3>
            {data.topPathsWeek?.length ? (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Path</th>
                      <th>Views</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.topPathsWeek.map((row) => (
                      <tr key={row.path}>
                        <td>{row.path}</td>
                        <td>{row.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No views recorded yet.</p>
            )}
          </div>

          <div className="admin-panel">
            <h3>Recent fan signups</h3>
            {data.recentFanSignups?.length ? (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Email</th>
                      <th>When</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.recentFanSignups.map((s) => (
                      <tr key={s._id}>
                        <td>{s.email}</td>
                        <td>{s.createdAt ? new Date(s.createdAt).toLocaleString() : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No signups yet.</p>
            )}
          </div>
        </>
      )}
    </>
  )
}
