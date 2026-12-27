import { asset } from '../utils/asset';

/**
 * Imágenes del sitio (archivos en public/images/).
 * Para cambiar un banner del carrusel, reemplaza el archivo o edita esta lista.
 */

export interface BannerSlide {
  /** Ruta base sin sufijo: se usan `${base}-768.webp` y `${base}-1280.webp`. */
  base: string;
  alt: string;
}

const EVENT_ALT = 'PatoBrownies Meetup de UnicornioCademy: charlas, taller práctico y networking sobre QA, Seguridad e IA Dev. Sábado 28 de noviembre, 10:00. Registro gratuito, cupos limitados.';

export const heroBanners: BannerSlide[] = [
  { base: asset('/images/banner-1'), alt: `Banner neón con atardecer synthwave. ${EVENT_ALT}` },
  { base: asset('/images/banner-2'), alt: `Banner estilo pixel art con control de videojuego. ${EVENT_ALT}` },
  { base: asset('/images/banner-3'), alt: `Banner con hologramas de QA, Seguridad e IA Dev. ${EVENT_ALT}` },
  { base: asset('/images/banner-4'), alt: `Banner con ciudad neón y montañas. ${EVENT_ALT}` },
  { base: asset('/images/banner-5'), alt: `Banner en un laboratorio tecnológico. ${EVENT_ALT}` },
  { base: asset('/images/banner-6'), alt: `Banner con la mascota al centro rodeada de paneles. ${EVENT_ALT}` },
];

/** Fotos del evento para el carrusel, cuando el evento ya pasó. */
export const eventSlides: BannerSlide[] = [
  { base: asset('/images/evento-1'), alt: 'Foto grupal de los asistentes a PatoBrownies' },
  { base: asset('/images/evento-2'), alt: 'Segunda foto grupal de los asistentes a PatoBrownies' },
  { base: asset('/images/evento-3'), alt: 'Asistentes conversando frente a frente durante el networking' },
];

/** Banderines para la guirnalda decorativa. */
export const pennants = [1, 2, 3, 4, 5, 6].map((n) => asset(`/images/banderin-${n}.webp`));

/** Pósters de la sección de actividades. */
export const posters = [
  { src: asset('/images/poster-bienvenidos.webp'), title: '¡Bienvenidos!', caption: 'Con brownies y buena vibra.' },
  { src: asset('/images/poster-networking.webp'), title: 'Networking', caption: 'Conexiones entre charla y charla.' },
  { src: asset('/images/poster-ia-dev.webp'), title: 'IA Dev', caption: 'Código, prompts y magia.' },
];

export const images = {
  cursos: asset('/images/cursos-que-quieres.webp'),
  stickerPato: asset('/images/sticker-pato-brownie.webp'),
  stickerUnicornio: asset('/images/sticker-unicornio.webp'),
  stickerBrownie: asset('/images/sticker-brownie-dev.webp'),
};
