import type { EventInfo } from '../types';

/**
 * Información principal de PatoBrownies.
 * Edita este archivo para actualizar textos, fecha, lugar o cupos sin tocar componentes.
 */
export const eventData: EventInfo = {
  name: 'PatoBrownies',
  organizer: 'Unicornio Recursivo',
  isPast: true,
  tagline: 'Un encuentro, muchas ideas y una comunidad que sigue creciendo.',
  shortDescription:
    'Así fue el encuentro presencial de Unicornio Recursivo: charlas, taller práctico, networking y muchos patitos. ¡Gracias por ser parte!',
  date: {
    iso: '2026-11-28',
    label: 'Sábado 28 de noviembre de 2026',
    time: '10:00',
  },
  location: {
    city: 'Cochabamba, Bolivia',
    venue: 'Digital Harbor',
    pendingNote: null,
    mapUrl: null,
  },
  modality: 'Presencial',
  isFree: true,
  registrationUrl: 'https://forms.gle/n9ZY6WdLRJy8msbn9',
  capacity: {
    total: null,
    available: null,
  },
  activities: [
    { icon: 'mic', title: 'Charlas con speakers' },
    { icon: 'users', title: 'Networking' },
    { icon: 'wrench', title: 'Taller práctico' },
    { icon: 'coffee', title: 'Snacks y refrigerio' },
    { icon: 'bag', title: 'Souvenirs' },
    { icon: 'book', title: 'Recursos educativos' },
    { icon: 'gift', title: 'Regalos y sorpresas' },
  ],
};
