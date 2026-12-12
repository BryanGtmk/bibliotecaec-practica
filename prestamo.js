function puedeRenovar(renovacionesPrevias) {
  return renovacionesPrevias < 1;
}

function evaluarRenovacion(prestamo, hoy) {
  // Validación de tipos
  // Validación estricta de renovacionesPrevias
  if (
    typeof prestamo !== 'object' || prestamo === null ||
    typeof prestamo.renovacionesPrevias !== 'number' ||
    !Number.isInteger(prestamo.renovacionesPrevias) ||
    prestamo.renovacionesPrevias < 0 ||
    Number.isNaN(prestamo.renovacionesPrevias) ||
    typeof prestamo.fechaVencimiento !== 'string' ||
    typeof prestamo.reservado !== 'boolean' ||
    typeof hoy !== 'string'
  ) {
    throw new TypeError('Datos inválidos');
  }

  // Validación de formato y existencia de fechas AAAA-MM-DD
  function esFechaValida(fecha) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
    const [y, m, d] = fecha.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return date.getUTCFullYear() === y &&
           date.getUTCMonth() === m - 1 &&
           date.getUTCDate() === d;
  }
  if (!esFechaValida(prestamo.fechaVencimiento) || !esFechaValida(hoy)) {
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
