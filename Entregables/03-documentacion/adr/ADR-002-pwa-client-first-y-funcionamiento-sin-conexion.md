# ADR-002 · PWA client-first con funcionamiento sin conexión

| | |
|---|---|
| **Estado** | Aceptado (implementado) |
| **Fecha** | 12-dic-2026 |
| **Proyecto** | FFF_1 · Function Freedom Fitness |
| **Ámbito** | Distribución y ejecución de la aplicación |

## Contexto

FFF es una aplicación de entrenamiento y nutrición de uso personal. Debe poder abrirse desde el navegador y ofrecer una experiencia instalable, incluso cuando la conexión sea intermitente. El prototipo no requiere un backend para mostrar la interfaz ni ejecutar la lógica principal.

## Decisión

Se distribuye como una **Progressive Web App (PWA) client-first**. El navegador ejecuta la interfaz y el dominio; el manifiesto define su presentación instalable, y un Service Worker conserva la app shell y recursos propios para el uso sin conexión. El servidor Node incluido es un servidor estático de desarrollo/preview, no una API de negocio.

El Service Worker mantiene una lista versionada de recursos esenciales, atiende navegaciones desde la copia local cuando falla la red y almacena recursos del mismo origen. La versión de caché se actualiza al publicar cambios.

## Alternativas consideradas

| Alternativa | Evaluación |
|---|---|
| Aplicación web con backend obligatorio | Descartada para el prototipo: impide el uso sin conexión y agrega operación de servidor sin necesidad funcional actual. |
| Aplicación nativa separada por plataforma | Descartada: duplica distribución y mantenimiento para una experiencia que cabe en APIs web. |
| PWA con app shell local | Adoptada: instalación opcional, distribución web y acceso offline a la experiencia principal. |

## Consecuencias

- La app debe seguir siendo funcional sin llamadas de red para las tareas principales.
- Cada recurso esencial agregado debe incluirse en la lista de precaché y verificarse en el despliegue.
- Cambios de shell requieren incrementar la versión de caché para retirar recursos obsoletos.
- Las funciones que dependan en el futuro de servicios externos deberán definir su degradación sin conexión.
- El servidor estático actual escucha en `127.0.0.1`; no debe considerarse una solución de hosting de producción.

## Evidencia en el repositorio

- `fff-app/manifest.json`: nombre, iconos, modo standalone y ámbito de instalación.
- `fff-app/sw.js`: caché de shell, limpieza de versiones anteriores y fallback de navegación.
- `fff-app/server.js`: servidor HTTP estático local.
