# FFF_1 · Módulo «Objetivos» — Propuesta funcional v2

**Function Freedom Fitness** · Estado: borrador para validar con el equipo · 12-dic-2026
Alcance: solo el módulo Objetivos y su integración con Registros, Recetario y Resumen visual. El resto de los módulos no se rediseña.

> **Resumen.** Dejamos de pedir «minutos al día» y «kcal al día» como números libres. La persona elige un **objetivo a largo plazo** dentro de un **ciclo** (definición, volumen, mantenimiento o reacondicionamiento). A partir de sus medidas o de su historial en Registros, el agente **propone** metas diarias orientativas, **explica** de dónde salen y qué pasa si se ajustan, y solo las **aplica cuando la persona confirma**.

---

## 0. Punto de partida (estado actual del prototipo)

| Hoy (app v1.1.0) | Problema |
|---|---|
| `goalMins` (5–180) y `goalKcal` (1000–5000) se editan a mano en Perfil | No hay criterio ni contexto: 1000 kcal o 180 min diarios se aceptan sin aviso |
| `goal` = Function / Freedom / Fitness (enfoque de entrenamiento) | Es un enfoque, no un objetivo con horizonte, métrica ni fin |
| El gráfico de Progreso usa siempre minutos activos | No refleja el objetivo de la persona |

El enfoque Function / Freedom / Fitness **se conserva** como preferencia de estilo de entrenamiento. No compite con el ciclo: el enfoque dice *cómo* me gusta moverme y el ciclo dice *hacia dónde* voy.

---

## 1. Supuestos (marcados para validar)

| # | Supuesto | Si no se confirma… |
|---|---|---|
| S1 | Hay un profesional licenciado (nutriólogo/a y entrenador/a certificado/a) que revisa y firma el **catálogo de reglas** antes de publicarlo | El agente funciona en «modo conservador» (§6.4) y no publica rangos nuevos |
| S2 | Público: personas adultas (18+). Embarazo, lactancia, TCA declarados o menores quedan fuera de la propuesta automática y se derivan a profesional | — |
| S3 | El agente es un servicio con reglas deterministas + un LLM que solo redacta las explicaciones. **Los números los calcula el motor de reglas, no el LLM** | Ver ADR, alternativa C |
| S4 | Registros ya guarda medidas con fecha y fuente (manual / báscula / Health) | Hay que añadir `fuente` y `fecha` a Registros (dependencia D1) |
| S5 | Un solo objetivo **activo** a la vez; los demás quedan en pausa o en el historial | Rediseñar la sección de prioridades (posterior) |

---

## 2. Modelo de datos mínimo

```
Usuario 1──* Objetivo *──1 TipoCiclo
Objetivo 1──* MetaEspecífica 1──1 Parámetro
Objetivo 1──* PropuestaDiaria ──> ReglaCatálogo (versión)
Parámetro 1──* Registro   (vive en «Registros», fuente de verdad de datos medidos)
Objetivo 1──* EventoAuditoría
```

| Entidad | Campos clave | Reglas |
|---|---|---|
| **TipoCiclo** | `id` (definicion · volumen · mantenimiento · reacondicionamiento), `duracionMin/Max` (semanas), `metricaPrincipalDefault`, `siguientesSugeridos[]` | Catálogo versionado y revisado por profesional (S1). No lo edita el usuario |
| **Objetivo** | `id`, `tipoCiclo`, `titulo`, `estado` (borrador · activo · pausado · completado · transicionado · abandonado), `inicio`, `finPrevisto`, `metricaPrincipal`, `lineaBase` {valor, fecha, fuente}, `versionReglas`, `historial[]` | Máx. 1 activo (S5). Nunca se borra: se archiva. Cada edición confirmada crea una nueva versión |
| **MetaEspecífica** | `parametro`, `valorObjetivo`, `direccion` (subir · bajar · mantener · rango), `plazo`, `esPrincipal` | Exactamente 1 `esPrincipal=true` por objetivo (la que se grafica). Máx. 3 secundarias en MVP |
| **Parámetro** | `id` (peso, %grasa, cintura, minActivos, sesionesFuerza, proteína, kcal, agua, sueño, pasos), `unidad`, `rangoPlausible`, `rangoSeguro` | `rangoPlausible` descarta errores de captura. `rangoSeguro` dispara la advertencia de valor extremo |
| **Registro** | (módulo Registros) `parametro`, `valor`, `fecha`, `fuente`, `confianza` | Objetivos **solo lee** Registros. Nunca escribe medidas |
| **PropuestaDiaria** | `objetivoId`, `metas{kcal?, proteina_g?, minActivos, sesionesSemana, agua_vasos, …}`, `supuestos[]`, `datosUsados[]` {param, valor, fecha}, `reglas[]` {id, versión, fuente}, `confianza` (alta · media · baja), `creadaEn`, `estado` (propuesta · aceptada · ajustada · rechazada · caducada) | Inmutable una vez creada. Un ajuste genera una propuesta nueva enlazada |
| **Progreso** | Derivado (no se guarda): serie de la métrica principal desde Registros + tendencia + % hacia la meta | Se recalcula en cliente y funciona sin conexión |
| **EventoAuditoría** | `quién` (usuario · agente · entrenador), `qué`, `antes/después`, `motivo`, `fecha` | Exportable junto con el resto de los datos |

