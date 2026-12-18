# Datos de uso

Acá van los datos crudos de las pruebas y de los niveles del plan de exposición: exportaciones del acortador, respuestas de satisfacción, exportaciones del chat.

- **No se editan después de guardarlos.** Si algo estaba mal, se agrega un archivo nuevo y se anota por qué.
- **Nombre:** fecha + nivel + qué es, por ejemplo `2026-01-12-n1-acortador.csv`.
- **Se versionan en el repo** (personal). Tienen nombres de vecinos: si el repo se hace público, sacarlos antes.
- Los lee `/analyze-metrics`; el análisis queda en `product/insights/{fecha}-metrics-{feature}.md`.

## Nivel 1 de directorio-desde-el-chat
- `n1-satisfaccion.csv`: una fila por casa que consiguió un contacto por la web. La pregunta, por WhatsApp privado 2 o 3 días después: "Del 1 al 5, ¿qué tan bien te sirvió la web para encontrar a quién llamar? (1 = nada, 5 = muy bien). Si querés, contame por qué." Copiar el comentario tal cual.
- Al día 28: exportar del acortador los clics totales y únicos por día, del link fijado y de cada link de ficha.
- Los pedidos del grupo siguen en `product/tests/materials/t3-web-fijada/hoja-de-pedidos.csv`.
