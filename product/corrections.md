# Correcciones

## 2026-10-27 — personas (`/generate-personas`)

- **Qué propuso la IA:** Damián Quiroga (`negative`), dueño de una empresa de reformas de La Plata que vende por redes y quiere aparecer en Ofidi para conseguir clientes, como límite de alcance.
- **Qué decidió el humano:** sacarlo y reemplazarlo por Teófilo "Modesto" (`secondary`), el jardinero de referencia del barrio.
- **Por qué:** el PM prefiere que el set represente a los profesionales que el barrio ya recomienda; el profesional de afuera que se autopromociona no aporta a la discusión del piloto. Queda el set sin persona `negative`.

## 2026-11-13

- **Artifact:** `product/solutions/2026-11-13-1845-encontrar-sin-preguntar.md` (`/explore-solutions`)
- **AI proposed:** probar en paralelo A4 (número de WhatsApp a pedido, atendido a mano) como principal y A3 (paquete de contactos para la agenda) como contraste. Descartaba A2 (planilla compartida) porque cualquiera con el link vería los teléfonos (Ley 25.326) y porque nadie sostuvo nunca una lista (0 de 10).
- **Human decided:** A2 como primera opción, con A3 como contraste; A4 queda `parked`.
- **Why:** A4 depende de una sola persona para responder. Una Google Sheet compartida prueba lo que importa, la unificación de la información, sin depender de nadie. Las dos objeciones de la IA se resuelven con el diseño: acceso restringido a las cuentas de los vecinos (no por link abierto), sólo profesionales con consentimiento, y editores con nombre.

## 2026-11-16

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T1 (`/design-solution-tests`)
- **AI proposed:** 14 días por editor para cargar la planilla, con un recordatorio el día 7.
- **Human decided:** 2 días por editor (48 h desde el acceso), con un recordatorio a las 24 h. Umbral y regla de decisión sin cambios. Decidido antes de correr la prueba.
- **Why:** que la prueba no se haga larga. Límite aceptado: si falla, puede ser por falta de tiempo y no de ganas.

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T1 (en curso)
- **AI proposed:** 4 o 5 editores (diseño); con T1 en curso, sumar a Roberto con sus propias 48 h para no dejar afuera al que más contactos pasa en el grupo.
- **Human decided:** sumar a Roberto como 6.º editor. Umbral sin cambios (3 editores con 2 profesionales o más). Decidido antes de tener resultados.
- **Why:** si la prueba fallaba sin él, quedaba la duda de si se eligió mal a los editores.