**Eventos que emite Objetivos** (los consumen otros módulos sin rediseñarlos):

| Evento | Consumidor | Efecto |
|---|---|---|
| `objetivo.propuesta.aceptada` | Recetario / Plan semanal | Regenera el menú y la lista de compras con las nuevas metas |
| `objetivo.propuesta.aceptada` | Rutina | Ajusta el volumen semanal (sesiones y minutos) |
| `objetivo.propuesta.aceptada` | Resumen visual / Hoy | Sustituye a `goalMins` y `goalKcal` en los indicadores del día |
| `objetivo.ciclo.transicion` | Notificaciones · Avatar | Mensaje de cierre de ciclo e insignia de «ciclo completado» (no punitiva) |
| `objetivo.datos.requeridos` | Registros | Abre el formulario del parámetro faltante |

---

## 3. Flujo y pantallas

### 3.1 Mapa

```
Objetivos (lista) ─┬─> Detalle de objetivo ──> [Actualizar progreso] ──> Registros › parámetro
                   │        └─> Ajustar metas ──> Impacto ──> Confirmar / Descartar
                   └─> + Nuevo objetivo
                          1 Elegir ciclo → 2 Datos base → 3 Propuesta → 4 Ajuste (opcional) → 5 Confirmar
```

### 3.2 Pantalla «Objetivos» (lista) — *se conserva*
- Tarjeta del **objetivo activo**: ciclo, semana X de Y, métrica principal y % hacia la meta.
- Objetivos **en pausa** e **historial** (completados y transicionados), con opción de reactivar o duplicar.
- Botón **+ Nuevo objetivo**.
- Acciones por objetivo: Editar · Pausar / Activar · Archivar. «Eliminar» solo existe para borradores; lo demás se archiva para conservar el historial.

### 3.3 Detalle de objetivo — *una sola gráfica*
- **Gráfica única** de la **métrica principal** (p. ej., peso para definición o volumen, minutos activos para reacondicionamiento). Muestra la serie desde Registros, la línea base, la banda objetivo y la tendencia en la ventana elegida (4 / 12 semanas / todo el ciclo).
- Dentro de la vista de la gráfica, el botón **«Actualizar progreso»** abre Registros directamente en el formulario de **ese** parámetro, con la fecha de hoy. Al guardar, se vuelve aquí y la gráfica se actualiza.
- Debajo de la gráfica, una **tabla de métricas secundarias** (texto, sin gráficos): valor actual, cambio y estado.
- **Metas diarias vigentes** (tarjetas) con «¿De dónde sale esto?» (§5).
- **Excepción justificada a la «gráfica única»:** ninguna en el MVP. *Posterior:* en volumen y definición se puede activar un modo «comparar» que superpone cintura sobre peso **en la misma gráfica, indexadas a la línea base = 100**. Se mantiene una sola gráfica y un solo eje.

### 3.4 Asistente «Nuevo objetivo» (5 pasos, cada uno se puede saltar hacia atrás)

