# ADR-001 · Metas diarias orquestadas por el agente a partir de ciclos estructurados

| | |
|---|---|
| **Estado** | Propuesto (a validar con el equipo) |
| **Fecha** | 12-dic-2026 |
| **Proyecto** | FFF_1 · Function Freedom Fitness |
| **Módulo** | Objetivos (integra con Registros, Recetario/Plan, Resumen visual, Notificaciones) |
| **Documento relacionado** | `docs/objetivos-propuesta-funcional.md` |

---

## 1. Contexto del problema

La app (v1.1.0) permite fijar **metas diarias libres**: minutos de actividad (5–180) y kcal (1 000–5 000), editables en Perfil sin guía ni retroalimentación.

Riesgos de mantenerlo así:

| Riesgo | Descripción |
|---|---|
| **Valores extremos** | Se aceptan combinaciones como 1 000 kcal + 180 min/día sin advertencia. El límite del campo no es un criterio de seguridad |
| **Sin criterio profesional** | Ninguna meta se apoya en evidencia ni en una revisión clínica. La app parece validar lo que la persona escribe |
| **Sostenibilidad** | Las metas diarias aisladas no tienen horizonte: no hay fases de recuperación ni mantenimiento, y es habitual abandonar tras metas agresivas |
| **Expectativas** | Sin explicar el impacto, la persona no sabe qué esperar ni por qué no ve resultados |
| **Carga cognitiva** | Pedir números sin contexto traslada a la persona una decisión técnica que no tiene por qué saber tomar |
| **Coherencia del producto** | El bucle central (objetivos → recetas → plan → compras → registro → ajuste) necesita **una sola fuente de verdad**. Hoy las metas viven sueltas en Perfil y no generan eventos |
| **Responsabilidad** | Sin trazabilidad no se puede auditar qué meta se propuso, con qué datos y quién la aceptó |

## 2. Decisión

**El agente orquesta las metas diarias a partir de objetivos a largo plazo organizados en ciclos estructurados (definición, volumen, mantenimiento, reacondicionamiento) y de un catálogo de reglas basado en evidencia y revisado por profesionales. La persona confirma y puede ajustar dentro de rangos seguros.**

Elementos de la decisión:

1. **Ciclo + objetivo** son la fuente de verdad. Las metas diarias son una *derivación* (`PropuestaDiaria`), no un dato que se edita a mano.
2. **Motor de reglas determinista y versionado** calcula los números. Cada regla tiene fuente, versión, revisor/a y fecha. El **LLM solo redacta** las explicaciones con la salida del motor.
3. **Datos**: Objetivos solo *lee* Registros (medidas e historial). Si faltan datos mínimos, los pide; nunca usa supuestos silenciosos.
4. **Bucle propuesta → explicación → confirmación**: ningún cambio se aplica sin acción explícita. Todo cambio queda en auditoría y se puede revertir.
5. **Validación por niveles**: imposible / extremo (bloquea y ofrece alternativas conservadoras) / agresivo (avisa y pide confirmación).
6. **Eventos** (`objetivo.propuesta.aceptada`, `objetivo.ciclo.transicion`, `objetivo.datos.requeridos`) para que Recetario, Plan, Rutina, Hoy y Notificaciones reaccionen sin acoplarse.
7. **Límites**: orientativo, no diagnóstico ni tratamiento. Deriva a un profesional ante banderas del expediente.

## 3. Alternativas consideradas

