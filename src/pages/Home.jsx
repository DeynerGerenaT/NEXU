import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, waLink } from '../config.js';
import { supabase } from '../lib/supabase.js';

const DEFAULT_CONTENT = {
  heroTitle: 'Ingeniería electrónica para proteger, enseñar e innovar.',
  heroText: 'En NEXUS integramos seguridad electrónica, educación STEAM e ingeniería electrónica e IoT para empresas, industria y proyectos a la medida.',
  heroImage: '/images/home/banner-principal.png',
  services: [
    { to: '/cableado-cctv', title: 'Seguridad electrónica', text: 'Diseño e instalación de videovigilancia, alarmas, control de acceso, detección de incendios y cableado estructurado.', cta: 'Conocer seguridad electrónica', image: '/images/cctv/instalacion-profesional.png', alt: 'Soluciones integrales de seguridad electrónica' },
    { to: '/steam', title: 'Educación STEAM', text: 'Kits y módulos de robótica, programación e IoT, además de capacitación para docentes.', cta: 'Conocer STEAM', image: '/images/steam/colaboracion-stem.png', alt: 'Robótica y aprendizaje práctico STEAM' },
    { to: '/prototipado', title: 'Diseño y desarrollo electrónico', text: 'Prototipos, sistemas embebidos, sensores IoT industriales y soluciones de monitoreo para empresas y operaciones técnicas.', cta: 'Conocer desarrollo electrónico', image: '/images/prototipado/laboratorio-monitoreo.png', alt: 'Diseño y desarrollo de prototipos electrónicos' },
  ],
};

const DIFFERENTIATORS = [
  ['Diseño a la medida', 'Cada instalación parte de las necesidades del espacio y del nivel de protección requerido.'],
  ['Instalación y puesta en marcha', 'Configuración, pruebas de funcionamiento y orientación básica para el usuario.'],
  ['Acompañamiento técnico', 'Soporte y mantenimiento según el alcance y las condiciones de cada proyecto.'],
];

export default function Home() {
  const [content, setContent] = useState(DEFAULT_CONTENT);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!supabase) return;
      const { data, error } = await supabase.from('home_content').select('content').eq('key', 'homepage').maybeSingle();
      if (!error && data?.content && active) {
        setContent({ ...DEFAULT_CONTENT, ...data.content, services: DEFAULT_CONTENT.services.map((item, i) => ({ ...item, ...(data.content.services?.[i] || {}) })) });
      }
    }
    load();
    return () => { active = false; };
  }, []);

  return (
    <>
      <section className="hero home-hero">
        <div className="wrap home-hero-grid">
          <div>
            <p className="home-eyebrow">NEXUS · INGENIERÍA ELECTRÓNICA</p>
            <h1>{content.heroTitle}</h1>
            <p className="lead">{content.heroText} Trabajamos desde {BRAND.city}.</p>
            <div className="actions">
              <a className="btn btn-primary" href={waLink('Hola, quiero información sobre las soluciones de NEXUS.')} target="_blank" rel="noreferrer">Hablemos de tu proyecto</a>
              <Link className="btn btn-ghost" to="/contacto">Contáctanos</Link>
            </div>
          </div>
          {content.heroImage ? <img className="home-hero-image" src={content.heroImage} alt="NEXUS: ingeniería electrónica, seguridad, educación STEAM y desarrollo" /> : (
            <div className="home-hero-art" aria-label="Tres áreas de ingeniería electrónica">
              <div className="home-art-orbit"><span>STEAM</span><span>SEGURIDAD</span><span>DESARROLLO</span><strong>NEXUS</strong></div>
            </div>
          )}
        </div>
      </section>

      <section className="section home-services">
        <div className="wrap">
          <p className="home-eyebrow dark">QUÉ HACEMOS</p>
          <h2>Tres líneas de trabajo. Una misma visión de ingeniería.</h2>
          <div className="service-list home-service-list">
            {content.services.map((service) => (
              <Link key={service.to} to={service.to} className="service home-service">
                {service.image && <img src={service.image} alt={service.alt || service.title} loading="lazy" />}
                <div className="home-service-body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="service-cta">{service.cta} →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap home-closing">
          <div><h2>De la idea a la solución.</h2><p>Diseñamos, integramos y desarrollamos tecnología según las necesidades de cada proyecto.</p></div>
          <Link className="btn btn-primary" to="/contacto">Cuéntanos qué necesitas</Link>
        </div>
      </section>
    </>
  );
}
