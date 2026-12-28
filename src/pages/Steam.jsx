import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { waLink } from '../config.js';
import PublicProjects from '../components/PublicProjects.jsx';
import PublicGallery from '../components/PublicGallery.jsx';

const NIVELES = [
  {
    id: 'jardin',
    nombre: 'Jardines',
    enfoque: 'Descubrir jugando: luces, sonidos y sensores simples que despiertan la curiosidad y la lógica por secuencias.',
    ejemplos: ['Juegos de secuencias sin pantalla', 'Circuitos simples con luz y sonido'],
  },
  {
    id: 'colegio',
    nombre: 'Colegios',
    enfoque: 'Primeros robots y programación por bloques con micro:bit, conectando ciencias con creación.',
    ejemplos: ['Robot interactivo con sensor ultrasónico', 'Alarmas y semáforos programables'],
  },
  {
    id: 'bachillerato',
    nombre: 'Bachilleratos',
    enfoque: 'Proyectos que resuelven un problema del entorno con ESP32, Python, IoT e impresión 3D.',
    ejemplos: ['Audiolector con ESP32 para el aula', 'Estación de monitoreo ambiental'],
  },
  {
    id: 'universidad',
    nombre: 'Universidades',
    enfoque: 'Sistemas embebidos, Raspberry Pi, diseño de PCB, protocolos IoT y prototipado.',
    ejemplos: ['Control con Raspberry Pi e interfaz en Python', 'Diseño de una placa propia'],
  },
];

function toEmbed(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

function Modulos({ nivel }) {
  const [items, setItems] = useState(null);

  useEffect(() => {
    let vivo = true;
    setItems(null);
    if (!supabase) { setItems([]); return; }
    supabase
      .from('modulos')
      .select('id,titulo,descripcion,video_url,material_url,imagen_url')
      .eq('nivel', nivel)
      .eq('publicado', true)
      .order('orden', { ascending: true })
      .then(({ data }) => { if (vivo) setItems(data || []); });
    return () => { vivo = false; };
  }, [nivel]);

  if (items === null) return <p>Cargando módulos…</p>;
  if (items.length === 0) {
    return (
      <p className="empty">
        Estamos preparando los módulos de este nivel. Si tu institución quiere ser de las primeras,{' '}
        <a href={waLink('Hola, me interesa el programa STEAM para mi institución.')} target="_blank" rel="noreferrer">escríbenos</a>.
      </p>
    );
  }
  return (
    <div className="modules">
      {items.map((m) => {
        const embed = toEmbed(m.video_url);
        return (
          <article key={m.id} className="content-card steam-module-card">
            {m.imagen_url && <img className="module-image" src={m.imagen_url} alt={m.titulo} loading="lazy" />}
            {embed ? (
              <iframe src={embed} title={m.titulo} loading="lazy" allowFullScreen />
            ) : m.video_url ? (
              <a className="btn btn-ghost" href={m.video_url} target="_blank" rel="noreferrer">Ver video</a>
            ) : null}
            <div className="content-card-body"><h3>{m.titulo}</h3>
              {m.descripcion && <p className="card-description">{m.descripcion}</p>}
              {(m.video_url || m.material_url) && <details className="card-more"><summary>Ver recursos del módulo</summary>
                {m.video_url && !embed && <a href={m.video_url} target="_blank" rel="noreferrer">Abrir video</a>}
                {m.material_url && <a href={m.material_url} target="_blank" rel="noreferrer">Descargar material</a>}
              </details>}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function Steam() {
  const [nivel, setNivel] = useState(NIVELES[1].id);
  const actual = NIVELES.find((n) => n.id === nivel);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Aprender robótica, programación e IoT haciendo</h1>
          <p className="lead">
            Módulos prácticos de ciencia, tecnología, ingeniería, arte y matemáticas, diseñados por
            nivel educativo. Cada módulo publicado aparece aquí con su fotografía, video y material de apoyo.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Elige el nivel</h2>
          <div role="tablist" aria-label="Nivel educativo" className="tabs">
            {NIVELES.map((n) => (
              <button
                key={n.id}
                role="tab"
                aria-selected={n.id === nivel}
                className={n.id === nivel ? 'tab on' : 'tab'}
                onClick={() => setNivel(n.id)}
              >
                {n.nombre}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="panel">
            <p className="lead dark">{actual.enfoque}</p>
            <h3>Ideas de proyecto</h3>
            <ul className="check">
              {actual.ejemplos.map((e) => <li key={e}>{e}</li>)}
            </ul>
            <h3 className="mt">Módulos publicados</h3>
            <Modulos nivel={nivel} />
          </div>
        </div>
      </section>
      <PublicProjects categoria="steam" titulo="Proyectos STEAM realizados" />
      <PublicGallery categoria="steam" titulo="Galería de experiencias STEAM" />
    </>
  );
}
