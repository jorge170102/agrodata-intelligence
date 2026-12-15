# AgroData Intelligence · v2.0

Prueba de concepto independiente de monitoreo vitivinícola, ganadero e industrial, desarrollada para ilustrar el aprovechamiento de datos productivos. Todos los datos son sintéticos; no representa información ni infraestructura real de una empresa.

**Demo:** https://jorge170102.github.io/agrodata-intelligence/

## Funcionalidades

- Centro de operaciones con matriz de nueve fuentes, tendencias de las últimas 18 lecturas, indicadores consolidados y panel de excepciones.
- Mapa temporal de desviaciones de los últimos 14 días y navegación directa a la fuente seleccionada.
- Diseño corporativo con navegación horizontal, paleta neutra, prioridad de alertas y adaptación móvil.
- Dashboards de vitivinicultura, ganadería y equipos PLC: selección de fuente, período histórico (1, 7 o 14 días), variable del gráfico y exportación CSV de la selección.
- Historial de lecturas que activan reglas ilustrativas, con fecha, origen y condición.
- Auditoría de calidad: validación de esquema, tipos y rangos básicos, deduplicación por fuente e instante, ordenamiento temporal y detección de intervalos mayores a cuatro horas.
- Consumo de `data.json` mediante Fetch API, con respaldo sintético local si falla la carga.
- Arquitectura conceptual de integración: API → ETL Python → MySQL → Power BI o web → analítica predictiva.
- Diseño adaptable a escritorio y móvil, sin dependencias externas.

## Estructura

```text
index.html   # Estructura y navegación
styles.css   # Sistema visual y diseño adaptable
app.js       # Validación, métricas, gráficos SVG e interacción
data.json    # 756 lecturas sintéticas (252 por área)
README.md    # Documentación
```

## Ejecución local

Desde la carpeta del repositorio:

```bash
python -m http.server 8000
```

Abrir http://localhost:8000. También es posible abrir `index.html` directamente, utilizando el respaldo local cuando el navegador bloquea Fetch desde archivos.

## Publicación

GitHub Pages: rama `main`, carpeta `/ (root)`. Cada cambio publicado en esa rama activa el despliegue configurado.

## Alcance y próximos pasos

Los umbrales y la frecuencia de cuatro horas pertenecen exclusivamente a la demo. Las alertas son reglas, no modelos de aprendizaje automático. No hay conexión a PLC, servicios Microsoft, backend Python ni base de datos MySQL real. Para una solución productiva se requiere levantamiento de fuentes, permisos, ingesta incremental, almacenamiento, monitoreo y validación de indicadores con los responsables del negocio. Cualquier acción sobre maquinaria requiere especialistas, protecciones independientes y validación industrial.

## Referencias de diseño

- Microsoft Learn, [Tips for designing a great Power BI dashboard](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips).
- Tableau, [Visual Best Practices](https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm).
- Siemens, [Performance Insight](https://www.siemens.com/en-us/products/simatic-apps/performance-insight/).
- ISA, [ISA-TR101.02-2019 HMI Usability and Performance](https://www.isa.org/standard/isa-tr101-02).

Referencias de jerarquía visual, estados y navegación. La demo no afirma conformidad con ISA-101.
