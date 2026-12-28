import { Link } from 'react-router-dom';
import { waLink } from '../config.js';
import PublicProducts from '../components/PublicProducts.jsx';
import PublicProjects from '../components/PublicProjects.jsx';

const INCLUYE = [
 'Diseño del sistema a la medida','Suministro de equipos y accesorios',
 'Instalación profesional y cableado estructurado','Configuración y pruebas de funcionamiento',
 'Capacitación básica al usuario','Soporte técnico y mantenimiento opcional'
];
const CAMARAS = [
 ['Turret con IA','Diseño discreto con analítica para detectar personas y vehículos.','/images/cctv/tipos-camara/turret.jpg'],
 ['Bullet a color','Vigilancia exterior y buen rendimiento en condiciones de poca luz.','/images/cctv/tipos-camara/bullet.jpg'],
 ['Domo','Diseño discreto para oficinas, comercios y espacios interiores.','/images/cctv/tipos-camara/domo.jpg'],
 ['PTZ inteligentes','Movimiento remoto y zoom para supervisar áreas amplias.','/images/cctv/tipos-camara/ptz.jpg'],
 ['Dual lente y panorámicas','Cobertura amplia para reducir puntos ciegos.','/images/cctv/tipos-camara/panoramica.jpg'],
 ['Térmicas','Detección basada en temperatura para perímetros y entornos industriales.','/images/cctv/tipos-camara/termica.jpg']
];
const ALARMAS = [
 ['Inalámbricas','Sensores conectados sin cableado, útiles en espacios terminados.'],
 ['Cableadas','Conexión física estable para instalaciones permanentes.'],
 ['Inteligentes e híbridas','Integran zonas cableadas e inalámbricas, notificaciones y control remoto.']
];
const EQUIPOS = [
 ['DVR','Grabadores para sistemas de cámaras analógicas.','/images/cctv/equipos/dvr.jpg'],
 ['XVR','Grabadores multiformato compatibles con distintas tecnologías.','/images/cctv/equipos/xvr.jpg'],
 ['NVR','Grabación y administración de cámaras IP en red.','/images/cctv/equipos/nvr.jpg'],
 ['Cercado eléctrico','Energizadores, aisladores, postes, señalización y accesorios perimetrales.','/images/cctv/equipos/cercado-electrico.jpg'],
 ['Cableado y conectividad','UTP, coaxial, fibra óptica, conectores y canalización.','/images/cctv/equipos/cableado.jpg'],
 ['Energía y respaldo','Fuentes, UPS y baterías para continuidad del sistema.','/images/cctv/equipos/energia.jpg']
];
function ImageCards({items}) {
 return <div className="content-cards">{items.map(([t,d,img])=><article className="content-card" key={t}>
  {img && <img src={img} alt={t} loading="lazy" onError={e=>{e.currentTarget.style.display='none';}}/>}
  <div className="content-card-body"><h3>{t}</h3><p>{d}</p></div>
 </article>)}</div>;
}
export default function Cctv() {
 return <>
  <section className="page-head"><div className="wrap">
   <p className="eyebrow">SEGURIDAD ELECTRÓNICA Y CONECTIVIDAD</p>
   <h1>Cableado estructurado, cámaras y alarmas</h1>
   <p className="lead">Diseñamos, instalamos y configuramos sistemas de videovigilancia y alarma para empresas, residencias, comercio, bodegas, instituciones y estacionamientos.</p>
   <a className="btn btn-primary" href={waLink('Hola, quiero cotizar cámaras de seguridad.')} target="_blank" rel="noreferrer">Pedir cotización</a>
  </div></section>
  <section className="section"><div className="wrap two-col">
   <div><h2>Qué incluye cada proyecto</h2><ul className="check">{INCLUYE.map(i=><li key={i}>{i}</li>)}</ul></div>
   <div><h2>Videovigilancia</h2><p>Imágenes nítidas las 24 horas, acceso en tiempo real, grabación estable y analítica como detección de movimiento y cruce de línea.</p>
    <h2 className="mt">Alarmas</h2><p>Sensores de respuesta rápida, avisos al instante, administración remota y respaldo ante cortes de energía.</p>
   </div>
  </div></section>
  <section className="section section-alt"><div className="wrap"><h2>Tipos de cámara</h2>
   <p className="section-intro">Conoce las familias de cámaras disponibles para cada espacio y necesidad de vigilancia.</p><ImageCards items={CAMARAS}/>
  </div></section>
  <section className="section"><div className="wrap"><h2>Tipos de alarma</h2>
   <div className="content-cards">{ALARMAS.map(([t,d])=><article className="content-card" key={t}><div className="content-card-body"><h3>{t}</h3><p>{d}</p></div></article>)}</div>
  </div></section>
  <section className="section section-alt"><div className="wrap"><h2>Grabadores, cercado eléctrico y materiales</h2>
   <p className="section-intro">Componentes para completar una solución de seguridad electrónica integrada.</p><ImageCards items={EQUIPOS}/>
  </div></section>
  <section className="section"><div className="wrap"><p className="eyebrow">PORTAFOLIO</p><h2>Proyectos de seguridad</h2>
   <PublicProjects categoria="cctv" titulo="Instalaciones y proyectos de seguridad"/>
  </div></section>
  <PublicProducts seccion="cctv" titulo="Equipos y soluciones de seguridad"/>
  <section className="section section-alt"><div className="wrap"><h2>Solicita una evaluación técnica</h2><p>Te ayudamos a definir cobertura, equipos, materiales y alcance de instalación.</p><Link className="btn btn-primary" to="/contacto">Contactar a NEXUS</Link></div></section>
 </>;
}
