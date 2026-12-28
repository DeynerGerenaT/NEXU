import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { waLink } from '../config.js';
import PublicProjects from '../components/PublicProjects.jsx';
import PublicGallery from '../components/PublicGallery.jsx';

const NIVELES = [
  {
    id: 'jardin',
    nombre: 'Jardines',
    enfoque: 'Experiencias STEAM para educación inicial que desarrollan curiosidad, observación, pensamiento lógico y creatividad mediante exploración sensorial y retos guiados.',
    ejemplos: ['Juegos de secuencias sin pantalla para reconocer patrones.', 'Circuitos simples con luz y sonido para explorar causa y efecto.', 'Construcción de figuras y mecanismos con materiales didácticos.', 'Retos de clasificación, formas y movimiento en equipo.'],
  },
  {
    id: 'colegio',
    nombre: 'Colegios',
    enfoque: 'Proyectos para primaria que introducen robótica educativa, programación por bloques, sensores y pensamiento computacional mediante retos prácticos.',
    ejemplos: ['Robot móvil con sensor ultrasónico para explorar obstáculos.', 'Semáforo programable para aprender secuencias y lógica.', 'Alarma inteligente para el aula con sensores.', 'Estación meteorológica escolar para medir temperatura y humedad.'],
  },
  {
    id: 'bachillerato',
    nombre: 'Bachilleratos',
    enfoque: 'Retos interdisciplinarios para secundaria y media que integran electrónica, programación, diseño, análisis de datos e Internet de las Cosas.',
    ejemplos: ['Audiolector con ESP32 para apoyar la accesibilidad.', 'Estación de monitoreo ambiental con sensores y datos.', 'Sistema de riego automatizado con medición de humedad.', 'Prototipo de domótica para controlar iluminación y energía.'],
  },
  {
    id: 'universidad',
    nombre: 'Universidades',
    enfoque: 'Profundización en ingeniería aplicada: sistemas embebidos, firmware, redes de sensores, diseño electrónico y validación de prototipos.',
    ejemplos: ['Control con Raspberry Pi e interfaz en Python.', 'Diseño y validación de una placa electrónica propia.', 'Red de sensores IoT para monitoreo remoto.', 'Prototipo de automatización con análisis de datos.'],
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
            Programas de robótica educativa, programación, electrónica e Internet de las Cosas (IoT) para jardines infantiles, colegios y universidades. Cada nivel integra retos prácticos, módulos publicados y recursos de aprendizaje.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">RUTAS DE APRENDIZAJE POR NIVEL</p><h2>Programas STEAM para jardines, colegios y universidades</h2><p className="section-intro">Selecciona el nivel educativo para conocer el enfoque pedagógico, ideas de proyectos y módulos prácticos. Adaptamos las experiencias a los objetivos y recursos de cada institución.</p>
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
