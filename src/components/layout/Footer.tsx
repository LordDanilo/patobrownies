import { eventData } from '../../data/event.data';
import { images } from '../../data/media.data';
import { communityDescription, navLinks } from '../../data/site.data';
import { contact, socialLinks } from '../../data/social-links.data';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';
import './Footer.css';

export function Footer() {
  const activeSocials = socialLinks.filter((s) => s.url.trim() !== '');
  const contactHref = contact.email ? `mailto:${contact.email}` : contact.url;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img
            className="footer__sticker"
            src={images.stickerBrownie}
            alt=""
            width={520}
            height={465}
            loading="lazy"
            decoding="async"
          />
          <Logo size={42} />
          <p>{communityDescription}</p>
          {activeSocials.length > 0 && (
            <ul className="footer__socials" aria-label="Redes sociales">
              {activeSocials.map((s) => (
                <li key={s.network}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (se abre en una pestaña nueva)`}>
                    <Icon name={s.network} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="footer__col" aria-label="Secciones">
          <h2>Explora</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2>{eventData.name}</h2>
          <ul>
            <li>
              {eventData.isPast ? (
                <a href="#galeria">Fotos del evento</a>
              ) : (
                <a href={eventData.registrationUrl} target="_blank" rel="noopener noreferrer">
                  Inscribirme
                </a>
              )}
            </li>
            <li>
              <a href="#comunidad">Proponer un curso</a>
            </li>
            {contactHref && (
              <li>
                <a href={contactHref} {...(contact.email ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                  <Icon name="mail" size={16} /> Contacto
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {eventData.organizer}. Todos los derechos reservados.
        </p>
        <p>Hecho con ❤️ por {eventData.organizer}</p>
      </div>
    </footer>
  );
}
