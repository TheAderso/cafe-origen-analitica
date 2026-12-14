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
