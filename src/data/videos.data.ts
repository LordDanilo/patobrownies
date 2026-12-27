import { asset } from '../utils/asset';

export interface TikTokVideo {
  /** Número final del enlace: tiktok.com/@usuario/video/<id> */
  id: string;
  title: string;
  description: string;
  duration: string;
  /** Portada que se ve antes de cargar el video. */
  cover: string;
}

/** Videos del evento en TikTok. Si la lista queda vacía, la sección no se muestra. */
export const videos: TikTokVideo[] = [
  {
    id: '7715181292018617601',
    title: 'Nuestro primer PatoBrownies',
    description: 'Tecnología, aprendizaje y una comunidad con ganas de seguir creciendo.',
    duration: '0:50',
    cover: asset('/images/poster-bienvenidos.webp'),
  },
  {
    id: '7719545483420618004',
    title: 'Networking',
    description: 'Las mejores conexiones también forman parte del aprendizaje.',
    duration: '0:51',
    cover: asset('/images/poster-networking.webp'),
  },
];

export const tiktokUser = 'unicornio_recursivo';