**Paso 1 · Elegir ciclo.** Cuatro tarjetas base, cada una con un propósito en una línea, una duración orientativa (del catálogo) y «para quién suele ser»:

| Ciclo | Propósito (copy) | Métrica principal por defecto |
|---|---|---|
| Definición | Reducir grasa conservando fuerza | Peso (o cintura si se elige «sin báscula») |
| Volumen | Ganar fuerza y masa muscular de forma gradual | Peso + sesiones de fuerza/semana (secundaria) |
| Mantenimiento | Sostener lo logrado con flexibilidad | Peso dentro de un rango |
| Reacondicionamiento | Volver a moverte tras una pausa, lesión resuelta o cambio de vida | Minutos activos/semana |

Al elegir, se puede **adaptar**: título, plazo dentro del rango del catálogo y métrica principal alternativa (p. ej., «sin peso» → cintura o rendimiento).

**Paso 2 · Datos base.** El motor decide el origen:
- **Primer objetivo** (sin historial): pide las medidas mínimas del ciclo (tabla §4.1). Cada campo dice *para qué se usa*.
- **Con historial** (≥ N registros válidos en Registros, según §4.1): precarga los valores más recientes con su fecha y fuente («Peso 68,4 kg · hace 3 días · báscula») y pide confirmarlos o actualizarlos.
- **Datos insuficientes:** lista exactamente qué falta y por qué. Botón «Registrar ahora». **No se calcula con supuestos silenciosos.** Si la persona elige «Continuar sin ese dato», la propuesta sale con confianza baja, sin las metas que dependen de ese dato (p. ej., sin kcal) y con el supuesto visible.

**Paso 3 · Propuesta.** Metas diarias y semanales orientativas, cada una con un rango y un valor sugerido, y un bloque «Cómo lo calculamos» plegado (§5). Etiqueta fija: *«Orientativo. No sustituye la valoración de un profesional.»*

**Paso 4 · Ajustar (opcional).** Sliders o campos acotados al `rangoSeguro`. Cada cambio muestra al momento el **panel de impacto** (§4.3) **antes** de confirmar.

**Paso 5 · Confirmar.** Resumen de lo que va a cambiar en Plan semanal, Lista de compras, Rutina y Hoy. Dos botones: **Confirmar y aplicar** / **Guardar como borrador**. No hay aplicación implícita.

---

## 4. Reglas

### 4.1 Datos mínimos por ciclo (MVP)

| Ciclo | Obligatorios | Recomendados | Historial suficiente |
|---|---|---|---|
| Definición / Volumen | edad, sexo para cálculo*, estatura, peso, nivel de actividad | cintura, sesiones/sem actuales | ≥ 4 registros de peso en ≥ 14 días |
| Mantenimiento | estatura, peso, nivel de actividad | cintura | ≥ 4 registros de peso en ≥ 14 días |
| Reacondicionamiento | minutos activos/sem actuales (o «ninguno»), restricciones de movimiento del expediente (si las hay) | pasos, sueño | ≥ 7 días de actividad registrada |

\*«Sexo para cálculo» se explica como el dato que usan las ecuaciones de gasto energético, con la opción «prefiero no indicarlo». En ese caso se usa el promedio de ambas ecuaciones y la confianza baja a «media».

### 4.2 Motor de cálculo (deterministas y versionados)

Cada regla del catálogo tiene `id`, `versión`, `fórmula/rango`, `fuente` (documento, edición, año), `revisadaPor`, `fechaRevisión` y `vigenteHasta`. **Los valores concretos de cada rango los fija y firma el profesional (S1).** Este documento define la estructura, no la prescripción.

| Meta propuesta | Método (a validar) | Referencia de partida para la revisión |
|---|---|---|
| Gasto energético estimado | Ecuación de Mifflin-St Jeor × factor de actividad; con ≥ 14 días de peso + ingesta registrada, se recalibra con el balance observado | Mifflin et al., 1990 |
| kcal según ciclo | Gasto ± ajuste porcentual por ciclo, acotado por `rangoSeguro` | A definir por nutriólogo/a del equipo |
| Proteína | g/kg/día dentro de un rango por ciclo | Posición ISSN sobre proteína y ejercicio (2017) |
| Actividad semanal | Minutos moderados/semana + días de fuerza | Directrices OMS de actividad física (2020) |
| Ritmo de cambio de peso | % de peso corporal/semana dentro de un rango | A definir por profesional |
| Agua | Vasos/día con base en el peso y la actividad; recordatorio, no meta clínica | A definir por profesional |

