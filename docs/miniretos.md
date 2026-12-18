# Semana 1 · Desarrollo de los 12 MiniRetos

Esta guía complementa los entregables v0.1, v0.2 y v1.0. Se mantiene la muestra original de 12 registros. Los importes se expresan en pesos colombianos (COP).

## Día 1 — Resolución de problemas con arreglos

| MiniReto | Evidencia |
|---|---|
| 1. Primer tueste: el repositorio y los datos | [datos.js](../src/datos.js), [explorar.js](../src/explorar.js), diccionario en la [bitácora](../bitacora.md). |
| 2. Los números del día: recorrer, filtrar y acumular | `trazarIngresos`, `separarDatos` e `ingresosConCadena` en [miniretos-dia1.js](../src/miniretos-dia1.js). |
| 3. Del ciclo al método: rankings y agrupaciones | `ciudadesConArreglos` usa arreglos paralelos; `rankingConMetodos` usa filter, map, reduce, find y sort. Ambos coinciden con la solución de referencia. |
| 4. Analítica v0.1: el primer reporte | [analitica.js](../src/analitica.js) y [reporte.js](../src/reporte.js): indicadores, totales, ranking y casos borde. |

### Traza manual del acumulador

El ingreso de una fila es cantidad × precio. El acumulador comienza en cero. Ejemplo de traza (el programa imprime las 12 filas):

| ID | Cantidad | Precio | Ingreso | Acumulado |
|---:|---:|---:|---:|---:|
| 1 | 2 | 42.000 | 84.000 | 84.000 |
| 2 | 1 | 26.000 | 26.000 | 110.000 |
| 3 | 1 | 95.000 | 95.000 | 205.000 |
| 7 | 1 | 120.000 | 120.000 | 554.000 |
| 8 | 0 | 42.000 | 0 | 554.000 |
| 12 | 3 | 26.000 | 78.000 | 985.000 |

La tabla muestra un extracto (se omiten IDs intermedios). El acumulador permanece igual en el ID 8; al final los ingresos son $985.000.

### Arreglos paralelos

`ciudadesConArreglos` construye arreglos de nombres, ventas, unidades e ingresos. Si Medellín ocupa el índice 0, sus cuatro valores están en el índice 0 de cada arreglo. Inicialmente los grupos están vacíos; la primera vez que aparece una ciudad se crean cuatro posiciones alineadas. En cada fila se busca el índice de la ciudad normalizada y se actualizan únicamente sus posiciones. `rankingConMetodos` filtra compras válidas, representa su importe, acumula unidades e ingresos por producto y ordena descendente por unidades.

## Día 2 — Big O

| MiniReto | Evidencia |
|---|---|
| 1. ¿Cuánto cuesta cada reporte? | [medir.js](../src/medir.js), tabla de [operaciones](operaciones-v0.2.csv) y complejidades por función. |
| 2. El reporte que se volvió lento | En el escenario de claves variables, la línea base pasa de 544.862 a 2.182.444 operaciones al duplicar n de 500 a 1.000. Las búsquedas anidadas y selección explican el crecimiento cuadrático. |
| 3. Tiempo, memoria y cadenas de métodos | [medir-miniretos.js](../src/medir-miniretos.js) compara filter/map/reduce con un recorrido y cuenta elementos temporales. |
| 4. Analítica v0.2: el informe de rendimiento | [Informe v0.2](informe-v0.2.md), [CSV de cadenas](cadenas-metodos-v0.2.csv) y este análisis. |

### Cadenas de métodos frente a un ciclo

Si n es el número de filas y m el número de compras efectivas, filter examina n filas y crea un arreglo de m elementos; map transforma m elementos en otro arreglo de m; reduce visita esos m valores. Por tanto se ejecutan n + 2m callbacks, O(n) tiempo y O(m) memoria auxiliar. Un ciclo único visita n filas y acumula directamente, con O(n) tiempo y O(1) memoria auxiliar.

**Resultados medidos** en Node.js v24.24.0, Linux x64 (muestra repetida):

| n | Visitas cadena | Visitas ciclo | Elementos temporales cadena | Elementos temporales ciclo | ms cadena | ms ciclo |
|---:|---:|---:|---:|---:|---:|---:|
| 12 | 34 | 12 | 22 | 0 | 0.0022 | 0.0026 |
| 120 | 340 | 120 | 220 | 0 | 0.0154 | 0.0159 |
| 1200 | 3400 | 1200 | 2200 | 0 | 0.0396 | 0.0128 |
| 12000 | 34000 | 12000 | 22000 | 0 | 0.625 | 0.025 |

