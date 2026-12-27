import { Link } from 'react-router-dom';
import { BRAND, waLink } from '../config.js';

function CoverageMap() {
  return (
    <svg className="coverage" viewBox="0 0 520 380" role="img"
      aria-label="Plano ilustrativo de un local con cámaras de seguridad">
      <rect x="20" y="20" width="480" height="340" rx="6" className="plan-wall" />
      <path d="M20 190H250M330 190H500M290 20V150M290 230V360" className="plan-wall" />
      <path d="M60 60L255 28L270 160Z" className="cone" />
      <path d="M480 60L330 40L318 170Z" className="cone" />
      <path d="M60 330L240 215L270 340Z" className="cone" />
      {[[60, 60], [480, 60], [60, 330]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" className="cam-dot" />
          <circle cx={x} cy={y} r="3.5" fill="#0B1D33" />
        </g>
      ))}
      <text x="110" y="100" className="plan-label">Entrada</text>
      <text x="360" y="100" className="plan-label">Caja</text>
      <text x="110" y="290" className="plan-label">Bodega</text>
    </svg>
  );
}

const SERVICES = [
  {
    to: '/cableado-cctv',
    title: 'Cableado estructurado y cámaras de seguridad',
    text: 'Diseño, instalación y configuración de CCTV, alarmas y redes para casas, comercios, bodegas e instituciones.',
    cta: 'Ver servicios de seguridad',
  },
  {
    to: '/steam',
    title: 'Plataforma de aprendizaje STEAM',
    text: 'Módulos de robótica, programación e IoT para jardines, colegios, bachilleratos y universidades.',
    cta: 'Ver módulos',
  },
  {
    to: '/prototipado',
    title: 'Prototipado de sistemas embebidos',
    text: 'Desarrollo experimental de dispositivos con ESP32, Raspberry Pi y carcasas impresas en 3D.',
    cta: 'Ver capacidades',
  },
];

const DIFFERENTIATORS = [
  ['Diseño a la medida', 'Cada instalación parte de las necesidades del espacio y del nivel de protección requerido.'],
  ['Instalación y puesta en marcha', 'Configuración, pruebas de funcionamiento y orientación básica para el usuario.'],
  ['Acompañamiento técnico', 'Soporte y mantenimiento según el alcance y las condiciones de cada proyecto.'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="hero-kicker">INNOVACIÓN · SEGURIDAD · CONECTIVIDAD</p>
            <h1>Soluciones integrales para tu seguridad y tus ideas.</h1>
            <p className="lead">
              {BRAND.name} diseña e instala sistemas de cámaras, alarmas y cableado en {BRAND.city}.
              También desarrollamos experiencias STEAM y prototipos electrónicos a la medida.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={waLink('Hola, quiero una cotización de seguridad electrónica.')} target="_blank" rel="noreferrer">
                Cotizar por WhatsApp
              </a>
              <Link className="btn btn-ghost" to="/cableado-cctv">Conocer servicios</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-label"><span className="hero-live-dot" /> DISEÑO DE SEGURIDAD</div>
            <CoverageMap />
            <div className="hero-visual-note"><strong>Protección inteligente</strong><span>Diseño, instalación y soporte técnico</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">QUÉ HACEMOS</p>
          <h2>Tecnología aplicada a cada necesidad</h2>
          <div className="service-list">
            {SERVICES.map((s) => (
              <Link key={s.to} to={s.to} className="service">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="service-cta">{s.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <p className="eyebrow">CÓMO TRABAJAMOS</p>
          <h2>Un proceso claro, de principio a fin</h2>
          <div className="service-list">
            {DIFFERENTIATORS.map(([title, text]) => (
              <article className="service" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap home-cta">
          <div>
            <p className="eyebrow">HABLEMOS DE TU PROYECTO</p>
            <h2>Cuéntanos qué necesitas resolver.</h2>
            <p>Te ayudamos a definir una solución técnica acorde con tu espacio, objetivo y presupuesto.</p>
          </div>
          <div className="actions">
            <Link className="btn btn-primary" to="/contacto">Contactar a NEXUS</Link>
            <Link className="btn btn-ghost dark-ghost" to="/prototipado">Explorar prototipado</Link>
          </div>
        </div>
      </section>
    </>
  );
}
