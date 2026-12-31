import type { Announcement } from '../types';

/**
 * Tablón de anuncios "Lo que viene en Unicornio Recursivo".
 *
 * - Agrega solo eventos reales y confirmados.
 * - Si la lista queda vacía, la página muestra un mensaje amigable.
 * - `image` es opcional: si no hay, se dibuja un banner con el color de la categoría.
 * - Estados: 'proximamente' | 'inscripciones-abiertas' | 'finalizado'.
 * - Categorías: 'Meetup' | 'Curso' | 'Taller' | 'Comunidad' | 'Anuncio'.
 */
export const announcements: Announcement[] = [
  {
    id: 'tri-neos-2027',
    title: 'Tri-NeOS Gathering',
    description:
      'Charlas sorpresa, networking con reto de sellos y premio especial, chocolatada y el sorteo de un canastón. Entrada gratuita, no necesitas laptop. De 14:00 a 18:00 en Cochabamba.',
    date: 'Sábado 16 de enero de 2027',
    category: 'Meetup',
    status: 'inscripciones-abiertas',
    image: '/images/tri-neos-768.webp',
    imageAlt: 'Banner de Tri-NeOS Gathering, sábado 16 de enero',
    link: { url: 'https://forms.gle/Qi8PWzabFpqPw5ZE6', label: 'Registrarme gratis' },
  },
  {
    id: 'patobrownies-2026',
    title: 'PatoBrownies 2026',
    description:
      'Compartimos charlas de seguridad, QA y desarrollo con IA, un taller práctico y mucho networking. ¡Gracias a quienes vinieron!',
    date: 'Sábado 28 de noviembre de 2026',
    category: 'Meetup',
    status: 'finalizado',
    image: '/images/evento-1-768.webp',
    imageAlt: 'Foto grupal de los asistentes a PatoBrownies',
    link: { url: '#galeria', label: 'Ver las fotos' },
  },
];
