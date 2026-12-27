import { useEffect, useRef, type KeyboardEvent } from 'react';
import { Icon } from './Icon';
import './Lightbox.css';

export interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

/** Visor a pantalla completa. `<dialog>` se encarga del foco, de Esc y de bloquear el fondo. */
export function Lightbox({ images, index, onChange, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const image = images[index];
  const go = (step: number) => onChange((index + step + images.length) % images.length);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.classList.add('menu-open');
    return () => document.body.classList.remove('menu-open');
  }, []);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Imagen ampliada"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        const dx = startX.current === null ? 0 : e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <img key={image.src} src={image.src} alt={image.alt} draggable={false} />
      <p className="lightbox__count" aria-live="polite">
        {index + 1} / {images.length}
      </p>
      <button type="button" className="lightbox__btn lightbox__btn--close" aria-label="Cerrar" onClick={() => ref.current?.close()}>
        <Icon name="x" />
      </button>
      <button type="button" className="lightbox__btn lightbox__btn--prev" aria-label="Imagen anterior" onClick={() => go(-1)}>
        <Icon name="arrowRight" />
      </button>
      <button type="button" className="lightbox__btn lightbox__btn--next" aria-label="Imagen siguiente" onClick={() => go(1)}>
        <Icon name="arrowRight" />
      </button>
    </dialog>
  );
}
