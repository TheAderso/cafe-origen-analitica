# Analítica Café Origen

Proyecto del módulo **Algoritmia 2 — Semana 1**, desarrollado con Node.js y JavaScript. La primera versión (v0.1, MiniReto 1) almacena una muestra de 12 registros de ventas sin alterar sus valores, explora los datos y documenta sus casos borde.

## Estructura

```text
cafe_origen/
├── src/
│   ├── datos.js      # Arreglo de 12 ventas originales
│   ├── explorar.js   # Exploración de registros con console.table
│   └── analitica.js  # Base para los siguientes MiniRetos
├── bitacora.md       # Diccionario de datos y decisiones ante casos borde
└── README.md
```

## Requisitos

- Node.js LTS.
- Git y una terminal para versionar el trabajo.

## Cómo ejecutar

Desde la raíz del proyecto:

```bash
node src/explorar.js
```

El programa imprime la cantidad de registros, el primero y el último, el producto del índice 4 y la tabla completa de ventas. No necesita instalar dependencias.

## Decisiones sobre los datos

Se preservan intencionalmente la ciudad `medellín` en minúscula, la cantidad cero y los códigos de clientes que se repiten. Estos casos se explican en [bitacora.md](bitacora.md).

## Repositorio

https://github.com/TheAderso/cafe_origen

## Estado

- [x] Día 1 — MiniReto 1: repositorio y datos.
- [ ] Día 1 — MiniReto 2: cálculos con ciclos.
- [ ] Día 1 — MiniReto 3: agrupaciones y ranking.
- [ ] Día 1 — MiniReto 4: reporte v0.1.
- [ ] Día 2 — Informe de complejidad v0.2.
- [ ] Día 3 — Optimización v1.0.
