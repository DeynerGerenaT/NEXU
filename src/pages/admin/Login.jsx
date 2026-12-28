import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { useAuth } from '../../hooks/useAuth.js';
import Logo from '../../components/Logo.jsx';

export default function Login() {
  const { user, loading, configured } = useAuth();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) return <div className="admin-loading">Cargando…</div>;
  if (user) return <Navigate to="/admin" replace />;

  async function submit(e) {
    e.preventDefault(); setError(''); setNotice('');
    if (!configured) { setError('El acceso todavía no está configurado.'); return; }
    if (mode === 'register' && password !== confirm) { setError('Las contraseñas no coinciden.'); return; }
    if (mode === 'register' && password.length < 8) { setError('Usa al menos 8 caracteres.'); return; }
    setBusy(true);
    try {
      if (mode === 'login') {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) setError('No fue posible iniciar sesión. Verifica el correo y la contraseña.');
      } else {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { emailRedirectTo: window.location.origin + '/admin/login' },
        });
        if (authError) setError(authError.message);
        else {
          if (data.session) await supabase.auth.signOut();
          setNotice('Solicitud de cuenta creada. Si Supabase requiere confirmar el correo, revisa tu bandeja. La cuenta no obtiene permisos de administrador automáticamente: debe ser autorizada por NEXUS.');
          setMode('login'); setPassword(''); setConfirm('');
        }
      }
    } catch { setError('No se pudo conectar con el servicio de autenticación. Intenta nuevamente.'); }
    finally { setBusy(false); }
  }

  return <div className="admin-login"><div className="admin-login-card">
    <div className="admin-login-brand"><Logo /></div>
    <h1>{mode === 'login' ? 'Panel de administración' : 'Solicitar cuenta NEXUS'}</h1>
    <p className="admin-muted">{mode === 'login' ? 'Accede con tu cuenta autorizada.' : 'Crea una cuenta para que un administrador pueda revisar y autorizar tu acceso.'}</p>
    {!configured && <p className="error" role="status">El servicio de autenticación no está configurado.</p>}
    <form onSubmit={submit} className="form">
      <label>Correo<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username" disabled={busy}/></label>
      <label>Contraseña<input type={visible ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} disabled={busy}/></label>
      {mode === 'register' && <label>Confirmar contraseña<input type={visible ? 'text' : 'password'} value={confirm} onChange={e=>setConfirm(e.target.value)} required minLength={8} autoComplete="new-password" disabled={busy}/></label>}
      <label className="check-inline"><input type="checkbox" checked={visible} onChange={e=>setVisible(e.target.checked)}/> Mostrar contraseña</label>
      {error && <p className="error" role="alert">{error}</p>}
      {notice && <p className="success-message" role="status">{notice}</p>}
      <button className="btn btn-primary" disabled={busy || !configured}>{busy ? 'Procesando…' : mode === 'login' ? 'Entrar' : 'Crear cuenta'}</button>
    </form>
    <div className="login-switch">
      {mode === 'login' ? <>¿Aún no tienes cuenta? <button type="button" className="link-btn" onClick={()=>{setMode('register');setError('');setNotice('');}}>Registrarme</button></> : <>¿Ya tienes cuenta? <button type="button" className="link-btn" onClick={()=>{setMode('login');setError('');setNotice('');}}>Volver a entrar</button></>}
    </div>
    <p className="admin-muted" style={{marginTop:'1rem',fontSize:'.88rem'}}>Registrarse no concede acceso al panel. Un administrador debe autorizar la cuenta de forma independiente.</p>
  </div></div>;
}
