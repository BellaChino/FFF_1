# FFF · Entregables

Copia lista para entregar de todo lo producido para **FFF · Function Freedom Fitness**.
Las fuentes vivas siguen en `fff-app/`, `docs/`, `fff-brand-kit/`, `fff-alexa-skill/` y `fff-community-panel/`; esta carpeta es una foto del 12-dic-2026.

| # | Carpeta | Qué hay |
|---|---|---|
| 01 | `01-video/` | `fff-en-2-minutos.mp4` (2:00, 960×540): qué es, para quién y cómo funciona por dentro. `descripcion.md` con el texto para publicarlo. `index.html` es la versión animada que se reproduce en el navegador. |
| 02 | `02-app/` | `fff-app-web.zip`: la PWA v1.1 con el módulo Objetivos (se sirve con `npm start` y abre en http://localhost:8080). `fff-app-android-debug.apk`: prototipo de Android, build de depuración. |
| 03 | `03-documentacion/` | Propuesta funcional del módulo Objetivos y los ADR 001–004 (agente y ciclos, PWA offline, persistencia local, core de dominio puro). |
| 04 | `04-marca/` | Logo principal e invertido (SVG, PNG y PDF), ícono para iOS, aguacate, conceptos de ávatar y la ronda 2 de logos estilo sticker. |

Otras piezas en el repo, sin copia aquí: la skill de Alexa (`fff-alexa-skill/`) y el panel de comunidad para Deska (`fff-community-panel/`).

## Volver a generar el video

```bash
cd entregables/01-video
node build.js    # arma index.html con Aguacatito y Huesito desde fff-app/avatar.js
node render.js   # graba el MP4 con Playwright y ffmpeg
```

En `render.js` se cambian `FPS` y `deviceScaleFactor` (1 = 1080p).
