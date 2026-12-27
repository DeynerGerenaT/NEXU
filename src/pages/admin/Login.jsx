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
    if (!configured) {
      setError('El acceso administrativo todavía no está configurado.');
      return;
    }
    setBusy(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authError) setError('No fue posible iniciar sesión. Verifica las credenciales y la configuración de Supabase.');
    } catch {
      setError('No se pudo conectar con el servicio de autenticación. Intenta nuevamente.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <div className="admin-login-brand"><Logo /></div>
        <h1>Panel de administración</h1>
        <p className="admin-muted">Accede con tu cuenta autorizada de NEXUS.</p>
        {!configured && <p className="error" role="status">El servicio de autenticación todavía no está configurado.</p>}
        <form onSubmit={entrar} className="form">
          <label>Correo
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" disabled={busy} />
          </label>
          <label>Contraseña
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" disabled={busy} />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-primary" disabled={busy || !configured}>{busy ? 'Entrando…' : 'Entrar'}</button>
        </form>
        <p className="admin-muted" style={{marginTop:'1rem', fontSize:'.9rem'}}>
          El usuario debe existir en Supabase Authentication y estar autorizado como administrador.
        </p>
      </div>
    </div>
  );
}
