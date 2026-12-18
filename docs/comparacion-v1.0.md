# Día 3 · v1.0 — Optimización y comparación

## Antes y después

| Componente | v0.1 | v1.0 |
|---|---|---|
| Clientes únicos y compradores | Arreglos y búsqueda secuencial | Set |
| Agrupación por ciudad | Arreglo y búsqueda secuencial | Map |
| Agrupación por producto | Arreglo y búsqueda secuencial | Map |
| Ordenamiento del ranking | Selección | Merge sort |
| Pasadas por las ventas | Tres | Una |

La versión optimizada utiliza las mismas reglas de validación, normalización y desempate. No altera las 12 ventas originales. Un `Set` mantiene las claves sin duplicados; un `Map` permite acumular por clave sin volver a recorrer el arreglo de grupos. Merge sort ordena las mitades y las mezcla comparando sus primeros elementos.

## Complejidad

Las variables n, u, c y p tienen el mismo significado que en el [informe v0.2](informe-v0.2.md).

| Componente | v0.1 | v1.0 (esperada) |
|---|---|---|
| Indicadores | O(n · (1 + u)) | O(n) |
| Totales por ciudad | O(n · (1 + c)) | O(n) |
| Ranking | O(n · (1 + p) + p²) | O(n + p log p) |
| Reporte completo | O(n · (1 + u + c + p) + p²) | O(n + p log p) |
| Memoria adicional (total) | O(u + c + p) | O(u + c + p) |

Para Map y Set se supone acceso amortizado promedio O(1) por operación de clave, como es habitual en implementaciones con tablas hash. JavaScript no garantiza tiempo constante en el peor caso. Merge sort sí asegura O(p log p) tiempo en el peor caso y O(p) espacio auxiliar más la pila O(log p). Al crecer p con n, el tiempo esperado del reporte cambia de cuadrático O(n²) a O(n log n); si las categorías se mantienen acotadas, ambos son lineales O(n), pero v1.0 hace menos búsquedas y recorridos.

## Comparación medida (Node.js v24.24.0, Linux x64)

Se ejecutaron los mismos tamaños y escenarios del Día 2. Antes de medir el tiempo, el script compara los objetos de salida completos de las dos versiones mediante `assert.deepEqual`, de modo que una diferencia detiene la comparación.

En v1.0, el contador de búsqueda se incrementa una vez por cada acceso lógico de agrupación (Set.add o Map.get), sin incluir las escrituras Map.set. Se cuantifican los eventos de alto nivel (visitas, búsquedas y comparaciones de orden), no las instrucciones internas de las estructuras. La reducción se expresa como (operaciones anteriores − operaciones nuevas) / operaciones anteriores × 100. Los tiempos se miden sin estos contadores mediante el protocolo del Día 2.

| Escenario | n | Ops. v0.1 | Ops. v1.0 | Reducción (%) | ms v0.1 | ms v1.0 |
|---|---:|---:|---:|---:|---:|---:|
| fijas | 12 | 150 | 63 | 58 | 0.0162 | 0.0078 |
| fijas | 120 | 1626 | 576 | 64.58 | 0.051 | 0.0345 |
| fijas | 1200 | 16386 | 5706 | 65.18 | 0.3376 | 0.2275 |
| fijas | 12000 | 163986 | 57006 | 65.24 | 2.0964 | 3.4548 |
| variables | 50 | 5515 | 434 | 92.13 | 0.0451 | 0.0535 |
| variables | 100 | 21994 | 928 | 95.78 | 0.1617 | 0.0452 |
| variables | 250 | 136299 | 2546 | 98.13 | 0.7337 | 0.1366 |
| variables | 500 | 544862 | 5458 | 99 | 3.491 | 0.3454 |
| variables | 1000 | 2182444 | 11693 | 99.46 | 13.4944 | 0.6262 |

**Resultado:** en la muestra original se conservan las 11 ventas efectivas, 21 unidades, los $985.000 COP en ingresos, los totales de las mismas cuatro ciudades y el ranking de los mismos cinco productos. Con 1.000 registros de claves variables, las operaciones instrumentadas bajan de 2.182.444 a 11.693: una reducción del 99,46 % en este escenario. En claves fijas la mejora depende más de los factores constantes. El tiempo exacto no es universal y puede variar entre ejecuciones, especialmente con entradas pequeñas.

Los datos detallados están en [comparacion-v1.0.csv](comparacion-v1.0.csv).

## Reproducir la prueba

```bash
node src/analitica.js
node src/optimizada.js
node src/comparar.js
npm test
```

## Conclusión

Usar estructuras que permiten agrupar por clave y reducir las pasadas sobre los datos mejora la escalabilidad sin cambiar los resultados ni modificar la muestra. Elegir un algoritmo de ordenamiento con mejor complejidad reduce el costo cuando también crece la cantidad de productos distintos.


**Estrategias adicionales del Día 3.** Las comparaciones de clientes recurrentes, frecuencias, complementos, dos punteros y ventana deslizante se documentan en [MiniRetos](miniretos.md) y [estrategias-v1.0.csv](estrategias-v1.0.csv).
