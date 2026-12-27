# PatoBrownies · Landing page

Landing page del evento **PatoBrownies**, organizado por la comunidad **Unicornio Recursivo**
(sábado 28 de noviembre de 2026, Cochabamba, Bolivia).

Stack: **Vite + React 18 + TypeScript** con CSS plano (sin frameworks de UI). Solo 2 dependencias de runtime.

## Cómo ejecutar

Requisitos: Node.js 18 o superior.

```bash
npm install        # solo la primera vez
npm run dev        # servidor de desarrollo → http://localhost:5273
```

Otros comandos:

| Comando             | Qué hace                                                   |
| ------------------- | ---------------------------------------------------------- |
| `npm run build`     | Verifica tipos y genera la versión de producción en `dist/` |
| `npm run preview`   | Sirve la build de producción en http://localhost:5274      |
| `npm run typecheck` | Solo verifica tipos de TypeScript                          |

El puerto 5273 está fijado en `vite.config.ts` (`strictPort: true`): si estuviera ocupado, Vite mostrará un
error en lugar de cambiar de puerto en silencio. Cámbialo ahí si lo necesitas.

## Estructura

```
├── index.html                  # SEO: título, descripción, Open Graph, datos estructurados (schema.org Event)
├── public/
│   ├── favicon.svg
│   └── images/             # banners, pósters, stickers y banderines (webp optimizados)
└── src/
    ├── data/                   # ← TODO el contenido editable vive aquí
    │   ├── event.data.ts           # nombre, fecha, lugar, enlace de inscripción, cupos, actividades
    │   ├── duck-farm.data.ts       # patitos de la granja (inscritos, códigos, roles y sus acciones)
    │   ├── media.data.ts           # rutas de imágenes: banners del carrusel, pósters, banderines, stickers
    │   ├── speakers.data.ts        # speakers y charlas
    │   ├── announcements.data.ts   # tablón "Lo que viene en Unicornio Recursivo"
    │   ├── social-links.data.ts    # redes sociales y contacto
    │   └── site.data.ts            # navegación, descripción de la comunidad, opciones del buzón
    ├── components/
    │   ├── duck-farm/          # granja de patitos: DuckFarm, DuckSprite, useDuckFarm (movimiento)
    │   ├── layout/             # Navbar, Footer
    │   ├── sections/           # Hero, About, Activities, Speakers, Suggestions, Announcements
    │   └── ui/                 # Icon, Logo, ButtonLink, SectionHeader, Carousel
    ├── services/
    │   └── suggestions/        # envío del buzón de sugerencias (adaptadores intercambiables)
    ├── hooks/                  # useRevealOnScroll (animaciones de entrada)
    ├── styles/global.css       # tokens de diseño (colores, tipografía, radios) y estilos base
    ├── types/                  # tipos de los datos
    └── App.tsx
```

Cada sección tiene su propio `.css` junto al componente.

## Cómo editar el contenido

Todo se edita en `src/data/` sin tocar componentes:

- **Lugar exacto**: en `event.data.ts`, completa `location.venue` (y opcionalmente `location.mapUrl`).
  Mientras sea `null` se muestra "El lugar exacto se comunicará próximamente".
- **Horario**: `date.time` (ahora `'10:00'`, según los banners). Con `null` no se muestra.
- **Indicador de cupos**: `capacity.available` y `capacity.total`. Con `null` el indicador **no aparece**
  (para no mostrar cifras inventadas). Con ambos valores se muestra también una barra de progreso.
- **Actividades** ("¿Qué encontrarás?"): lista de `{ icon, title }` en `event.data.ts`. El giro, tamaño y color
  de cada sticker dependen de su posición (`Activities.css`, reglas `nth-child(7n + k)`).
- **Granja de patitos**: ver la sección siguiente.
- **Antes / después del evento**: `isPast` en `event.data.ts`. Con `true` se ocultan las inscripciones y el hero muestra
  las fotos; con `false` vuelven los banners y los botones de inscripción (sirve para la próxima edición).
- **Galería**: `gallery.data.ts`, archivos en `public/images/galeria/` (cada foto en 640 y 1400 px de ancho).
- **Videos**: `videos.data.ts` (id del enlace de TikTok, título y portada). Cada video se carga solo al pulsar reproducir.
- **Speakers**: `speakers.data.ts`, pósters verticales 4:5 en `public/images/speakers/`.
- **Anuncios**: agrega objetos en `announcements.data.ts`. Imagen opcional (`public/anuncios/…`, proporción 2:1);
  sin imagen se dibuja un banner con el color de la categoría. Sin anuncios se muestra
  "¡Estamos preparando nuevas actividades! Pronto tendremos novedades. 👀".
- **Redes y contacto**: completa las URLs en `social-links.data.ts`. Las redes con `url: ''` no se muestran.
- **Logo**: el logo actual es **provisional** (`src/components/ui/Logo.tsx` y `public/favicon.svg`).
  Reemplázalo por el oficial cuando esté disponible.
- **Imágenes**: rutas en `media.data.ts`, archivos en `public/images/`. Los banners del carrusel tienen dos tamaños
  (`-768.webp` para móvil y `-1280.webp` para escritorio). Stickers y banderines llevan fondo transparente.
