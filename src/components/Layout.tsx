import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthProvider'
import type { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  async function logout() { try { await signOut(); navigate('/') } catch { navigate('/') } }
  return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header"><div className="container header-inner">
      <Link to="/" className="brand"><span className="brand-mark" aria-hidden="true">♪</span><span>Ritmo <strong>Andino</strong><small>academia de baile</small></span></Link>
      <nav aria-label="Navegación principal">
        <NavLink to="/">Inicio</NavLink>
        {user && <NavLink to="/catalogo">Catálogo</NavLink>}
        {user?.rol === 'admin' && <NavLink to="/admin">Administrar</NavLink>}
        {!user ? <NavLink to="/login">Ingresar</NavLink> : <button type="button" className="link-button" onClick={logout}>Salir ({user.usuario})</button>}
      </nav>
    </div></header>
    <main id="contenido">{children}</main>
    <footer className="site-footer"><div className="container footer-inner"><div><span className="footer-brand">♪ Ritmo Andino</span><p>Un espacio para moverte, aprender y disfrutar.</p></div><div><p>Cochabamba, Bolivia</p><p>Desarrollado por Mateo Alejandro Cossio Herrera</p></div></div></footer>
  </>
}
