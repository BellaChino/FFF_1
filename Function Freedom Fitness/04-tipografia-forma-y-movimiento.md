# Tipografía, forma y movimiento

## Tipografía

**Fraunces** es una serif "suave": curvas orgánicas, contraste moderado y un eje óptico que la vuelve delicada en tamaños grandes. Aporta la elegancia y la calidez. **Manrope** es una sans geométrica de terminaciones abiertas, muy legible en pantallas pequeñas y con cifras limpias. Aporta el orden.

| Estilo | Familia | Tamaño / interlínea | Peso | Uso |
| --- | --- | --- | --- | --- |
| `display` | Fraunces | 48 / 52 | 400 | Bienvenida, logros |
| `title-1` | Fraunces | 32 / 38 | 500 | Título de menú |
| `title-2` | Manrope | 22 / 28 | 600 | Título de tarjeta |
| `title-3` | Manrope | 17 / 24 | 600 | Subtítulo, nombre de objetivo |
| `body` | Manrope | 16 / 24 | 400 | Lectura, pasos de receta |
| `body-sm` | Manrope | 14 / 20 | 500 | Metadatos |
| `label` | Manrope | 12 / 16 | 700, +8% | ETIQUETAS, ejes |
| `metric` | Manrope | 44 / 48 | 300, tabular | La cifra protagonista |

Reglas: máximo dos tamaños de Fraunces por pantalla; líneas de lectura de 45–70 caracteres; nunca texto justificado.

## Forma

- **Esquinas redondeadas generosas**, como piedras de río: `radius-lg` (28px) en tarjetas y en el Panorama, `radius-md` (16px) en botones, `radius-pill` en chips.
- **Aire antes que líneas**: separa con espacio (`space-6`, `space-8`). Usa `line` solo cuando el espacio no alcanza.
- **Un dato protagonista por tarjeta**, en `metric`.
- Retícula móvil: márgenes de 16px, columnas de 4 con medianil de 12px. Objetivos táctiles de 44px como mínimo.

## Patrón de marca

Los tres brazos del símbolo se convierten en un patrón de **barras redondeadas escalonadas** (largas, medianas y cortas) en Salvia sobre Laguna, o en Laguna sobre Alba. Sirve para portadas, splash y estados vacíos. Nunca va detrás de texto de lectura.

## Movimiento

- Duraciones: 160 ms (micro), 240 ms (cambio de estado), 320 ms (transición de pantalla y swipe del Panorama).
- Curva: `cubic-bezier(.2, .7, .2, 1)`, que entra decidida y se posa con suavidad.
- Sin rebotes ni vibraciones. Los logros se celebran con un trazo que se dibuja (la línea de progreso) y el punto del logotipo apareciendo.
- Respeta `prefers-reduced-motion`: cambia los desplazamientos por fundidos.
