import { Link } from 'react-router-dom';
import { BRAND, waLink } from '../config.js';

function CoverageMap() {
  return (
    <svg className="coverage" viewBox="0 0 520 380" role="img"
      aria-label="Plano de un local con tres cámaras cubriendo la entrada, la caja y la bodega">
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

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Ves lo que pasa en tu negocio, estés donde estés.</h1>
            <p className="lead">
              {BRAND.name} diseña e instala sistemas de cámaras, alarmas y cableado en {BRAND.city}.
              También formamos en robótica e IoT y construimos prototipos electrónicos a la medida.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={waLink('Hola, quiero una cotización de seguridad electrónica.')} target="_blank" rel="noreferrer">
                Cotizar por WhatsApp
              </a>
              <Link className="btn btn-ghost" to="/cableado-cctv">Ver servicios</Link>
            </div>
          </div>
          <CoverageMap />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Tres líneas de trabajo</h2>
          <div className="service-list">
            {SERVICES.map((s) => (
              <Link key={s.to} to={s.to} className="service">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="service-cta">{s.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap facts">
          <div><strong>+40</strong><span>proyectos completados</span></div>
          <div><strong>+20</strong><span>clientes satisfechos</span></div>
          <div><strong>+3 años</strong><span>de experiencia</span></div>
          <div><strong>24/7</strong><span>técnico disponible</span></div>
        </div>
      </section>
    </>
  );
}
