// MiniRetos del Día 1: recorridos, filtros, arreglos paralelos y métodos.
const ventas = require('./datos');
const { normalizarCiudad, validarVenta, compararProductos } = require('./utilidades');

// Cada posición de los arreglos paralelos corresponde a la misma venta.
function separarDatos(datos) {
  return {
    ciudades: datos.map(v => normalizarCiudad(v.ciudad)),
    cantidades: datos.map(v => v.cantidad),
    precios: datos.map(v => v.precio)
  };
}

// Una traza permite observar cómo cambia el acumulador después de cada fila.
function trazarIngresos(datos) {
  let acumulado = 0;
  return datos.map(v => {
    validarVenta(v);
    const ingreso = v.cantidad * v.precio;
    acumulado += ingreso;
    return { id: v.id, cantidad: v.cantidad, precio: v.precio, ingreso, acumulado };
  });
}

// Agrupar con arreglos paralelos: i representa la misma ciudad en cada arreglo.
function ciudadesConArreglos(datos) {
  datos.forEach(validarVenta);
  const { ciudades, cantidades, precios } = separarDatos(datos);
  const nombres = [];
  const numVentas = [];
  const unidades = [];
  const ingresos = [];

  for (let i = 0; i < ciudades.length; i++) {
    if (cantidades[i] === 0) continue;
    let grupo = nombres.indexOf(ciudades[i]);
    if (grupo === -1) {
      grupo = nombres.length;
      nombres.push(ciudades[i]);
      numVentas.push(0);
      unidades.push(0);
      ingresos.push(0);
    }
    numVentas[grupo]++;
    unidades[grupo] += cantidades[i];
    ingresos[grupo] += cantidades[i] * precios[i];
  }
  return nombres.map((ciudad, i) => ({
    ciudad, ventas: numVentas[i], unidades: unidades[i], ingresos: ingresos[i]
  }));
}

// Misma agrupación mediante filter, map, reduce y sort.
function rankingConMetodos(datos) {
  datos.forEach(validarVenta);
  return datos
    .filter(v => v.cantidad > 0)
    .map(v => ({ producto: v.producto, unidades: v.cantidad, ingresos: v.cantidad * v.precio }))
    .reduce((grupos, v) => {
      const existente = grupos.find(p => p.producto === v.producto);
      if (existente) {
        existente.unidades += v.unidades;
        existente.ingresos += v.ingresos;
      } else {
        grupos.push({ ...v });
      }
      return grupos;
    }, [])
    .sort(compararProductos);
}

// Instrumentación del Día 2: contar invocaciones de callbacks y elementos
// de los arreglos temporales (no bytes de memoria).
function ingresosConCadena(datos, medicion) {
  const efectivas = datos.filter(v => {
    if (medicion) medicion.visitas++;
    return v.cantidad > 0;
  });
  const importes = efectivas.map(v => {
    if (medicion) medicion.visitas++;
    return v.cantidad * v.precio;
  });
  if (medicion) medicion.temporales = efectivas.length + importes.length;
  return importes.reduce((total, importe) => {
    if (medicion) medicion.visitas++;
    return total + importe;
  }, 0);
}

function ingresosConCiclo(datos, medicion) {
  let total = 0;
  for (const v of datos) {
    if (medicion) medicion.visitas++;
    if (v.cantidad > 0) total += v.cantidad * v.precio;
  }
  if (medicion) medicion.temporales = 0;
  return total;
}

if (require.main === module) {
  console.log('=== Día 1 | MiniRetos: recorridos, métodos y trazas ===');
  const efectivas = ventas.filter(v => v.cantidad > 0);
  console.log('Ventas efectivas:', efectivas.length);
  console.log('Ingresos con filter/map/reduce:', ingresosConCadena(ventas));
  console.log('\nTraza del acumulador de ingresos:');
  console.table(trazarIngresos(ventas));
  console.log('\nTotales por ciudad con arreglos paralelos:');
  console.table(ciudadesConArreglos(ventas));
  console.log('\nRanking con métodos de arreglos:');
  console.table(rankingConMetodos(ventas));
}

module.exports = {
  separarDatos, trazarIngresos, ciudadesConArreglos, rankingConMetodos,
  ingresosConCadena, ingresosConCiclo
};
