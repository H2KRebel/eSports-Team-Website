/**
 * @param {{ role?: string } | null} user
 * @param {{ pathname?: string } | null | undefined} fromLocation
 */
export function getPostAuthPath(user, fromLocation) {
  const p = fromLocation?.pathname
  if (p && p !== '/login' && p !== '/register') {
    return p
  }
  if (user?.role === 'admin' || user?.role === 'editor') {
    return '/admin'
  }
  return '/'
}
