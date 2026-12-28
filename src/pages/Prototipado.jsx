import { waLink } from '../config.js';
import PublicProducts from '../components/PublicProducts.jsx';
import PublicProjects from '../components/PublicProjects.jsx';
import PublicGallery from '../components/PublicGallery.jsx';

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
    <section className="page-head"><div className="wrap">
      <p className="eyebrow">INGENIERÍA ELECTRÓNICA APLICADA</p>
      <h1>Prototipado de sistemas embebidos</h1>
      <p className="lead">Convertimos una idea en un dispositivo que funciona: electrónica, programación y carcasa en un solo equipo. Es desarrollo experimental, pensado para validar antes de producir.</p>
      <a className="btn btn-primary" href={waLink('Hola, tengo una idea de prototipo electrónico.')} target="_blank" rel="noreferrer">Contarnos la idea</a>
    </div></section>
    <PublicGallery categoria="prototipado-capacidades" titulo="Qué podemos construir contigo" eyebrow="CAPACIDADES" />
    <PublicProducts seccion="prototipado" titulo="Nuestros productos y desarrollos" />
    <section className="section section-alt"><div className="wrap"><h2>Cómo trabajamos</h2>
      <ol className="steps">{PASOS.map(([t,d])=><li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ol>
    </div></section>
    <PublicProjects categoria="prototipado" titulo="Nuestro portafolio de proyectos" />
    <PublicGallery categoria="prototipado" titulo="Galería de prototipos y desarrollos" />
  </>;
}
