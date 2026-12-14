const ventas = require('./datos');

console.log('=== EXPLORACION DEL HISTORIAL DE CAFE ORIGEN ===');
console.log('Cantidad de registros:', ventas.length);
console.log('Primer registro:', ventas[0]);
console.log('Ultimo registro:', ventas[ventas.length - 1]);
console.log('Producto del registro en la posicion 4:', ventas[4].producto);
console.log('\nTabla completa de ventas:');
console.table(ventas);
