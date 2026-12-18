const test = require('node:test');
const assert = require('node:assert/strict');
const ventas = require('../src/datos');
const { generarReporteV01 } = require('../src/analitica');
const dia1 = require('../src/miniretos-dia1');
const d = require('../src/miniretos-dia3');

test('Día 1: métodos y arreglos paralelos coinciden con el reporte original', () => {
  const r = generarReporteV01(ventas);
  assert.deepEqual(dia1.ciudadesConArreglos(ventas), r.ciudades);
  assert.deepEqual(dia1.rankingConMetodos(ventas), r.ranking);
  assert.equal(dia1.ingresosConCadena(ventas), r.indicadores.ingresos);
  assert.equal(dia1.ingresosConCiclo(ventas), r.indicadores.ingresos);
  assert.deepEqual(dia1.ciudadesConArreglos([]), []);
  assert.deepEqual(dia1.rankingConMetodos([]), []);
  assert.equal(dia1.ingresosConCadena([]), 0);
});

test('Traza: cantidad cero no cambia el acumulador; último importe $985.000', () => {
  const t = dia1.trazarIngresos(ventas);
  assert.equal(t.length, 12);
  assert.equal(t[7].acumulado, t[6].acumulado);
  assert.equal(t.at(-1).acumulado, 985000);
  assert.deepEqual(dia1.trazarIngresos([]), []);
});

test('Día 2: una cadena y un ciclo tienen igual suma y distintos temporales', () => {
  const a = { visitas: 0, temporales: 0 };
  const b = { visitas: 0, temporales: 0 };
  assert.equal(dia1.ingresosConCadena(ventas, a), dia1.ingresosConCiclo(ventas, b));
  assert.deepEqual(a, { visitas: 34, temporales: 22 });
  assert.deepEqual(b, { visitas: 12, temporales: 0 });
});

test('Clientes recurrentes: coincide con fuerza bruta y excluye ventas de cantidad cero', () => {
  const esperado = [{ cliente: 'C01', compras: 3 }, { cliente: 'C02', compras: 2 }, { cliente: 'C03', compras: 2 }];
  assert.deepEqual(d.recurrentesBruto(ventas), esperado);
  assert.deepEqual(d.recurrentesOptimizado(ventas), esperado);
  assert.deepEqual(d.recurrentesOptimizado([]), []);
  assert.equal(d.hayClienteRepetido(ventas), true);
  assert.equal(d.hayClienteRepetido([ventas[0], {...ventas[0], cantidad: 0}]), false);
});

test('Frecuencias: suma unidades, no registros; agrupación equivalente', () => {
  const a = d.frecuenciasBruto(ventas);
  const b = d.frecuenciasOptimizado(ventas);
  assert.deepEqual(a, b);
  assert.equal(b.find(p => p.producto === 'Origen Huila 500 g').unidades, 7);
  assert.equal(b.reduce((total, p) => total + p.unidades, 0), 21);
  assert.deepEqual(d.frecuenciasOptimizado([]), []);
});

test('Combos: complementos y doble puntero funcionan con repetidos, sin reutilizar posición', () => {
  for (const [precios, objetivo, esperado] of [
    [[42000, 26000, 45000], 68000, 1],
    [[5, 5, 5], 10, 3],
    [[0, 0, 2, 3], 0, 1],
    [[5], 10, 0],
    [[], 4, 0],
    [[3, 1, 2], 9, 0]
  ]) {
    assert.equal(d.combosBruto(precios, objetivo), esperado);
    assert.equal(d.combosComplementos(precios, objetivo), esperado);
    const par = d.buscarComboDosPunteros(precios, objetivo);
    assert.equal(par !== null, esperado > 0);
    if (par) assert.equal(par[0] + par[1], objetivo);
  }
  const precios = [3, 1, 2];
  d.buscarComboDosPunteros(precios, 4);
  assert.deepEqual(precios, [3, 1, 2]);
});

test('Racha de 3 días: la ventana y la fuerza bruta coinciden con la muestra', () => {
  const dias = d.ingresosPorDia(ventas);
  const importes = dias.map(dia => dia.ingresos);
  const esperado = { inicio: 2, fin: 4, total: 565000 };
  assert.deepEqual(d.rachaBruta(importes, 3), esperado);
  assert.deepEqual(d.rachaVentana(importes, 3), esperado);
  assert.deepEqual(d.rachaVentana([2, 2, 2], 2), { inicio: 0, fin: 1, total: 4 });
  assert.equal(d.rachaVentana([1], 2), null);
  assert.throws(() => d.rachaVentana([1], 0), RangeError);
  assert.equal(d.rachaVentana([], 1), null);
});

test('Presupuesto exacto: encuentra un segmento o null; maneja ceros y empates', () => {
  for (const [arr, objetivo, esperado] of [
    [[110000, 137000, 187000], 247000, {inicio: 0, fin: 1, total: 247000}],
    [[0, 5, 0], 5, {inicio: 0, fin: 1, total: 5}],
    [[2, 0], 0, {inicio: 1, fin: 1, total: 0}],
    [[3, 1], 8, null],
    [[], 0, null],
    [[4], 4, {inicio: 0, fin: 0, total: 4}]
  ]) {
    assert.deepEqual(d.presupuestoBruto(arr, objetivo), esperado);
    assert.deepEqual(d.presupuestoDosPunteros(arr, objetivo), esperado);
  }
  assert.throws(() => d.presupuestoDosPunteros([2, -1], 1), TypeError);
  assert.throws(() => d.combosComplementos([2, -1], 1), TypeError);
});

test('Equivalencia exhaustiva para arreglos pequeños con opciones repetidas y cero', () => {
  // 3^5 arreglos de longitud 5; objetivos desde 0 hasta 12.
  for (let semilla = 0; semilla < 243; semilla++) {
    let s = semilla;
    const a = Array.from({ length: 5 }, () => {
      const v = s % 3; s = Math.floor(s / 3); return v;
    });
    for (let objetivo = 0; objetivo <= 12; objetivo++) {
      assert.equal(d.combosComplementos(a, objetivo), d.combosBruto(a, objetivo));
      assert.deepEqual(d.presupuestoDosPunteros(a, objetivo), d.presupuestoBruto(a, objetivo));
    }
    for (let k = 1; k <= 6; k++) {
      assert.deepEqual(d.rachaVentana(a, k), d.rachaBruta(a, k));
    }
  }
});
