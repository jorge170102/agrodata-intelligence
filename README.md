# AgroData Intelligence · v4.0

Prueba de concepto independiente de monitoreo vitivinícola, ganadero e industrial, desarrollada para ilustrar el aprovechamiento de datos productivos. Todos los datos son sintéticos; no representa información ni infraestructura real de una empresa.

**Demo:** https://jorge170102.github.io/agrodata-intelligence/

## Funcionalidades

- Centro de operaciones con matriz de nueve fuentes, tendencias de las últimas 18 lecturas, indicadores consolidados y panel de excepciones.
- Mapa temporal de desviaciones de los últimos 14 días y navegación directa a la fuente seleccionada.
- Centro de operaciones oscuro con tarjetas de indicadores por dominio, composición y minitendencias derivadas de los datos, selector de área y período, gráfico de estado y navegación lateral adaptable.
- Acceso por clic a áreas y fuentes, con alertas y mapa de desviaciones; diseño responsive para presentación y uso móvil.
- Dashboards de vitivinicultura, ganadería y equipos PLC: selección de fuente, período histórico (1, 7 o 14 días), variable del gráfico y exportación CSV de la selección.
- Historial de lecturas que activan reglas ilustrativas, con fecha, origen y condición.
- Auditoría de calidad: validación de esquema, tipos y rangos básicos, deduplicación por fuente e instante, ordenamiento temporal y detección de intervalos mayores a cuatro horas.
- Consumo de `data.json` mediante Fetch API, con respaldo sintético local si falla la carga.
- Arquitectura conceptual de integración: API → ETL Python → MySQL → Power BI o web → analítica predictiva.
- Laboratorio predictivo: regresión lineal por fuente y variable, horizonte de 8/12/24 h, evaluación temporal expansiva por bloques de hasta 24 h, MAE y comparación contra persistencia; CSV de validación.
- Balance energético: estimación kWh por integración de potencia constante entre lecturas, cobertura, horas-equipo, comparación de ventanas y CSV. Excluye intervalos superiores a cuatro horas y no extrapola el último registro.
- Ingesta API: reproducción local de 84 lotes históricos, respuesta JSON y escenario de inyección de duplicados e inválidos, sin alterar los datos originales.
- Simulación de revisión humana de una sugerencia energética, sin conexión, comandos, cambios de consignas ni acciones sobre maquinaria.
- Diseño adaptable a escritorio y móvil, sin dependencias externas.

## Estructura

```text
index.html   # Estructura y navegación
styles.css   # Sistema visual y diseño adaptable
app.js       # Validación, métricas, gráficos SVG e interacción
analytics.js # Regresión, evaluación temporal, energía e ingesta
tests/analytics.test.js # Pruebas unitarias con Node.js
data.json    # 756 lecturas sintéticas (252 por área)
README.md    # Documentación
```

## Ejecución local

Desde la carpeta del repositorio:

```bash
python -m http.server 8000
```

Abrir http://localhost:8000. También es posible abrir `index.html` directamente, utilizando el respaldo local cuando el navegador bloquea Fetch desde archivos.

## Pruebas

Opcionalmente, con Node.js instalado:

```bash
node --test tests/analytics.test.js
```

El modelo utiliza horas transcurridas como variable explicativa. La evaluación comienza con el primer 60 % de las muestras y predice bloques cronológicos de hasta 24 h; después amplía el entrenamiento y repite. El MAE se calcula únicamente sobre predicciones fuera de muestra y se compara con una referencia que mantiene la última observación de entrenamiento. El modelo final usa todos los registros para proyectar el horizonte seleccionado. Los datos sintéticos incluyen tendencias diseñadas, por lo que los resultados no prueban generalización a una viña real.

## Publicación

GitHub Pages: rama `main`, carpeta `/ (root)`. Cada cambio publicado en esa rama activa el despliegue configurado.

## Alcance y próximos pasos

Los umbrales y la frecuencia de cuatro horas pertenecen exclusivamente a la demo. Las alertas son reglas, no modelos de aprendizaje automático. El laboratorio predictivo sí ajusta una regresión lineal sobre datos sintéticos; no es un modelo validado para producción, no ofrece intervalos de confianza calibrados y no determina el fin de fermentación. La ingesta simula lotes en el navegador; no hay endpoint dinámico ni escritura persistente. No hay conexión a PLC, servicios Microsoft, backend Python ni base de datos MySQL real. Para una solución productiva se requiere levantamiento de fuentes, permisos, ingesta incremental, almacenamiento, monitoreo y validación de indicadores con los responsables del negocio. Cualquier acción sobre maquinaria requiere especialistas, protecciones independientes y validación industrial.

## Referencias de diseño

- Microsoft Learn, [Tips for designing a great Power BI dashboard](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips).
- Tableau, [Visual Best Practices](https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm).
- Siemens, [Performance Insight](https://www.siemens.com/en-us/products/simatic-apps/performance-insight/).
- ISA, [ISA-TR101.02-2019 HMI Usability and Performance](https://www.isa.org/standard/isa-tr101-02).

Referencias de jerarquía visual, estados y navegación. La demo no afirma conformidad con ISA-101.

