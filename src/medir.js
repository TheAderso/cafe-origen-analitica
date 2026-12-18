// Día 2 — v0.2: instrumentación de la solución de referencia.
const { performance } = require('node:perf_hooks');
const ventas = require('./datos');
const { generarReporteV01 } = require('./analitica');
const { crearContador } = require('./utilidades');

// Escenarios reproducibles: repetición de la muestra o claves distintas.
function generarDatos(n, escenario) {
  return Array.from({ length: n }, (_, indice) => {
    const original = ventas[indice % ventas.length];
    if (escenario === 'variables') {
      return {
        ...original, id: indice + 1,
        cliente: 'Cliente-' + (indice + 1),
        ciudad: 'Ciudad-' + (indice + 1),
        producto: 'Producto-' + (indice + 1)
      };
    }
    return { ...original, id: indice + 1 };
  });
}

const escenarios = [
  { nombre: 'fijas', tamanos: [12, 120, 1200, 12000] },
  { nombre: 'variables', tamanos: [50, 100, 250, 500, 1000] }
];

function contadoresV01() {
  return {
    indicadores: crearContador(),
    ciudades: crearContador(),
    ranking: crearContador()
  };
}

function total(contador) {
  return contador.visitas + contador.busquedas + contador.orden;
}

function sumarContadores(contadores) {
  const resultado = crearContador();
  for (const contador of Object.values(contadores)) {
    resultado.visitas += contador.visitas;
    resultado.busquedas += contador.busquedas;
    resultado.orden += contador.orden;
  }
  return resultado;
}

// Mediana de promedios por lote. Se excluyen generación, impresión y contadores.
function medirTiempo(funcion, datos) {
  for (let i = 0; i < 5; i++) funcion(datos); // calentamiento
  const repeticiones = datos.length <= 120 ? 40 : datos.length <= 1200 ? 8 : 3;
  const tiempos = [];
  for (let lote = 0; lote < 7; lote++) {
    const inicio = performance.now();
    for (let i = 0; i < repeticiones; i++) funcion(datos);
    tiempos.push((performance.now() - inicio) / repeticiones);
  }
  tiempos.sort((a, b) => a - b);
  return tiempos[3];
}

function medirV01() {
  const filas = [];
  for (const escenario of escenarios) {
    for (const n of escenario.tamanos) {
      const datos = generarDatos(n, escenario.nombre);
      const contadores = contadoresV01();
      generarReporteV01(datos, contadores);
      const suma = sumarContadores(contadores);
      filas.push({
        escenario: escenario.nombre, n,
        indicadores: total(contadores.indicadores),
        ciudades: total(contadores.ciudades),
        ranking: total(contadores.ranking),
        visitas: suma.visitas,
        busquedas: suma.busquedas,
        comparacionesOrden: suma.orden,
        operaciones: total(suma),
        tiempoMs: Number(medirTiempo(generarReporteV01, datos).toFixed(4))
      });
    }
  }
  return filas;
}

if (require.main === module) {
  const filas = medirV01();
  console.log('=== v0.2 | Tabla de operaciones de v0.1 ===');
  console.table(filas);
}

module.exports = { generarDatos, escenarios, contadoresV01, total, sumarContadores, medirTiempo, medirV01 };
