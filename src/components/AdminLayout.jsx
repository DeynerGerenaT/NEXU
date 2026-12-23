import { NavLink, Outlet, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import { supabase } from '../lib/supabase.js';
import Logo from './Logo.jsx';

const LINKS = [
  { to: '/admin', label: 'Resumen', end: true },
  { to: '/admin/pagina-principal', label: 'Página principal' },
  { to: '/admin/clientes', label: 'Clientes' },
  { to: '/admin/proyectos', label: 'Proyectos' },
  { to: '/admin/productos', label: 'Productos' },
  { to: '/admin/galeria', label: 'Galería / Fotos' },
  { to: '/admin/modulos', label: 'Módulos STEAM' },
  { to: '/admin/mensajes', label: 'Mensajes' },
];

export default function AdminLayout() {
  const { user, loading, configured } = useAuth();

  if (loading) return <div className="admin-loading">Cargando panel…</div>;
  if (!configured) {
    return (
      <div className="admin-loading">
        <div className="admin-card" style={{maxWidth:520}}>
          <h2>Supabase no está configurado</h2>
          <p>Agrega <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code> en tu archivo <code>.env</code> y reinicia el proyecto.</p>
          <Link className="btn btn-primary" to="/">Volver al sitio</Link>
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to="/admin/login" replace />;

  async function salir() {
    await supabase.auth.signOut();
  }

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="admin-side-brand">
          <Logo />
          <span className="admin-badge">Admin</span>
        </div>
        <nav className="admin-nav" aria-label="Administración">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({isActive}) => isActive ? 'admin-link on' : 'admin-link'}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-side-foot">
          <div className="admin-user" title={user.email}>{user.email}</div>
          <div className="admin-side-actions">
            <Link to="/" className="admin-small">Ver sitio</Link>
            <button onClick={salir} className="admin-small admin-small-btn">Salir</button>
          </div>
        </div>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
