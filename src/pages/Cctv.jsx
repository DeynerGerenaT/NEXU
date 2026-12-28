import { Link } from 'react-router-dom';
import { waLink } from '../config.js';
import PublicProducts from '../components/PublicProducts.jsx';
import PublicProjects from '../components/PublicProjects.jsx';
import PublicGallery from '../components/PublicGallery.jsx';

const INCLUYE = [
  'Diseño del sistema a la medida',
  'Suministro de equipos y accesorios',
  'Instalación profesional y cableado estructurado',
  'Configuración y pruebas de funcionamiento',
  'Capacitación básica al usuario',
  'Soporte técnico y mantenimiento opcional',
];

const ALARMAS = [
  ['Inalámbricas', 'Sin cables y con comunicación segura. Ideales para hogares y negocios.'],
  ['Cableadas', 'Conexión estable para proyectos que exigen máxima continuidad.'],
  ['Inteligentes', 'Con app, notificaciones en tiempo real y automatización.'],
];

export default function Cctv() {
  return () => { active = false; };
  }, []);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">SEGURIDAD ELECTRÓNICA Y CONECTIVIDAD</p>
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
          <PublicGallery categoria="cctv-camaras" titulo="Tipos de cámara" eyebrow="VIDEOVIGILANCIA" />
          <h2 className="mt">Tipos de alarma</h2>
          <dl className="defs">
            {ALARMAS.map(([t, d]) => (<div key={t}><dt>{t}</dt><dd>{d}</dd></div>))}
          </dl>
        </div>
      </section>

      <PublicProjects categoria="cctv" titulo="Proyectos de seguridad" />
            <PublicProducts seccion="cctv" titulo="Equipos y soluciones de seguridad" />
      <PublicGallery categoria="cctv" titulo="Galería de instalaciones de seguridad" />
    </>
  );
}
