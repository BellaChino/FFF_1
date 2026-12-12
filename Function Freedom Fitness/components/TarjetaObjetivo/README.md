# Tarjeta de objetivo

La gráfica única del menú Objetivos: el objetivo seleccionado, su cifra actual, la meta y el botón "Actualizar progreso".

- Arriba, un selector de objetivos en chips: solo se grafica uno a la vez.
- Cifra actual en `metric` con cifras tabulares; meta en `label`; avance en `body-sm` y `ink-muted`.
- Gráfica: serie `data-1` de 2.5px con área `data-fill`, meta en `data-2` discontinua, último punto marcado y etiquetado. Sin leyenda: etiquetas directas.
- "Actualizar progreso" es el botón primario de la tarjeta y lleva al registro del parámetro en **Registros**.
- Tarjeta en `surface-raised`, `radius-lg`, `shadow-soft`, padding `space-6`.

El consumidor aporta la lista de objetivos, la serie de registros, la meta y la unidad.
