/** Enlaces de navegación (el `id` debe coincidir con el id de cada sección). */
export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'galeria', label: 'Galería' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'sobre-el-evento', label: 'Granja' },
  { id: 'actividades', label: 'Actividades' },
  { id: 'comunidad', label: 'Comunidad' },
  { id: 'anuncios', label: 'Anuncios' },
] as const;

export const communityDescription =
  'Unicornio Recursivo es una comunidad tecnológica que impulsa el aprendizaje colaborativo, el intercambio de conocimiento y las conexiones entre personas apasionadas por la tecnología.';

/** Opciones del buzón de sugerencias. */
export const suggestionRequestTypes = ['Curso', 'Taller práctico', 'Charla', 'Meetup', 'Otro'] as const;

export const suggestionAreas = [
  'Desarrollo de software',
  'Java',
  'Frontend',
  'Backend',
  'Inteligencia Artificial',
  'QA y Testing',
  'Ciberseguridad',
  'Informática Forense',
  'DevOps y Cloud',
  'Bases de datos',
  'Otro',
] as const;
