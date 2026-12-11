function puedeRenovar(renovacionesPrevias) {
  return renovacionesPrevias < 1;
}

function evaluarRenovacion(prestamo, hoy) {
  // Validación de tipos
  if (
    typeof prestamo !== 'object' || prestamo === null ||
    typeof prestamo.renovacionesPrevias !== 'number' ||
    typeof prestamo.fechaVencimiento !== 'string' ||
    typeof prestamo.reservado !== 'boolean' ||
    typeof hoy !== 'string'
  ) {
    throw new TypeError('Datos inválidos');
  }

  // Criterio 1: Límite de renovaciones
  if (prestamo.renovacionesPrevias >= 1) {
    return { permitida: false, motivo: 'LIMITE_RENOVACION' };
  }

  // Criterio 2: Préstamo vencido (hoy > fechaVencimiento)
  if (hoy > prestamo.fechaVencimiento) {
    return { permitida: false, motivo: 'PRESTAMO_VENCIDO' };
  }

  // Criterio 3: Libro reservado
  if (prestamo.reservado) {
    return { permitida: false, motivo: 'LIBRO_RESERVADO' };
  }

  // Permitida
  return { permitida: true, motivo: null };
}

module.exports = { puedeRenovar, evaluarRenovacion };
