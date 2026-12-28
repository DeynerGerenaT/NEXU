import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { waLink } from '../config.js';

export default function PublicProducts({ seccion, titulo = 'Productos disponibles' }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    let active = true;
    if (!supabase) return;
    supabase.from('productos').select('id,nombre,descripcion,categoria,precio,imagen_url')
      .eq('seccion', seccion).eq('publicado', true)
      .order('created_at', { ascending: false }).limit(18)
      .then(({ data }) => { if (active) setItems(data || []); });
    return () => { active = false; };
  }, [seccion]);
  if (!items.length) return null;
  return <section className="section section-alt"><div className="wrap"><p className="eyebrow">CATÁLOGO NEXUS</p><h2>{titulo}</h2>
    <div className="content-cards">{items.map(p=><article className="content-card" key={p.id}>
      {p.imagen_url && <img src={p.imagen_url} alt={p.nombre} loading="lazy"/>}
      <div className="content-card-body"><p className="eyebrow">{p.categoria}</p><h3>{p.nombre}</h3>{p.descripcion && <p>{p.descripcion}</p>}
        <a className="btn btn-primary" href={waLink('Hola, quiero información sobre ' + p.nombre + '.')} target="_blank" rel="noreferrer">Consultar producto</a>
      </div>
    </article>)}</div>
  </div></section>;
}
