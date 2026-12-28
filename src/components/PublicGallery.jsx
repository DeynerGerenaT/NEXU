import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

export default function PublicGallery({ categoria, titulo = 'Galería de trabajos' }) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    let active = true;
    if (!supabase) return;
    supabase.from('galeria').select('id,titulo,descripcion,imagen_url')
      .eq('categoria', categoria).eq('publicado', true)
      .order('created_at', { ascending: false }).limit(12)
      .then(({ data }) => { if (active) setItems(data || []); });
    return () => { active = false; };
  }, [categoria]);
  if (!items.length) return null;
  return <section className="section section-alt"><div className="wrap">
    <p className="eyebrow">GALERÍA</p><h2>{titulo}</h2>
    <div className="content-cards">{items.map((item) => <article className="content-card" key={item.id}>
      <img src={item.imagen_url} alt={item.titulo} loading="lazy" />
      <div className="content-card-body"><h3>{item.titulo}</h3>{item.descripcion && <p>{item.descripcion}</p>}</div>
    </article>)}</div>
  </div></section>;
}