**Modo «sin calorías»** (ya existe en Registros): no se proponen kcal, solo proteína por raciones, platos del Recetario y actividad.

### 4.3 Retroalimentación de impacto (antes de confirmar)

Cada ajuste de parámetro muestra un panel con cinco filas fijas:

| Dimensión | Ejemplo de copy (definición, bajar kcal de 1 900 a 1 600) |
|---|---|
| **Qué cambia en el plan** | «Tu menú semanal tendrá ~300 kcal menos al día: porciones algo menores en la cena y 1 snack menos.» |
| **Carga / entrenamiento** | «Mantén 2–3 sesiones de fuerza; con menos energía puede costarte más recuperar.» |
| **Nutrición** | «Mantendremos tu proteína en X g para proteger tu masa muscular.» |
| **Sostenibilidad** | «Ritmo estimado: −0,6 kg/sem. Suele ser más difícil de sostener más de N semanas.» (N del catálogo) |
| **Riesgos posibles** | «Más hambre y cansancio. Si notas mareos o te cuesta concentrarte, vuelve al valor anterior y consulta a un profesional.» |

### 4.4 Validaciones y valores extremos

| Nivel | Condición | Comportamiento |
|---|---|---|
| **Imposible** | Fuera de `rangoPlausible` (p. ej., peso 7 kg) | No se acepta: «Parece un error de captura» |
| **Extremo** | Fuera de `rangoSeguro` (kcal por debajo del mínimo del catálogo, ritmo de pérdida por encima del máximo, más minutos/sem de los que permite la progresión desde tu nivel actual) | Bloquea «Confirmar». Ofrece **3 alternativas conservadoras** (el valor del límite, el sugerido, y alargar el plazo) y «Hablar con un profesional» |
| **Agresivo** | Dentro del rango seguro, pero en su 20 % más exigente | Permite confirmar con un aviso de sostenibilidad y una casilla «Entiendo el impacto» |
| **Restricción del expediente** | Conflicto con una alergia, condición o adaptación declarada | Excluye la opción y explica por qué, sin revelar detalles en pantallas compartidas |
| **Progresión** | El aumento de minutos/sem supera el máximo semanal del catálogo | Propone una rampa por semanas en lugar del salto |

### 4.5 Confirmación (propuesta ≠ explicación ≠ acción)
1. **Propuesta**: valores + rango.
2. **Explicación**: impacto (§4.3) + «Cómo lo calculamos» (§5).
3. **Acción**: botón explícito. Al confirmar se emite `objetivo.propuesta.aceptada` y se registra un evento de auditoría.
4. **Deshacer** durante 10 s (toast) y «Volver a la versión anterior» en el historial del objetivo.

---

## 5. Cómo justifica el agente sus cálculos

Bloque «Cómo lo calculamos», siempre disponible y en lenguaje llano:

```
Proteína sugerida: 110 g/día (rango 95–125)
• Datos usados: peso 68,4 kg (registrado el 9-dic, báscula) · ciclo Definición
• Supuestos: nivel de actividad «moderado» (lo elegiste en el paso 2)
• Regla: PROT-DEF v1.2 · rango g/kg para definición
• Fuente: ISSN Position Stand: protein and exercise (2017) · revisado por [profesional], 3-nov-2026
• Confianza: ALTA (datos recientes y completos)
```

Reglas para el agente:
- **Confianza**: *alta* con datos completos de ≤ 14 días; *media* con algún dato de 15–60 días o un supuesto elegido por la persona; *baja* con un dato faltante o de más de 60 días. La confianza baja muestra el motivo y la acción para subirla.
- **Fuentes**: solo las del catálogo, con nombre, año y fecha de revisión. **Nunca inventa citas, cifras ni certificaciones.** Si una regla no tiene fuente revisada, la meta no se propone.
- **El LLM redacta, no calcula** (S3): recibe el resultado del motor y lo explica. Hay una prueba automática que compara cada número del texto con la salida del motor (ADR, mitigación R2).
- **Límites**: no diagnostica ni trata. Ante señales de riesgo (TCA declarado, embarazo, condición marcada como «requiere supervisión») no propone kcal y deriva a un profesional.

