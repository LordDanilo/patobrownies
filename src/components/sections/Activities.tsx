import { eventData } from '../../data/event.data';
import { images, pennants, posters } from '../../data/media.data';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './Activities.css';

export function Activities() {
  const { activities, isFree, isPast, registrationUrl } = eventData;

  return (
    <section id="actividades" className="section section--alt" aria-labelledby="activities-title">
      {/* Guirnalda de banderines (decorativa) */}
      <div className="bunting" aria-hidden="true">
        <svg className="bunting__string" viewBox="0 0 1000 60" preserveAspectRatio="none">
          <path d="M0 6 Q250 58 500 30 T1000 6" />
        </svg>
        <ul>
          {pennants.map((src, i) => (
            <li key={src} className={`bunting__flag ${i >= 4 ? 'bunting__flag--wide' : ''}`}>
              <img src={src} alt="" width={280} height={360} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>

      <div className="container">
        <SectionHeader
          id="activities-title"
          eyebrow="Actividades"
          title={isPast ? '¿Qué hubo?' : '¿Qué encontrarás?'}
          description={isPast ? 'Una jornada para aprender, compartir y pasarla bien en comunidad.' : 'Una jornada pensada para aprender, compartir y pasarla bien en comunidad.'}
        />

        {/* Disposición tipo "stickers": cada uno con su giro, tamaño y color (ver Activities.css). */}
        <ul className="stickers" data-reveal>
          {activities.map((activity) => (
            <li key={activity.title} className="sticker">
              <span className="sticker__icon">
                <Icon name={activity.icon} size={22} />
              </span>
              <span className="sticker__label">{activity.title}</span>
            </li>
          ))}
        </ul>

        <ul className="posters" aria-label="Pósters de PatoBrownies">
          {posters.map((poster) => (
            <li key={poster.src} className="poster" data-reveal>
              <img src={poster.src} alt={`Póster ${poster.title} de PatoBrownies`} width={640} height={853} loading="lazy" decoding="async" />
              <div className="poster__caption">
                <h3>{poster.title}</h3>
                <p>{poster.caption}</p>
              </div>
            </li>
          ))}
        </ul>

        {isFree && !isPast && (
          <div className="free-banner" data-reveal>
            <div className="free-banner__text">
              <span className="free-banner__badge">
                <Icon name="ticket" size={18} /> Gratis
              </span>
              <h3>Participar no cuesta nada</h3>
              <p>Todas las actividades son gratuitas. Solo necesitas inscribirte para reservar tu lugar.</p>
            </div>
            <ButtonLink href={registrationUrl} external size="lg" icon="arrowRight">
              ¡Quiero participar!
            </ButtonLink>
            <img
              className="free-banner__sticker"
              src={images.stickerUnicornio}
              alt=""
              width={520}
              height={563}
              loading="lazy"
              decoding="async"
            />
          </div>
        )}
      </div>
    </section>
  );
}
