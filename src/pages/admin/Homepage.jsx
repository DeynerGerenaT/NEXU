import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

const INITIAL = {
  heroTitle: 'Ingeniería electrónica para proteger, enseñar e innovar.',
  heroText: 'En NEXUS integramos seguridad electrónica, educación STEAM e ingeniería electrónica e IoT para empresas, industria y proyectos a la medida.',
  heroImage: '',
  services: [
    { to: '/cableado-cctv', title: 'Seguridad electrónica', text: 'Diseño e instalación de videovigilancia, alarmas, control de acceso, detección de incendios y cableado estructurado.', cta: 'Conocer seguridad electrónica', image: '', alt: 'Soluciones integrales de seguridad electrónica' },
    { to: '/steam', title: 'Educación STEAM', text: 'Kits y módulos de robótica, programación e IoT, además de capacitación para docentes.', cta: 'Conocer STEAM', image: '', alt: 'Robótica y aprendizaje práctico STEAM' },
    { to: '/prototipado', title: 'Diseño y desarrollo electrónico', text: 'Prototipos, sistemas embebidos, sensores IoT industriales y soluciones de monitoreo para empresas y operaciones técnicas.', cta: 'Conocer desarrollo electrónico', image: '', alt: 'Diseño y desarrollo de prototipos electrónicos' },
  ],
};

export default function Homepage() {
  const [form, setForm] = useState(INITIAL);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase.from('home_content').select('content').eq('key', 'homepage').maybeSingle();
      if (error) { setNotice('No se pudo cargar el contenido. Verifica que hayas ejecutado la migración SQL.'); return; }
      if (data?.content) setForm({ ...INITIAL, ...data.content, services: INITIAL.services.map((s, i) => ({ ...s, ...(data.content.services?.[i] || {}) })) });
    }
    load();
  }, []);

  function change(field, value) { setForm(current => ({ ...current, [field]: value })); }
  function changeService(index, field, value) {
    setForm(current => ({ ...current, services: current.services.map((s, i) => i === index ? { ...s, [field]: value } : s) }));
  }
  async function upload(file, onUrl) {
    if (!file) return;
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]/g, '-');
    const path = `homepage/${Date.now()}-${safeName}`;
    const { error } = await supabase.storage.from('media').upload(path, file, { upsert: true });
    if (error) { setNotice(`Error al subir imagen: ${error.message}`); return; }
    const { data } = supabase.storage.from('media').getPublicUrl(path);
    onUrl(data.publicUrl);
    setNotice('Imagen cargada. Guarda los cambios para publicarla.');
  }
  async function save(event) {
    event.preventDefault(); setBusy(true); setNotice('');
    const { error } = await supabase.from('home_content').upsert({ key: 'homepage', content: form, updated_at: new Date().toISOString() }, { onConflict: 'key' });
    setBusy(false);
    setNotice(error ? `No se pudo guardar: ${error.message}` : 'Contenido de la página principal guardado correctamente.');
  }

  return (
    <div>
      <div className="admin-page-head"><div><h1>Página principal</h1><p className="admin-muted">Edita los textos, imágenes y textos alternativos que aparecen en Inicio.</p></div></div>
      <form className="admin-card homepage-editor" onSubmit={save}>
        <h2>Banner principal</h2>
        <label>Título principal<input value={form.heroTitle} onChange={e => change('heroTitle', e.target.value)} required /></label>
        <label>Descripción<input value={form.heroText} onChange={e => change('heroText', e.target.value)} required /></label>
        <label>Imagen del banner (URL)<input value={form.heroImage} onChange={e => change('heroImage', e.target.value)} placeholder="Sube una imagen o pega una URL" /></label>
        <label>Subir imagen del banner<input type="file" accept="image/*" onChange={e => upload(e.target.files?.[0], url => change('heroImage', url))} /></label>
        {form.heroImage && <img className="admin-home-preview hero-preview" src={form.heroImage} alt="Vista previa del banner" />}
        {form.services.map((service, index) => (
          <section className="admin-home-service" key={service.to}>
            <h2>{index + 1}. {service.title}</h2>
            <label>Título<input value={service.title} onChange={e => changeService(index, 'title', e.target.value)} required /></label>
            <label>Descripción<textarea rows="3" value={service.text} onChange={e => changeService(index, 'text', e.target.value)} /></label>
            <label>Texto del enlace<input value={service.cta} onChange={e => changeService(index, 'cta', e.target.value)} /></label>
            <label>Imagen (URL)<input value={service.image} onChange={e => changeService(index, 'image', e.target.value)} placeholder="Sube una imagen o pega una URL" /></label>
            <label>Subir imagen<input type="file" accept="image/*" onChange={e => upload(e.target.files?.[0], url => changeService(index, 'image', url))} /></label>
            <label>Texto alternativo (SEO / accesibilidad)<input value={service.alt} onChange={e => changeService(index, 'alt', e.target.value)} /></label>
            {service.image && <img className="admin-home-preview" src={service.image} alt={service.alt || service.title} />}
          </section>
        ))}
        <div className="actions"><button className="btn btn-primary" type="submit" disabled={busy}>{busy ? 'Guardando…' : 'Guardar página principal'}</button></div>
        {notice && <p role="status" className="admin-muted">{notice}</p>}
      </form>
    </div>
  );
}
