import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { apiFetch } from '../api/client'

export default function PageViewTracker() {
  const location = useLocation()

  useEffect(() => {
    if (
      location.pathname.startsWith('/admin') ||
      location.pathname === '/login' ||
      location.pathname === '/register'
    ) {
      return
    }
    const path = location.pathname + location.search
    apiFetch('/api/analytics/page-view', {
      method: 'POST',
      json: { path },
    }).catch(() => {})
  }, [location.pathname, location.search])

  return null
}
