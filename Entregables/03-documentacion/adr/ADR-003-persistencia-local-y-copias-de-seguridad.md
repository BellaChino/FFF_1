# ADR-003 · Persistencia local en el navegador y copias de seguridad

| | |
|---|---|
| **Estado** | Aceptado (implementado) |
| **Fecha** | 12-dic-2026 |
| **Proyecto** | FFF_1 · Function Freedom Fitness |
| **Ámbito** | Almacenamiento de datos de usuario |

## Contexto

El prototipo guarda perfil, registros, actividad y objetivos sin una cuenta ni un servicio remoto. Debe conservar los datos entre sesiones y permitir trasladarlos o recuperarlos manualmente.

## Decisión

El estado de la aplicación se serializa como JSON en `localStorage`, bajo una clave versionada (`fff-app-v1`). Al iniciar, los datos se normalizan antes de usarse; si el JSON no puede leerse, se carga el estado inicial. La interfaz permite exportar e importar una copia de seguridad JSON y borrar los datos guardados en el dispositivo.

Este almacenamiento es local al navegador y al origen. La exportación es el mecanismo disponible para respaldo y traslado; no existe sincronización entre dispositivos ni recuperación remota.

## Alternativas consideradas

| Alternativa | Evaluación |
|---|---|
| API y base de datos remotas | Descartada en el prototipo: requiere cuentas, conectividad y operación de backend. |
| IndexedDB | Posible evolución si el volumen o consultas exceden las capacidades prácticas de `localStorage`; no necesaria para el tamaño actual. |
| `localStorage` más exportación/importación | Adoptada por su simplicidad, disponibilidad y adecuación al estado pequeño del prototipo. |

## Consecuencias

- La aplicación puede leer y escribir datos sin conexión.
- Cambios al esquema deben tener normalización/migración explícita para preservar datos existentes.
- Las copias JSON contienen datos personales y deben tratarse como información privada por quien las exporta.
- El almacenamiento puede ser borrado por el navegador o el usuario; la app no puede prometer retención ni restauración automática.
- La capacidad y escritura síncrona de `localStorage` limitan el crecimiento; si se añaden historiales grandes o sincronización, habrá que revisar esta decisión.

## Evidencia en el repositorio

- `fff-app/index.html`: carga y guardado con `localStorage`, además de acciones de exportación, importación y reinicio.
- `fff-app/core.js`: estado inicial y funciones de normalización/versionado.
