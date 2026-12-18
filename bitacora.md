# Bitácora de análisis — Café Origen

## Diccionario de datos

Cada elemento del arreglo `ventas` representa un registro de una venta y tiene siete propiedades:

| Propiedad | Tipo JavaScript | Significado |
|---|---|---|
| `id` | `number` (entero) | Identificador del registro de venta. |
| `fecha` | `string` | Fecha de la venta con formato `AAAA-MM-DD`. |
| `cliente` | `string` | Código que identifica al cliente (ejemplo: `C01`). |
| `producto` | `string` | Nombre del artículo vendido. |
| `ciudad` | `string` | Ciudad asociada a la venta. |
| `cantidad` | `number` (entero) | Unidades registradas del producto. |
| `precio` | `number` | Precio unitario del producto en pesos colombianos. |

## Casos borde detectados

1. **Ciudad escrita con variación de mayúsculas (id 5):** aparece `medellín`, mientras que otros registros muestran `Medellín`. **Decisión:** conservar la escritura original en `datos.js`; normalizar los nombres solo en el cálculo de los reportes para que no aparezcan como ciudades distintas.
2. **Cantidad cero (id 8):** el registro `C06` tiene `cantidad: 0`. **Decisión:** conservarlo para auditoría y exploración, pero no contarlo como venta efectiva ni sumar ingresos por ese registro.
3. **Clientes repetidos (C01, C02 y C03):** existen varias compras de un mismo cliente. **Decisión:** mantener todos los registros porque son transacciones independientes. Para calcular clientes únicos, agrupar por código y no contar cada fila como una persona diferente.
4. **Producto repetido:** hay varios registros de `Origen Huila 500 g`, `Origen Nariño 250 g` y otros artículos. **Decisión:** sumar las unidades por nombre de producto en los rankings y no eliminar registros repetidos.
5. **Posible conjunto vacío o archivo incompleto:** aunque la muestra trae 12 registros, el arreglo podría llegar vacío en otra ejecución. **Decisión:** verificar su longitud antes de acceder al primer o último registro en futuras versiones.

## Comprobaciones de exploración

- Número de registros originales: **12**.
- Primer registro: id **1**, cliente **C01**.
- Último registro: id **12**, cliente **C08**.
- Producto en posición **4** (índice 4, quinta fila): **Origen Sierra 500 g**.
- La muestra incluye **8 códigos de cliente únicos**, aunque solo 7 tienen alguna compra con cantidad positiva.

**Criterio general:** la fuente de datos se mantiene intacta. Las reglas de limpieza se aplicarán al elaborar los reportes, sin sobrescribir los datos originales.

## Verificación en v0.1

| Caso probado | Resultado esperado y observado |
|---|---|
| Muestra completa | 12 filas, 11 ventas efectivas, 21 unidades, $985.000 COP. |
| Medellín / medellín | Un solo grupo: 4 ventas, 7 unidades, $356.000. |
| Cantidad cero (id 8) | No cambia los ingresos, unidades, ranking ni ticket promedio. C06 cuenta entre los 8 clientes distintos, no entre los 7 compradores. |
| Clientes repetidos | Se cuentan una sola vez para el indicador de clientes únicos. |
| Productos repetidos | Origen Huila lidera el ranking con 7 unidades. |
| Arreglo vacío | 0 ingresos, unidades, ventas y ticket; ranking y ciudades vacíos, mayor/menor venta sin resultado. |
| Empate de unidades entre productos | Se desempata por nombre en orden ascendente para un reporte determinista. |
| Cantidad negativa, decimal, precio negativo o campos esenciales vacíos | Se rechaza el reporte con TypeError; no se corrige ni elimina la fuente silenciosamente. |

El ticket promedio se calcula por **registro de venta efectiva**, no por cliente ni por día. Una venta de cantidad positiva y precio cero es válida. La mayor y menor venta se calculan por importe (cantidad × precio), conservando la primera en caso de empate. En el ranking no aparecen productos con ventas exclusivamente de cantidad cero. Los nombres de productos y los códigos de clientes se agrupan por coincidencia exacta; solo se normaliza la ciudad. Se asume que cada fila válida representa una transacción independiente.


## Casos borde de los MiniRetos adicionales

| Caso | Decisión |
|---|---|
| Arreglos paralelos vacíos | Devuelven grupos vacíos; el total permanece en cero. |
| Cliente repetido con una fila de cantidad cero | Solo son recurrentes si existen al menos dos compras efectivas. |
| Precios iguales en combos | Se cuentan pares de posiciones distintas; no se reutiliza la misma posición. |
| Combo sin solución o un solo artículo | Conteo 0; la búsqueda devuelve null. |
| Racha con k superior a la longitud | Devuelve null; k no positivo o no entero se rechaza. |
| Empate entre rachas | Se conserva la primera ventana. |
| Presupuesto exacto con ceros o sin solución | Segmento no vacío de menor inicio y fin; null si no existe. |
| Importes negativos o no enteros en técnicas de ventana | Se rechazan para conservar las precondiciones de los algoritmos. |

Consulta las trazas, precondiciones y comparación en [docs/miniretos.md](docs/miniretos.md).
