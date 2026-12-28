import { useState } from 'react';
import { supabase } from '../../lib/supabase.js';

export default function Cuenta() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function save(e) {
    e.preventDefault(); setMsg(''); setError('');
    if (password.length < 8) { setError('La contraseña debe tener al menos 8 caracteres.'); return; }
    if (password !== confirm) { setError('Las contraseñas no coinciden.'); return; }
    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (updateError) setError(updateError.message);
    else { setPassword(''); setConfirm(''); setMsg('Contraseña actualizada correctamente.'); }
  }
  return <div><div className="admin-page-head"><div><h1>Mi cuenta</h1><p className="admin-muted">Actualiza la contraseña de acceso a NEXUS.</p></div></div>
    <form className="admin-card form" onSubmit={save}>
      <label>Nueva contraseña<input type={show ? 'text' : 'password'} autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8}/></label>
      <label>Confirmar contraseña<input type={show ? 'text' : 'password'} autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} required minLength={8}/></label>
      <label className="check-inline"><input type="checkbox" checked={show} onChange={e=>setShow(e.target.checked)}/> Mostrar contraseñas</label>
      {error && <p className="error" role="alert">{error}</p>}{msg && <p className="success-message" role="status">{msg}</p>}
      <div className="actions"><button className="btn btn-primary" disabled={busy}>{busy ? 'Actualizando…' : 'Cambiar contraseña'}</button></div>
    </form>
  </div>;
}
