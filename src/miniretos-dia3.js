// Día 3 — de la fuerza bruta a las tablas de conteo, complementos y recorridos.
const ventas = require('./datos');

function paso(contador, cantidad = 1) {
  if (contador) contador.pasos += cantidad;
}

// Agrupar por una clave: referencia v0.1 mediante búsqueda secuencial.
function contarConArreglo(datos, clave, peso, contador) {
  const grupos = [];
  for (const dato of datos) {
    paso(contador);
    if (dato.cantidad === 0) continue;
    const k = clave(dato);
    let indice = -1;
    for (let i = 0; i < grupos.length; i++) {
      paso(contador);
      if (grupos[i].clave === k) {
        indice = i;
        break;
      }
    }
    if (indice === -1) grupos.push({ clave: k, total: peso(dato) });
    else grupos[indice].total += peso(dato);
  }
  return grupos;
}

// Tabla de conteo v1.0: un acceso lógico por elemento, sin búsqueda secuencial.
function contarConMapa(datos, clave, peso, contador) {
  const frecuencias = new Map();
  for (const dato of datos) {
    paso(contador); // una visita
    if (dato.cantidad === 0) continue;
    paso(contador); // una consulta lógica de la clave
    const k = clave(dato);
    frecuencias.set(k, (frecuencias.get(k) ?? 0) + peso(dato));
  }
  return Array.from(frecuencias, ([clave, total]) => ({ clave, total }));
}

function recurrentesBruto(datos, contador) {
  return contarConArreglo(datos, v => v.cliente, () => 1, contador)
    .filter(c => c.total >= 2).map(c => ({ cliente: c.clave, compras: c.total }));
}

function recurrentesOptimizado(datos, contador) {
  return contarConMapa(datos, v => v.cliente, () => 1, contador)
    .filter(c => c.total >= 2).map(c => ({ cliente: c.clave, compras: c.total }));
}

function frecuenciasBruto(datos, contador) {
  return contarConArreglo(datos,
    v => v.producto, v => v.cantidad, contador)
    .map(p => ({ producto: p.clave, unidades: p.total }));
}

function frecuenciasOptimizado(datos, contador) {
  return contarConMapa(datos,
    v => v.producto, v => v.cantidad, contador)
    .map(p => ({ producto: p.clave, unidades: p.total }));
}

// Tabla de marcas: detectar si alguna clave de cliente aparece nuevamente.
function hayClienteRepetido(datos) {
  const vistos = new Set();
  for (const v of datos) {
    if (v.cantidad === 0) continue;
    if (vistos.has(v.cliente)) return true;
    vistos.add(v.cliente);
  }
  return false;
}

function validarImportes(importes, objetivo) {
  if (!Array.isArray(importes) || importes.some(v => !Number.isSafeInteger(v) || v < 0))
    throw new TypeError('Los importes deben ser enteros no negativos en COP.');
  if (objetivo !== undefined && (!Number.isSafeInteger(objetivo) || objetivo < 0))
    throw new TypeError('El objetivo debe ser un entero no negativo en COP.');
}

// Combos: contar pares de posiciones distintas (i < j) con suma exacta.
function combosBruto(precios, objetivo, contador) {
  validarImportes(precios, objetivo);
  let pares = 0;
  for (let i = 0; i < precios.length; i++) {
    for (let j = i + 1; j < precios.length; j++) {
      paso(contador); // un par evaluado
      if (precios[i] + precios[j] === objetivo) pares++;
    }
  }
  return pares;
}

function combosComplementos(precios, objetivo, contador) {
  validarImportes(precios, objetivo);
  const frecuencias = new Map();
  let pares = 0;
  for (const precio of precios) {
    const complemento = objetivo - precio;
    paso(contador, 2); // consulta del complemento y del precio
    pares += frecuencias.get(complemento) ?? 0;
    frecuencias.set(precio, (frecuencias.get(precio) ?? 0) + 1);
  }
  return pares;
}

// Dos punteros en precios ordenados: encontrar un combo exacto.
// Devuelve cualquier par de precios válido o null. No modifica la entrada.
function buscarComboDosPunteros(precios, objetivo) {
  validarImportes(precios, objetivo);
  const ordenados = [...precios].sort((a, b) => a - b);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  while (izquierda < derecha) {
    const suma = ordenados[izquierda] + ordenados[derecha];
    if (suma === objetivo) return [ordenados[izquierda], ordenados[derecha]];
    if (suma < objetivo) izquierda++;
    else derecha--;
  }
  return null;
}

function validarVentana(importes, k) {
  validarImportes(importes);
  if (!Number.isInteger(k) || k < 1) throw new RangeError('k debe ser un entero positivo.');
}

