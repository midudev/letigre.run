# Run with Le Tigre

Sitio de [Le Tigre Running Community](https://letigre.run): club de running del Prat de Llobregat. Web estática con la próxima salida, el calendario de carreras, el punto de encuentro, las FAQ y una [calculadora de ritmo de maratón](https://letigre.run/calculadora-ritmo-maraton/).

**Sábados 8:00** · Le Tigré Cakes · ritmos 5:30–5:45 min/km · sin cuotas.

[letigre.run](https://letigre.run) · [Instagram](https://www.instagram.com/run_with_letigre/) · [Strava](https://www.strava.com/clubs/1670299)

## Stack

- [Astro 7](https://astro.build) en modo estático (`output: 'static'`)
- [Tailwind CSS 4](https://tailwindcss.com)
- Deploy en [Cloudflare Workers Assets](https://developers.cloudflare.com/workers/static-assets/) con [`cf`](https://developers.cloudflare.com/cf/) (Cloudflare CLI)

Node `>=24` y [Bun](https://bun.sh).

## Arrancar

```sh
bun install
bun run dev
```

El servidor local queda en `http://localhost:4321`.

| Comando | Qué hace |
| --- | --- |
| `bun run dev` | Servidor de desarrollo |
| `bun run build` | Build de producción en `dist/` |
| `bun run preview` | Previsualiza el build |
| `bun run deploy` | Build + `cf deploy dist` a Cloudflare |

## Contenido

Casi todo lo editable vive en [`src/consts.ts`](src/consts.ts):

| Constante | Uso |
| --- | --- |
| `SITE`, `CLUB`, `LINKS` | Nombre, horarios, dirección, redes |
| `RACES` | Calendario de carreras (se ocultan solas al pasar la fecha) |
| `SPECIAL_RUNS` | Salida con otra hora, sitio o título |
| `SKIPPED_RUNS` | Sábados sin salida (puentes, vacaciones) |
| `FAQ` | Preguntas de la landing |

La próxima salida se calcula en [`src/lib/next-run.ts`](src/lib/next-run.ts) con zona `Europe/Madrid`: el siguiente sábado a las 8:00, salvo que haya una especial antes o un sábado en `SKIPPED_RUNS`.

### Cancelar un sábado

```ts
export const SKIPPED_RUNS = [
  { date: '2026-12-26', reason: 'Puente de Navidad' }
]
```

### Salida especial

```ts
export const SPECIAL_RUNS = [
  {
    date: '2026-09-12',
    time: '7:30',
    title: 'Tirada larga por el Delta',
    note: 'Salimos media hora antes',
    place: 'Le Tigré Cakes'
  }
]
```

### Añadir una carrera

```ts
{
  date: '2027-12-05',
  name: 'Maratón Valencia',
  km: 42.195,
  place: 'Valencia',
  url: 'https://www.valenciaciudaddelrunning.com/evento/maraton-valencia/',
  blurb: 'Meta en la Ciudad de las Artes.',
  image: '/images/races/valencia-marathon.webp'
}
```

Usa una imagen local distinta y una URL oficial para cada prueba. Las fechas se filtran al compilar y en el navegador según el calendario de Madrid. Al cambiar de edición de Barcelona, actualiza también la fecha de `BARCELONA` y revisa el límite de tiempo del reglamento en la calculadora.

La calculadora usa Riegel con exponente 1,06 y admite margen adicional en minutos. La tabla de volumen es una referencia del plan Novice 1 de Hal Higdon, independiente de la marca. Ejecuta `bun test` para comprobar los cálculos y el calendario.

## Assets

Las fotos, el mapa y los pósters de vídeo **no** se generan en el build. Se preparan offline, se commitean y Astro los sirve tal cual desde `public/`.

| Comando | Requiere | Qué hace |
| --- | --- | --- |
| `bun run images` | ImageMagick 7 (`magick`) | Variantes AVIF / WebP / JPG en `public/images/` |
| `bun run map` | ImageMagick 7 | Mapa estático del punto de encuentro (teselas CARTO) |
| `bun run posters` | ffmpeg + ImageMagick | Primer frame de cada MP4 como póster |
| `bun run logos` | SVGO | Optimiza los SVG de `src/assets/logos/` |

Tras cambiar el mapa: `bun run map` y luego `bun run images`.

Las fuentes originales que no van al sitio pueden vivir en `media/` (está en `.gitignore`).

## Deploy

```sh
bun run deploy
```

Equivale a `astro build && cf deploy dist` (config en [`cloudflare.config.ts`](cloudflare.config.ts)). El Worker `letigre-run` sirve `dist/` como assets estáticos. Dominio: `https://letigre.run`.

Cabeceras de caché, HSTS y seguridad: [`public/_headers`](public/_headers). En el panel de Cloudflare hace falta **Always Use HTTPS** para redirigir HTTP → HTTPS.

## Estructura

```text
src/
  consts.ts              # contenido del club
  lib/next-run.ts        # próxima salida (Madrid)
  pages/index.astro      # landing
  components/            # hero, carreras, mapa, FAQ…
  layouts/Layout.astro   # meta, OG, JSON-LD
  styles/global.css
public/
  images/                # fotos ya optimizadas
  videos/web/            # MP4 + pósters
  _headers               # Cloudflare
scripts/                 # images, map, posters, logos
```
