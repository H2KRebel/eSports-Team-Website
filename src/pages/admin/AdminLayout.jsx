import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Admin.css'

const links = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/players', label: 'Players' },
  { to: '/admin/matches', label: 'Matches' },
  { to: '/admin/news', label: 'News' },
  { to: '/admin/media', label: 'Media' },
]

export default function AdminLayout() {
  const { user, logout, isAdmin } = useAuth()

  return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <div className="admin-brand">CMS</div>
        <nav className="admin-nav">
          <Link to="/">Home</Link>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.label}
            </NavLink>
          ))}
          {isAdmin && (
            <NavLink to="/admin/users" className={({ isActive }) => (isActive ? 'active' : '')}>
              Users
            </NavLink>
          )}
        </nav>
        <div className="admin-sidebar-footer">
          <span>
            {user?.email}
            <span style={{ opacity: 0.7 }}> · {user?.role}</span>
          </span>
          <button type="button" className="admin-btn ghost" onClick={logout}>
            Sign out
          </button>
        </div>
      </aside>
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  )
}
