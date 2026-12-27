import { useState } from 'react';
import { gallery } from '../../data/gallery.data';
import { Lightbox } from '../ui/Lightbox';
import { SectionHeader } from '../ui/SectionHeader';
import './Gallery.css';

const lightboxImages = gallery.map((p) => ({ src: `${p.base}-1400.webp`, alt: p.alt }));

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  if (gallery.length === 0) return null;

  return (
    <section id="galeria" className="section section--alt" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeader
          id="gallery-title"
          eyebrow="Galería"
          title={
            <>
              Así se vivió <span className="gradient-text">PatoBrownies</span>
            </>
          }
          description="¡Gracias a todas las personas que vinieron! Toca una foto para verla en grande."
        />

        <ul className="gallery">
          {gallery.map((photo, i) => (
            <li key={photo.base}>
              <button type="button" className="gallery__item" aria-label={`Ampliar: ${photo.alt}`} onClick={() => setOpen(i)}>
                <img
                  src={`${photo.base}-640.webp`}
                  srcSet={`${photo.base}-640.webp 640w, ${photo.base}-1400.webp 1400w`}
                  sizes="(min-width: 720px) 560px, 100vw"
                  alt=""
                  width={1400}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open !== null && <Lightbox images={lightboxImages} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