## 2026-11-17

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T1 (`/analyze-solution-tests`)
- **AI proposed:** esperar a que se cumplan las 48 h de cada editor para que T1 dé `passed` o `failed`.
- **Human decided:** cerrar T1 el 2026-11-17, antes de tiempo, como `inconclusive`, y rediseñarla con la planilla precargada.
- **Why:** sin novedades de los editores; tras el recordatorio, uno se olvidó y otro no tiene tiempo. 3 de 6 pidieron que la planilla venga cargada.

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T4 (antes de correr)
- **AI proposed:** columna de consentimiento en la planilla de los editores; cada editor pide el consentimiento a los profesionales que firma, y pasar una fila a `sí` cuenta como acción.
- **Human decided:** sacar la columna de consentimiento de la planilla de los editores. El consentimiento lo gestiona Martín internamente (`materiales/candidatos-profesionales-interno.csv`, columna `PublicationConsent`). Pasar a `sí` deja de ser una acción; el umbral no cambia.
- **Why:** el consentimiento es un dato interno, no algo que tengan que manejar los editores.

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T3 (antes de correr)
- **AI proposed:** correr T3 después de la prueba de los editores, con el contenido con consentimiento que saliera de ahí; advirtió que con un paquete de 3 contactos un mal resultado puede deberse a lo pobre del paquete y no a que no quieran importar.
- **Human decided:** arrancar T3 ya, en paralelo con T4, con los 3 profesionales con consentimiento (Teófilo, Leo Gisbert, Fernando). Umbral y regla de decisión sin cambios.
- **Why:** no esperar a T4 para avanzar con la prueba de A3.

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T3 (`/analyze-solution-tests`)
- **AI proposed:** consultar el día 7 (2026-11-24); como alternativa, adelantar la consulta al 2026-11-20; fijar antes del resultado una doble lectura (12 casas y 9 no editoras) por el desvío de 3 casas editoras de T4.
- **Human decided:** consultar el mismo día del envío (2026-11-17) y cerrar T3 como `inconclusive` sin repreguntar a las 4 casas cuya respuesta no se pudo medir. La doble lectura quedó sin efecto.
- **Why:** no cansar a los vecinos con más mensajes y terminar las pruebas hoy. Límite: la señal no se capturó (el marcador "Sauces" choca con cómo los vecinos se agendan entre sí) y la consulta fue el día 0.

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T4 (`/analyze-solution-tests`)
- **AI proposed:** cerrar T4 recién al cumplirse las 48 h del último editor (2026-11-19), leyendo el historial de versiones sin mandar mensajes.
- **Human decided:** cerrar T4 el 2026-11-17, el día del aviso, como `inconclusive`, con 0 acciones en el historial.
- **Why:** terminar las pruebas hoy y no cansar a los vecinos.

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T4 (`/analyze-solution-tests`)
- **AI proposed:** con 0 acciones a horas del aviso, `inconclusive` (el diseño pedía 48 h por editor); para un `failed` válido, mirar el historial el 2026-11-19 sin mandar mensajes.
- **Human decided:** marcar T4 como `failed` el 2026-11-17 y descartar A2.
- **Why:** no esperar hasta el jueves. Límite: un `failed` anticipado no está respaldado por el diseño (la señal todavía podía crecer).

- **Artifact:** `product/solutions/2026-11-13-1845-encontrar-sin-preguntar.md`, A4 (`/analyze-solution-tests`)
- **AI proposed:** según la regla de T4, al descartarse A2 vuelve A4 (número de WhatsApp a pedido).
- **Human decided:** no reactivar A4; queda parked.
- **Why:** el PM no quiere quedar como el cargador de los profesionales.

