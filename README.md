# AgroData Intelligence · v1.1

Prueba de concepto independiente de monitoreo vitivinícola, ganadero e industrial, desarrollada para ilustrar el aprovechamiento de datos productivos. Todos los datos son sintéticos; no representa información ni infraestructura real de una empresa.

**Demo:** https://jorge170102.github.io/agrodata-intelligence/

## Funcionalidades

- Resumen ejecutivo con indicadores consolidados, nueve fuentes, 756 lecturas y alertas de última lectura.
- Dashboards de vitivinicultura, ganadería y equipos PLC: selección de fuente, período histórico (1, 7 o 14 días), variable del gráfico y exportación CSV de la selección.
- Historial de lecturas que activan reglas ilustrativas, con fecha, origen y condición.
- Auditoría de calidad: validación de esquema, tipos y rangos básicos, deduplicación por fuente e instante, ordenamiento temporal y detección de intervalos mayores a cuatro horas.
- Consumo de `data.json` mediante Fetch API, con respaldo sintético local si falla la carga.
- Arquitectura conceptual de integración: API → ETL Python → MySQL → Power BI o web → analítica predictiva.
- Diseño adaptable a escritorio y móvil, sin dependencias externas.

## Estructura

```text
index.html   # Interfaz, CSS, gráficos SVG y lógica JavaScript
 data.json   # 756 lecturas sintéticas (252 por área)
 README.md   # Documentación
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
