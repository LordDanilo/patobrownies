/**
 * Convierte una ruta de /public ("/images/x.webp") en una válida aunque el sitio
 * esté en una subcarpeta (GitHub Pages: usuario.github.io/repo/).
 * Las URLs externas se devuelven sin cambios.
 */
export function asset(path: string): string {
  return path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path;
}
