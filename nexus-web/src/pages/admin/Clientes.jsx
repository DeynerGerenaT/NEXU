import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

const EMPTY = { nombre: '', empresa: '', telefono: '', email: '', ciudad: '', notas: '', estado: 'activo' };

export default function Clientes() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [q, setQ] = useState('');
  const [msg, setMsg] = useState('');

  async function load() {
    const { data, error } = await supabase.from('clientes').select('*').order('created_at', { ascending: false });
    if (error) setMsg('Error cargando clientes: ' + error.message);
    else setItems(data || []);
  }
  useEffect(() => { load(); }, []);

  function openNew() { setForm(EMPTY); setEditing(null); setShowForm(true); setMsg(''); }
  function openEdit(c) { setForm({ ...EMPTY, ...c }); setEditing(c.id); setShowForm(true); setMsg(''); }

  async function save(e) {
    e.preventDefault();
    setMsg('');
    const payload = { ...form };
    delete payload.id; delete payload.created_at;
    const { error } = editing
      ? await supabase.from('clientes').update(payload).eq('id', editing)
      : await supabase.from('clientes').insert(payload);
    if (error) { setMsg('Error: ' + error.message); return; }
    setShowForm(false); setEditing(null); setForm(EMPTY); load();
  }

  async function remove(id) {
    if (!confirm('¿Eliminar este cliente?')) return;
    const { error } = await supabase.from('clientes').delete().eq('id', id);
    if (error) setMsg('Error: ' + error.message); else load();
  }

  const filtered = items.filter((c) => {
    const t = `${c.nombre} ${c.empresa || ''} ${c.telefono || ''} ${c.ciudad || ''}`.toLowerCase();
    return t.includes(q.toLowerCase());
  });

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1>Clientes</h1>
          <p className="admin-muted">Gestiona tus clientes y contactos comerciales.</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Nuevo cliente</button>
      </div>

      {msg && <p className="error">{msg}</p>}

      {showForm && (
        <form className="admin-card form mt" onSubmit={save}>
          <h2>{editing ? 'Editar cliente' : 'Nuevo cliente'}</h2>
          <div className="form-grid">
            <label>Nombre *
              <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
            </label>
            <label>Empresa
              <input value={form.empresa || ''} onChange={(e) => setForm({ ...form, empresa: e.target.value })} />
            </label>
            <label>Teléfono
              <input value={form.telefono || ''} onChange={(e) => setForm({ ...form, telefono: e.target.value })} />
            </label>
            <label>Email
              <input type="email" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label>Ciudad
              <input value={form.ciudad || ''} onChange={(e) => setForm({ ...form, ciudad: e.target.value })} />
            </label>
            <label>Estado
              <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })}>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </label>
          </div>
          <label>Notas
            <textarea rows="3" value={form.notas || ''} onChange={(e) => setForm({ ...form, notas: e.target.value })} />
          </label>
          <div className="actions">
            <button className="btn btn-primary" type="submit">Guardar</button>
            <button className="btn btn-ghost dark-ghost" type="button" onClick={() => setShowForm(false)}>Cancelar</button>
          </div>
        </form>
      )}

      <div className="admin-card mt">
        <div className="admin-toolbar">
          <input className="admin-search" placeholder="Buscar cliente..." value={q} onChange={(e) => setQ(e.target.value)} />
          <span className="admin-muted">{filtered.length} cliente(s)</span>
        </div>
        <div className="table-wrap">
          <table className="admin-table">
            <thead>
              <tr><th>Nombre</th><th>Empresa</th><th>Teléfono</th><th>Ciudad</th><th>Estado</th><th></th></tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td><strong>{c.nombre}</strong>{c.email && <div className="admin-muted small">{c.email}</div>}</td>
                  <td>{c.empresa || '—'}</td>
                  <td>{c.telefono || '—'}</td>
                  <td>{c.ciudad || '—'}</td>
                  <td><span className={`pill pill-${c.estado}`}>{c.estado}</span></td>
                  <td className="row-actions">
                    <button className="link-btn" onClick={() => openEdit(c)}>Editar</button>
                    <button className="link-btn danger" onClick={() => remove(c.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="6" className="admin-muted">No hay clientes todavía.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
