import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';

function Stat({ label, value, to }) {
  return (
    <Link to={to} className="stat-card">
      <div className="stat-value">{value ?? '—'}</div>
      <div className="stat-label">{label}</div>
    </Link>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    async function load() {
      const tables = [
        ['clientes', 'clientes'],
        ['proyectos', 'proyectos'],
        ['productos', 'productos'],
        ['galeria', 'galeria'],
      ];
      const next = {};
      for (const [key, table] of tables) {
        const { count } = await supabase.from(table).select('*', { count: 'exact', head: true });
        next[key] = count ?? 0;
      }
      const { count: nuevos } = await supabase.from('contactos').select('*', { count: 'exact', head: true }).eq('estado', 'nuevo');
      next.mensajesNuevos = nuevos ?? 0;
      setStats(next);
    }
    load();
  }, []);

  return (
    <div>
      <div className="admin-page-head">
        <div>
          <h1>Resumen</h1>
          <p className="admin-muted">Vista general de tu negocio.</p>
        </div>
      </div>

      <div className="stats-grid">
        <Stat label="Clientes" value={stats.clientes} to="/admin/clientes" />
        <Stat label="Proyectos" value={stats.proyectos} to="/admin/proyectos" />
        <Stat label="Productos" value={stats.productos} to="/admin/productos" />
        <Stat label="Fotos / galería" value={stats.galeria} to="/admin/galeria" />
        <Stat label="Mensajes nuevos" value={stats.mensajesNuevos} to="/admin/mensajes" />
      </div>

      <div className="admin-card mt">
        <h2>Acciones rápidas</h2>
        <div className="actions">
          <Link className="btn btn-primary" to="/admin/clientes">+ Nuevo cliente</Link>
          <Link className="btn btn-ghost dark-ghost" to="/admin/proyectos">+ Nuevo proyecto</Link>
          <Link className="btn btn-ghost dark-ghost" to="/admin/productos">+ Nuevo producto</Link>
          <Link className="btn btn-ghost dark-ghost" to="/admin/galeria">+ Subir foto</Link>
        </div>
      </div>

      <div className="admin-card mt">
        <h2>Primeros pasos (importante)</h2>
        <ol className="admin-steps">
          <li>En Supabase, ejecuta <code>supabase/schema.sql</code> en el SQL Editor.</li>
          <li>En Supabase &gt; Authentication &gt; Users, crea tu usuario admin (email + contraseña).</li>
          <li>En Supabase &gt; Storage, crea un bucket llamado <code>media</code> y márcalo como <strong>Public</strong>.</li>
          <li>Copia <code>.env.example</code> a <code>.env</code> y coloca tu URL y ANON KEY de Supabase.</li>
          <li>Reinicia <code>npm run dev</code> y entra por <code>/admin/login</code>.</li>
        </ol>
      </div>
    </div>
  );
}
