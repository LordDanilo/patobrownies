import { announcements } from '../../data/announcements.data';
import type { Announcement, AnnouncementCategory, AnnouncementStatus } from '../../types';
import { asset } from '../../utils/asset';
import { revealDelay } from '../../utils/revealDelay';
import { Icon, type IconName } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './Announcements.css';

const STATUS_LABEL: Record<AnnouncementStatus, string> = {
  proximamente: 'Próximamente',
  'inscripciones-abiertas': 'Inscripciones abiertas',
  finalizado: 'Finalizado',
};

const CATEGORY_ICON: Record<AnnouncementCategory, IconName> = {
  Meetup: 'users',
  Curso: 'cap',
  Taller: 'wrench',
  Comunidad: 'heart',
  Anuncio: 'megaphone',
};

function AnnouncementCard({ item, index }: { item: Announcement; index: number }) {
  const isExternal = item.link ? /^https?:\/\//.test(item.link.url) : false;

  return (
    <li
      className={`card announcement announcement--${item.category.toLowerCase()} ${
        item.status === 'finalizado' ? 'announcement--past' : ''
      }`}
      data-reveal
      style={revealDelay((index % 3) * 100)}
    >
      <div className="announcement__media">
        {item.image ? (
          <img src={asset(item.image)} alt={item.imageAlt ?? ''} width={640} height={320} loading="lazy" decoding="async" />
        ) : (
          <div className="announcement__placeholder" aria-hidden="true">
            <Icon name={CATEGORY_ICON[item.category]} size={44} />
          </div>
        )}
        <span className={`status status--${item.status}`}>{STATUS_LABEL[item.status]}</span>
      </div>

      <div className="announcement__body">
        <p className="announcement__meta">
          <span className="announcement__category">{item.category}</span>
          <span className="announcement__date">
            <Icon name="calendar" size={15} />
            {item.date}
          </span>
        </p>
        <h3>{item.title}</h3>
        <p className="announcement__desc">{item.description}</p>
        {item.link && (
          <a
            className="announcement__link"
            href={item.link.url}
            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {item.link.label}
            <Icon name={isExternal ? 'external' : 'arrowRight'} size={16} />
            {isExternal && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
          </a>
        )}
      </div>
    </li>
  );
}

export function Announcements() {
  const hasUpcoming = announcements.some((a) => a.status !== 'finalizado');

  return (
    <section id="anuncios" className="section" aria-labelledby="announcements-title">
      <div className="container">
        <SectionHeader
          id="announcements-title"
          eyebrow="Tablón de anuncios"
          title={
            <>
              Lo que viene en <span className="gradient-text">Unicornio Recursivo</span>
            </>
          }
          description="Próximos eventos, cursos, talleres, meetups y novedades de la comunidad."
        />

        {!hasUpcoming && (
          <p className="announcements__soon" data-reveal>
            ¡Estamos preparando nuevas actividades! Pronto tendremos novedades. 👀
          </p>
        )}

        {announcements.length > 0 && (
          <ul className="announcements__grid">
            {announcements.map((item, i) => (
              <AnnouncementCard key={item.id} item={item} index={i} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
