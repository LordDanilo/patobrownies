import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import type { BannerSlide } from '../../data/media.data';
import { Icon } from './Icon';
import './Carousel.css';

interface CarouselProps {
  slides: BannerSlide[];
  label: string;
  /** Milisegundos entre slides (autoplay). */
  interval?: number;
}

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/**
 * Carrusel ligero de banners: autoplay (se pausa al pasar el mouse, al enfocar o con
 * movimiento reducido), flechas, puntos y gesto de deslizar en móvil.
 * Carga cada imagen solo cuando está por mostrarse.
 */
export function Carousel({ slides, label, interval = 5500 }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState(() => new Set([0, 1]));
  const startX = useRef<number | null>(null);
  const total = slides.length;

  const go = useCallback(
    (next: number) => {
      const i = (next + total) % total;
      setIndex(i);
      setLoaded((prev) => (prev.has(i) && prev.has((i + 1) % total) ? prev : new Set([...prev, i, (i + 1) % total])));
    },
    [total],
  );

  useEffect(() => {
    if (paused || total < 2 || reducedMotion()) return;
    const t = window.setInterval(() => {
      if (!document.hidden) go(index + 1);
    }, interval);
    return () => window.clearInterval(t);
  }, [index, paused, interval, total, go]);

  const onPointerDown = (e: PointerEvent) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carrusel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="carousel__viewport" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <ul className="carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, i) => (
            <li
              key={slide.base}
              className="carousel__slide"
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${total}`}
              aria-hidden={i !== index}
            >
              {loaded.has(i) && (
                <img
                  src={`${slide.base}-1280.webp`}
                  srcSet={`${slide.base}-768.webp 768w, ${slide.base}-1280.webp 1280w`}
                  sizes="(min-width: 960px) 600px, 100vw"
                  alt={slide.alt}
                  width={1280}
                  height={720}
                  draggable={false}
                  decoding="async"
                />
              )}
            </li>
          ))}
        </ul>

        {total > 1 && (
          <>
            <button type="button" className="carousel__arrow carousel__arrow--prev" aria-label="Imagen anterior" onClick={() => go(index - 1)}>
              <Icon name="arrowRight" size={20} />
            </button>
            <button type="button" className="carousel__arrow carousel__arrow--next" aria-label="Imagen siguiente" onClick={() => go(index + 1)}>
              <Icon name="arrowRight" size={20} />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="carousel__dots">
          {slides.map((slide, i) => (
            <button
              key={slide.base}
              type="button"
              className="carousel__dot"
              aria-label={`Ver imagen ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