- **Colores**: tokens en `src/styles/global.css` (`:root`).

## Granja de patitos

En "Sobre el evento" vive la granja: patitos amarillos (máximo **20**; si hay más en la lista, solo se
muestran los primeros 20) caracterizado según su especialidad, con una **acción especial**:

| Rol | Aspecto | Acción especial |
| --- | --- | --- |
| 💻 DEV | audífonos y hoodie `</>` | **Programar**: saca su laptop, teclea y flota código → "¡Deploy! 🚀" |
| 🔍 QA | lupa | **Buscar bugs**: camina con la lupa hacia el suelo → "¡Bug encontrado! 🐞" |
| 🛡️ Ciberseguridad y Forense | sombrero de detective y escudo | **Analizar huellas**: ondas de escaneo tipo radar → "¡Sistema seguro! 🔒" |

Los patitos pasean solos, de vez en cuando hacen su acción especial o "¡Cuac!", y si alguien toma el control
de su patito los demás se acercan con curiosidad. Tocar un patito activa su acción especial.

- **Tomar el control**: se ingresa el código del patito (no distingue mayúsculas). Luego se mueve con
  flechas/WASD, con los botones de dirección o tocando la granja. <kbd>E</kbd> activa la acción especial,
  <kbd>Espacio</kbd> salta y <kbd>C</kbd> hace cuac. El navegador recuerda el código para la próxima visita.
- **Datos**: `src/data/duck-farm.data.ts` (17 patitos). Los nombres son **ficticios, siempre**: no pongas datos de
  inscritos reales, el archivo es público.
- **Códigos**: `PATO-NN` en el orden de la lista. Al escribirlo se ignoran mayúsculas, espacios, guiones, el prefijo
  y los ceros a la izquierda (`pato 1` = `01` = `PATO-01`). Para probar: `PATO-02` (DEV), `PATO-09` (QA), `PATO-01` (Ciber).
- **Ajustes de comportamiento**: duración de cada acción en `SPECIAL_BY_ROLE` (`DuckFarm.tsx`); textos en
  `DUCK_ROLES` (`duck-farm.data.ts`).
- **Limitaciones de esta versión**:
  - Los códigos están en el código del navegador: cualquiera puede verlos. Son para la diversión, no para seguridad.
  - Sin backend, cada visitante mueve su patito **solo en su pantalla**; los demás no lo ven moverse.
  - Para una versión con inscritos reales y movimiento compartido en tiempo real se necesitaría un backend
    (p. ej. Supabase Realtime o Firebase), que valide los códigos en el servidor.

## Buzón de sugerencias: persistencia

El formulario envía los datos a través de `src/services/suggestions/`, que elige el destino automáticamente:

| Situación                              | Destino                          | Lo que ve el usuario                                                    |
| -------------------------------------- | -------------------------------- | ----------------------------------------------------------------------- |
| Sin `VITE_SUGGESTIONS_API_URL`          | `localStorage` del navegador     | Aviso visible de **modo local de desarrollo** antes y después de enviar |
| Con `VITE_SUGGESTIONS_API_URL` definida | `POST` JSON a esa URL            | Confirmación normal (o mensaje de error si el servidor falla)           |

En modo local **nadie más que quien envía** puede ver las sugerencias; es solo para probar.
Para revisarlas en el navegador (consola de DevTools):

```js
JSON.parse(localStorage.getItem('patobrownies:suggestions:dev'))
```

### Conectar un backend

1. Copia `.env.example` como `.env.local` y define `VITE_SUGGESTIONS_API_URL=https://tu-api/sugerencias`.
   El endpoint recibe un `POST` con el JSON definido en `src/services/suggestions/types.ts` (`SuggestionPayload`)
   y debe responder con un código 2xx. Recuerda habilitar CORS para el dominio de la página.
2. **Supabase / Firebase con su SDK**: crea un adaptador (p. ej. `supabaseAdapter.ts`) que implemente la interfaz
   `SuggestionsAdapter` (`storage: 'remote'` y un método `submit(payload)`) y selecciónalo en
   `src/services/suggestions/index.ts`. El formulario no necesita cambios.
   (Alternativa sin SDK: una Edge Function de Supabase o Cloud Function de Firebase usando el paso 1.)

## Notas

- Sin autenticación ni panel de administración (fuera del alcance de esta versión).
- Accesibilidad: enlace "Saltar al contenido", foco visible, etiquetas en todos los campos, mensajes de error
  asociados con `aria-describedby`, respeto de `prefers-reduced-motion`.
- Las tipografías (Space Grotesk e Inter) se cargan desde Google Fonts.

## Publicar en GitHub Pages

El sitio es estático. El workflow `.github/workflows/deploy.yml` lo compila y publica con cada push a `main`
(en el repositorio: Settings → Pages → Source = "GitHub Actions"). Para rutas de archivos de `public/`
en componentes o datos, usa `asset('/images/...')` (`src/utils/asset.ts`), así funcionan dentro de la subcarpeta del repo.
