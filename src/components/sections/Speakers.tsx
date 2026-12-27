import { useState } from 'react';
import { speakers } from '../../data/speakers.data';
import type { Speaker } from '../../types';
import { asset } from '../../utils/asset';
import { revealDelay } from '../../utils/revealDelay';
import { Icon } from '../ui/Icon';
import { Lightbox } from '../ui/Lightbox';
import { SectionHeader } from '../ui/SectionHeader';
import './Speakers.css';

const posterAlt = (s: Speaker) => `Póster de ${s.name}: ${s.talkTitle}`;
const lightboxImages = speakers.map((s) => ({ src: asset(s.poster), alt: posterAlt(s) }));

function SpeakerCard({ speaker, index, onOpen }: { speaker: Speaker; index: number; onOpen: () => void }) {
  return (
    <li className="card speaker-card" data-reveal style={revealDelay((index % 3) * 100)}>
      <button type="button" className="speaker-card__poster" aria-label={`Ampliar póster de ${speaker.name}`} onClick={onOpen}>
        <img src={asset(speaker.poster)} alt="" width={900} height={1125} loading="lazy" decoding="async" />
      </button>
      <div className="speaker-card__body">
        <p className="speaker-card__track">{speaker.track}</p>
        <h3>{speaker.name}</h3>
        <p className="speaker-card__role">{speaker.role}</p>
        <p className="speaker-card__talk">
          <Icon name="mic" size={16} />
          <span>{speaker.talkTitle}</span>
        </p>
        <ul className="speaker-card__topics">
          {speaker.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Speakers() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="speakers" className="section" aria-labelledby="speakers-title">
      <div className="container">
        <SectionHeader
          id="speakers-title"
          eyebrow="Speakers y charlas"
          title="Quiénes compartieron con nosotros"
          description="Gracias por regalarnos su tiempo y su experiencia en seguridad, QA y desarrollo con IA."
        />

        {speakers.length > 0 ? (
          <ul className="speakers__grid">
            {speakers.map((speaker, i) => (
              <SpeakerCard key={speaker.id} speaker={speaker} index={i} onOpen={() => setOpen(i)} />
            ))}
          </ul>
        ) : (
          <div className="empty-state" data-reveal>
            <p>Estamos confirmando a nuestros speakers. ¡Muy pronto los anunciaremos! 🎤</p>
          </div>
        )}
      </div>

      {open !== null && <Lightbox images={lightboxImages} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