---

## 6. Estados de la interfaz

| Estado | Qué ve la persona | Acción principal |
|---|---|---|
| **Sin datos** (nunca ha registrado nada) | Ilustración del aguacate + «Empecemos por conocerte un poco» | «Crear mi primer objetivo» |
| **Datos insuficientes** | Lista de lo que falta, con el «para qué» de cada dato | «Registrar ahora» / «Continuar con confianza baja» |
| **Primer objetivo** | Asistente con medidas manuales; aviso «Tus metas mejorarán a medida que registres» | Paso 2 |
| **Historial previo** | Valores precargados con fecha y fuente | «Confirmar datos» |
| **Ajuste pendiente** | Banner Salvia: «Tienes cambios sin confirmar» + diff antes/después | «Revisar y confirmar» / «Descartar» |
| **Ajuste rechazado** | Se mantienen las metas vigentes; toast «Mantuvimos tus metas actuales». Se guarda el motivo (opcional) | — |
| **Valor extremo** | Campo con borde Tierra + icono ⚠ + texto; Confirmar deshabilitado | Elegir una alternativa conservadora |
| **Error de carga** | «No pudimos cargar tus registros. Mostramos los últimos datos guardados (hace X)» | «Reintentar». Funciona sin conexión con caché |
| **Objetivo completado** | Insignia + resumen del ciclo (línea base → final) | «Elegir siguiente ciclo» (§7) |
| **Objetivo transicionado** | Ciclo anterior en el historial, enlazado al nuevo | Ver historial |
| **Sin conexión** | Gráfica y metas desde caché local; la propuesta nueva queda en cola | — |

**Colores de estado (solo la paleta FFF):** los estados no se distinguen solo por color. Siempre llevan icono y texto.

| Estado | Fondo | Borde/Icono | Texto |
|---|---|---|---|
| Información / pendiente | `#B2D0BC` al 35 % | `#104F55` | `#104F55` |
| Éxito / completado | `#104F55` | `#F4FDD9` | `#F4FDD9` |
| Advertencia (agresivo) | `#81A3B3` al 25 % | `#104F55` | `#104F55` |
| Bloqueo (extremo) | `#251101` al 8 % | `#251101` | `#251101` |
| Deshabilitado | — | `#81A3B3` | `#104F55` al 55 % |

---

## 7. Cambios de ciclo

1. **Disparadores**: se alcanza la meta principal, se cumple `finPrevisto`, la tendencia se estanca durante N semanas (del catálogo) o la persona lo pide.
2. El agente **propone** (no aplica) los siguientes ciclos sugeridos (`siguientesSugeridos` del catálogo; p. ej., Definición → Mantenimiento). Cada opción viene con el impacto de §4.3.
3. **Metas específicas al transicionar**:
   - Las que siguen teniendo sentido **se heredan** marcadas «heredada» (p. ej., sesiones de fuerza).
   - Las propias del ciclo anterior **se cierran** con su resultado (p. ej., «bajar a 65 kg: logrado 65,3»).
   - La nueva meta principal toma como **línea base el último valor registrado**, no la meta del ciclo anterior.
4. Entre ciclos se ofrece un **periodo puente de 1–2 semanas** en mantenimiento (por defecto en Definición → Volumen) para evitar saltos bruscos de kcal.
5. El objetivo anterior pasa a `transicionado` y se enlaza con el nuevo, para que el historial muestre la secuencia completa.

---

## 8. Ajustes de interfaz y comportamiento del agente

