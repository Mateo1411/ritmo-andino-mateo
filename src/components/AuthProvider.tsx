import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '../interfaces'
import { api } from '../services/api'

type Auth = { user: User | null; loading: boolean; signIn: (u: string, p: string) => Promise<User>; signOut: () => Promise<void> }
const AuthContext = createContext<Auth | null>(null)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => { if (!localStorage.getItem('token')) { setLoading(false); return } api.me().then(data => setUser(data.user)).catch(() => { localStorage.removeItem('token'); setUser(null) }).finally(() => setLoading(false)) }, [])
  async function signIn(u: string, p: string) { const { user, token } = await api.login(u, p); localStorage.setItem('token', token); setUser(user); return user }
  async function signOut() { localStorage.removeItem('token'); setUser(null) }
  return <AuthContext.Provider value={{ user, loading, signIn, signOut }}>{children}</AuthContext.Provider>
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error('AuthProvider no disponible'); return value }
