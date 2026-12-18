const test = require('node:test');
const assert = require('node:assert/strict');
const ventas = require('../src/datos');
const { generarReporteV01 } = require('../src/analitica');
const { generarReporteV10 } = require('../src/optimizada');
const { generarDatos } = require('../src/medir');
const { crearContador } = require('../src/utilidades');

const versiones = [generarReporteV01, generarReporteV10];
const fila = (cambios = {}) => ({
  id: 1, fecha: '2026-09-01', cliente: 'C01', producto: 'Café',
  ciudad: 'Medellín', cantidad: 1, precio: 10000, ...cambios
});

test('Muestra original: indicadores, ciudades y ranking exactos', () => {
  for (const reporte of versiones) {
    const r = reporte(ventas);
    assert.deepEqual(r.indicadores, {
      registros: 12, ventasEfectivas: 11, unidades: 21, ingresos: 985000,
      clientesUnicos: 8, clientesConCompra: 7, ticketPromedio: 985000 / 11,
      ventaMayor: { id: 10, ingreso: 168000 },
      ventaMenor: { id: 2, ingreso: 26000 }
    });
    assert.deepEqual(r.ciudades, [
      { ciudad: 'Medellín', ventas: 4, unidades: 7, ingresos: 356000 },
      { ciudad: 'Bogotá', ventas: 4, unidades: 7, ingresos: 276000 },
      { ciudad: 'Cali', ventas: 2, unidades: 3, ingresos: 185000 },
      { ciudad: 'Pereira', ventas: 1, unidades: 4, ingresos: 168000 }
    ]);
    assert.deepEqual(r.ranking, [
      { producto: 'Origen Huila 500 g', unidades: 7, ingresos: 294000 },
      { producto: 'Origen Nariño 250 g', unidades: 6, ingresos: 156000 },
      { producto: 'Origen Sierra 500 g', unidades: 5, ingresos: 225000 },
      { producto: 'Prensa francesa', unidades: 2, ingresos: 190000 },
      { producto: 'Molino manual', unidades: 1, ingresos: 120000 }
    ]);
  }
});

test('Arreglo vacío: no divide por cero ni inventa ventas', () => {
  for (const reporte of versiones) {
    const r = reporte([]);
    assert.equal(r.indicadores.ticketPromedio, 0);
    assert.equal(r.indicadores.ingresos, 0);
    assert.equal(r.indicadores.ventaMayor, null);
    assert.equal(r.indicadores.ventaMenor, null);
    assert.deepEqual(r.ciudades, []);
    assert.deepEqual(r.ranking, []);
  }
});

test('Cantidad cero: cliente identificado, pero sin compra', () => {
  for (const reporte of versiones) {
    const r = reporte([fila({ cantidad: 0 })]);
    assert.equal(r.indicadores.clientesUnicos, 1);
    assert.equal(r.indicadores.clientesConCompra, 0);
    assert.equal(r.indicadores.ventasEfectivas, 0);
    assert.equal(r.indicadores.ingresos, 0);
    assert.deepEqual(r.ciudades, []);
    assert.deepEqual(r.ranking, []);
  }
});

test('Normalización de ciudad y agregación de clientes y productos repetidos', () => {
  for (const reporte of versiones) {
    const r = reporte([fila(), fila({ id: 2, ciudad: '  medellín  ', cantidad: 2 })]);
    assert.equal(r.indicadores.clientesUnicos, 1);
    assert.equal(r.indicadores.ventasEfectivas, 2);
    assert.deepEqual(r.ciudades, [{ ciudad: 'Medellín', ventas: 2, unidades: 3, ingresos: 30000 }]);
    assert.deepEqual(r.ranking, [{ producto: 'Café', unidades: 3, ingresos: 30000 }]);
  }
});

test('Empates de productos y ventas tienen desempate determinista', () => {
  for (const reporte of versiones) {
    const r = reporte([fila({ producto: 'Z' }), fila({ id: 2, producto: 'A' })]);
    assert.deepEqual(r.ranking.map(p => p.producto), ['A', 'Z']);
    assert.equal(r.indicadores.ventaMayor.id, 1);
    assert.equal(r.indicadores.ventaMenor.id, 1);
  }
});

test('Rechaza entradas inválidas y acepta cantidad positiva con precio cero', () => {
  for (const reporte of versiones) {
    for (const cambios of [{ cantidad: -1 }, { cantidad: 1.5 }, { precio: -1 }, { ciudad: '' }, { producto: null }]) {
      assert.throws(() => reporte([fila(cambios)]), TypeError);
    }
    const r = reporte([fila({ precio: 0 })]);
    assert.equal(r.indicadores.ventasEfectivas, 1);
    assert.equal(r.indicadores.ventaMenor.ingreso, 0);
  }
});

test('Ambas versiones devuelven resultados idénticos con datos grandes', () => {
  for (const escenario of ['fijas', 'variables']) {
    for (const n of [1, 12, 50, 100, 500, 1000]) {
      const datos = generarDatos(n, escenario);
      assert.deepEqual(generarReporteV10(datos), generarReporteV01(datos));
    }
  }
});

test('No se modifica el arreglo ni sus objetos', () => {
  const entrada = Object.freeze(ventas.map(v => Object.freeze({ ...v })));
  const original = JSON.stringify(entrada);
  for (const reporte of versiones) reporte(entrada);
  assert.equal(JSON.stringify(entrada), original);
});

test('La versión optimizada visita cada registro una única vez', () => {
  const c = crearContador();
  generarReporteV10(ventas, c);
  assert.equal(c.visitas, ventas.length);
});
