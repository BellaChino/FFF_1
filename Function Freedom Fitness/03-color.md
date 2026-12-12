# Color

Cinco colores que vienen de la naturaleza: la tierra húmeda, una laguna profunda, la bruma de la mañana, hojas de salvia y la primera luz del día. Juntos se sienten tranquilos y ordenados, y ninguno grita.

## La paleta

| Nombre | Hex | Papel | Proporción sugerida |
| --- | --- | --- | --- |
| **Alba** | `#F4FDD9` | Fondo, aire, luz | 60% |
| **Laguna** | `#104F55` | Marca, acción, foco | 15% |
| **Salvia** | `#B2D0BC` | Superficies suaves, selección | 12% |
| **Tierra** | `#251101` | Texto, anclaje | 10% |
| **Bruma** | `#81A3B3` | Datos y detalles decorativos | 3% |

## Contraste (WCAG 2.1)

| Combinación | Ratio | Apto para |
| --- | --- | --- |
| Tierra sobre Alba | 17.2 : 1 | Todo texto |
| Tierra sobre Salvia | 10.9 : 1 | Todo texto |
| Laguna sobre Alba | 8.8 : 1 | Todo texto |
| Alba sobre Laguna | 8.8 : 1 | Todo texto |
| Tierra sobre Bruma | 6.8 : 1 | Todo texto |
| Laguna sobre Salvia | 5.6 : 1 | Todo texto |
| Laguna sobre Bruma | 3.4 : 1 | Solo texto ≥ 24px e iconos |
| Bruma sobre Alba | 2.5 : 1 | **Nunca texto.** Solo decoración o datos con etiqueta |
| Salvia sobre Alba | 1.6 : 1 | Solo superficies, nunca bordes funcionales |

## Combinaciones aprobadas

1. **Calma (por defecto):** fondo Alba, texto Tierra, acción Laguna, selección Salvia.
2. **Enfoque:** bloque Laguna, texto Alba, detalles Salvia. Para el widget Panorama y resúmenes.
3. **Noche:** fondo Tierra, tarjetas Laguna, texto Alba, acción Salvia.

## Qué evitar

- Bruma o Salvia como color de texto sobre Alba.
- Laguna junto a Tierra para distinguir dos datos (1.96 : 1). Si van juntas, sepáralas con trazo continuo vs. discontinuo.
- Más de tres colores de la paleta en un mismo componente.
- Degradados entre colores de la paleta. La marca es de colores planos.

## Arcilla (pendiente de aprobación)

`#A8432F` en claro y `#E08A73` en oscuro, solo para errores. En tema oscuro, el texto Arcilla va sobre `surface` (Tierra), no sobre tarjetas Laguna (3.5 : 1); sobre Laguna úsala solo en iconos y bordes.
