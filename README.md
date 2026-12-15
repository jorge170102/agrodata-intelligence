# AgroData Intelligence

Prototipo independiente de monitoreo vitivinícola, ganadero e industrial, con datos completamente sintéticos. No representa información, infraestructura ni parámetros reales de ninguna empresa.

## Demostración

- Tres dashboards con métricas, filtros de fuente y periodo, tendencias y exportación CSV.
- Estado de fuentes calculado a partir de reglas ilustrativas.
- Consumo de `data.json` mediante Fetch API; respaldo generado localmente si se abre el HTML sin servidor.
- Arquitectura conceptual: API → ETL Python → MySQL → BI → analítica predictiva.
- Interfaz adaptable a escritorio y móvil. No requiere librerías externas, claves ni servidor de aplicación.

## Ejecutar

Abrir `index.html` en el navegador para usar los datos de respaldo, o servir la carpeta con `python -m http.server 8000` y visitar `http://localhost:8000` para probar la lectura JSON por HTTP.

## Publicar en GitHub Pages

Crear un repositorio público `agrodata-intelligence`, subir `index.html`, `data.json` y `README.md` en la raíz de la rama `main`. En Settings → Pages, seleccionar Deploy from a branch → main → /(root) → Save. Abrir el enlace publicado por GitHub.

## Alcance y límites

No hay base de datos MySQL real, servicios Microsoft conectados, entrenamiento de modelos de IA ni control PLC. Las alertas son reglas de ejemplo y no deben usarse como límites productivos. Cualquier automatización física futura debe ser diseñada y validada por especialistas industriales con protecciones independientes.
