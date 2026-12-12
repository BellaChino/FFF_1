# Function Freedom Fitness

**Orden que te da libertad.**

Function Freedom Fitness (FFF) es una app de bienestar para personas que entrenan y cuidan su alimentación. Convierte sus objetivos en un plan claro y amable (qué comer, cómo entrenar con el tiempo que realmente tienen y cuánto han avanzado) para que la constancia deje de depender de la fuerza de voluntad.

Este sistema es la identidad completa de la marca: esencia, voz, logotipo, color, tipografía, iconografía, forma y los componentes clave de la app. Las secciones siguientes amplían cada punto; esta página es el resumen que hay que leer primero.

---

## 1. Esencia

| | |
| --- | --- |
| **Propósito** | Quitarle carga mental a un estilo de vida saludable. |
| **Promesa** | Tú pones la intención; FFF pone el orden. |
| **Idea central** | La estructura no limita: libera. Cuando el plan está resuelto, queda espacio para vivir. |
| **Personalidad** | Serena, ordenada, cálida, precisa, motivadora sin presión. |
| **No es** | Ruidosa, competitiva, culposa, "sin dolor no hay ganancia". |

### El nombre, leído como un sistema

- **Function**: que las cosas funcionen. Planes, listas y registros que se arman solos.
- **Freedom**: el resultado de ese orden. Tiempo, calma y elección.
- **Fitness**: el camino: comer bien, moverse y ver el progreso.

### Descripción refinada (para tienda de apps y presentaciones)

> **Corta (≤ 80 caracteres):** Tu plan de comidas, entrenamiento y progreso, en orden y en calma.
>
> **Media:** Function Freedom Fitness crea tu menú semanal según tus preferencias y objetivos, arma la lista del súper, adapta tus entrenamientos al tiempo que tienes y te muestra tu progreso en gráficas claras.
>
> **Larga:** Para quienes entrenan y cuidan lo que comen, la parte difícil no es saber qué hacer, sino sostenerlo. FFF se encarga de la logística: planea tus comidas de la semana (keto, vegana, vegetariana o la tuya), te propone recetas con lo que ya tienes en el refri, genera tu lista de compras, ajusta tus rutinas a tu agenda y convierte cada registro en progreso visible. Menos decisiones, más constancia.

### Valores

1. **Claridad**: una idea por pantalla, un dato protagonista por tarjeta.
2. **Calma**: aire, colores naturales y movimiento suave. Nada urge.
3. **Constancia**: celebramos la racha, no la perfección.
4. **Respeto**: cada cuerpo, dieta y ritmo es válido. Sin culpa ni comparaciones.

---

## 2. Resumen visual

| Elemento | Decisión |
| --- | --- |
| Logotipo | Símbolo **"F."**: una F de tres brazos que se acortan hacia abajo (las tres F del nombre) y un punto Salvia, el siguiente paso. Contenedor redondeado Laguna. |
| Paleta | Tierra `#251101` · Laguna `#104F55` · Bruma `#81A3B3` · Salvia `#B2D0BC` · Alba `#F4FDD9`. |
| Tipografía | **Fraunces** (serif suave) para titulares y logotipo; **Manrope** (sans geométrica y amable) para toda la interfaz y las cifras. |
| Forma | Esquinas generosas (`radius-lg` 28px), mucho aire (`space-6` / `space-8`), sin bordes pesados. |
| Iconos | Línea de 1.75px, terminaciones redondas, retícula de 24px. |
| Movimiento | Lento y suave: 240–320 ms, curva `cubic-bezier(.2,.7,.2,1)`. Nada rebota. |

---

## 3. Cómo usar este sistema

- **Color:** usa siempre los tokens semánticos (`surface`, `ink`, `ink-muted`, `accent`, `on-accent`, `surface-deep`, `on-deep`, `line`, `focus`, `data-*`, `alert`), nunca los hex directos. Los tokens `brand-*` documentan la paleta y solo se usan en el logotipo y en ilustración.
- **Temas:** "Claro · Alba" es el principal; "Oscuro · Tierra" invierte la paleta sin añadir colores. El primer tema es el valor por defecto.
- **Texto:** `ink` sobre `surface` y `surface-tint`; `on-deep` sobre `surface-deep`; `on-accent` sobre `accent`. Bruma nunca es color de texto sobre Alba.
- **Una acción principal por vista** (botón `accent`). El resto, botones secundarios (`accent-soft`) o de texto.
- **Tipografía:** Fraunces solo en `display` y `title-1`. Todo lo demás es Manrope. Las cifras usan `font-variant-numeric: tabular-nums`.
- **Fuentes:** ambas son de Google Fonts (licencia SIL Open Font). Cárgalas con `https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..600&family=Manrope:wght@300..800&display=swap`.
- **Iconos y logotipos:** en `assets/Icons` y `assets/Logos`, dibujados en Laguna. Para otro color, recolorea el SVG con un token, no con un hex nuevo.
- **Foco:** 2px de hueco en `surface` + anillo de 2px en `focus`.

---

## 4. Colores pendientes de aprobación

La regla del proyecto es usar solo los cinco colores de la paleta. Donde hizo falta algo más, se añadió y queda marcado para que decidas **mantenerlo o eliminarlo**:

| Token | Valor | Por qué |
| --- | --- | --- |
| `brand-arcilla` / `alert` | `#A8432F` (claro) · `#E08A73` (oscuro) | Ningún color de la paleta comunica "error" sin confundirse con éxito o con la marca. Se usa solo en validaciones y avisos, siempre con icono y texto. Si se elimina, los errores se resuelven con Tierra + icono. |

Las transparencias de Tierra, Alba y Salvia (`line`, `data-fill`, `surface-tint` y `accent-soft` en oscuro, sombras) **no son colores nuevos**: son los mismos colores con opacidad.