| # | Alternativa | Ventajas | Inconvenientes | Resultado |
|---|---|---|---|---|
| A | **Mantener metas diarias libres** (estado actual) | Cero esfuerzo; máxima autonomía | Todos los riesgos de §1; sin trazabilidad ni coherencia con el plan | **Descartada** |
| B | **Plantillas fijas sin agente** (p. ej., «Definición = 1 800 kcal, 150 min/sem») | Simple, predecible, auditable | No se adapta a medidas ni historial; las plantillas fijas pueden ser inadecuadas para muchos perfiles | **Combinada**: las plantillas son el *punto de partida* del catálogo y el fallback del modo conservador |
| C | **El LLM calcula y explica todo** | Flexible; lenguaje natural rico | No determinista, difícil de auditar, riesgo de alucinar cifras o fuentes | **Descartada** para los números; **adoptada** solo para redactar explicaciones |
| D | **Rangos validados sin ciclo** (límites seguros sobre metas libres) | Elimina los extremos con poco esfuerzo | Sin horizonte, fases ni transición; sigue pidiendo números sin contexto | **Combinada**: los rangos seguros son la capa de validación (§2.5) |
| E | **Reglas automáticas sin explicación** (la app ajusta las metas sola) | Cero fricción | Opaco; quita control; erosiona la confianza; choca con «sin juicio» | **Descartada**; la explicación y la confirmación son obligatorias |
| F | **Supervisión humana obligatoria** (cada objetivo lo aprueba un/a profesional) | Máxima seguridad clínica | No escala; costo alto; bloquea a las personas sin entrenador/a | **Posterior y opcional**: panel de entrenador/a con consentimiento |
| G | **Metas solo semanales** (sin metas diarias) | Menos presión diaria; más flexible | Pierde el anclaje del indicador «Hoy» y de los recordatorios | **Combinada**: actividad y peso se expresan por semana; kcal, proteína y agua por día |

**Decisión resultante**: híbrido **B + D + agente** (motor determinista + LLM explicativo), con F como extensión futura y G en la presentación.

## 4. Consecuencias

### 4.1 Técnicas

| Área | Consecuencia | Mitigación |
|---|---|---|
| **Datos** | Entidades nuevas (TipoCiclo, Objetivo, MetaEspecífica, PropuestaDiaria, EventoAuditoría) y migración de `goalMins`/`goalKcal` | Migración no destructiva a un objetivo *borrador*; esquema versionado (`version` ya existe en el estado) |
| **Registros** | Dependencia fuerte: necesita fecha, fuente y confianza por registro, y un deep link con retorno | Contrato de lectura explícito (D1). Objetivos nunca escribe en Registros |
| **Recetario / Plan / Rutina** | Deben reaccionar a `objetivo.propuesta.aceptada` | Bus de eventos; si un módulo no está listo, sigue con las metas anteriores y muestra «plan pendiente de actualizar» |
| **Catálogo de reglas** | Nuevo artefacto con ciclo de vida (borrador → revisado → vigente → caducado) | Firma profesional obligatoria para publicar; `vigenteHasta` y alertas de revisión |
| **Rendimiento** | Cálculo en el cliente (reglas ligeras), sin conexión. El LLM solo hace falta para el texto | Plantillas de explicación locales como fallback si el LLM no responde; el número nunca depende de la red |
| **Mantenimiento** | Más superficie: motor, catálogo, pruebas de reglas | Reglas como datos (JSON) + pruebas por tabla; el motor queda en `core.js`, sin DOM, ya testeable |
| **Auditoría** | Hay que guardar quién propuso, quién confirmó, con qué datos y qué versión de regla | `EventoAuditoría` exportable en el export de datos existente |
| **Privacidad** | Se leen banderas del expediente | Solo banderas (sin detalle clínico), con consentimiento; cifrado y borrado ya previstos |

### 4.2 Funcionales

- Las metas diarias dejan de ser editables en Perfil; se ajustan en Objetivos.
- Una sola gráfica por objetivo (métrica principal) con «Actualizar progreso» → Registros.
- Los cambios de ciclo se proponen con herencia o cierre de metas y periodo puente.
- El modo «sin calorías» y «sin peso» se respetan como métricas principales alternativas.

### 4.3 Experiencia de usuario

