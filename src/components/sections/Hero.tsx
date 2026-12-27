import { eventData } from '../../data/event.data';
import { ButtonLink } from '../ui/ButtonLink';
import { Icon } from '../ui/Icon';
import { eventSlides, heroBanners } from '../../data/media.data';
import { Carousel } from '../ui/Carousel';
import './Hero.css';

function CapacityIndicator() {
  const { total, available } = eventData.capacity;
  // Sin datos reales configurados, no se muestra nada.
  if (available === null) return null;

  const percent = total ? Math.max(0, Math.min(100, ((total - available) / total) * 100)) : null;

  return (
    <div className="capacity" aria-live="polite">
      <p>
        <strong>{available}</strong> {available === 1 ? 'cupo disponible' : 'cupos disponibles'}
        {total ? <span className="capacity__total"> de {total}</span> : null}
      </p>
      {percent !== null && (
        <div
          className="capacity__bar"
          role="progressbar"
          aria-label="Cupos ocupados"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
      )}
    </div>
  );
}

export function Hero() {
  const { name, organizer, tagline, shortDescription, date, location, modality, isFree, isPast, registrationUrl } = eventData;

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__kicker">
            <span className="hero__dot" aria-hidden="true" />
            {isPast ? `Así se vivió · ${organizer}` : `${organizer} presenta`}
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="gradient-text">{name}</span>
          </h1>
          <p className="hero__tagline">{tagline}</p>
          <p className="hero__desc">{shortDescription}</p>

          <ul className="hero__meta" aria-label="Datos del evento">
            <li className="chip">
              <Icon name="calendar" size={18} />
              <time dateTime={date.iso}>
                {date.label}
                {date.time && ` · ${date.time}`}
              </time>
            </li>
            <li className="chip">
              <Icon name="pin" size={18} />
              {location.venue ? `${location.venue}, ${location.city}` : location.city}
            </li>
            <li className="chip">
              <Icon name="users" size={18} />
              {modality}
            </li>
          </ul>

          <div className="hero__actions">
            {isPast ? (
              <>
                <ButtonLink href="#galeria" size="lg" icon="arrowRight">
                  Ver las fotos
                </ButtonLink>
                <ButtonLink href="#comunidad" variant="ghost" size="lg">
                  Proponer un tema
                </ButtonLink>
              </>
            ) : (
              <>
                <ButtonLink href={registrationUrl} external size="lg" icon="arrowRight">
                  ¡Quiero participar!
                </ButtonLink>
                <ButtonLink href="#actividades" variant="ghost" size="lg">
                  Ver actividades
                </ButtonLink>
              </>
            )}
          </div>

          {isFree && !isPast && (
            <p className="hero__free">
              <Icon name="ticket" size={18} />
              <span>
                Inscripción <strong>100% gratuita</strong>
              </span>
            </p>
          )}
          {!isPast && <CapacityIndicator />}
        </div>

        <div className="hero__visual">
          <Carousel slides={isPast ? eventSlides : heroBanners} label={isPast ? 'Fotos de PatoBrownies' : 'Banners de PatoBrownies'} />
        </div>
      </div>
    </section>
  );
}
