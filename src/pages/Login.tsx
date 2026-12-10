import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Seo from '../components/Seo'
import { useAuth } from '../components/AuthProvider'

export default function Login() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to={user.rol === 'admin' ? '/admin' : '/catalogo'} replace />
  async function submit(e: FormEvent) {
    e.preventDefault(); setError('')
    if (usuario.trim().length < 2 || password.length < 1) { setError('Completa usuario y contraseña'); return }
    setBusy(true)
    try {
      const result = await signIn(usuario.trim(), password)
      const from = (location.state as { from?: string } | null)?.from
      navigate(from && (result.rol === 'admin' || from !== '/admin') ? from : result.rol === 'admin' ? '/admin' : '/catalogo', { replace: true })
    } catch (err) { setError(err instanceof Error ? err.message : 'Error al ingresar') }
    finally { setBusy(false) }
  }
  return <section className="container section login-page"><Seo title="Ingresar" description="Inicia sesión en la Academia Ritmo Andino para consultar cursos, instructores y estudiantes." /><div className="login-grid"><aside className="login-aside"><span className="eyebrow">BIENVENIDO DE NUEVO</span><span className="login-note" aria-hidden="true">♫</span><h1>Tu lugar en la pista te espera.</h1><p>Ingresa para explorar los cursos y seguir el movimiento de la academia.</p><span className="aside-dots" aria-hidden="true">● ● ●</span></aside><div className="login-content"><span className="eyebrow">ACCESO A LA ACADEMIA</span><h2>Iniciar sesión</h2><p>Usa la cuenta facilitada por el administrador.</p><form className="card form login-form" onSubmit={submit}>
    <label htmlFor="usuario">Usuario</label><input id="usuario" value={usuario} onChange={e => setUsuario(e.target.value)} required minLength={2} autoComplete="username" placeholder="Tu usuario" />
    <label htmlFor="password">Contraseña</label><input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" placeholder="Tu contraseña" />
    {error && <p className="message error" role="alert">{error}</p>}<button className="button" type="submit" disabled={busy}>{busy ? 'Ingresando...' : 'Ingresar a la academia →'}</button>
  </form></div></div></section>
}
