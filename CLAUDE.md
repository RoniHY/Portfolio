# Portafolio de Pedro Gutiérrez

Una sola pantalla, sin scroll: de fondo una ciudad solarpunk y al centro una tablet de vidrio con cards.
La barra cambia de sección y cualquier pieza puede llenar la tablet; "Volver" regresa al vidrio.

El rediseño ya está en `main` y en producción desde el 19-dic-2026 (Vercel publica producción desde `main`; las demás ramas salen como vista previa). El sitio anterior quedó en el historial, hasta el commit `d61da88`.

## Stack

- Next.js 14 (App Router, TypeScript). Sin librerías de animación ni de UI: CSS propio en `src/app/globals.css`.
- Tipografía: Host Grotesk variable, alojada en `src/app/fonts/`.
- Idiomas: español e inglés en el mismo URL, con `L(es, en)` del `useShell()`.

## Dónde está cada cosa

```
src/content/          Lo que se edita sin tocar componentes
  site.ts             Enlaces (agenda, correo, redes, CV), barra (NAV) y zonas de la ciudad (ZONES)
  projects.ts         Proyectos del Portfolio
  jobs.ts             Puestos del Resume, con colores y logo de cada marca
src/lib/
  shell.tsx           Estado de la pantalla: idioma, sección, pieza abierta, tamaño. useShell()
  sound.ts            Clic de los botones (sintetizado, sin archivo)
src/components/
  Frame.tsx           Ciudad de fondo, barra, menú de celular y la tablet
  ui.tsx              Section, Card, T (título), S (texto), Tile (logo), Piece, Cells, Rows
  shared.tsx          Reloj con clima de Chihuahua y la pieza de contacto ("Hablemos")
  sections/           Un archivo por sección: Inicio, Founder, About, Ai, Portfolio, Resume
src/app/
  layout.tsx          Metadatos, Open Graph y datos estructurados (JSON-LD de persona)
  page.tsx            Orden de las secciones en el HTML
  robots.ts, sitemap.ts
public/assets/        Imágenes, logos (l-*.png), capturas de sitios (w-*.webp) y el video demo
public/cv/            Los PDF que baja "Descargar CV"
```

## Cómo se arma una sección

- `<Section id title>` contiene `<Card>` y `<Piece>`.
- `<Card area="fila/col/fila/col" m={[cols, filas]}>`: lugar en la rejilla de escritorio (12 x 6) y tamaño en celular (2 columnas; `null` la oculta).
  Con `open="id"` abre una pieza, con `go="seccion"` cambia de sección, con `href` es un enlace.
- `<Piece id fill>` es lo que llena la tablet. Vive dentro de su sección, oculta, y se abre con `open(id)`.
- `f(escritorio, celular)` y `L(es, en)` salen de `useShell()`.

## Recetas

- **Proyecto nuevo:** agrega un bloque en `content/projects.ts` y su captura en `public/assets/w-<id>.webp`. Sin sitio público, deja `url` vacío.
- **Puesto nuevo:** agrega un objeto en `content/jobs.ts` (colores `bg`, `fg`, `ac`; logo en `lg`) y su lugar en `AT` de `sections/Resume.tsx`. Llena también `ro` (puesto), `w` (fechas), `t` (duración), `k` (cifra clave), `p` (párrafo) y `li` (logros): la lista los muestra sin abrir nada.
- **Sitio que no se deja ver dentro de la tablet** (X-Frame-Options): agrégalo a `EXT` en `content/projects.ts` y pon su captura completa en `public/assets/w-<id>-full.webp`: dentro de la tablet se muestra esa captura, que se recorre igual.
- **Enlace de agenda o red social:** `content/site.ts`.
- **Video de fondo de una zona:** hoy cada zona es una imagen con movimiento simulado (`ZONES` en `content/site.ts`, lógica en `City` de `Frame.tsx`). Cuando existan los videos, se cargan desde ahí.
- **Sección nueva:** archivo en `sections/`, entrada en `NAV` y `ZONES` de `content/site.ts`, tipo `Sec`, y agregarla en `app/page.tsx` en el mismo orden que la barra.

## Reglas

- SEO: un solo `h1` (en `Frame.tsx`), un `h2` por sección (lo pone `Section`), `h3` en cards y piezas, `h4` dentro de piezas. Todas las secciones y piezas van en el HTML del servidor; solo se ocultan con `hidden`.
- El sonido suena en botones y enlaces; lo que cambia de sección lleva `data-quiet`.
- Respeta `prefers-reduced-motion`: sin corte rápido, sin inclinación ni animaciones.
- Dominio: `NEXT_PUBLIC_SITE_URL`; sin esa variable se usa la dirección de Vercel.
- No subir `node_modules` ni `.next`.

## Spotify y Letterboxd

Se prenden en `FEEDS` de `content/site.ts`. Apagados, sus cards no existen y otras ocupan el lugar (About Me e Inicio).

- **Letterboxd:** pon el nombre de usuario en `FEEDS.letterboxd`. Lee el feed público, sin llave (`app/api/letterboxd`).
- **Spotify:** crea una app en developer.spotify.com con el Redirect URI `http://127.0.0.1:8888/callback`, corre `node scripts/spotify-token.mjs <client_id> <client_secret>`, copia las tres variables `SPOTIFY_*` a `.env.local` y a Vercel, y pon `FEEDS.spotify` en `true`. Las llaves nunca van al repo.

## Qué no se publica

Nombres de personas que fueron pilotos o clientes (van por giro), teléfono, direcciones internas y llaves. Las cifras salen del CV vigente; no se inventan.

## Pendientes de contenido (de Pedro)

- Pasos de "Cómo trabajo", consejos, textos de los proyectos y "Para quién es": redactados, falta que Pedro los corrija.
- Spotify y Letterboxd ya están conectados (las llaves de Spotify viven en `.env.local` y en Vercel). Lista de certificados. Más fotos de clases y talleres.
- Logo de Future Founders Academy. Confirmar nombres de los pilotos.
- Videos reales de la ciudad (storyboard en el FigJam, sección 22).
