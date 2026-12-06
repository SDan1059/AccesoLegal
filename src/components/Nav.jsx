import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import logo from '../assets/logo.svg';
import { nav } from '../data/sitio.js';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}>
      <div className="nav__in glass">
        <a className="brand" href="#inicio" aria-label="AccesoLegal, inicio">
          <img src={logo} alt="" width="40" height="40" />
          <span>
            <b>AccesoLegal</b>
            <small>Defensa · Acceso · Justicia</small>
          </span>
        </a>
        <nav
          className="nav__links"
          id="menu"
          aria-label="Principal"
          onClick={(e) => e.target.closest('a') && setOpen(false)}
        >
          {nav.map((l) => (
            <a key={l.href} href={l.href}>{l.texto}</a>
          ))}
        </nav>
        <a className="btn-outline nav__cta" href="#contacto">
          Agenda tu caso <Icon name="arrow" />
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-controls="menu"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name="menu" />
        </button>
      </div>
    </header>
  );
}