El número de elementos temporales (2m) es el total de espacios de los dos arreglos creados, no una medición de bytes ni de memoria real del proceso. Los tiempos son medianas de lotes con calentamiento; pueden variar entre equipos. El código fuente está en [miniretos-dia1.js](../src/miniretos-dia1.js) y [medir-miniretos.js](../src/medir-miniretos.js).

### Complejidad adicional del Día 1

| Algoritmo | Tiempo | Memoria auxiliar |
|---|---|---|
| separarDatos | O(n) | O(n) |
| trazarIngresos | O(n) | O(n) por la traza de salida |
| ciudadesConArreglos | O(n · (1 + c)) / peor O(n²) | O(n + c), por arreglos de datos y grupos |
| rankingConMetodos | O(n · (1 + p) + p log p), esperado con sort eficiente / agrupación peor O(n²) | O(n + p) |
| ingresosConCadena | O(n) | O(m) |
| ingresosConCiclo | O(n) | O(1) |

c = ciudades con compras; p = productos distintos; m = compras efectivas. La estimación del sort incorporado depende del motor; JavaScript no garantiza un costo formal. El ranking de referencia usa selección y la versión optimizada usa merge sort con garantía O(p log p).

## Día 3 — Estrategias: tablas de búsqueda, conteo y técnicas de recorrido

| MiniReto | Evidencia |
|---|---|
| 1. Clientes recurrentes en tiempo lineal | `recurrentesBruto`, `recurrentesOptimizado`, `hayClienteRepetido` (Map y Set). |
| 2. Combos de regalo y frecuencias | `frecuenciasBruto`, `frecuenciasOptimizado`, `combosBruto`, `combosComplementos`, `buscarComboDosPunteros`. |
| 3. La mejor racha y el presupuesto exacto | `rachaBruta`, `rachaVentana`, `presupuestoBruto`, `presupuestoDosPunteros`. |
| 4. Analítica Café Origen v1.0: lanzamiento | [optimizada.js](../src/optimizada.js), [comparación v1.0](comparacion-v1.0.md), [miniretos-dia3.js](../src/miniretos-dia3.js), [CSV de estrategias](estrategias-v1.0.csv), pruebas. |

### 1. Clientes recurrentes: marcas y conteos

Un cliente recurrente tiene dos o más registros de compra efectiva (cantidad positiva). La versión de referencia busca cada código en un arreglo de grupos. La alternativa utiliza Map para sumar una compra por registro; Set permite también detectar si existe algún cliente repetido sin almacenar su frecuencia. Con los datos originales: C01 (3 compras), C02 (2), C03 (2). C06, que solo tiene cantidad cero, no cuenta como comprador.

### 2. Combos de regalo y frecuencias

Se suman unidades por producto con una tabla Map. Los cinco productos suman 21 unidades. Para los combos, se prueba un catálogo de precios unitarios derivado de la muestra, con un precio por producto. Se cuentan pares de posiciones distintas i < j cuyo precio exacto coincide con el presupuesto. La fuerza bruta prueba todos los pares. Con complementos se consulta la frecuencia previa de objetivo − precio y luego se registra el precio actual, evitando reutilizar el mismo elemento. En el ejemplo de $68.000 hay un combo: Origen Huila ($42.000) y Origen Nariño ($26.000). Si tres artículos cuestan $5, hay tres pares distintos para el presupuesto de $10.

También se ordena una copia del catálogo y se busca un par mediante dos punteros, de izquierda y derecha. Cuando la suma es menor que el objetivo, avanza el izquierdo; cuando es mayor, retrocede el derecho. Esta función encuentra cualquier par (o null), no enumera ni cuenta todos. La entrada original no se modifica.

### 3. Racha y presupuesto exacto

Se agrupan los ingresos diarios de las fechas presentes y se ordenan cronológicamente. En la muestra las fechas son consecutivas. La mejor racha es la ventana de k días del arreglo resultante con la suma máxima; en empate se conserva la primera. En la fuerza bruta se recalcula cada suma desde cero. Con ventana deslizante, se resta el valor que sale y se agrega el que entra. Para k = 3, la mejor racha es del 3 al 5 de septiembre: $565.000.

Para el presupuesto exacto, se busca un segmento consecutivo **no vacío** cuya suma sea el objetivo. Si existen varias soluciones, se devuelve la de menor índice inicial y luego menor índice final. Se elige un objetivo de prueba de $247.000: los días 1 y 2 de septiembre suman exactamente ese valor. Los dos punteros avanzan sin retroceder: el derecho incorpora valores hasta alcanzar o superar el objetivo, y al avanzar el izquierdo se resta ese valor.

