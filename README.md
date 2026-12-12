# FFF_1

Function Freedom Fitness es un producto enfocado a personas que hacen ejercicio y cuidan su dieta (refinar descripción).

El producto ofrece distintos servicios que facilitan el seguimiento y constancia del usuario con este estilo de vida, por medio de la generación de planes de comida tomando en cuenta las preferencias alimenticias y objetivos del cliente, esquemas de entrenamiento en función del tiempo disponible, registro y resumen de progreso por medio de gráficas.

Consta de los siguientes menús:

Recetario -> Permite modificar las preferencias alimenticias del cliente (incluye dietas típicas como keto, vegana, vegetariana), tiene una función de "Improvisación" en la que busca una receta que se pueda preparar en función de los ingredientes que tenga el cliente en este momento (análisis por medio de fotografía o ingreso por texto de los ingredientes), semanalmente crea una lista de alimentos para cada día (cada alimento con su método de preparación) y en función de las recetas semanales crea una lista de ingredientes necesarios para la preparación para que el cliente las compre (Esta lista se puede exportar a PDF y es posible agregar cosas manualmente).

Objetivos -> Muestra una lista de los objetivos establecidos hasta el momento (Peso deseado, kilómetros recorridos trotando, etc.), cuenta con la opción de modificar los objetivos establecidos, tiene una gráfica en la que se muestra el progreso de un objetivo con base en la información del menú "Registros" (solo se muestra una gráfica, se tiene que seleccionar un objetivo para graficar) y en dicha gráfica cuenta con un botón "Actualizar progreso" que redirige al registro del parámetro de medición en "Registros".

Registros -> Donde el usuario registra de manera manual el desempeño físico o actividades realizadas (el desempeño en los ejercicios puede constar de repeticiones, carga, series, etc. y en actividades puede ser si se realizó o no, también pueden ser registros de las calorías consumidas diariamente)

Resumen visual/Atajo/Preferencias -> Elemento gráfico Always On Screen que muestra visualmente la información de algún menú/parámetro que le interese especialmente al usuario. Por default sería un calendario con las actividades programadas o cosas por hacer (asistencia al gimnasio o grupo muscular), pero cuenta con la característica de ser swipeable (similar a los escritorios múltiples en las computadoras o pantallas virtuales en los celulares) por lo que es posible que el usuario modifique lo que se muestra aquí (Pueden mostrarse gráficas de progreso de alguna actividad o parámetro, la lista de compras de ingredientes, etc.).


HEX COLOR CODES para el proyecto 
Usar solo esos, cuando se requieran otros, hacerlo con otros pero pedir confirmación de aprobación (solo para mantener o eliminar el cambio, no para aprobar su realización)
251101 104F55 81A3B3 B2D0BC F4FDD9

## Estado actual · app v1.6 (12-dic-2026)

- **Demo:** ver `Entregables/demo_app`. **Video de 2 min y todos los entregables:** carpeta [`Entregables/`](Entregables/).
- **Logo vigente:** «FFF. elegante v2», con el monograma de tres efes, el aguacate sticker y FUNCTION · FREEDOM · FITNESS. Está en `Function Freedom Fitness/assets/Logos/`.
- **Navegación:** Hoy · Entrenar · Nutrición · Objetivos · Progreso · Perfil.
  - **Hoy** cumple el papel del «Resumen visual» siempre visible.
  - **Nutrición** reúne el Recetario, el plan semanal, la lista de compras y las recetas virales rehechas.
  - **Objetivos** funciona por ciclos (definición, volumen, mantenimiento, reacondicionamiento): propone metas diarias, explica de dónde salen y pide confirmación.
  - **Registros** y **Progreso** guardan las medidas y grafican la métrica principal.
- **Además:** perfil de salud con antecedentes clínicos, conexiones (calendario, Apple Salud o Health Connect, y la lista a Alexa, Keep, Todoist o WhatsApp), grupos de amigos, respaldo científico con fuentes y los personajes Aguacatito (ávatar) y Huesito (guía).
- **Cómo funciona por dentro:** es una PWA que funciona sin conexión y guarda los datos en el teléfono. Los números salen de reglas versionadas, no de la IA. El servidor solo recibe alias y puntos para los grupos.
- **Pendiente de la lista original:** «Improvisación» (receta a partir de una foto de tus ingredientes) y exportar la lista de compras a PDF.
