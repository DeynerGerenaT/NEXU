import { useEffect, useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import Logo from './Logo.jsx';
import { BRAND, waLink } from '../config.js';

const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/cableado-cctv', label: 'Cableado y CCTV' },
  { to: '/steam', label: 'STEAM' },
  { to: '/prototipado', label: 'Prototipado' },
  { to: '/contacto', label: 'Contacto' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="header">
        <div className="wrap header-row">
          <Link to="/" aria-label={`${BRAND.name}, inicio`}><Logo /></Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Cerrar' : 'Menú'}
          </button>
          <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Principal">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end}>{n.label}</NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="contenido"><Outlet /></main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Logo />
            <p className="footer-tag">{BRAND.tagline}</p>
          </div>
          <div>
            <h3>Secciones</h3>
            <ul>
              {NAV.slice(1).map((n) => (
                <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Contacto</h3>
            <ul>
              <li>{BRAND.phoneDisplay}</li>
              <li>{BRAND.city}</li>
              <li style={{marginTop:'.5rem'}}><Link to="/admin" style={{opacity:.7, fontSize:'.9rem'}}>Administración</Link></li>
            </ul>
          </div>
        </div>
        <div className="wrap footer-base">© {new Date().getFullYear()} {BRAND.name}</div>
      </footer>

      <a className="wa-float" href={waLink()} target="_blank" rel="noreferrer">
        Escríbenos por WhatsApp
      </a>
    </>
  );
}
