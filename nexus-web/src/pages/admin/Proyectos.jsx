import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

const EMPTY = { titulo: '', descripcion: '', categoria: 'cctv', cliente_id: '', ubicacion: '', estado: 'en_progreso', imagen_url: '', publicado: false, fecha: '' };

async function uploadImage(file, folder) {
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from('media').upload(path, file, { upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from('media').getPublicUrl(path);
  return data.publicUrl;
}

export default function Proyectos() {
  const [items, setItems] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [msg, setMsg] = useState('');
  const [uploading, setUploading] = useState(false);

  async function load() {
    const { data, error } = await supabase.from('proyectos').select('*, clientes(nombre)').order('created_at', { ascending: false });
    if (error) setMsg('Error: ' + error.message); else setItems(data || []);
    const { data: cls } = await supabase.from('clientes').select('id,nombre').order('nombre');
    setClientes(cls || []);
  }
  useEffect(() => { load(); }, []);

  function openNew() { setForm(EMPTY); setEditing(null); setShowForm(true); setMsg(''); }
  function openEdit(p) {
    setForm({ ...EMPTY, ...p, cliente_id: p.cliente_id || '', fecha: p.fecha || '' });
    setEditing(p.id); setShowForm(true); setMsg('');
  }

  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true); setMsg('');
    try {
      const url = await uploadImage(file, 'proyectos');
      setForm((f) => ({ ...f, imagen_url: url }));
    } catch (err) {
      setMsg('Error subiendo imagen: ' + err.message + '. Verifica que exista el bucket "media" y sea público.');
    }
    setUploading(false);
  }

  async function save(e) {
    e.preventDefault();
    setMsg('');
    const payload = { ...form, cliente_id: form.cliente_id || null, fecha: form.fecha || null };
    delete payload.id; delete payload.created_at; delete payload.clientes;
    const { error } = editing
      ? await supabase.from('proyectos').update(payload).eq('id', editing)
      : await supabase.from('proyectos').insert(payload);
    if (error) { setMsg('Error: ' + error.message); return; }
    setShowForm(false); load();
  }

  async function remove(id) {
    if (!confirm('¿Eliminar este proyecto?')) return;
    const { error } = await supabase.from('proyectos').delete().eq('id', id);
    if (error) setMsg('Error: ' + error.message); else load();
  }

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1>Proyectos</h1>
          <p className="admin-muted">Trabajos, instalaciones y desarrollos. Los marcados como "publicado" pueden mostrarse en la web.</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Nuevo proyecto</button>
      </div>
      {msg && <p className="error">{msg}</p>}

      {showForm && (
        <form className="admin-card form mt" onSubmit={save}>
          <h2>{editing ? 'Editar proyecto' : 'Nuevo proyecto'}</h2>
          <div className="form-grid">
            <label>Título *
              <input value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} required />
            </label>
            <label>Categoría
              <select value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })}>
                <option value="cctv">CCTV / Seguridad</option>
                <option value="steam">STEAM</option>
                <option value="prototipado">Prototipado</option>
                <option value="otro">Otro</option>
              </select>
            </label>
            <label>Cliente
              <select value={form.cliente_id || ''} onChange={(e) => setForm({ ...form, cliente_id: e.target.value })}>
                <option value="">(Sin cliente)</option>
                {clientes.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </label>
            <label>Ubicación
              <input value={form.ubicacion || ''} onChange={(e) => setForm({ ...form, ubicacion: e.target.value })} />
            </label>
            <label>Estado
              <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })}>
                <option value="cotizado">Cotizado</option>
                <option value="en_progreso">En progreso</option>
                <option value="completado">Completado</option>
                <option value="pausado">Pausado</option>
              </select>
            </label>
            <label>Fecha
              <input type="date" value={form.fecha || ''} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
            </label>
          </div>
          <label>Descripción
            <textarea rows="3" value={form.descripcion || ''} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
          </label>
          <label>Foto del proyecto
            <input type="file" accept="image/*" onChange={onFile} />
          </label>
          {uploading && <p className="admin-muted">Subiendo imagen…</p>}
          {form.imagen_url && <img src={form.imagen_url} alt="Vista previa" className="admin-preview" />}
          <label className="check-inline">
            <input type="checkbox" checked={!!form.publicado} onChange={(e) => setForm({ ...form, publicado: e.target.checked })} />
            Publicado en la web
          </label>
          <div className="actions">
            <button className="btn btn-primary" type="submit" disabled={uploading}>Guardar</button>
            <button className="btn btn-ghost dark-ghost" type="button" onClick={() => setShowForm(false)}>Cancelar</button>
          </div>
        </form>
      )}

      <div className="admin-card mt">
        <div className="table-wrap">
          <table className="admin-table">
            <thead><tr><th>Proyecto</th><th>Categoría</th><th>Cliente</th><th>Estado</th><th>Web</th><th></th></tr></thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="cell-title">
                      {p.imagen_url && <img src={p.imagen_url} alt="" className="thumb" />}
                      <div>
                        <strong>{p.titulo}</strong>
                        {p.ubicacion && <div className="admin-muted small">{p.ubicacion}</div>}
                      </div>
                    </div>
                  </td>
                  <td>{p.categoria}</td>
                  <td>{p.clientes?.nombre || '—'}</td>
                  <td><span className={`pill pill-${p.estado}`}>{p.estado}</span></td>
                  <td>{p.publicado ? 'Sí' : 'No'}</td>
                  <td className="row-actions">
                    <button className="link-btn" onClick={() => openEdit(p)}>Editar</button>
                    <button className="link-btn danger" onClick={() => remove(p.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan="6" className="admin-muted">No hay proyectos todavía.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
