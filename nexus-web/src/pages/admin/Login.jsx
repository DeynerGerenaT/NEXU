import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { useAuth } from '../../hooks/useAuth.js';
import Logo from '../../components/Logo.jsx';

export default function Login() {
  const { user, loading, configured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) return <div className="admin-loading">Cargando…</div>;
  if (user) return <Navigate to="/admin" replace />;

  async function entrar(e) {
    e.preventDefault();
    setError('');
    if (!configured) { setError('Configura Supabase en .env primero.'); return; }
    setBusy(true);
    const { error: err } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (err) setError('Correo o contraseña incorrectos, o el usuario no existe en Supabase.');
    setBusy(false);
  }

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <div className="admin-login-brand"><Logo /></div>
        <h1>Panel de administración</h1>
        <p className="admin-muted">Entra con el usuario creado en Supabase Authentication.</p>
        <form onSubmit={entrar} className="form">
          <label>Correo
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
          <label>Contraseña
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Entrando…' : 'Entrar'}</button>
        </form>
        <p className="admin-muted" style={{marginTop:'1rem', fontSize:'.9rem'}}>
          ¿No tienes usuario? Créalo en Supabase &gt; Authentication &gt; Users &gt; Add user.
        </p>
      </div>
    </div>
  );
}
