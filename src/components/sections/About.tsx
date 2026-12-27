import { eventData } from '../../data/event.data';
import { revealDelay } from '../../utils/revealDelay';
import { DuckFarm } from '../duck-farm/DuckFarm';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './About.css';

export function About() {
  const { isPast, date, location, modality } = eventData;

  return (
    <section id="sobre-el-evento" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          id="about-title"
          eyebrow="Sobre el evento"
          title={
            <>
              {isPast ? 'Un recuerdo en ' : 'Agenda la fecha y '}
              <span className="gradient-text">{isPast ? 'nuestra granja' : 'únete a la granja'}</span>
            </>
          }
        />

        <dl className="facts">
          <div className="fact" data-reveal>
            <dt>
              <Icon name="calendar" size={20} /> Fecha
            </dt>
            <dd>
              <time dateTime={date.iso}>{date.label}</time>
              {date.time && <span>{date.time}</span>}
            </dd>
          </div>
          <div className="fact" data-reveal style={revealDelay(100)}>
            <dt>
              <Icon name="pin" size={20} /> Ubicación
            </dt>
            <dd>
              {location.venue ?? location.city}
              {(location.venue || location.pendingNote) && <span>{location.venue ? location.city : location.pendingNote}</span>}
              {location.mapUrl && (
                <a href={location.mapUrl} target="_blank" rel="noopener noreferrer">
                  Ver en el mapa
                </a>
              )}
            </dd>
          </div>
          <div className="fact" data-reveal style={revealDelay(200)}>
            <dt>
              <Icon name="users" size={20} /> Modalidad
            </dt>
            <dd>{modality}</dd>
          </div>
        </dl>

        <div data-reveal>
          <DuckFarm />
        </div>
      </div>
    </section>
  );
}
