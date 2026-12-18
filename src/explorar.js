const ventas = require('./datos');

console.log('=== EXPLORACIÓN DEL HISTORIAL DE CAFÉ ORIGEN ===');
console.log('Cantidad de registros:', ventas.length);
console.log('Primer registro:', ventas[0] ?? 'Sin registros');
console.log('Último registro:', ventas[ventas.length - 1] ?? 'Sin registros');
console.log('Producto del registro en la posición 4:', ventas[4]?.producto ?? 'No existe');
console.log('\nTabla completa de ventas:');
console.table(ventas);
