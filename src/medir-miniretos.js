// Día 2: medir cadenas de métodos. Día 3: fuerza bruta frente a optimización.
const assert = require('node:assert/strict');
const { generarDatos, medirTiempo } = require('./medir');
const { ingresosConCadena, ingresosConCiclo } = require('./miniretos-dia1');
const {
  recurrentesBruto, recurrentesOptimizado, frecuenciasBruto, frecuenciasOptimizado,
  combosBruto, combosComplementos, rachaBruta, rachaVentana,
  presupuestoBruto, presupuestoDosPunteros
} = require('./miniretos-dia3');

function medirCadenas() {
  return [12, 120, 1200, 12000].map(n => {
    const datos = generarDatos(n, 'fijas');
    const cadena = { visitas: 0, temporales: 0 };
    const ciclo = { visitas: 0, temporales: 0 };
    assert.equal(ingresosConCadena(datos, cadena), ingresosConCiclo(datos, ciclo));
    return {
      n, visitasCadena: cadena.visitas, visitasCiclo: ciclo.visitas,
      espaciosTemporalesCadena: cadena.temporales, espaciosTemporalesCiclo: ciclo.temporales,
      msCadena: Number(medirTiempo(ingresosConCadena, datos).toFixed(4)),
      msCiclo: Number(medirTiempo(ingresosConCiclo, datos).toFixed(4))
    };
  });
}

function compararMiniRetos() {
  const filas = [];
  for (const n of [50, 100, 250, 500, 1000]) {
    const datos = generarDatos(n, 'variables');
    const precios = datos.map(v => v.precio);
    const importes = datos.map(v => v.cantidad * v.precio);
    const k = Math.max(1, Math.floor(n / 3));
    // Objetivo sin solución para medir el recorrido completo de ambos métodos.
    const objetivo = importes.reduce((a, b) => a + b, 0) + 1;
    const casos = [
      ['clientes recurrentes', datos, recurrentesBruto, recurrentesOptimizado],
      ['frecuencia de productos', datos, frecuenciasBruto, frecuenciasOptimizado],
      ['combos por complemento', precios,
        (d, c) => combosBruto(d, 68000, c), (d, c) => combosComplementos(d, 68000, c)],
      ['mejor racha', importes,
        (d, c) => rachaBruta(d, k, c), (d, c) => rachaVentana(d, k, c)],
      ['presupuesto exacto', importes,
        (d, c) => presupuestoBruto(d, objetivo, c), (d, c) => presupuestoDosPunteros(d, objetivo, c)]
    ];
    for (const [algoritmo, entrada, antes, despues] of casos) {
      const a = { pasos: 0 };
      const b = { pasos: 0 };
      assert.deepEqual(antes(entrada, a), despues(entrada, b));
      filas.push({
        algoritmo, n, operacionesBruto: a.pasos, operacionesOptimizado: b.pasos,
        reduccionPct: Number((100 * (a.pasos - b.pasos) / a.pasos).toFixed(2)),
        msBruto: Number(medirTiempo(antes, entrada).toFixed(4)),
        msOptimizado: Number(medirTiempo(despues, entrada).toFixed(4))
      });
    }
  }
  return filas;
}

if (require.main === module) {
  console.log('=== Día 2 | Cadena filter/map/reduce frente a un ciclo ===');
  console.table(medirCadenas());
  console.log('=== Día 3 | Comparación de fuerza bruta y técnicas optimizadas ===');
  console.table(compararMiniRetos());
  console.log('Todas las comparaciones devolvieron resultados equivalentes.');
}

module.exports = { medirCadenas, compararMiniRetos };