Las funciones numéricas suponen enteros no negativos (y sumas dentro del rango seguro de JavaScript). Los valores negativos se rechazan porque invalidan la propiedad de monotonía necesaria para el presupuesto de dos punteros. Una entrada vacía sin solución devuelve null o 0 según el tipo de resultado. Los importes, el tamaño de ventana y el presupuesto del ejemplo son decisiones de demostración, no datos adicionales ni parámetros oficiales de Riwi.

### Complejidad de cada estrategia

| Algoritmo | Referencia: tiempo | Optimizado: tiempo (esperado) | Memoria auxiliar referencia → optimizado |
|---|---|---|---|
| Clientes recurrentes | O(n · (1 + u)), peor O(n²) | O(n) con Map | O(u) → O(u) |
| Tabla de marcas: hay cliente repetido | O(n²) por comparar pares (conceptual) | O(n) esperado con Set | O(1) → O(u) |
| Frecuencias de productos | O(n · (1 + p)), peor O(n²) | O(n) con Map | O(p) → O(p) |
| Contar combos | O(n²) | O(n) con complementos | O(1) → O(q) |
| Encontrar un combo | O(n²) búsqueda por pares | O(n log n) esperado al ordenar + O(n) recorrido; O(n) si ya viene ordenado | O(1) → O(n) por la copia ordenada |
| Mejor racha de tamaño k | O(n + (n − k + 1) · k), n ≥ k; peor O(n²) | O(n) | O(1) → O(1) |
| Presupuesto exacto | O(n²) | O(n) con dos punteros | O(1) → O(1) |
| Ingresos por día (preparación) | — | O(n + d log d) esperado | — → O(d) |

u: clientes distintos; p: productos distintos; q: precios distintos; d: fechas únicas. Se asume longitud acotada de claves y operaciones Map/Set de costo amortizado promedio O(1). El costo de validar importes es O(n) y está incluido. Las estructuras de resultado de clientes y frecuencias se incluyen en su memoria, y el ordenamiento integrado depende del motor de JS.

### Comparación de rendimiento

Se realizaron pruebas en n = 50, 100, 250, 500 y 1.000 con claves variables para agrupación y valores sintéticos derivados de precios e importes originales. Para la racha se usa k = floor(n/3), de modo que también crece con n. Para presupuesto se prueba un objetivo superior a la suma de la entrada (sin solución), forzando un recorrido completo. Antes de medir el tiempo se comprueba la equivalencia con `assert.deepEqual`.

Los eventos instrumentados miden la actividad principal de cada algoritmo (visitas y consultas/comparaciones de claves en agrupaciones; comparaciones de pares frente a consultas lógicas de complemento/precio en combos; adiciones y restas en ventanas). No se equiparan con instrucciones de CPU ni incluyen todo el trabajo interno de Map o la validación. Los milisegundos sí incluyen el algoritmo completo, y pueden variar por equipo y carga. Se aplica la metodología del informe v0.2.

**Resultados medidos para n = 1.000:**

| Algoritmo | Operaciones referencia | Operaciones optimizadas | Reducción (%) | ms referencia | ms optimizado |
|---|---:|---:|---:|---:|---:|
| clientes recurrentes | 420986 | 1917 | 99.54 | 1.9297 | 0.0984 |
| frecuencia de productos | 420986 | 1917 | 99.54 | 2.0791 | 0.0978 |
| combos por complemento | 499500 | 2000 | 99.6 | 1.1595 | 0.0174 |
| mejor racha | 222444 | 1667 | 99.25 | 0.4484 | 0.0025 |
| presupuesto exacto | 500500 | 2000 | 99.6 | 1.0695 | 0.0042 |

Los 25 resultados para todos los tamaños están en [estrategias-v1.0.csv](estrategias-v1.0.csv). Las mejoras de cantidad de operaciones no garantizan que la versión optimizada sea más rápida en cada entrada pequeña: existen costos constantes de las estructuras de datos.

### Ejecución

```bash
npm run miniretos:dia1
npm run miniretos:medir
npm run miniretos:dia3
npm run lanzamiento
npm test
```

No se requieren dependencias externas. Las nueve pruebas nuevas complementan las nueve originales: 18 casos automatizados, incluyendo equivalencia exhaustiva sobre arreglos pequeños con ceros y repetidos.
