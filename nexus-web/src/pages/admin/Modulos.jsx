import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

const EMPTY = { nivel: 'colegio', titulo: '', descripcion: '', video_url: '', material_url: '', orden: 0, publicado: false };

export default function Modulos() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [msg, setMsg] = useState('');

  async function load() {
    const { data, error } = await supabase.from('modulos').select('*').order('nivel').order('orden');
    if (error) setMsg('Error: ' + error.message); else setItems(data || []);
  }
  useEffect(() => { load(); }, []);

  function openNew() { setForm(EMPTY); setEditing(null); setShowForm(true); setMsg(''); }
  function openEdit(m) { setForm({ ...EMPTY, ...m }); setEditing(m.id); setShowForm(true); setMsg(''); }

  async function save(e) {
    e.preventDefault();
    const payload = { ...form, orden: Number(form.orden) || 0 };
    delete payload.id; delete payload.created_at;
    const { error } = editing
      ? await supabase.from('modulos').update(payload).eq('id', editing)
      : await supabase.from('modulos').insert(payload);
    if (error) { setMsg('Error: ' + error.message); return; }
    setShowForm(false); load();
  }

  async function remove(id) {
    if (!confirm('¿Eliminar este módulo?')) return;
    const { error } = await supabase.from('modulos').delete().eq('id', id);
    if (error) setMsg('Error: ' + error.message); else load();
  }

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1>Módulos STEAM</h1>
          <p className="admin-muted">Publica y organiza los módulos educativos que aparecen en la página STEAM.</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Nuevo módulo</button>
      </div>
      {msg && <p className="error">{msg}</p>}

      {showForm && (
        <form className="admin-card form mt" onSubmit={save}>
          <h2>{editing ? 'Editar módulo' : 'Nuevo módulo'}</h2>
          <div className="form-grid">
            <label>Nivel
              <select value={form.nivel} onChange={(e) => setForm({ ...form, nivel: e.target.value })}>
                <option value="jardin">Jardín</option>
                <option value="colegio">Colegio</option>
                <option value="bachillerato">Bachillerato</option>
                <option value="universidad">Universidad</option>
              </select>
            </label>
            <label>Título *
              <input value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} required />
            </label>
            <label>Orden
              <input type="number" value={form.orden} onChange={(e) => setForm({ ...form, orden: e.target.value })} />
            </label>
            <label>URL de video (YouTube)
              <input value={form.video_url || ''} onChange={(e) => setForm({ ...form, video_url: e.target.value })} placeholder="https://youtu.be/..." />
            </label>
            <label>URL de material (PDF/enlace)
              <input value={form.material_url || ''} onChange={(e) => setForm({ ...form, material_url: e.target.value })} />
            </label>
          </div>
          <label>Descripción
            <textarea rows="3" value={form.descripcion || ''} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
          </label>
          <label className="check-inline">
            <input type="checkbox" checked={!!form.publicado} onChange={(e) => setForm({ ...form, publicado: e.target.checked })} />
            Publicado
          </label>
          <div className="actions">
            <button className="btn btn-primary" type="submit">Guardar</button>
            <button className="btn btn-ghost dark-ghost" type="button" onClick={() => setShowForm(false)}>Cancelar</button>
          </div>
        </form>
      )}

      <div className="admin-card mt">
        <div className="table-wrap">
          <table className="admin-table">
            <thead><tr><th>Nivel</th><th>Título</th><th>Video</th><th>Publicado</th><th></th></tr></thead>
            <tbody>
              {items.map((m) => (
                <tr key={m.id}>
                  <td>{m.nivel}</td>
                  <td><strong>{m.titulo}</strong></td>
                  <td>{m.video_url ? 'Sí' : '—'}</td>
                  <td>{m.publicado ? 'Sí' : 'No'}</td>
                  <td className="row-actions">
                    <button className="link-btn" onClick={() => openEdit(m)}>Editar</button>
                    <button className="link-btn danger" onClick={() => remove(m.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan="5" className="admin-muted">No hay módulos todavía.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
