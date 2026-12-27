import { useEffect, useState } from 'react';
import { navLinks } from '../../data/site.data';
import { eventData } from '../../data/event.data';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/ButtonLink';
import './Navbar.css';

/** Botón destacado: inscripción antes del evento, fotos después. */
const cta = eventData.isPast
  ? { href: '#galeria', label: 'Ver fotos', external: false }
  : { href: eventData.registrationUrl, label: 'Inscribirme', external: true };

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1140 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled || open ? 'navbar--solid' : ''}`}>
        <nav className="navbar__inner container" aria-label="Principal">
          <a href="#inicio" className="navbar__brand" onClick={close} aria-label="Unicornio Recursivo, ir al inicio">
            <Logo size={38} />
          </a>

          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <ButtonLink href={cta.href} external={cta.external} className="navbar__cta">
              {cta.label}
            </ButtonLink>
            <button
              type="button"
              className="navbar__toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? 'x' : 'menu'} size={24} />
            </button>
          </div>
        </nav>
      </header>

      {/* Fuera del <header>: su backdrop-filter rompería el position:fixed del panel */}
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <ul className="container">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={close}>
                {link.label}
                <Icon name="arrowRight" size={18} />
              </a>
            </li>
          ))}
          <li className="mobile-menu__cta">
            <ButtonLink href={cta.href} external={cta.external} size="lg" icon="arrowRight" onClick={close}>
              {cta.label}
            </ButtonLink>
          </li>
        </ul>
      </div>
    </>
  );
}
