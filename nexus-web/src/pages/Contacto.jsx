import { useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { BRAND, waLink } from '../config.js';

const SERVICIOS = [
  'Cableado y cámaras de seguridad',
  'Alarmas',
  'Programa STEAM para mi institución',
  'Prototipado de un dispositivo',
  'Otro',
];

export default function Contacto() {
  const [estado, setEstado] = useState('idle'); // idle | enviando | ok | error
  const [datos, setDatos] = useState({ nombre: '', telefono: '', servicio: SERVICIOS[0], mensaje: '' });

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    setEstado('enviando');
    if (!supabase) { setEstado('error'); return; }
    const { error } = await supabase.from('contactos').insert({
      nombre: datos.nombre.trim(),
      telefono: datos.telefono.trim(),
      servicio: datos.servicio,
      mensaje: datos.mensaje.trim() || null,
    });
    setEstado(error ? 'error' : 'ok');
  }

  const msgWa = `Hola, soy ${datos.nombre || '...'}. Me interesa: ${datos.servicio}. ${datos.mensaje}`;

  return (
    <section className="page-head light">
      <div className="wrap two-col">
        <div>
          <h1>Cuéntanos qué necesitas</h1>
          <p className="lead dark">
            Te respondemos con una propuesta. Si prefieres hablar ya, escríbenos por WhatsApp al {BRAND.phoneDisplay}.
          </p>
          <a className="btn btn-primary" href={waLink()} target="_blank" rel="noreferrer">Abrir WhatsApp</a>
        </div>

        {estado === 'ok' ? (
          <div className="form-done" role="status">
            <h2>Recibimos tu mensaje</h2>
            <p>Te contactaremos pronto. Si es urgente, escríbenos también por WhatsApp.</p>
            <a className="btn btn-primary" href={waLink(msgWa)} target="_blank" rel="noreferrer">Escribir por WhatsApp</a>
          </div>
        ) : (
          <form className="form" onSubmit={enviar}>
            <label>Nombre
              <input name="nombre" value={datos.nombre} onChange={cambiar} required minLength={2} maxLength={120} autoComplete="name" />
            </label>
            <label>Teléfono o WhatsApp
              <input name="telefono" value={datos.telefono} onChange={cambiar} required minLength={7} maxLength={30} inputMode="tel" autoComplete="tel" />
            </label>
            <label>¿Qué te interesa?
              <select name="servicio" value={datos.servicio} onChange={cambiar}>
                {SERVICIOS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Mensaje
              <textarea name="mensaje" rows="4" maxLength={2000} value={datos.mensaje} onChange={cambiar} />
            </label>
            <button className="btn btn-primary" disabled={estado === 'enviando'}>
              {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
            </button>
            {estado === 'error' && (
              <p className="error" role="alert">
                No pudimos guardar el mensaje. Escríbenos directo por{' '}
                <a href={waLink(msgWa)} target="_blank" rel="noreferrer">WhatsApp</a>.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
