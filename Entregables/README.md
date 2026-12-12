# FFF · Entregables

Copia lista para entregar de todo lo producido para **FFF · Function Freedom Fitness**.
Las fuentes vivas siguen en `fff-app/`, `docs/`, `fff-brand-kit/`, `fff-alexa-skill/` y `fff-community-panel/`; esta carpeta es una foto del 12-dic-2026, con la app en v1.6 y el logo «FFF. elegante v2».

| # | Carpeta | Qué hay |
|---|---|---|
| 01 | `01-video/` | `fff-en-2-minutos.mp4` (2:00, 960×540): qué es, para quién y cómo funciona por dentro. `descripcion.md` con el texto para publicarlo. `index.html` es la versión animada que se reproduce en el navegador; `capturas/` trae las pantallas reales que aparecen en el video. |
| 02 | `02-app/` | `fff-app-web.zip`: la PWA v1.6 (Objetivos, perfil de salud, conexiones, respaldo científico, grupos y aguacatito) (se sirve con `npm start` y abre en http://localhost:8080). `fff-app-android-debug.apk`: app de Android v1.6 (Capacitor, build de depuración: se instala activando «orígenes desconocidos»). |
| 03 | `03-documentacion/` | Propuesta funcional del módulo Objetivos, los ADR 001–004 (agente y ciclos, PWA offline, persistencia local, core de dominio puro) y `Evidencias_fff/`, con capturas de la app funcionando. |
| 04 | `04-marca/` | Logo vigente «FFF. elegante v2» (monograma fff + aguacate + FUNCTION · FREEDOM · FITNESS) en laguna, alba y tierra (SVG y PNG); monograma, aguacate e íconos de la app. En `exploraciones/`, rondas anteriores. |

- `02-app/demo_app.md`: enlace a la demo en línea.
- `fff-community-panel/`: panel de comunidad para Deska (reto semanal y muro).
- La skill de Alexa está en el repo de desarrollo, en `fff-alexa-skill/`.

## Volver a generar el video

```bash
cd entregables/01-video
node build.js    # arma index.html con el logo y los personajes tomados de fff-app (index.html y avatar.js)
node render.js   # graba el MP4 con Playwright y ffmpeg
```

En `render.js` se cambian `FPS` y `deviceScaleFactor` (1 = 1080p).
