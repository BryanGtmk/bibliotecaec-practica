# BE-PI-01: reglas de renovación de préstamos

Criterios definidos antes de modificar el código.

## Regla de negocio

Un préstamo se puede renovar si no se renovó antes, no está vencido y nadie más reservó el libro. El día del vencimiento todavía se puede renovar.

## Contrato

`evaluarRenovacion(prestamo, hoy)` en `prestamo.js`:

- `prestamo`: `{ renovacionesPrevias, fechaVencimiento, reservado }`
- `fechaVencimiento` y `hoy`: texto `AAAA-MM-DD`
- Devuelve `{ permitida, motivo }`. `motivo` es `null` si se permite.
- Si se incumple más de una condición, se informa la primera en este orden: `LIMITE_RENOVACION`, `PRESTAMO_VENCIDO`, `LIBRO_RESERVADO`.
- Con datos inválidos lanza `TypeError`; nunca permite la renovación.

## Criterios de éxito

| Código | Tipo | Caso | Resultado esperado |
|---|---|---|---|
| C01 | Positivo | Sin renovaciones, vence mañana, sin reserva | Permitida, motivo `null` |
| C02 | Negativo | Una renovación previa | Rechazada, `LIMITE_RENOVACION` |
| C03 | Negativo | Otra persona reservó el libro | Rechazada, `LIBRO_RESERVADO` |
| C04 | Límite | Vence hoy | Permitida |
| C05 | Límite | Venció ayer | Rechazada, `PRESTAMO_VENCIDO` |
| C06 | Negativo | Incumple las tres condiciones | Rechazada, `LIMITE_RENOVACION` |
| C07 | Negativo | Datos inválidos | `TypeError` |
| C08 | Regresión | `puedeRenovar` y sus dos pruebas originales | Sin cambios |

## Alcance

- Archivos de código permitidos: `prestamo.js` y `prestamo.test.js`.
- Sin dependencias nuevas y sin cambios directos en `main`.
- La integración la decide una persona.
