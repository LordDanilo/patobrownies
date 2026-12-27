import { useState } from 'react';
import { tiktokUser, videos, type TikTokVideo } from '../../data/videos.data';
import { Icon } from '../ui/Icon';
import { SectionHeader } from '../ui/SectionHeader';
import './Videos.css';

function VideoCard({ video }: { video: TikTokVideo }) {
  // El reproductor de TikTok es pesado: se carga solo cuando alguien pulsa reproducir.
  const [playing, setPlaying] = useState(false);

  return (
    <li className="video-card">
      <div className="video-card__frame">
        {playing ? (
          <iframe
            src={`https://www.tiktok.com/player/v1/${video.id}?autoplay=1&music_info=0&rel=0`}
            title={`Video de TikTok: ${video.title}`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" aria-label={`Reproducir video: ${video.title}`} onClick={() => setPlaying(true)}>
            <img src={video.cover} alt="" width={640} height={853} loading="lazy" decoding="async" />
            <span className="video-card__play" aria-hidden="true" />
            <span className="video-card__time">{video.duration}</span>
          </button>
        )}
      </div>
      <h3>{video.title}</h3>
      <p>{video.description}</p>
      <a href={`https://www.tiktok.com/@${tiktokUser}/video/${video.id}`} target="_blank" rel="noopener noreferrer">
        Ver en TikTok <Icon name="external" size={15} />
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>
    </li>
  );
}

export function Videos() {
  if (videos.length === 0) return null;

  return (
    <section id="videos" className="section" aria-labelledby="videos-title">
      <div className="container">
        <SectionHeader id="videos-title" eyebrow="Videos" title="Revive el meetup en video" />
        <ul className="videos">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </ul>
      </div>
    </section>
  );
}
