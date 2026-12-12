# FFF · Entregables

Copia lista para entregar de todo lo producido para **FFF · Function Freedom Fitness**.
Las fuentes vivas siguen en `fff-app/`, `docs/`, `fff-brand-kit/`, `fff-alexa-skill/` y `fff-community-panel/`; esta carpeta es una foto del 12-dic-2026, con la app en v1.6 y el logo «FFF. elegante v2».

| # | Carpeta | Qué hay |
|---|---|---|
| 01 | `01-video/` | `fff-en-2-minutos.mp4` (2:00, 960×540): qué es, para quién y cómo funciona por dentro. `descripcion.md` con el texto para publicarlo. `index.html` es la versión animada que se reproduce en el navegador. |
| 02 | `02-app/` | `fff-app-web.zip`: la PWA v1.6 (Objetivos, perfil de salud, conexiones, respaldo científico, grupos y aguacatito) (se sirve con `npm start` y abre en http://localhost:8080). `fff-app-android-debug.apk`: prototipo anterior de Android (build de depuración); **no incluye lo nuevo de la v1.6**. |
| 03 | `03-documentacion/` | Propuesta funcional del módulo Objetivos y los ADR 001–004 (agente y ciclos, PWA offline, persistencia local, core de dominio puro). |
| 04 | `04-marca/` | Logo vigente «FFF. elegante v2» (monograma fff + aguacate + FUNCTION · FREEDOM · FITNESS) en laguna, alba y tierra (SVG y PNG); monograma, aguacate e íconos de la app. En `exploraciones/`, rondas anteriores. |

Otras piezas en el repo, sin copia aquí: la skill de Alexa (`fff-alexa-skill/`) y el panel de comunidad para Deska (`fff-community-panel/`).

## Volver a generar el video

```bash
cd entregables/01-video
node build.js    # arma index.html con el logo y los personajes tomados de fff-app (index.html y avatar.js)
node render.js   # graba el MP4 con Playwright y ffmpeg
```

En `render.js` se cambian `FPS` y `deviceScaleFactor` (1 = 1080p).
