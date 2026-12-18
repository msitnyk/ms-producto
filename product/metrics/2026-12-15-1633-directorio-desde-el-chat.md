---
spec: product/specs/2026-12-09-1702-directorio-desde-el-chat.md
exposure-plan: product/exposure-plans/2026-12-09-1708-directorio-desde-el-chat.md
level: Nivel 1 — La lista fijada en el grupo
status: designed
---

# Métricas de: Directorio desde el chat

## Audiencia
Las 44 casas del grupo de WhatsApp de Los Sauces (audiencia del Nivel 1; fuente: overview y plan de exposición). Todas las métricas se calculan sobre 44.
Dos roles, que se leen por separado:
- **Quien busca:** el vecino que necesita a alguien y abre la web.
- **Quien redirige:** el vecino que, ante un pedido en el grupo, manda a otro a la web. Martín no cuenta para este rol.

**Límite de medición:** la web vive en claude.ai y no puede registrar quién la usa ni mandar datos a un contador. Todo sale de tres fuentes: el acortador del link fijado, los 20 links cortos de ficha y el chat (`product/tests/materials/t3-web-fijada/hoja-de-pedidos.csv`, confirmada con la exportación del chat). Ninguna distingue casas; cada aproximación se declara en su métrica.

## Frecuencia esperada
`assumption`: en temporada alta, una casa necesita un profesional nuevo más o menos una vez por mes.
- En el chat hubo unos 13 pedidos por año, el 39% entre noviembre y enero, o sea unos 5 pedidos visibles en las 4 semanas del nivel (overview; es un piso).
- En las entrevistas, varios vecinos buscan primero en la agenda o el historial y no preguntan (`product/insights/2026-11-10-1510-entrevistas-evaluar-recomendar-contactos.md`): la necesidad real es mayor que los pedidos visibles.
- Consecuencia: 4 semanas no alcanzan para ver volver a una casa con un problema mensual. La retención por casa se lee con cautela en este nivel y en serio en el Nivel 2.

## Acquisition
- **Señal:** abrir la web desde el link fijado en el grupo o desde el link corto de una ficha, al menos una vez.
- **Definición ampliada:** cualquier teléfono que no sea el de Martín. Condición práctica: Martín no usa nunca los links cortos; entra y prueba siempre por el link directo de claude.ai.
- **Cálculo:** clics únicos del link fijado y de los 20 links de ficha / 44 casas, en las 4 semanas desde que se fija el link.
  - Aproximación declarada: un teléfono no es una casa (una casa con dos teléfonos cuenta doble; un teléfono con dos navegadores, también).
  - Si el acortador no da clics únicos: `not computable`, y se usan sólo los clics totales del plan.
- **Meta:** 30% (13 de 44) · **Por qué:** la creencia 1 espera 22 casas buscando en 12 semanas; en 4 semanas de temporada alta, algo más de un tercio de eso da unas 13. Es coherente con los 15 clics del plan, aunque mide otra cosa (teléfonos distintos en 28 días vs. clics totales de los días 4 a 28).
- **Datos a registrar:** fecha y hora en que se fija el link; al día 28, exportar del acortador clics totales y únicos por día del link fijado y de cada link de ficha.

## Activation
- **Señal:** una casa consigue por la web el contacto de un profesional para algo que necesitaba. Dos formas:
  - **Sin preguntar:** dice (en el grupo, por privado o cuando se le pregunta) que lo encontró en la web.
  - **Después de preguntar:** pidió en el grupo, alguien le respondió con la web o con el link de una ficha, y ese link se abrió.
- **Definición ampliada:** cuenta la casa que pidió. Si quien la mandó a la web fue Martín, cuenta como "después de preguntar", pero no como redirección de un vecino.
- **Umbral de la señal:** una necesidad concreta y un profesional concreto · **Por qué:** la hipótesis de la spec dice que abren la web "cuando necesitan un profesional"; curiosear la lista no lo prueba · **Excluye:** abrir la web sin un pedido detrás, los clics de los días 1 a 3 (curiosidad del anuncio) y lo que haga Martín.
- **Cálculo:** casas que consiguieron un contacto por la web / 44, en las 4 semanas. Se informa separado "sin preguntar" y "después de preguntar".
  - **Conteo aparte (lo lee el plan):** cantidad de redirecciones hechas por vecinos que no son Martín.
  - Aproximación declarada: la web no sabe si alguien tocó WhatsApp; quien la usó solo y no lo cuenta queda afuera. El número es un piso.
