const base = () => import.meta.env.VITE_API_URL || ''

export function getToken() {
  return localStorage.getItem('onic_admin_token')
}

export function setToken(token) {
  if (token) localStorage.setItem('onic_admin_token', token)
  else localStorage.removeItem('onic_admin_token')
}

/**
 * @param {string} path
 * @param {RequestInit & { json?: unknown }} options
 */
export async function apiFetch(path, options = {}) {
  const { json, ...init } = options
  const headers = new Headers(init.headers)

  const token = getToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let body = init.body
  if (json !== undefined) {
    headers.set('Content-Type', 'application/json')
    body = JSON.stringify(json)
  }

  const res = await fetch(`${base()}${path}`, { ...init, headers, body })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.message || res.statusText || 'Request failed')
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}

export function publicUrl(assetPath) {
  if (!assetPath) return ''
  if (assetPath.startsWith('http')) return assetPath
  return `${base()}${assetPath}`
}

export async function uploadMedia(file) {
  const headers = new Headers()
  const token = getToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const body = new FormData()
  body.append('file', file)
  const res = await fetch(`${base()}/api/admin/media`, { method: 'POST', headers, body })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.message || 'Upload failed')
    err.status = res.status
    throw err
  }
  return data
}
