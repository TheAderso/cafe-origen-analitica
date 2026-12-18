# Día 2 · v0.2 — Informe de rendimiento

## Objetivo y metodología

Se analiza la solución de referencia v0.1, sin cambiar sus resultados. En `src/medir.js` se generan dos conjuntos sintéticos deterministas a partir de la muestra original:

- **Claves fijas:** se repiten las 12 ventas con nuevos identificadores, conservando las 4 ciudades, 5 productos y 8 clientes.
- **Claves variables:** cada fila recibe una ciudad, un cliente y un producto distintos, para comprobar el peor caso cuando la cantidad de claves crece con n. Se conserva la pauta de cantidades y precios.

Se cuentan tres eventos del algoritmo: visita a una fila, comparación de una clave en una búsqueda secuencial y comparación entre dos productos durante el ordenamiento. El total de operaciones es la suma de estos eventos; no es un conteo de instrucciones de CPU. Se excluyen asignaciones, aritmética, validaciones y operaciones internas de JavaScript del contador. Los tiempos sí incluyen la validación y las asignaciones del algoritmo completo.

Para medir el tiempo se usa `performance.now()`, con cinco ejecuciones de calentamiento y la mediana de siete lotes (40, 8 o 3 repeticiones según n). No se cronometra la generación de datos, la instrumentación ni la impresión.

## Resultados medidos (Node.js v24.24.0, Linux x64)

| Escenario | n | Indicadores | Ciudades | Ranking | Total ops. | Tiempo (ms) |
|---|---:|---:|---:|---:|---:|---:|
| fijas | 12 | 75 | 30 | 45 | 150 | 0.06 |
| fijas | 120 | 885 | 336 | 405 | 1626 | 0.052 |
| fijas | 1200 | 8985 | 3396 | 4005 | 16386 | 0.2587 |
| fijas | 12000 | 89985 | 33996 | 40005 | 163986 | 3.0356 |
| variables | 50 | 2310 | 1085 | 2120 | 5515 | 0.0624 |
| variables | 100 | 9236 | 4286 | 8472 | 21994 | 0.1882 |
| variables | 250 | 57481 | 26356 | 52462 | 136299 | 0.7176 |
| variables | 500 | 229903 | 105153 | 209806 | 544862 | 3.3397 |
| variables | 1000 | 920486 | 420986 | 840972 | 2182444 | 14.4169 |

El [CSV de operaciones](operaciones-v0.2.csv) incluye también cada tipo de operación. Para reproducir las cifras de operaciones y obtener tiempos de tu equipo:

```bash
node src/medir.js
```

Los tiempos varían con el equipo, la carga y el motor de JavaScript. Las operaciones se mantienen para estos conjuntos deterministas.

## Complejidad de los algoritmos de v0.1

- n: número total de registros; u: clientes distintos; c: ciudades con compras; p: productos con compras. Se supone longitud acotada de las claves.

| Algoritmo | Tiempo | Peor caso | Memoria auxiliar |
|---|---|---|---|
| Validar y normalizar una fila | O(1) | O(1) | O(1) |
| Búsqueda secuencial en k claves | O(k) | O(k) | O(1) |
| Indicadores (dos arreglos de clientes) | O(n · u) | O(n²) | O(u) |
| Totales por ciudad | O(n · c) | O(n²) | O(c) |
| Agrupación de productos | O(n · p) | O(n²) | O(p) |
| Ordenamiento por selección | O(p²) | O(p²) | O(1) adicional |
| Ranking completo | O(n · p + p²) | O(n²) | O(p) |
| Reporte completo | O(n · (1 + u + c + p) + p²) | O(n²) | O(u + c + p) |
| Exploración del historial | O(n) | O(n) | O(1) en el código, sin contar la representación de consola |

En las agrupaciones se incluye además un costo O(n) de recorrer los registros incluso cuando no hay ventas efectivas; las expresiones simplificadas O(n · c) y O(n · p) suponen c y p positivos. La memoria de resultados está incluida en las agrupaciones; no se cuenta el arreglo de entrada.

## Análisis

Para claves fijas, aumentar de 120 a 1.200 filas multiplica aproximadamente por diez las operaciones totales (1.626 → 16.386). La búsqueda visita a lo sumo un número fijo de claves, por lo que el comportamiento es lineal O(n) en ese escenario.

Para claves variables, duplicar de 500 a 1.000 filas eleva las operaciones de 544.862 a 2.182.444, aproximadamente cuatro veces. El recorrido compara cada nueva clave contra las anteriores: 0 + 1 + 2 + … + (k − 1) = k(k − 1)/2. El ordenamiento por selección también efectúa p(p − 1)/2 comparaciones.

**Conclusión:** el principal cuello de botella no es un solo ciclo de ventas, sino las búsquedas dentro de los arreglos y el ordenamiento cuadrático. En el Día 3 conviene usar Set/Map y un algoritmo de ordenamiento más eficiente, verificando que el reporte final permanezca equivalente.


**MiniReto 3: cadenas de métodos.** Para el contraste filter/map/reduce frente a un ciclo, consulta [mini retos](miniretos.md) y [cadenas-metodos-v0.2.csv](cadenas-metodos-v0.2.csv).
