// Día 3 — v1.0: comparación de los dos algoritmos con los mismos conjuntos.
const assert = require('node:assert/strict');
const { generarReporteV01 } = require('./analitica');
const { generarReporteV10 } = require('./optimizada');
const { crearContador } = require('./utilidades');
const {
  generarDatos, escenarios, contadoresV01, sumarContadores, total, medirTiempo
} = require('./medir');

function compararVersiones() {
  const filas = [];
  for (const escenario of escenarios) {
    for (const n of escenario.tamanos) {
      const datos = generarDatos(n, escenario.nombre);
      const c01 = contadoresV01();
      const c10 = crearContador();
      const antes = generarReporteV01(datos, c01);
      const despues = generarReporteV10(datos, c10);
      // La comparación comprueba todos los indicadores, totales y ranking.
      assert.deepEqual(despues, antes);
      const op01 = total(sumarContadores(c01));
      const op10 = total(c10);
      const ms01 = medirTiempo(generarReporteV01, datos);
      const ms10 = medirTiempo(generarReporteV10, datos);

      filas.push({
        escenario: escenario.nombre, n,
        visitasV01: sumarContadores(c01).visitas, visitasV10: c10.visitas,
        operacionesV01: op01, operacionesV10: op10,
        reduccionPct: Number(((op01 - op10) / op01 * 100).toFixed(2)),
        tiempoV01Ms: Number(ms01.toFixed(4)),
        tiempoV10Ms: Number(ms10.toFixed(4))
      });
    }
  }
  return filas;
}

if (require.main === module) {
  const filas = compararVersiones();
  console.log('=== Comparación v0.1 vs. v1.0 ===');
  console.log('Todos los reportes son equivalentes.');
  console.table(filas);
}

module.exports = { compararVersiones };