| Aspecto | Efecto | Mitigación |
|---|---|---|
| **Carga cognitiva** | ↓ en la decisión (ya no hay que inventar números); ↑ en la lectura (explicaciones) | Explicaciones plegadas; una meta por pantalla en móvil; máx. 3 secundarias |
| **Fricción** | Más pasos (asistente de 5 pasos, confirmaciones) | Precarga desde el historial; «Usar propuesta» en un toque; deshacer en 10 s |
| **Autonomía** | Se percibe menos control si se bloquea un valor | Siempre 3 alternativas + explicar el porqué + derivación a profesional |
| **Confianza** | ↑ por la transparencia (datos, fuentes, confianza) | Nunca mostrar fuentes no revisadas |
| **Accesibilidad** | Sliders, gráfica y paneles dinámicos | Entrada por teclado, `aria-live`, tabla equivalente de la gráfica, estados con icono y texto, contraste AA con la paleta FFF |
| **Tono** | Riesgo de sonar prescriptivo | Guía de copy: invitar, no ordenar; sin lenguaje punitivo |

### 4.4 Riesgos y mitigaciones

| ID | Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|---|
| R1 | Catálogo sin revisión profesional a tiempo | Media | Alto | Modo conservador: solo plantillas B ya validadas y rangos D; no se publican reglas sin firma |
| R2 | El LLM menciona una cifra o fuente distinta a la del motor | Media | Alto | Validador automático que compara números y fuentes del texto con la salida del motor; si no coinciden, se usa la plantilla local |
| R3 | Dependencia del agente (caída o latencia) | Media | Medio | Cálculo local; explicaciones con plantilla; la propuesta queda en cola sin conexión |
| R4 | Datos de Registros erróneos o desactualizados | Alta | Medio | `rangoPlausible`, confianza por antigüedad, petición de actualización |
| R5 | Se percibe como consejo médico | Baja | Alto | Etiqueta fija «orientativo», derivación ante banderas, términos legales revisados |
| R6 | Las personas usuarias de v1.1 pierden sus metas | Media | Medio | Migración a borrador + mensaje explicativo; nada se aplica sin confirmar |
| R7 | Regenerar el plan en cascada genera ruido (menú y compras cambian a menudo) | Media | Medio | Regenerar solo al confirmar; agrupar cambios; diff visible en el Plan |

## 5. Ajustes requeridos en la interfaz y en el comportamiento del agente

**Interfaz**
1. Perfil: quitar los campos «Meta diaria (min)» y «Meta energía (kcal)»; añadir un enlace a Objetivos.
2. Nueva sección Objetivos: lista, detalle con una sola gráfica, «Actualizar progreso», asistente de 5 pasos, panel de impacto, historial y versiones.
3. Hoy: los indicadores leen la `PropuestaDiaria` vigente; si no hay objetivo, muestran una invitación.
4. Estados: sin datos, insuficientes, primer objetivo, historial, ajuste pendiente/rechazado, extremo, error, completado/transicionado, sin conexión (detalle en la propuesta §6).
5. Colores de estado solo con la paleta FFF y opacidades, siempre con icono y texto.

**Agente**
1. Nunca calcula con el LLM; usa el motor de reglas y explica su salida.
2. Cada propuesta incluye datos usados (con fecha y fuente), supuestos, regla y versión, fuente revisada y nivel de confianza.
3. No inventa medidas, evidencia ni certificaciones; si falta un dato, lo pide.
4. Separa propuesta, explicación y acción; no aplica nada sin confirmación explícita.
5. Ofrece alternativas conservadoras ante valores extremos y deriva a un profesional ante banderas del expediente.
6. Usa un tono no punitivo, frases cortas y cifras con unidad.

## 6. Criterios de validación de esta decisión

- 0 metas confirmadas fuera de `rangoSeguro` (telemetría anónima, opt-in).
- ≥ 90 % de las propuestas con confianza media o alta tras 30 días de uso.
- 100 % de las cifras de las explicaciones coinciden con el motor (prueba automática R2).
- Prueba de usabilidad: ≥ 4 de 5 participantes entienden «qué cambia si ajusto» sin ayuda.
- Revisión profesional firmada del catálogo antes del lanzamiento.
