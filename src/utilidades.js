// Reglas compartidas por ambas versiones. La muestra original nunca se modifica.
function normalizarCiudad(ciudad) {
  const texto = ciudad.trim().toLowerCase();
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function validarVenta(venta) {
  if (!venta || !Number.isInteger(venta.cantidad) || venta.cantidad < 0 ||
      !Number.isFinite(venta.precio) || venta.precio < 0 ||
      !['cliente', 'ciudad', 'producto'].every(campo =>
        typeof venta[campo] === 'string' && venta[campo].trim() !== '')) {
    throw new TypeError('Registro inválido: revise cliente, ciudad, producto, cantidad y precio.');
  }
}

function crearContador() {
  return { visitas: 0, busquedas: 0, orden: 0 };
}

function contar(contador, tipo) {
  if (contador) contador[tipo]++;
}

// Orden por unidades (descendente); en empate, nombre (ascendente).
function compararProductos(a, b) {
  return b.unidades - a.unidades ||
    (a.producto < b.producto ? -1 : a.producto > b.producto ? 1 : 0);
}

function crearIndicadores(registros) {
  return {
    registros, ventasEfectivas: 0, unidades: 0, ingresos: 0,
    clientesUnicos: 0, clientesConCompra: 0, ticketPromedio: 0,
    ventaMayor: null, ventaMenor: null
  };
}

function acumularIndicadores(indicadores, venta, ingreso) {
  indicadores.ventasEfectivas++;
  indicadores.unidades += venta.cantidad;
  indicadores.ingresos += ingreso;
  if (!indicadores.ventaMayor || ingreso > indicadores.ventaMayor.ingreso)
    indicadores.ventaMayor = { id: venta.id, ingreso };
  if (!indicadores.ventaMenor || ingreso < indicadores.ventaMenor.ingreso)
    indicadores.ventaMenor = { id: venta.id, ingreso };
}

function finalizarIndicadores(indicadores, clientes, compradores) {
  indicadores.clientesUnicos = clientes;
  indicadores.clientesConCompra = compradores;
  indicadores.ticketPromedio = indicadores.ventasEfectivas
    ? indicadores.ingresos / indicadores.ventasEfectivas : 0;
  return indicadores;
}

module.exports = {
  normalizarCiudad, validarVenta, crearContador, contar, compararProductos,
  crearIndicadores, acumularIndicadores, finalizarIndicadores
};
