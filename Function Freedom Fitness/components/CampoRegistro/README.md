# Campo de registro

Captura manual en Registros: ejercicios con series, repeticiones y carga; actividades hechas o no hechas; y calorías.

- **Ejercicio**: nombre en `title-3`, tres campos numéricos en fila (Series, Reps, Carga) con la unidad dentro del campo. Teclado numérico.
- **Actividad**: fila con interruptor "Hecho"; al activarse, el fondo pasa a `surface-tint` y aparece la palomita.
- Campos: 52px de alto, `radius-sm`, borde `line-strong` de 1.5px (cumple 3:1), etiqueta `label` encima, cifras tabulares.
- **Error**: borde y mensaje en `alert` (pendiente de aprobación), siempre con icono y un texto que diga cómo corregir. Nunca solo color.
- Al guardar, confirmación breve: "Guardado. Llevas 4 de 5 entrenamientos esta semana."

El consumidor aporta el tipo de registro, sus parámetros y la validación.
