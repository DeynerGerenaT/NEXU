import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

export default function Mensajes() {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState('');

  async function load() {
    const { data, error } = await supabase.from('contactos').select('*').order('created_at', { ascending: false });
    if (error) setMsg('Error: ' + error.message); else setItems(data || []);
  }
  useEffect(() => { load(); }, []);

  async function setEstado(id, estado) {
    const { error } = await supabase.from('contactos').update({ estado }).eq('id', id);
    if (error) setMsg('Error: ' + error.message); else load();
  }

  async function remove(id) {
    if (!confirm('¿Eliminar este mensaje?')) return;
    const { error } = await supabase.from('contactos').delete().eq('id', id);
    if (error) setMsg('Error: ' + error.message); else load();
  }

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1>Mensajes de contacto</h1>
          <p className="admin-muted">Mensajes enviados desde el formulario de la web.</p>
        </div>
      </div>
      {msg && <p className="error">{msg}</p>}

      <div className="admin-card mt">
        <div className="table-wrap">
          <table className="admin-table">
            <thead><tr><th>Fecha</th><th>Nombre</th><th>Teléfono</th><th>Servicio</th><th>Mensaje</th><th>Estado</th><th></th></tr></thead>
            <tbody>
              {items.map((m) => (
                <tr key={m.id}>
                  <td className="admin-muted small">{new Date(m.created_at).toLocaleString('es-CO')}</td>
                  <td><strong>{m.nombre}</strong></td>
                  <td><a href={`https://wa.me/57${String(m.telefono).replace(/\D/g,'')}`} target="_blank" rel="noreferrer">{m.telefono}</a></td>
                  <td>{m.servicio || '—'}</td>
                  <td style={{maxWidth:320}}>{m.mensaje || '—'}</td>
                  <td>
                    <select value={m.estado || 'nuevo'} onChange={(e) => setEstado(m.id, e.target.value)} className="admin-select">
                      <option value="nuevo">Nuevo</option>
                      <option value="atendido">Atendido</option>
                      <option value="archivado">Archivado</option>
                    </select>
                  </td>
                  <td className="row-actions">
                    <button className="link-btn danger" onClick={() => remove(m.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan="7" className="admin-muted">No hay mensajes todavía.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
