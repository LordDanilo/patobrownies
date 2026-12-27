import type { Speaker } from '../types';

/**
 * Speakers de PatoBrownies (datos tomados de sus pósters).
 * Pósters en public/images/speakers/. Si la lista queda vacía, se muestra un aviso.
 */
export const speakers: Speaker[] = [
  {
    id: 'abel-diaz',
    name: 'Ing. Abel Díaz Castillo',
    role: '+9 años de experiencia en seguridad informática',
    talkTitle: 'Hablemos de Seguridad',
    topics: ['Protección de sistemas', 'Buenas prácticas de seguridad', 'Casos reales y lecciones aprendidas'],
    poster: '/images/speakers/abel-diaz.webp',
    track: 'Seguridad',
  },
  {
    id: 'stephany-caceres',
    name: 'Ing. Stephany Caceres',
    role: '+3 años de experiencia en QA manual y automático',
    talkTitle: 'Hablemos de QA',
    topics: ['Calidad de software', 'Automatización que acelera', 'Procesos más confiables'],
    poster: '/images/speakers/stephany-caceres.webp',
    track: 'QA',
  },
  {
    id: 'alejandro-rojas',
    name: 'Ing. Alejandro Rojas',
    role: 'Líder técnico en desarrollo de software, +4 años de experiencia',
    talkTitle: 'Hablemos de Desarrollo con IA',
    topics: [
      'Integración de IA en aplicaciones',
      'Herramientas de IA para desarrolladores',
      'Buenas prácticas y arquitectura con IA',
      'Casos de uso reales y lecciones aprendidas',
    ],
    poster: '/images/speakers/alejandro-rojas.webp',
    track: 'Dev',
  },
];