- **Meta:** 3 casas (7%) · **Por qué:** se esperan unos 5 pedidos visibles en las 4 semanas; la creencia 1 apunta a que la mitad se resuelva con la web (2 o 3), más alguna casa que la encuentre sin preguntar. El 7% sale del volumen real de pedidos del barrio, no del tamaño del grupo.
- **Datos a registrar:**
  - En el momento, en `hoja-de-pedidos.csv`: fecha, rubro, quién respondió, si respondió con la web y con qué link (general o ficha de quién), si quien pidió dijo que lo encontró en la web.
  - Del acortador: clics por día de cada link de ficha, para confirmar que el link pasado en el grupo se abrió.
  - Día 28: pregunta en el grupo "¿Alguien encontró un profesional en la web estas semanas?". Lo que surja se anota aparte, como dicho por el vecino.

## Retention
- **Señal:** una casa usa la web para una segunda necesidad distinta dentro de las 4 semanas.
- **Definición ampliada:** volver a abrirla por el mismo pedido, o sin una necesidad detrás, no cuenta.
- **Curva de retención:** no hay cohortes posibles en 4 semanas con un problema mensual. Como referencia del barrio se sigue la curva de clics por semana del link fijado (semanas 1 a 4): si queda un piso después del pico del anuncio o si se apaga.
- **Cálculo:** casas con dos pedidos distintos resueltos con la web / 44, en las 4 semanas (de la hoja y la pregunta del día 28).
- **Meta:** 1 casa (2%) · **Por qué:** con unos 5 pedidos en el mes, que una misma casa necesite dos profesionales distintos es poco probable; una sola que lo haga muestra que la web pasó a ser adonde ir. Si se cumple, es señal fuerte; si no, dice poco (puede ser falta de necesidades, no de hábito).
- **Meta de apoyo (barrio, no casas):** al menos 3 clics del link fijado en cada una de las semanas 2, 3 y 4 (días 8 a 28) · **Por qué:** muestra que la web sigue viva después del anuncio; suma unos 9 clics, por debajo de los 15 que el plan pide para avanzar. Aproximación declarada: son clics, no casas.
- **Datos a registrar:** clics por semana del link fijado (acortador); casa, fecha y rubro de cada pedido (hoja).

## Satisfaction
- **Instrumento:** mensaje privado por WhatsApp de Martín, uno por casa · **Pregunta:** "Del 1 al 5, ¿qué tan bien te sirvió la web para encontrar a quién llamar? (1 = nada, 5 = muy bien). Si querés, contame por qué." · **Cuándo:** 2 o 3 días después de que la casa consiguió el contacto por la web; las casas que aparecen con la pregunta del día 28, ese mismo día · **Corte:** 4 o 5.
- **Definición ampliada:** sólo a las casas que cuentan en activation. El "por qué" no entra en la cuenta: queda como feedback.
  - El corazón "Me sirvió" de la web no sirve como instrumento: se guarda sólo en el teléfono de cada vecino y no llega a nadie.
  - Sesgo declarado: los vecinos conocen a Martín y tienden a contestar bien por cortesía; un 3 o menos pesa más que un 5. Alternativa descartada por ahora: formulario anónimo (un paso más para el vecino).
- **Cálculo:** casas con 4 o 5 / 44. Aparte: cuántas respondieron y qué parte de ellas quedó conforme.
- **Meta:** 2 casas (5%) · **Por qué:** si se cumplen las 3 casas de activation, se espera que al menos 2 queden conformes; por debajo, la usan pero algo no les cierra (la ficha, el teléfono pendiente, el profesional).
- **Datos a registrar:** casa, fecha de la pregunta, si respondió, puntaje y comentario textual.

## Métricas de negocio
Declaradas en el overview, no medidas en este nivel:
- Creencia 4 [viability] (sponsors de comercios locales) y creencia 5 [viability] (profesionales que pagarían): el overview dice que ninguna se ataca durante el piloto.
- Dato que se junta igual, sin meta, para la creencia 5 más adelante: qué profesionales fueron contactados por la web (columna "con qué link" de la hoja y clics por ficha).

## Conciliación con el plan de exposición
- **Avanzar si ≥15 clics entre el día 4 y el 28 (link fijado):** lo lee directo el conteo del acortador, informado junto a `acquisition`. Si acquisition llega a meta y este criterio no, el anuncio atrajo y después se apagó: leer con la meta de apoyo de `retention`.
- **Avanzar si al menos un vecino que no es Martín manda a otro a la web:** lo lee el conteo aparte de redirecciones de `activation`. La meta de activation (3 casas) puede cumplirse sin redirecciones; en ese caso decide el plan, no la meta.
- **Detenerse si <5 clics entre el día 4 y el 28:** el mismo conteo del acortador.
- **Detenerse si ningún vecino que no es Martín redirige:** el mismo conteo de `activation`.
- `retention` y `satisfaction` no tienen criterio en el plan: no frenan el nivel; sirven para fijar las metas del Nivel 2.
