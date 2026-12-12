# ADR-004 · Lógica de dominio pura compartida entre navegador y Node

| | |
|---|---|
| **Estado** | Aceptado (implementado) |
| **Fecha** | 12-dic-2026 |
| **Proyecto** | FFF_1 · Function Freedom Fitness |
| **Ámbito** | Organización de la lógica de negocio |

## Contexto

La app necesita lógica de actividad, registros y objetivos que pueda ejecutarse en el navegador, incluso sin conexión, y verificarse en Node. Acoplarla al DOM o al almacenamiento dificultaría su reutilización y haría más frágil su validación.

## Decisión

La lógica de dominio reside en `fff-app/core.js` como módulo JavaScript sin dependencias de DOM, red ni almacenamiento. El archivo expone la misma API mediante CommonJS para Node y `FFFCore` en el navegador. La interfaz conserva la responsabilidad de renderizar, gestionar eventos y persistir el estado.

Los cálculos de objetivos se implementan como reglas deterministas versionadas dentro del core. El propio código declara sus valores provisionales y la necesidad de revisión profesional; por tanto, su presencia en el prototipo no equivale a aprobación clínica.

## Alternativas consideradas

| Alternativa | Evaluación |
|---|---|
| Lógica mezclada en controladores DOM | Descartada: dificulta reutilización y pruebas independientes de la interfaz. |
| Backend como único ejecutor de reglas | Descartada para el prototipo: necesita red y contradice el funcionamiento offline. |
| Core puro compartido por navegador y Node | Adoptada: conserva ejecución local y permite validar funciones de dominio sin navegador. |

## Consecuencias

- Las funciones del core deben recibir datos como argumentos y devolver resultados, sin leer estado global del navegador.
- La interfaz es responsable de conectar el core con el almacenamiento y presentar sus resultados.
- Las reglas y sus versiones deben mantenerse explícitas; cambios de reglas requieren revisar compatibilidad y resultados históricos.
- El catálogo numérico provisional no debe presentarse como guía clínica aprobada mientras falte la revisión indicada por el proyecto.
- La aplicación evita incorporar un framework de ejecución en el prototipo, a costa de concentrar la interfaz en un documento HTML amplio.

## Evidencia en el repositorio

- `fff-app/core.js`: encabezado del módulo y exportación dual CommonJS/global.
- `fff-app/package.json`: ejecución Node y scripts locales del proyecto.
- `docs/adr/ADR-001-objetivos-ciclos-orquestados-por-agente.md`: política propuesta para reglas y explicaciones de objetivos.
