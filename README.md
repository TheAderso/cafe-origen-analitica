# Analítica Café Origen

**Algoritmia 2 · Semana 1 | JavaScript (Node.js)**

Proyecto de análisis de ventas de Café Origen que conserva la muestra original de 12 registros. Incluye tres entregables: una solución de referencia, su análisis de complejidad y una versión optimizada con comparación reproducible.

## Entregables

- [x] **Día 1 · v0.1:** [reporte por consola](src/analitica.js), indicadores, totales por ciudad, ranking de productos y [bitácora de casos borde](bitacora.md).
- [x] **Día 2 · v0.2:** [tabla de operaciones](docs/operaciones-v0.2.csv), [informe de rendimiento y Big O](docs/informe-v0.2.md) y [script de medición](src/medir.js).
- [x] **Día 3 · v1.0:** [algoritmos optimizados](src/optimizada.js), [comparación antes/después](docs/comparacion-v1.0.md), [tabla comparativa](docs/comparacion-v1.0.csv) y [pruebas automatizadas](pruebas/analitica.test.js).

## Los 12 MiniRetos

La [guía de MiniRetos](docs/miniretos.md) documenta cada reto, la traza del Día 1, el análisis de cadenas de métodos del Día 2 y las técnicas de entrevista del Día 3.

| Día | MiniRetos complementarios | Ejecutar |
|---|---|---|
| 1 | Recorridos, filtros, acumulaciones, arreglos paralelos y agrupaciones con métodos | `npm run miniretos:dia1` |
| 2 | Cadenas filter/map/reduce, medición temporal y espacial | `npm run miniretos:medir` |
| 3 | Clientes recurrentes, Map/Set, frecuencias, complementos, dos punteros y ventana deslizante | `npm run miniretos:dia3` |
| 3 | Lanzamiento completo: reporte optimizado y técnicas adicionales | `npm run lanzamiento` |

Tablas adicionales: [cadenas de métodos v0.2](docs/cadenas-metodos-v0.2.csv) y [estrategias v1.0](docs/estrategias-v1.0.csv).

## Cómo ejecutar

Requiere Node.js 18 o superior. No utiliza paquetes externos ni requiere `npm install`.

| Comando | Función |
|---|---|
| `node src/explorar.js` | Inspecciona los 12 registros originales. |
| `node src/analitica.js` | Ejecuta el reporte v0.1 mediante arreglos y ciclos. |
| `node src/medir.js` | Mide las operaciones y tiempos de v0.1 (Día 2). |
| `node src/optimizada.js` | Ejecuta el reporte optimizado v1.0. |
| `node src/comparar.js` | Compara ambas versiones y verifica que sus resultados coincidan. |
| `npm test` | Ejecuta las pruebas funcionales y de equivalencia. |

También se pueden ejecutar los scripts con `npm run explorar`, `npm run v01`, `npm run v02`, `npm start` y `npm run comparar`.

## Resultados con la muestra original

| Indicador | Resultado |
|---|---:|
| Registros totales | 12 |
| Ventas efectivas | 11 |
| Unidades vendidas | 21 |
| Ingresos totales | $985.000 COP |
| Clientes únicos (todos) | 8 |
| Clientes con compra | 7 |
| Ticket promedio (redondeado) | $89.545 COP |

| Ciudad | Ventas | Unidades | Ingresos (COP) |
|---|---:|---:|---:|
| Medellín | 4 | 7 | $356.000 |
| Bogotá | 4 | 7 | $276.000 |
| Cali | 2 | 3 | $185.000 |
| Pereira | 1 | 4 | $168.000 |

El ranking por unidades está liderado por Origen Huila 500 g (7), Origen Nariño 250 g (6) y Origen Sierra 500 g (5). La ciudad `medellín` se normaliza sin cambiar el archivo original; la fila de cantidad cero no se contabiliza como compra efectiva.

## Estructura

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js          # Muestra original intacta
│   ├── explorar.js       # Exploración de los datos
│   ├── utilidades.js     # Reglas comunes
│   ├── reporte.js        # Presentación en consola
│   ├── analitica.js      # Día 1: v0.1
│   ├── medir.js          # Día 2: v0.2
│   ├── optimizada.js     # Día 3: v1.0
│   ├── comparar.js       # Validación y rendimiento comparativo
│   ├── miniretos-dia1.js # Arreglos paralelos, métodos y trazas
│   ├── miniretos-dia3.js # Marcas, conteo, complementos y ventanas
│   └── medir-miniretos.js # Comparación de técnicas
├── docs/
│   ├── informe-v0.2.md
│   ├── operaciones-v0.2.csv
│   ├── comparacion-v1.0.md
│   ├── comparacion-v1.0.csv
│   ├── miniretos.md       # Desarrollo de los 12 retos
│   ├── cadenas-metodos-v0.2.csv
│   └── estrategias-v1.0.csv
├── pruebas/
│   ├── analitica.test.js
│   └── miniretos.test.js
├── bitacora.md
├── package.json
├── .gitignore
└── README.md
```

## Pruebas

`npm test` ejecuta 18 pruebas automatizadas de los informes y los MiniRetos, verificando resultados, equivalencia de algoritmos, entradas vacías, ceros, repetidos y empates.

## Resumen de rendimiento

La línea base hace tres pasadas con búsquedas secuenciales y selección; v1.0 reúne los cálculos en una pasada mediante Set y Map y usa merge sort para el ranking. En el escenario sintético de 1.000 filas con claves variables, las operaciones instrumentadas bajan de 2.182.444 a 11.693 (99,46 %). Esta medición depende del escenario; los tiempos dependen del equipo. Ambas versiones entregan los mismos resultados.

Repositorio: https://github.com/TheAderso/cafe-origen-analitica
