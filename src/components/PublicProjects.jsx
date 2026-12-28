import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function PublicProjects({ categoria, titulo = 'Nuestro portafolio de proyectos' }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    if (!supabase) { setLoading(false); return; }
    supabase.from('proyectos').select('id,titulo,descripcion,ubicacion,imagen_url')
      .eq('categoria', categoria).eq('publicado', true)
      .order('created_at', { ascending: false }).limit(18)
      .then(({ data, error }) => { if (active) { setItems(error ? [] : (data || [])); setLoading(false); } });
    return () => { active = false; };
  }, [categoria]);
  return <section className="section"><div className="wrap"><p className="eyebrow">PORTAFOLIO</p><h2>{titulo}</h2>
    {loading ? <p className="admin-muted">Cargando proyectos publicados…</p> : items.length ? <div className="content-cards">
      {items.map(p=><article className="content-card" key={p.id}>
        {p.imagen_url && <img src={p.imagen_url} alt={p.titulo} loading="lazy"/>}
        <div className="content-card-body"><h3>{p.titulo}</h3>
          {p.descripcion && <p className="card-description">{p.descripcion}</p>}
          <details className="card-more"><summary>Ver detalles del proyecto</summary>
            {p.descripcion && <p>{p.descripcion}</p>}{p.ubicacion && <p className="card-meta">Ubicación: {p.ubicacion}</p>}
          </details>
        </div>
      </article>)}</div> : <div className="portfolio-empty"><h3>Estamos preparando nuestro portafolio.</h3><p>Pronto publicaremos aquí proyectos y desarrollos autorizados.</p></div>}
  </div></section>;
}
