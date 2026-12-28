import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

const EMPTY = { nombre: '', descripcion: '', categoria: 'general', seccion: 'general', precio: '', imagen_url: '', publicado: false, stock: '' };

async function uploadImage(file) {
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `productos/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from('media').upload(path, file);
  if (error) throw error;
  return supabase.storage.from('media').getPublicUrl(path).data.publicUrl;
}

export default function Productos() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [msg, setMsg] = useState('');
  const [uploading, setUploading] = useState(false);

  async function load() {
    const { data, error } = await supabase.from('productos').select('*').order('created_at', { ascending: false });
    if (error) setMsg('Error: ' + error.message); else setItems(data || []);
  }
  useEffect(() => { load(); }, []);

  function openNew() { setForm(EMPTY); setEditing(null); setShowForm(true); setMsg(''); }
  function openEdit(p) { setForm({ ...EMPTY, ...p, precio: p.precio ?? '', stock: p.stock ?? '' }); setEditing(p.id); setShowForm(true); setMsg(''); }

  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true); setMsg('');
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, imagen_url: url }));
    } catch (err) {
      setMsg('Error subiendo imagen: ' + err.message + '. Verifica el bucket "media".');
    }
    setUploading(false);
  }

  async function save(e) {
    e.preventDefault();
    const payload = { ...form, precio: form.precio === '' ? null : Number(form.precio), stock: form.stock === '' ? null : Number(form.stock) };
    delete payload.id; delete payload.created_at;
    const { error } = editing
      ? await supabase.from('productos').update(payload).eq('id', editing)
      : await supabase.from('productos').insert(payload);
    if (error) { setMsg('Error: ' + error.message); return; }
    setShowForm(false); load();
  }

  async function remove(id) {
    if (!confirm('¿Eliminar este producto?')) return;
    const { error } = await supabase.from('productos').delete().eq('id', id);
    if (error) setMsg('Error: ' + error.message); else load();
  }

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1>Productos / Servicios</h1>
          <p className="admin-muted">Catálogo de lo que vendes u ofreces. Los publicados pueden mostrarse en la web.</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>+ Nuevo producto</button>
      </div>
      {msg && <p className="error">{msg}</p>}

      {showForm && (
        <form className="admin-card form mt" onSubmit={save}>
          <h2>{editing ? 'Editar producto' : 'Nuevo producto'}</h2>
          <div className="form-grid">
            <label>Nombre *
              <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
            </label>
            <label>Tipo de producto
              <input value={form.categoria || ''} onChange={(e) => setForm({ ...form, categoria: e.target.value })} placeholder="Ej: cámara, alarma, kit IoT..." />
            </label>
            <label>Mostrar en la página
              <select value={form.seccion || 'general'} onChange={(e) => setForm({ ...form, seccion: e.target.value })}>
                <option value="general">No asignar a una página</option>
                <option value="cctv">Cableado y CCTV</option>
                <option value="steam">STEAM</option>
                <option value="prototipado">Prototipado</option>
              </select>
            </label>
            <label>Precio (COP)
              <input type="number" min="0" step="0.01" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} />
            </label>
            <label>Stock
              <input type="number" min="0" step="1" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </label>
          </div>
          <label>Descripción
            <textarea rows="3" value={form.descripcion || ''} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
          </label>
          <label>Imagen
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
            <thead><tr><th>Producto</th><th>Tipo</th><th>Sección</th><th>Precio</th><th>Stock</th><th>Web</th><th></th></tr></thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="cell-title">
                      {p.imagen_url && <img src={p.imagen_url} alt="" className="thumb" />}
                      <strong>{p.nombre}</strong>
                    </div>
                  </td>
                  <td>{p.categoria || '—'}</td>
                  <td>{p.seccion || 'general'}</td>
                  <td>{p.precio != null ? `$${Number(p.precio).toLocaleString('es-CO')}` : '—'}</td>
                  <td>{p.stock ?? '—'}</td>
                  <td>{p.publicado ? 'Sí' : 'No'}</td>
                  <td className="row-actions">
                    <button className="link-btn" onClick={() => openEdit(p)}>Editar</button>
                    <button className="link-btn danger" onClick={() => remove(p.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan="7" className="admin-muted">No hay productos todavía.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