- **Perfil**: se **eliminan** «Meta diaria (min)» y «Meta energía (kcal)». Se sustituyen por un enlace «Tus metas vienen de tu objetivo activo → Objetivos».
- **Hoy**: los indicadores leen la `PropuestaDiaria` vigente. Si no hay objetivo, muestran «Crea un objetivo para personalizar tus metas» con valores por defecto neutros (ver Migración).
- **Progreso**: el gráfico semanal sigue mostrando minutos activos; la gráfica del objetivo vive en Objetivos (no se duplica).
- **Copy**: verbos de invitación («te sugerimos», «puedes ajustar»), sin «debes», «falla» ni «castigo». Las rachas se pueden recuperar.
- **Accesibilidad**: los sliders también aceptan valores por teclado; el panel de impacto se anuncia como `aria-live="polite"`; la gráfica tiene una tabla equivalente; contraste AA con la paleta; los estados no dependen del color; lectura fácil (frases cortas, cifras con unidad).
- **Carga cognitiva**: el asistente muestra una meta por pantalla en móvil; «Cómo lo calculamos» viene plegado; como máximo 3 metas secundarias.
- **Notificaciones**: solo «registra tu peso de la semana» (frecuencia según el ciclo) y «tu ciclo termina en 7 días». Respetan el silencio y los horarios existentes.

### Migración desde v1.1.0
- Las personas con `goalMins`/`goalKcal` personalizados reciben un objetivo **borrador** «Mantenimiento» con esos valores marcados como «metas manuales anteriores». Al abrir Objetivos ven: «Revisemos tus metas con tu información actual». No se aplica nada sin confirmación.
- Las personas sin personalizar parten de **Sin datos**.

---

## 9. Priorización

| # | Elemento | Impacto | Riesgo si falta | Esfuerzo | Fase |
|---|---|---|---|---|---|
| 1 | Modelo Objetivo/Ciclo/Meta + lectura de Registros | Alto | Alto | M | **MVP** |
| 2 | Motor de reglas versionado + catálogo revisado (S1) | Alto | **Crítico** | M | **MVP** |
| 3 | Validaciones (imposible/extremo/agresivo) + alternativas | Alto | **Crítico** | S | **MVP** |
| 4 | Asistente de 5 pasos + datos insuficientes | Alto | Alto | M | **MVP** |
| 5 | Panel de impacto + confirmación explícita + deshacer | Alto | Alto | M | **MVP** |
| 6 | Gráfica única + «Actualizar progreso» → Registros | Alto | Medio | S | **MVP** |
| 7 | «Cómo lo calculamos» + confianza + auditoría | Medio | Alto | S | **MVP** |
| 8 | Migración de `goalMins`/`goalKcal` | Medio | Medio | S | **MVP** |
| 9 | Eventos hacia Recetario/Plan/Rutina | Alto | Medio | M | MVP (evento) / posterior (regeneración completa) |
| 10 | Transición de ciclo con periodo puente | Medio | Medio | M | Posterior (v2.1) |
| 11 | Recalibración del gasto con balance observado | Medio | Bajo | M | Posterior |
| 12 | Modo «comparar» indexado en la gráfica | Bajo | Bajo | S | Posterior |
| 13 | Vista de entrenador/a (proponer objetivos con consentimiento) | Medio | Medio | L | Posterior |

---

## 10. Dependencias con otros módulos

| ID | Módulo | Necesita | Bloquea |
|---|---|---|---|
| D1 | Registros | `fuente`, `fecha` y `confianza` por registro; deep link al formulario de un parámetro con retorno | #1, #6 |
| D2 | Expediente/restricciones | API de lectura de banderas (sin detalle clínico) para exclusiones | #3 |
| D3 | Recetario / Plan semanal | Suscripción a `objetivo.propuesta.aceptada` | #9 |
| D4 | Notificaciones | 2 categorías nuevas (registro de ciclo y fin de ciclo) | #10 |
| D5 | Equipo clínico | Revisión y firma del catálogo de reglas | #2 (bloqueante) |

---

## 11. Preguntas abiertas (máx. 5)

1. ¿Quién firma el catálogo de reglas y con qué periodicidad se revisa? (S1)
2. ¿Confirmamos un solo objetivo activo a la vez? (S5)
3. ¿Qué parámetro usamos como principal en Definición para quien activa el modo «sin peso»: cintura o rendimiento?
4. ¿El periodo puente entre ciclos es obligatorio u opcional?
5. ¿Se permite a entrenadores/as proponer objetivos en el MVP o queda para después?
