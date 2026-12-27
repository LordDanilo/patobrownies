import type { IconName } from '../components/ui/Icon';

export interface Activity {
  icon: IconName;
  title: string;
}

/**
 * Rol del patito:
 * - 'dev': Desarrollo (audífonos + hoodie `</>`; acción: programar)
 * - 'qa':  QA y Testing (lupa; acción: buscar bugs)
 * - 'sec': Ciberseguridad y Forense (sombrero de detective + escudo; acción: analizar huellas)
 */
export type DuckRole = 'dev' | 'qa' | 'sec';

/** Un patito de la granja (nombre ficticio). */
export interface Duck {
  id: string;
  /** Nombre visible en la granja. */
  name: string;
  /** Código con el que su dueño/a toma el control del patito. */
  code: string;
  role: DuckRole;
}

export interface EventInfo {
  name: string;
  organizer: string;
  /** `true` cuando el evento ya pasó: oculta inscripciones y muestra el recuerdo (fotos). */
  isPast: boolean;
  tagline: string;
  shortDescription: string;
  date: {
    /** Fecha en formato ISO (AAAA-MM-DD), útil para SEO y lógica. */
    iso: string;
    label: string;
    /** Horario del evento. `null` mientras no esté confirmado. */
    time: string | null;
  };
  location: {
    city: string;
    /** Lugar exacto. `null` mientras no esté confirmado. */
    venue: string | null;
    pendingNote: string | null;
    mapUrl: string | null;
  };
  modality: string;
  isFree: boolean;
  registrationUrl: string;
  /**
   * Indicador de cupos. Deja ambos valores en `null` para ocultarlo:
   * nunca muestres cifras que no sean reales.
   */
  capacity: {
    total: number | null;
    available: number | null;
  };
  activities: Activity[];
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  talkTitle: string;
  topics: string[];
  /** Ruta al póster vertical 4:5 dentro de /public. */
  poster: string;
  /** Área temática, p. ej. "QA". */
  track: string;
}

export type AnnouncementCategory = 'Meetup' | 'Curso' | 'Taller' | 'Comunidad' | 'Anuncio';
export type AnnouncementStatus = 'proximamente' | 'inscripciones-abiertas' | 'finalizado';

export interface Announcement {
  id: string;
  title: string;
  description: string;
  /** Texto de fecha a mostrar (p. ej. "Sábado 28 de noviembre de 2026"). */
  date: string;
  category: AnnouncementCategory;
  status: AnnouncementStatus;
  /** Ruta a la imagen/banner (dentro de /public). Si no hay, se muestra un banner ilustrado. */
  image?: string;
  imageAlt?: string;
  link?: { url: string; label: string };
}

export type SocialNetwork =
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'youtube'
  | 'tiktok'
  | 'github'
  | 'whatsapp'
  | 'discord';

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  /** Deja la URL vacía ("") para que el enlace no se muestre. */
  url: string;
}

export interface ContactInfo {
  /** Correo o URL de contacto. Vacío ("") = no se muestra. */
  email: string;
  url: string;
}
