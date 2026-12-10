import type { Entry, Kind, User } from '../interfaces'

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response
  const base = import.meta.env.VITE_API_URL || 'http://localhost/academia-baile-api'
  try {
    const token = localStorage.getItem('token')
    response = await fetch(`${base}/${path}`, { ...options, headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers } })
  } catch { throw new Error('No se pudo conectar con el servidor') }
  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    if (response.status === 404 && !body.error) throw new Error(`No se encontró la API: ${base}/${path}. Revisa la carpeta en htdocs.`)
    throw new Error(body.error || `Error del servidor (${response.status})`)
  }
  return body as T
}
export const api = {
  me: () => request<{ user: User }>('me.php'),
  login: (usuario: string, password: string) => request<{ user: User; token: string }>('login.php', { method: 'POST', body: JSON.stringify({ usuario, password }) }),
  list: (kind: Kind) => request<{ items: Entry[] }>(`records.php?kind=${kind}`),
  create: (kind: Kind, data: object) => request<{ item: Entry }>(`records.php?kind=${kind}`, { method: 'POST', body: JSON.stringify(data) }),
  update: (kind: Kind, id: number, data: object) => request<{ item: Entry }>(`records.php?kind=${kind}&id=${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (kind: Kind, id: number) => request<{ ok: boolean }>(`records.php?kind=${kind}&id=${id}`, { method: 'DELETE' })
}
