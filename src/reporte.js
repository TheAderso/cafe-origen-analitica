// Presentación de los resultados, independiente del algoritmo.
const formatoCOP = new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0
});
const cop = valor => formatoCOP.format(valor);

function imprimirReporte(reporte, version) {
  const { indicadores: i, ciudades, ranking } = reporte;
  console.log('\n=== Analítica Café Origen | ' + version + ' ===');
  console.log('Registros originales:', i.registros);
  console.log('Ventas efectivas:', i.ventasEfectivas);
  console.log('Unidades vendidas:', i.unidades);
  console.log('Ingresos totales:', cop(i.ingresos));
  console.log('Clientes únicos (todos):', i.clientesUnicos);
  console.log('Clientes con compra:', i.clientesConCompra);
  console.log('Ticket promedio por venta efectiva:', cop(i.ticketPromedio));
  console.log('Mayor venta:', i.ventaMayor ? 'ID ' + i.ventaMayor.id + ' — ' + cop(i.ventaMayor.ingreso) : 'Sin ventas');
  console.log('Menor venta:', i.ventaMenor ? 'ID ' + i.ventaMenor.id + ' — ' + cop(i.ventaMenor.ingreso) : 'Sin ventas');

  console.log('\nTotales por ciudad:');
  console.table(ciudades.map(c => ({ ...c, ingresos: cop(c.ingresos) })));
  console.log('\nRanking de productos por unidades:');
  console.table(ranking.map((p, indice) => ({
    puesto: indice + 1, ...p, ingresos: cop(p.ingresos)
  })));
}

module.exports = { imprimirReporte };