// Mejor racha: k valores consecutivos con mayor suma. Ante empate, la primera.
function rachaBruta(importes, k, contador) {
  validarVentana(importes, k);
  if (k > importes.length) return null;
  let mejor = null;
  for (let inicio = 0; inicio <= importes.length - k; inicio++) {
    let suma = 0;
    for (let j = inicio; j < inicio + k; j++) {
      paso(contador); // un importe agregado
      suma += importes[j];
    }
    if (!mejor || suma > mejor.total) mejor = { inicio, fin: inicio + k - 1, total: suma };
  }
  return mejor;
}

function rachaVentana(importes, k, contador) {
  validarVentana(importes, k);
  if (k > importes.length) return null;
  let suma = 0;
  for (let i = 0; i < k; i++) {
    paso(contador);
    suma += importes[i];
  }
  let mejor = { inicio: 0, fin: k - 1, total: suma };
  for (let fin = k; fin < importes.length; fin++) {
    paso(contador, 2); // sale un importe y entra otro
    suma -= importes[fin - k];
    suma += importes[fin];
    if (suma > mejor.total) mejor = { inicio: fin - k + 1, fin, total: suma };
  }
  return mejor;
}

// Presupuesto exacto: primer segmento NO VACÍO de valores consecutivos
// cuya suma sea el objetivo (menor inicio y, en empate, menor fin).
function presupuestoBruto(importes, objetivo, contador) {
  validarImportes(importes, objetivo);
  for (let inicio = 0; inicio < importes.length; inicio++) {
    let suma = 0;
    for (let fin = inicio; fin < importes.length; fin++) {
      paso(contador);
      suma += importes[fin];
      if (suma === objetivo) return { inicio, fin, total: suma };
    }
  }
  return null;
}

// Ventana de longitud variable: cada puntero avanza a lo sumo n veces.
// Válido para cantidades no negativas; no se aplica a entradas con negativos.
function presupuestoDosPunteros(importes, objetivo, contador) {
  validarImportes(importes, objetivo);
  let fin = 0; // límite derecho exclusivo
  let suma = 0;
  for (let inicio = 0; inicio < importes.length; inicio++) {
    while (fin < importes.length && (fin === inicio || suma < objetivo)) {
      paso(contador);
      suma += importes[fin++];
    }
    if (fin > inicio && suma === objetivo) return { inicio, fin: fin - 1, total: suma };
    paso(contador);
    suma -= importes[inicio];
  }
  return null;
}

function ingresosPorDia(datos) {
  const diarios = new Map();
  for (const venta of datos) {
    diarios.set(venta.fecha, (diarios.get(venta.fecha) ?? 0) + venta.cantidad * venta.precio);
  }
  return Array.from(diarios, ([fecha, ingresos]) => ({ fecha, ingresos }))
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
}

if (require.main === module) {
  const catalogo = Array.from(new Map(ventas.map(v => [v.producto, v.precio])), ([producto, precio]) => ({ producto, precio }));
  const precios = catalogo.map(p => p.precio);
  const dias = ingresosPorDia(ventas);
  const importes = dias.map(d => d.ingresos);
  console.log('=== Día 3 | MiniRetos: técnicas de entrevista ===');
  console.log('\nClientes recurrentes (dos o más compras efectivas):');
  console.table(recurrentesOptimizado(ventas));
  console.log('¿Hay cliente repetido?', hayClienteRepetido(ventas));
  console.log('\nFrecuencias de productos por unidades:');
  console.table(frecuenciasOptimizado(ventas));
  console.log('\nCatálogo de precios de ejemplo:');
  console.table(catalogo);
  console.log('Combos para $68.000:', combosComplementos(precios, 68000));
  console.log('Ejemplo de par, dos punteros:', buscarComboDosPunteros(precios, 68000));
  console.log('\nIngresos diarios:');
  console.table(dias);
  const racha = rachaVentana(importes, 3);
  console.log('Mejor racha de 3 días:', { desde: dias[racha.inicio].fecha, hasta: dias[racha.fin].fecha, total: racha.total });
  const presupuesto = presupuestoDosPunteros(importes, 247000);
  console.log('Segmento de días con presupuesto exacto $247.000:', presupuesto
    ? { desde: dias[presupuesto.inicio].fecha, hasta: dias[presupuesto.fin].fecha, total: presupuesto.total } : 'No existe');
}

module.exports = {
  recurrentesBruto, recurrentesOptimizado, frecuenciasBruto, frecuenciasOptimizado,
  hayClienteRepetido, combosBruto, combosComplementos, buscarComboDosPunteros,
  rachaBruta, rachaVentana, presupuestoBruto, presupuestoDosPunteros, ingresosPorDia
};
