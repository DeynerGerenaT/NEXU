import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

const EMPTY = { titulo: '', descripcion: '', imagen_url: '', categoria: 'general', publicado: true };

async function uploadImage(file) {
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `galeria/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from('media').upload(path, file);
  if (error) throw error;
  return supabase.storage.from('media').getPublicUrl(path).data.publicUrl;
}

export default function Galeria() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState('');
  const [uploading, setUploading] = useState(false);

  async function load() {
    const { data, error } = await supabase.from('galeria').select('*').order('created_at', { ascending: false });
    if (error) setMsg('Error: ' + error.message); else setItems(data || []);
  }
  useEffect(() => { load(); }, []);

  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true); setMsg('');
    try {
      const url = await uploadImage(file);
      setForm((f) => ({ ...f, imagen_url: url, titulo: f.titulo || file.name.replace(/\.[^.]+$/, '') }));
    } catch (err) {
      setMsg('Error subiendo imagen: ' + err.message + '. Verifica el bucket "media" en Supabase Storage.');
    }
    setUploading(false);
  }

  async function save(e) {
    e.preventDefault();
    if (!form.imagen_url) { setMsg('Primero sube una imagen.'); return; }
    const payload = { ...form };
    const { error } = await supabase.from('galeria').insert(payload);
    if (error) { setMsg('Error: ' + error.message); return; }
    setForm(EMPTY); load();
  }

  async function toggle(id, publicado) {
    await supabase.from('galeria').update({ publicado: !publicado }).eq('id', id);
    load();
  }

  async function remove(id) {
    if (!confirm('¿Eliminar esta foto?')) return;
    const { error } = await supabase.from('galeria').delete().eq('id', id);
    if (error) setMsg('Error: ' + error.message); else load();
  }

  async function copy(url) {
    try { await navigator.clipboard.writeText(url); setMsg('URL copiada.'); setTimeout(() => setMsg(''), 1500); }
    catch { setMsg('No se pudo copiar.'); }
  }

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1>Galería / Fotos</h1>
          <p className="admin-muted">Sube fotografías para las páginas. Selecciona la categoría exacta para que aparezcan en su sección correspondiente.</p>
        </div>
      </div>
      {msg && <p className="error">{msg}</p>}

      <form className="admin-card form mt" onSubmit={save}>
        <h2>Subir foto</h2>
        <div className="form-grid">
          <label>Imagen *
            <input type="file" accept="image/*" onChange={onFile} />
          </label>
          <label>Título
            <input value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} placeholder="Ej: Instalación CCTV panadería" />
          </label>
          <label>Categoría
            <select value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })}>
              <option value="general">General</option>
              <option value="cctv">CCTV - instalaciones</option>
              <option value="cctv-camaras">CCTV - tipos de cámara</option>
              <option value="steam">STEAM</option>
              <option value="prototipado">Prototipado - galería</option>
              <option value="prototipado-capacidades">Prototipado - capacidades</option>
              <option value="producto">Producto</option>
            </select>
          </label>
        </div>
        <label>Descripción
          <input value={form.descripcion || ''} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
        </label>
        {uploading && <p className="admin-muted">Subiendo imagen…</p>}
        {form.imagen_url && <img src={form.imagen_url} alt="Vista previa" className="admin-preview" />}
        <div className="actions">
          <button className="btn btn-primary" type="submit" disabled={uploading || !form.imagen_url}>Guardar en galería</button>
        </div>
      </form>

      <div className="gallery-grid mt">
        {items.map((g) => (
          <article key={g.id} className="gallery-card">
            <img src={g.imagen_url} alt={g.titulo} loading="lazy" />
            <div className="gallery-card-body">
              <strong>{g.titulo}</strong>
              <div className="admin-muted small">{g.categoria} · {g.publicado ? 'Visible' : 'Oculta'}</div>
              <div className="row-actions" style={{marginTop:'.5rem'}}>
                <button className="link-btn" onClick={() => copy(g.imagen_url)}>Copiar URL</button>
                <button className="link-btn" onClick={() => toggle(g.id, g.publicado)}>{g.publicado ? 'Ocultar' : 'Publicar'}</button>
                <button className="link-btn danger" onClick={() => remove(g.id)}>Eliminar</button>
              </div>
            </div>
          </article>
        ))}
        {items.length === 0 && <p className="admin-muted">No hay fotos todavía.</p>}
      </div>
    </div>
  );
}
