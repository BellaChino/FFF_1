# Botón

Acciones de la app en tres niveles: primario, secundario y de texto.

- **Primario** (`accent` + `on-accent`): una sola vez por vista, para lo que la pantalla viene a hacer ("Actualizar progreso", "Generar menú").
- **Secundario** (`accent-soft` + `ink-muted`/`ink`): acciones de apoyo ("Improvisar receta", "Agregar ingrediente").
- **Texto** (`accent`, sin fondo): acciones menores ("Exportar PDF", "Editar").
- Altura 48px (44px mínimo táctil), `radius-md`, Manrope 600 a 15px, verbo primero y en sentence case. El icono va a la izquierda, a 20px.
- Foco: 2px de hueco en `surface` + 2px de `focus`. Deshabilitado: 40% de opacidad, sin cambiar el color.

El consumidor aporta el texto, el icono opcional y la acción.