- **Artifact:** `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, T4 (recuento final, 2026-12-04)
- **AI proposed:** revisar el historial de versiones entre el 2026-11-18 15:36 y el vencimiento de las 48 h antes de cerrar el recuento.
- **Human decided:** cerrar con los datos hasta el export del 2026-11-18 15:36 (Valentina 2, Sergio 1, resto 0). Resultado: failed por el umbral escrito antes de correr.
- **Why:** retomar el proyecto sin volver sobre T4. Límite: lo editado después de las 15:36 del 18/11 no se contó; para cambiar el resultado harían falta 2 editores más con 2 acciones.

- **Artifact:** `product/solutions/2026-12-04-1639-encontrar-sin-preguntar.md` (`/explore-solutions`, segunda ronda)
- **AI proposed:** testing-several: B2 (bot en el grupo) como principal, por ser la única sin hábito nuevo, y B1 (directorio armado desde el chat) como contraste.
- **Human decided:** chosen B1, a probar con un prototipo HTML. B2 discarded.
- **Why:** los vecinos se van a asustar de un bot en el grupo y no escala a los vecinos del barrio. Límite: B1 depende de que los vecinos vayan a un lugar aparte del chat (7a), la creencia que la planilla nunca llegó a probar.

- **Artifact:** `product/tests/2026-12-04-1700-encontrar-sin-preguntar.md`, T1 (2026-12-07)
- **AI proposed:** repetir la extracción de reputaciones con inteligencia artificial (la versión con reglas falló en atribución) con los mismos umbrales.
- **Human decided:** no importar reputaciones viejas. La web arranca con los 20 profesionales más compartidos en el chat, y los vecinos puntúan y comentan desde cero.
- **Why:** prefiere empezar de cero con scoring de los vecinos. Límite: B1 pierde lo que la diferenciaba de la planilla precargada (que nadie tuviera que cargar la reputación); la web vuelve a depender de que los vecinos aporten (creencia 3), y en T4 sólo 1 de 6 editores lo hizo. Además, en las entrevistas lo negativo no se escribe (5 de 10 descartan en silencio), así que el "bajar" puede no tener señal.

- **Artifact:** `product/overview.md`, restricción de datos de contacto (2026-12-09)
- **AI proposed:** pedir el consentimiento a los 20 profesionales por WhatsApp antes de fijar la web (además verifica que los números sigan andando), mostrar sólo a los que digan que sí y sumar el código del barrio como capa extra.
- **Human decided:** no pedir consentimientos; publicar los 20 con teléfono detrás de un código de acceso del barrio.
- **Why:** son profesionales y es su trabajo; el código limita el acceso a los vecinos, que ya vieron esos números en el grupo. Límite: la IA no es abogada; según su lectura, la Ley 25.326 pide consentimiento para teléfonos aunque el acceso esté restringido (salvo los que el profesional publicitó él mismo). Implementado con los datos cifrados con el código, no con un candado de pantalla.

- **Artifact:** `product/specs/2026-12-09-1702-directorio-desde-el-chat.md` y T3 (2026-12-09, después de la crítica de personas)
- **AI proposed:** (crítica) pedir permiso a los profesionales antes de fijar el link; Gabriela (administradora del grupo, tertiary) condicionaba su respaldo a eso y Teófilo (profesional) pedía que le pregunten.
- **Human decided:** pedir permiso a los 20 profesionales; mostrar sólo el teléfono de los que digan que sí; el código queda como capa extra. Revierte la decisión de la mañana (código en vez de consentimiento). La creencia 9f queda retirada.
- **Why:** la crítica mostró que sin permiso la administradora del grupo no fijaría el link.

## 2026-12-10

- **Artifact:** `product/tests/2026-12-04-1700-encontrar-sin-preguntar.md`, T3, y nivel 1 de `product/exposure-plans/2026-12-09-1708-directorio-desde-el-chat.md` (antes de correr)
- **AI proposed:** (diseño original) T3 falla sólo con menos de 5 clics; si nadie más que Martín manda a otro a la web, quedaba en change. Después la IA marcó que la hipótesis de la spec da eso por refutado y propuso alinear T3.
- **Human decided:** T3 también falla si ningún vecino que no es Martín manda a otro a la web. El umbral para pasar no cambia.
- **Why:** que la spec y la prueba den la misma respuesta con el mismo resultado. Límite: con ~5 pedidos por temporada puede haber pocas ocasiones para que otro vecino responda con la web, y T3 puede fallar por eso aunque haya clics.

- **Artifact:** `product/exposure-plans/2026-12-09-1708-directorio-desde-el-chat.md`, niveles 2 y 3 (antes de correr)
- **AI proposed:** (plan original) Nivel 2, puntajes compartidos; Nivel 3, lista que se actualiza desde el chat. Al revisarlo, la IA propuso invertirlos.
- **Human decided:** invertirlos: Nivel 2, la lista que se actualiza; Nivel 3, los puntajes. Audiencias, duraciones y umbrales sin cambios. Dar de baja profesionales pasa al Nivel 2; borrar comentarios reportados queda con los puntajes, en el Nivel 3.
- **Why:** el puntaje es opcional (T2: 3 de 8) y en T2 dos vecinos hablaron de contactos que faltaban. Además, los puntajes compartidos necesitan una base de datos que todavía no existe. Límite: los puntajes se prueban más tarde, más lejos de la temporada alta.

## 2026-12-11

- **Artifact:** `product/exposure-plans/2026-12-09-1708-directorio-desde-el-chat.md` (los tres niveles), T3 en `product/tests/2026-12-04-1700-encontrar-sin-preguntar.md` y `hoja-de-pedidos.csv` (antes de correr)
- **Tutor proposed:** links únicos por ficha con evento al compartir; mirar si bajan los pedidos en el chat; priorizar clics únicos; frenar el Nivel 2 también con 0 pedidos resueltos por reexportación; fecha y origen de cada profesional nuevo; vigilar que los puntajes no bajen el uso.
- **AI proposed:** tomarlo con dos ajustes: los clics únicos se registran sin cambiar el umbral, y el Nivel 2 se frena sólo si hubo pedidos que un profesional nuevo podía resolver (si no hubo, se extiende).
- **Human decided:** aplicar la propuesta de la IA. Los umbrales de clics no cambian.
- **Why:** la página no registra eventos, así que los referidos se cuentan con links acortados por ficha; 15 personas distintas es más exigente que 15 clics; y con ~13 pedidos por año, 0 resueltos en 3 semanas puede ser falta de casos. Límite: falta crear los 20 links cortos y ponerlos en la web antes de fijarla.

## 2026-12-15

- **Artifact:** `product/metrics/2026-12-15-1633-directorio-desde-el-chat.md`, `retention` del Nivel 1 (antes de correr)
- **AI proposed:** sin meta de retención en el Nivel 1 (resultado `not computable` declarado de antemano): con una necesidad por mes como supuesto, 4 semanas no alcanzan para ver volver a una casa. Sólo la curva de clics por semana como referencia; la retención en serio, en el Nivel 2.
- **Human decided:** poner meta igual: 1 casa (2%) que usa la web para dos necesidades distintas en las 4 semanas, y de apoyo, al menos 3 clics del link fijado en cada una de las semanas 2, 3 y 4.
- **Why:** el PM quiere una meta contra la cual leer el nivel. Límite, escrito antes de ver datos: si la meta de 1 casa no se cumple dice poco (puede ser falta de necesidades, no de hábito); no frena el nivel porque el plan no tiene criterio de retención.

- **Artifact:** web de T3 (`product/tests/materials/t3-web-fijada/`), spec, plan de exposición y overview (antes de fijar el link)
- **AI proposed:** (2026-12-09, crítica de personas) pedir permiso a cada profesional y mostrar sólo el teléfono de los que digan que sí. Hoy, al revertirlo, la IA marcó el riesgo legal (Ley 25.326, restricción del overview), que el código "sauces" protege poco y que sin pedir permiso nadie verifica qué números andan (9d); propuso una vía de baja a pedido.
- **Human decided:** no hablar con los profesionales ni pedirles nada; mostrar los 20 teléfonos que se compartieron en el grupo, con baja a pedido (`bajas.csv` y aviso en el pie de la web). Publicado como versión 5 en el mismo link. La creencia 9f vuelve a estar activa.
- **Why:** son los profesionales que los vecinos ya compartieron en el grupo, y el PM quiere que la lista crezca con lo que aportan los vecinos, sin depender de él ni de los profesionales. Límite: el riesgo legal queda abierto (9f) y la vigencia de los números se conoce recién durante T3.

## 2026-12-21

- **Artifact:** `product/metrics/2026-12-15-1633-directorio-desde-el-chat.md`, `activation` del Nivel 1 (durante la prueba, después de ver el dato)
- **AI proposed:** contar como activation el uso del vecino 7 de `product/data/n1-feedback.csv` ("lo use para el camión atmosferico esta semana..", Petrica), aunque cayó el domingo 20 (día 3), y aclarar que la exclusión de "los clics de los días 1 a 3" aplica a abrir la web sin necesidad, no a un uso con necesidad y profesional concretos.
- **Human decided:** contarlo. Activation suma 1 casa ("sin preguntar").
- **Why:** la exclusión se escribió para dejar afuera la curiosidad del anuncio; éste es un uso real (casa a punto de rebalsar, profesional concreto, contacto conseguido por la web). Límite: es una aclaración de la regla hecha después de ver el dato; los clics de los días 1 a 3 siguen sin contar para el criterio del plan.
