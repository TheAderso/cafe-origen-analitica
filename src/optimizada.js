// Día 3 — v1.0: una sola pasada y acceso directo mediante Set y Map.
const ventas = require('./datos');
const {
  normalizarCiudad, validarVenta, contar, compararProductos,
  crearIndicadores, acumularIndicadores, finalizarIndicadores
} = require('./utilidades');

// Merge sort: divide el arreglo y mezcla dos mitades ya ordenadas.
// Garantiza O(p log p) comparaciones en el peor caso.
function ordenarPorMezcla(productos, contador) {
  if (productos.length <= 1) return productos;
  const mitad = Math.floor(productos.length / 2);
  const izq = ordenarPorMezcla(productos.slice(0, mitad), contador);
  const der = ordenarPorMezcla(productos.slice(mitad), contador);
  const resultado = [];
  let i = 0;
  let j = 0;
  while (i < izq.length && j < der.length) {
    contar(contador, 'orden');
    if (compararProductos(izq[i], der[j]) <= 0) {
      resultado.push(izq[i++]);
    } else {
      resultado.push(der[j++]);
    }
  }
  while (i < izq.length) resultado.push(izq[i++]);
  while (j < der.length) resultado.push(der[j++]);
  return resultado;
}

function generarReporteV10(datos = ventas, contador) {
  const indicadores = crearIndicadores(datos.length);
  const clientes = new Set();
  const compradores = new Set();
  const ciudades = new Map();
  const productos = new Map();

  for (const venta of datos) {
    contar(contador, 'visitas');
    validarVenta(venta);

    contar(contador, 'busquedas');
    clientes.add(venta.cliente);
    if (venta.cantidad === 0) continue;
    const ingreso = venta.cantidad * venta.precio;

    acumularIndicadores(indicadores, venta, ingreso);
    contar(contador, 'busquedas');
    compradores.add(venta.cliente);

    const nombreCiudad = normalizarCiudad(venta.ciudad);
    contar(contador, 'busquedas');
    let ciudad = ciudades.get(nombreCiudad);
    if (!ciudad) {
      ciudad = { ciudad: nombreCiudad, ventas: 0, unidades: 0, ingresos: 0 };
      ciudades.set(nombreCiudad, ciudad);
    }
    ciudad.ventas++;
    ciudad.unidades += venta.cantidad;
    ciudad.ingresos += ingreso;

    contar(contador, 'busquedas');
    let producto = productos.get(venta.producto);
    if (!producto) {
      producto = { producto: venta.producto, unidades: 0, ingresos: 0 };
      productos.set(venta.producto, producto);
    }
    producto.unidades += venta.cantidad;
    producto.ingresos += ingreso;
  }

  return {
    indicadores: finalizarIndicadores(indicadores, clientes.size, compradores.size),
    ciudades: Array.from(ciudades.values()),
    ranking: ordenarPorMezcla(Array.from(productos.values()), contador)
  };
}

if (require.main === module) {
  const { imprimirReporte } = require('./reporte');
  imprimirReporte(generarReporteV10(), 'v1.0');
}

module.exports = { generarReporteV10, ordenarPorMezcla };
