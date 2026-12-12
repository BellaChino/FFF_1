# Producto y navegación

> **Estado en la app v1.6.** La barra inferior tiene seis pestañas: **Hoy · Entrenar · Nutrición · Objetivos · Progreso · Perfil**. Recetario, plan semanal y lista de compras viven en Nutrición. Registros, Grupos, Conexiones, Perfil de salud y Respaldo científico se abren desde Hoy y desde Perfil. El papel de «Panorama» lo cumple hoy la pantalla **Hoy**. Lo que sigue describe el modelo de tres menús de la marca; donde la app ya difiere, se indica.

## Lo que ya tiene la app (v1.6)

| Sección | Qué hace |
| --- | --- |
| **Hoy** | Resumen del día: actividad, agua, comidas, pasos y accesos rápidos, con el aguacatito de la persona. |
| **Entrenar** | Rutinas funcionales en secuencia según el enfoque (Function, Freedom o Fitness). |
| **Nutrición** | Recetario, plan semanal, lista de compras y «lo que todos están cocinando»: recetas virales rehechas para ser más nutritivas. |
| **Objetivos** | La persona elige un ciclo (definición, volumen, mantenimiento o reacondicionamiento) y la app propone metas diarias orientativas, explica de dónde salen y muestra el impacto antes de confirmar. |
| **Registros / Progreso** | Medidas con fecha y fuente, y la gráfica de la métrica principal. |
| **Perfil** | Perfil de salud (medidas y antecedentes clínicos), aguacatito, ajustes, datos (exportar o importar), legal y privacidad, y respaldo científico (OMS, ACSM, ADA, ACOG, KDIGO, NICE). |
| **Conexiones** | Calendario (Google, Apple, Outlook), apps de salud (Apple Salud, Health Connect) y envío de la lista a Alexa, Recordatorios, Keep, Todoist o WhatsApp. |
| **Grupos** | Ranking semanal con amigos, ánimos y regalos. Solo comparte alias y puntos, nunca datos de salud. |

La app se organiza en tres menús y un elemento siempre visible. Cada menú tiene su icono, su verbo y su papel en el ciclo **planear → hacer → avanzar**.

| Menú | Icono | Verbo | Qué resuelve |
| --- | --- | --- | --- |
| **Recetario** | `recetario.svg` | Comer | Preferencias alimenticias (keto, vegana, vegetariana, personalizada), menú semanal con preparación, **Improvisar** (receta con lo que hay, por foto o texto) y **Lista de compras** exportable a PDF y editable. |
| **Objetivos** | `objetivos.svg` | Avanzar | Lista de metas (peso deseado, km trotados…), edición, y **una sola gráfica** del objetivo seleccionado con el botón **Actualizar progreso**, que lleva al registro correspondiente. |
| **Registros** | `registros.svg` | Hacer | Registro manual de ejercicios (series, repeticiones, carga), actividades (hecho / no hecho) y calorías del día. |
| **Panorama** | `panorama.svg` | Mirar | Widget siempre visible y deslizable (ver abajo). |

## Panorama: el resumen siempre visible

Propuesta de nombre para el elemento "Resumen visual / Atajo / Preferencias": **Panorama**, porque deja ver todo de un vistazo, con calma.

- Bloque `surface-deep` (Laguna), `radius-lg`, `shadow-float`, fijo en la parte superior de Inicio y compacto (una fila) en el resto de pantallas.
- **Deslizable** como los escritorios del celular: cada página es una "vista". Indicadores de página en píldoras: la activa es Salvia y alargada (24px), las demás son puntos al 40%.
- Vista por defecto: **Calendario de la semana** con lo programado (gimnasio, grupo muscular, comidas clave). El día de hoy va resaltado en Salvia.
- Vistas que el usuario puede añadir: progreso de un objetivo (gráfica mini), lista de compras, calorías de hoy, racha de entrenamiento.
- Botón "Editar vistas" al final del carrusel para añadir, quitar y reordenar.
- Tocar una vista lleva a su menú de origen.

## Iconografía

Línea continua de 1.75px en retícula de 24px, terminaciones y uniones redondas, esquinas internas de 3–3.5px, sin rellenos (salvo puntos). Mismo lenguaje que el logotipo: trazo redondo y calmado.

Juego base: Recetario, Objetivos, Registros, Panorama, Improvisación (cámara), Lista de compras, Progreso, Entrenamiento, Calendario.

## Visualización de datos

- Una gráfica, un mensaje. Línea `data-1` de 2.5px con área `data-fill`; la meta es una línea discontinua `data-2`.
- Etiquetas directas en vez de leyendas. Cuadrícula horizontal mínima en `line`.
- El último punto se marca con un círculo de 6px y su valor en `title-3`.

## Fotografía e ilustración

- Comida real, luz natural lateral, fondos claros en tonos piedra o lino, mucho espacio negativo y vista cenital o a 45°.
- Personas entrenando en contextos cotidianos (casa, parque, gimnasio de barrio), sin cuerpos idealizados ni poses de esfuerzo extremo.
- Ilustración: formas geométricas del patrón de marca y los dos personajes de la app: **Aguacatito** (el ávatar de cada persona, que se viste con los puntos que gana) y **Huesito** (el guía que hace preguntas, con un guion fijo). Fuera de ellos, no hay más mascotas.
