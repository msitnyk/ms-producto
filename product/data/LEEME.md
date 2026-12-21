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
- Link general fijado en el grupo: https://bit.ly/3W9n8ST → https://claude.ai/artifact/4SN2jeSiZWwpxBkj4F9gUi (verificado 2026-12-18). El primero que se creó, https://bit.ly/4ANyhI2, apunta a una dirección con un punto al final que da "Página no encontrada": no usarlo. Se pasó en el grupo el 2026-12-18 a las 20:13 aprox. y se fijó (y se puso en la descripción) el 2026-12-18 a las 20:15 aprox.: desde el fijado corre el día 1. Los 5 mensajes de n1-feedback.csv son de antes del fijado. Día 4: 2026-12-21. Semanas 2–4: 25/12–31/12, 1/1–7/1, 8/1–14/1. Día 28 (cierre): 2027-01-14.
- `n1-feedback.csv`: todo comentario sobre la web durante el Nivel 1, con el texto copiado tal cual del chat (no resumido).
- Canal del feedback (dicho por el PM, 2026-12-21): en el grupo llegan elogios cortos ("qué bueno"); por privado llega el feedback más concreto. Los mensajes de los vecinos 6 a 10 vienen de los dos canales, sin asignar uno por uno. Sesgo: lo que se dice en el grupo es lo que se dice en público.
