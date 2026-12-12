# Panorama

El widget siempre visible y deslizable: por defecto, el calendario de la semana; el usuario puede añadir vistas de progreso, lista de compras o calorías.

- Bloque `surface-deep` (Laguna), `radius-lg`, `shadow-float`, padding `space-6`. Texto `on-deep` y `on-deep-muted`.
- Cada vista es una página con *scroll-snap* horizontal y una transición de 320 ms. Indicadores en píldora: la activa es Salvia y mide 24px; las demás son puntos de 8px en Alba al 40%.
- **Calendario**: siete columnas; hoy en `surface-tint` (Salvia) con texto Tierra; los días cumplidos llevan un punto Salvia; el descanso se escribe, no se oculta.
- Tocar una vista abre su menú. "Editar vistas" va al final del carrusel.
- Versión compacta (una fila de 64px) en el resto de pantallas: solo el dato principal de la vista activa.

El consumidor aporta las vistas elegidas y sus datos.
