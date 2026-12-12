const { test } = require('node:test');
const assert = require('node:assert/strict');
const { puedeRenovar, evaluarRenovacion } = require('./prestamo');

test('Permite la primera renovación', () => {
  assert.equal(puedeRenovar(0), true);
});

test('Rechaza la segunda renovación', () => {
  assert.equal(puedeRenovar(1), false);
});

// C01: Sin renovaciones, vence mañana, sin reserva
// Entrada: {renovacionesPrevias:0, fechaVencimiento:'2026-12-12', reservado:false}, hoy:'2026-12-11'
test('C01: Renovación permitida (sin renovaciones, vence mañana, sin reserva)', () => {
  const prestamo = { renovacionesPrevias: 0, fechaVencimiento: '2026-12-12', reservado: false };
  const hoy = '2026-12-11';
  assert.deepEqual(evaluarRenovacion(prestamo, hoy), { permitida: true, motivo: null });
});

// C02: Una renovación previa
// Entrada: {renovacionesPrevias:1, fechaVencimiento:'2026-12-12', reservado:false}, hoy:'2026-12-11'
test('C02: Renovación rechazada por límite de renovaciones', () => {
  const prestamo = { renovacionesPrevias: 1, fechaVencimiento: '2026-12-12', reservado: false };
  const hoy = '2026-12-11';
  assert.deepEqual(evaluarRenovacion(prestamo, hoy), { permitida: false, motivo: 'LIMITE_RENOVACION' });
});

// C03: Otra persona reservó el libro
// Entrada: {renovacionesPrevias:0, fechaVencimiento:'2026-12-12', reservado:true}, hoy:'2026-12-11'
test('C03: Renovación rechazada por libro reservado', () => {
  const prestamo = { renovacionesPrevias: 0, fechaVencimiento: '2026-12-12', reservado: true };
  const hoy = '2026-12-11';
  assert.deepEqual(evaluarRenovacion(prestamo, hoy), { permitida: false, motivo: 'LIBRO_RESERVADO' });
});

// C04: Vence hoy
// Entrada: {renovacionesPrevias:0, fechaVencimiento:'2026-12-11', reservado:false}, hoy:'2026-12-11'
test('C04: Renovación permitida el día del vencimiento', () => {
  const prestamo = { renovacionesPrevias: 0, fechaVencimiento: '2026-12-11', reservado: false };
  const hoy = '2026-12-11';
  assert.deepEqual(evaluarRenovacion(prestamo, hoy), { permitida: true, motivo: null });
});

// C05: Venció ayer
// Entrada: {renovacionesPrevias:0, fechaVencimiento:'2026-12-10', reservado:false}, hoy:'2026-12-11'
test('C05: Renovación rechazada por préstamo vencido', () => {
  const prestamo = { renovacionesPrevias: 0, fechaVencimiento: '2026-12-10', reservado: false };
  const hoy = '2026-12-11';
  assert.deepEqual(evaluarRenovacion(prestamo, hoy), { permitida: false, motivo: 'PRESTAMO_VENCIDO' });
});

// C06: Incumple las tres condiciones (prioridad: LIMITE_RENOVACION)
// Entrada: {renovacionesPrevias:1, fechaVencimiento:'2026-12-10', reservado:true}, hoy:'2026-12-11'
test('C06: Renovación rechazada por límite de renovaciones (prioridad)', () => {
  const prestamo = { renovacionesPrevias: 1, fechaVencimiento: '2026-12-10', reservado: true };
  const hoy = '2026-12-11';
  assert.deepEqual(evaluarRenovacion(prestamo, hoy), { permitida: false, motivo: 'LIMITE_RENOVACION' });
});

// C07: Rechaza fechas y renovaciones fuera del contrato
// Recorre siete casos inválidos y espera TypeError en cada uno
// Entradas reales usadas en la comprobación

test('C07: Rechaza fechas y renovaciones fuera del contrato', () => {
  const ok = { renovacionesPrevias: 0, fechaVencimiento: '2026-12-12', reservado: false };
  const casos = [
    ['fecha que no es fecha', { ...ok, fechaVencimiento: 'mañana' }, '2026-12-11'],
    ['formato DD/MM/AAAA', { ...ok, fechaVencimiento: '31/12/2020' }, '2026-12-11'],
    ['fecha inexistente', { ...ok, fechaVencimiento: '2026-02-30' }, '2026-02-01'],
    ['hoy vacío', ok, ''],
    ['renovaciones NaN', { ...ok, renovacionesPrevias: Number.NaN }, '2026-12-11'],
    ['renovaciones negativas', { ...ok, renovacionesPrevias: -1 }, '2026-12-11'],
    ['renovaciones con decimales', { ...ok, renovacionesPrevias: 0.5 }, '2026-12-11'],
  ];
  for (const [nombre, prestamo, hoy] of casos) {
    assert.throws(
      () => evaluarRenovacion(prestamo, hoy),
      TypeError,
      nombre
    );
  }
});

// C07: Datos inválidos
// Entrada: renovacionesPrevias:'uno', fechaVencimiento:'2026-12-11', reservado:false, hoy:'2026-12-11'
test('C07: Renovación rechazada por datos inválidos (TypeError)', () => {
  const prestamo = { renovacionesPrevias: 'uno', fechaVencimiento: '2026-12-11', reservado: false };
  const hoy = '2026-12-11';
  assert.throws(() => evaluarRenovacion(prestamo, hoy), TypeError);
});
