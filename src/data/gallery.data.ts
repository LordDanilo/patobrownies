import { asset } from '../utils/asset';

export interface GalleryPhoto {
  /** Ruta base: se usan `${base}-640.webp` (miniatura) y `${base}-1400.webp` (ampliada). */
  base: string;
  alt: string;
  /** Alto de la versión de 1400 px (evita saltos al cargar). */
  height: number;
}

/** Las 2 grupales primero y luego las de networking. Archivos en public/images/galeria/ (1400 px de ancho). */
export const gallery: GalleryPhoto[] = [
  { base: asset('/images/galeria/foto-01'), alt: 'Foto grupal de los asistentes a PatoBrownies', height: 1193 },
  { base: asset('/images/galeria/foto-02'), alt: 'Segunda foto grupal de los asistentes a PatoBrownies', height: 1193 },
  { base: asset('/images/galeria/foto-03'), alt: 'Networking: asistentes conversando frente a frente en una mesa larga', height: 1319 },
  { base: asset('/images/galeria/foto-04'), alt: 'Networking: grupo conversando alrededor de una mesa', height: 1319 },
  { base: asset('/images/galeria/foto-05'), alt: 'Networking: asistentes charlando cara a cara', height: 1319 },
];
