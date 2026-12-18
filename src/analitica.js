// Día 1 — v0.1: solución de referencia mediante arreglos y ciclos.
const ventas = require('./datos');
const {
  normalizarCiudad, validarVenta, contar, compararProductos,
  crearIndicadores, acumularIndicadores, finalizarIndicadores
} = require('./utilidades');

// Búsqueda secuencial: devuelve -1 si no encuentra la clave.
function buscarIndice(lista, clave, obtenerClave, contador) {
  for (let i = 0; i < lista.length; i++) {
    contar(contador, 'busquedas');
    if (obtenerClave(lista[i]) === clave) return i;
  }
  return -1;
}

function calcularIndicadores(datos, contador) {
  const indicadores = crearIndicadores(datos.length);
  const clientes = [];
  const compradores = [];

  for (const venta of datos) {
    contar(contador, 'visitas');
    validarVenta(venta);
    if (buscarIndice(clientes, venta.cliente, c => c, contador) === -1)
      clientes.push(venta.cliente);

    // Una fila con cantidad cero se conserva, pero no es una venta efectiva.
    if (venta.cantidad === 0) continue;
    const ingreso = venta.cantidad * venta.precio;
    acumularIndicadores(indicadores, venta, ingreso);
    if (buscarIndice(compradores, venta.cliente, c => c, contador) === -1)
      compradores.push(venta.cliente);
  }

  return finalizarIndicadores(indicadores, clientes.length, compradores.length);
}

function totalesPorCiudad(datos, contador) {
  const ciudades = [];
  for (const venta of datos) {
    contar(contador, 'visitas');
    if (venta.cantidad === 0) continue;
    const ciudad = normalizarCiudad(venta.ciudad);
    let indice = buscarIndice(ciudades, ciudad, c => c.ciudad, contador);
    if (indice === -1) {
      ciudades.push({ ciudad, ventas: 0, unidades: 0, ingresos: 0 });
      indice = ciudades.length - 1;
    }
    ciudades[indice].ventas++;
    ciudades[indice].unidades += venta.cantidad;
    ciudades[indice].ingresos += venta.cantidad * venta.precio;
  }
  return ciudades;
}

// Selección: buscar el mejor elemento de la parte aún no ordenada.
function ordenarPorSeleccion(productos, contador) {
  for (let i = 0; i < productos.length - 1; i++) {
    let mejor = i;
    for (let j = i + 1; j < productos.length; j++) {
      contar(contador, 'orden');
      if (compararProductos(productos[j], productos[mejor]) < 0) mejor = j;
    }
    if (mejor !== i) {
      [productos[i], productos[mejor]] = [productos[mejor], productos[i]];
    }
  }
  return productos;
}

function rankingProductos(datos, contador) {
  const productos = [];
  for (const venta of datos) {
    contar(contador, 'visitas');
    if (venta.cantidad === 0) continue;
    let indice = buscarIndice(productos, venta.producto, p => p.producto, contador);
    if (indice === -1) {
      productos.push({ producto: venta.producto, unidades: 0, ingresos: 0 });
      indice = productos.length - 1;
    }
    productos[indice].unidades += venta.cantidad;
    productos[indice].ingresos += venta.cantidad * venta.precio;
  }
  return ordenarPorSeleccion(productos, contador);
}

function generarReporteV01(datos = ventas, contadores = {}) {
  return {
    indicadores: calcularIndicadores(datos, contadores.indicadores),
    ciudades: totalesPorCiudad(datos, contadores.ciudades),
    ranking: rankingProductos(datos, contadores.ranking)
  };
}

if (require.main === module) {
  const { imprimirReporte } = require('./reporte');
  imprimirReporte(generarReporteV01(), 'v0.1');
}

module.exports = { ventas, calcularIndicadores, totalesPorCiudad, rankingProductos, generarReporteV01 };
