import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { waLink } from '../config.js';
import { supabase } from '../lib/supabase.js';

const INCLUYE = [
  'Diseño del sistema a la medida',
  'Suministro de equipos y accesorios',
  'Instalación profesional y cableado estructurado',
  'Configuración y pruebas de funcionamiento',
  'Capacitación básica al usuario',
  'Soporte técnico y mantenimiento opcional',
];

const CAMARAS = [
  ['Turret con IA', 'Diseño discreto con analítica para detectar personas y vehículos con precisión.'],
  ['Bullet a color', 'Imagen a color las 24 horas, buena en exteriores y con poca luz.'],
  ['PTZ inteligentes', 'Cubren áreas grandes con movimiento remoto, zoom óptico y seguimiento automático.'],
  ['Dual lente / panorámicas', 'Dos sensores que reducen puntos ciegos y dan más contexto de la escena.'],
  ['Térmicas', 'Detectan por temperatura: uso industrial, perímetros e identificación de riesgos.'],
];

const ALARMAS = [
  ['Inalámbricas', 'Sin cables y con comunicación segura. Ideales para hogares y negocios.'],
  ['Cableadas', 'Conexión estable para proyectos que exigen máxima continuidad.'],
  ['Inteligentes', 'Con app, notificaciones en tiempo real y automatización.'],
];

const TRABAJOS_FIJOS = [
  ['Importadora agrícola', 'Sistema de cámaras de seguridad', 'Cúcuta, Norte de Santander'],
  ['Panadería', 'Sistema de cámaras y alarma', 'Urbanización Manolo Lemus, Cúcuta'],
  ['Ferretería', 'Sistema de cámaras y alarma', 'Neiva, Huila'],
  ['Barrio Guaimaral', 'Instalación de cámara PTZ', 'Cúcuta, Norte de Santander'],
];

export default function Cctv() {
  const [proyectos, setProyectos] = useState([]);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from('proyectos')
      .select('id,titulo,descripcion,ubicacion,imagen_url,categoria')
      .eq('publicado', true)
      .in('categoria', ['cctv', 'otro'])
      .order('created_at', { ascending: false })
      .limit(12)
      .then(({ data }) => { if (data) setProyectos(data); });
  }, []);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Cableado estructurado, cámaras y alarmas</h1>
          <p className="lead">
            Diseñamos, instalamos y configuramos sistemas de videovigilancia y alarma para empresas,
            residencias, comercio, bodegas, instituciones y estacionamientos.
          </p>
          <a className="btn btn-primary" href={waLink('Hola, quiero cotizar cámaras de seguridad.')} target="_blank" rel="noreferrer">
            Pedir cotización
          </a>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <h2>Qué incluye cada proyecto</h2>
            <ul className="check">
              {INCLUYE.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div>
            <h2>Videovigilancia</h2>
            <p>Imágenes nítidas las 24 horas, acceso en tiempo real desde cualquier lugar,
              grabación estable y analítica como detección de movimiento y cruce de línea.</p>
            <h2 className="mt">Alarmas</h2>
            <p>Sensores de respuesta rápida, avisos al instante en tu celular, administración remota
              y respaldo ante cortes de energía.</p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <h2>Tipos de cámara</h2>
          <dl className="defs">
            {CAMARAS.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
          </dl>
          <h2 className="mt">Tipos de alarma</h2>
          <dl className="defs">
            {ALARMAS.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Trabajos realizados</h2>
          {proyectos.length > 0 ? (
            <div className="works works-cards">
              {proyectos.map((p) => (
                <article key={p.id} className="work work-card">
                  {p.imagen_url && <img src={p.imagen_url} alt={p.titulo} className="work-img" loading="lazy" />}
                  <div className="work-body">
                    <h3>{p.titulo}</h3>
                    {p.descripcion && <p>{p.descripcion}</p>}
                    {p.ubicacion && <small>{p.ubicacion}</small>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="works">
              {TRABAJOS_FIJOS.map(([n, t, l]) => (
                <article key={n} className="work">
                  <h3>{n}</h3>
                  <p>{t}</p>
                  <small>{l}</small>
                </article>
              ))}
            </div>
          )}
          <p className="mt">¿Tienes un local o una obra? <Link to="/contacto">Cuéntanos qué necesitas</Link>.</p>
        </div>
      </section>
    </>
  );
}
