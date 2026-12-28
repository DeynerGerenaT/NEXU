import { waLink } from '../config.js';
import PublicProducts from '../components/PublicProducts.jsx';
import PublicProjects from '../components/PublicProjects.jsx';
import PublicGallery from '../components/PublicGallery.jsx';

const CAPACIDADES = [
  ['Electrónica y microcontroladores', 'ESP32, micro:bit y Raspberry Pi con sensores y actuadores.'],
  ['Programación', 'Python, firmware para microcontroladores e interfaces gráficas.'],
  ['Diseño de circuitos impresos', 'Diseño de PCB para pasar del protoboard a una placa.'],
  ['Carcasas e impresión 3D', 'Modelado e impresión de cajas y estructuras a la medida.'],
  ['IoT y comunicaciones', 'Protocolos de comunicación IoT y conexión de dispositivos a la nube.'],
  ['Energía', 'Alimentación solar y estrategias de ahorro de energía.'],
];
const PASOS = [
  ['Requerimientos', 'Definimos qué debe hacer el dispositivo, dónde se usará y con qué presupuesto.'],
  ['Diseño electrónico', 'Elegimos componentes y diseñamos el circuito.'],
  ['Firmware y software', 'Programamos el comportamiento y la interfaz.'],
  ['Carcasa 3D', 'Diseñamos e imprimimos la caja del prototipo.'],
  ['Pruebas', 'Probamos en condiciones reales y corregimos.'],
  ['Entrega y documentación', 'Entregamos el prototipo con su documentación técnica.'],
];
export default function Prototipado() {
 return <>
  <section className="page-head"><div className="wrap"><p className="eyebrow">INGENIERÍA ELECTRÓNICA APLICADA</p>
   <h1>Prototipado de sistemas embebidos</h1>
   <p className="lead">Convertimos una idea en un dispositivo que funciona: electrónica, programación y carcasa en un solo equipo. Desarrollamos prototipos, sistemas embebidos, soluciones IoT y pruebas de concepto para instituciones y empresas.</p>
   <a className="btn btn-primary" href={waLink('Hola, tengo una idea de prototipo electrónico.')} target="_blank" rel="noreferrer">Contarnos la idea</a>
  </div></section>
  <section className="section"><div className="wrap"><h2>Qué podemos construir contigo</h2>
   <dl className="defs">{CAPACIDADES.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
  </div></section>
  <PublicGallery categoria="prototipado-capacidades" titulo="Galería de capacidades y desarrollos" eyebrow="CAPACIDADES"/>
  <PublicProducts seccion="prototipado" titulo="Nuestros productos y desarrollos"/>
  <section className="section section-alt"><div className="wrap"><h2>Cómo trabajamos</h2>
   <ol className="steps">{PASOS.map(([t,d])=><li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ol>
  </div></section>
  <PublicProjects categoria="prototipado" titulo="Nuestro portafolio de proyectos"/>
  <PublicGallery categoria="prototipado" titulo="Galería de prototipos y desarrollos"/>
 </>;
}
