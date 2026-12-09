---
opportunity: encontrar-sin-preguntar
status: chosen
chosen: directorio-desde-el-chat
tests: product/tests/2026-12-04-1700-encontrar-sin-preguntar.md
---

# Solutions for: Lo que el grupo ya recomendó no se encuentra, y se vuelve a preguntar

Segunda ronda. La primera está en
`product/solutions/2026-11-13-1845-encontrar-sin-preguntar.md` (A1 a A5).

## What the evidence says now

- **A2 (planilla compartida) discarded:** con la planilla vacía nadie cargó;
  con la precargada, 1 de 6 editores llegó a 2 acciones en 48 h (umbral: 3).
  Creencia 7b `weakened`. A3 sin evidencia (T3 inconclusive); 7a y 8a
  abiertas. (`product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`, real)
- **Fuera del chat no se carga, en el chat sí:** entre el 16-nov y el 1-dic
  el grupo recomendó por su cuenta (un atmosférico que no estaba en los 41,
  respondido en 17 minutos con contexto; una vecina no editora recomendó dos
  veces sin que le preguntaran). (`product/overview.md`, real, n chico)
- **Los que cargan escriben reputación:** los 2 editores que actuaron en T4
  dejaron cómo trabaja el profesional, no sólo el contacto. (real, n = 2)
- **Lectura del PM, sin probar:** lo que se pierde en el chat es la
  reputación de cada profesional. En contra: 1 de 10 hace trabajo extra para
  evaluar y lo negativo no se publica
  (`product/insights/2026-11-10-1510-entrevistas-evaluar-recomendar-contactos.md`, real).
- **Restricción nueva:** Martín no carga, no mantiene y no atiende
  (`product/overview.md`). Sigue la de datos personales (Ley 25.326).

## Baseline: what people do today

Preguntan en el grupo y les contestan en minutos (mediana de 3 minutos en el
chat; el atmosférico del 16-nov, en 17), confiando en quien recomienda, o
buscan en su agenda o el historial (V1, V2, V6, V8 y V9; real). **Falla**
cuando lo dicho de cada profesional ("viene rápido", "cumplidor") queda
enterrado en el chat, cuando el que recomienda tiene que repetir (una vecina
recomendó dos veces en el mismo período) y cuando da vergüenza preguntar
(V4, real).

## Alternatives

Las cuatro evitan la carga manual. B1 a B3 comparten una base: un proceso
automático que lee el chat exportado y arma, por profesional, el contacto y
lo que el barrio dijo de él.

### B1. Directorio armado desde el chat (`directorio-desde-el-chat`)
Periódicamente se exporta el chat y un proceso automático arma un
directorio por rubro: profesional, cuántas veces y quiénes lo recomendaron,
y las frases de los vecinos sobre cómo trabaja. Es A1 (web) sin carga
manual: el chat es la fuente. **Aclaración del PM (2026-12-04):** es la web
que ya se había hablado con los vecinos, que arranca con los profesionales y
las reputaciones que ya están en el chat, no una web vacía. Después de la
importación, cualquier vecino puede agregar o recomendar un profesional y
dejar su reputación; 2 o 3 administradores moderan (borran comentarios
fuera de lugar o que no sirven y dan de baja profesionales), y con la
reputación acumulada se decide qué profesionales se mantienen. Lo que
entra después depende de que los vecinos sumen (creencia 3 del overview,
y en la planilla sólo 1 de 6 editores llegó al mínimo); reexportar el chat
cada tanto queda como respaldo para no depender sólo de eso. Ataca que la reputación se pierda y tener que
volver a preguntar. Para Daniel Ocampo (primary, lee y busca en su agenda) y
Laura Benítez (primary, le cuesta preguntar). Reemplaza buscar en el
historial y preguntar en el grupo.

### B2. Bot en el grupo (`bot-en-el-grupo`)
Un bot integrante del grupo: cuando alguien pide un profesional, contesta
con lo que ya se dijo de cada uno, y guarda lo nuevo que se recomienda.
Nadie cambia de hábito. Para Ricardo Ferraro (primary, deja de repetir) y
quien pregunta.

### B3. Número automático (`numero-automatico`)
A4 sin Martín: un número al que le escribís "plomero" y responde solo con lo
juntado del chat. Ataca la vergüenza de preguntar (V4) sin exponerse en el
grupo. Para Laura (primary).

### B4. Subgrupo de oficios (`subgrupo-de-oficios`)
Un grupo aparte dentro de la comunidad de WhatsApp del barrio, sólo para
pedidos y recomendaciones. No es software. Ataca el ruido para los que leen
(7 de 10 se quejan de los pedidos repetidos; real). Para Daniel (primary).

## Comparison

| Alternative | Desirable | Feasible | Viable | Riskiest belief |
|---|---|---|---|---|
| Baseline: preguntar en el grupo, agenda, historial | Funciona: respuesta en minutos y confianza en quien recomienda (real) | — | — | — |
| B1 directorio-desde-el-chat | `mixed`: pain evidenced, relief not tested. La reputación aparece en lo que se carga (T4, real, n = 2) y 3 vecinos pidieron una web (T4, real, opinión); "lo fijado no lo mira nadie" (synthetic) | `mixed`: la exportación del chat existe y se puede probar ya (`materiales/Chat de WhatsApp con Los Sauces 🍃/`); precisión de la extracción `to check with tech`. Republicar teléfonos sin consentimiento y citar a vecinos por nombre: a revisar contra la Ley 25.326 | `mixed` (assumption): la base se alimenta del chat sin hábito nuevo (resuelve C3) y es replicable a cualquier barrio con grupo | Cuando un vecino necesita un profesional, abre el directorio en vez de preguntar en el grupo o ir a su agenda. Con ~13 pedidos al año, puede no abrirlo nadie |
| B2 bot-en-el-grupo | `weak`: según el PM, los vecinos se van a asustar de un bot que lee el grupo (assumption del PM, que vive en el barrio); nadie cambia de hábito (a favor) | `to check with tech`: los bots en grupos de WhatsApp tienen límites en las vías oficiales y las no oficiales violan las reglas | `weak` según el PM: no escala a los vecinos del barrio | Los admins y los vecinos aceptan un bot que lee todo el chat |
| B3 numero-automatico | `mixed`: ataca la vergüenza (V4, real); nadie lo probó | `to check with tech` (respuesta automática); la base es la misma que B1 | `mixed` (assumption): canal propio y medible | Los vecinos le escriben a un número que no es el grupo |
| B4 subgrupo-de-oficios | `mixed`: ataca el ruido (7 de 10, real); con ~13 pedidos al año el subgrupo tendría poca vida | `strong`: no hay que construir nada; depende de los admins | `weak`: no genera base ni modelo replicable más allá del grupo | Los vecinos piden y recomiendan en el subgrupo y no en el principal |

Control: ninguna alternativa tiene deseabilidad `strong`. B1 hereda el
riesgo de A2 que nunca se probó (7a: abrir un lugar aparte); lo que cambia es
que no depende de editores.

## Decision

**chosen: B1 directorio-desde-el-chat**, elegida por el PM el 2026-12-04,
con la idea de probarla con un prototipo HTML.

**Difiere de la recomendación de la IA**, que era probar varias: B2 como
principal (la única sin hábito nuevo) y B1 como contraste. El PM descartó
B2: los vecinos se van a asustar de un bot en el grupo y no escala a los
vecinos del barrio. Registrado en `product/corrections.md` (2026-12-04).

## To test

- B1 — "Cuando un vecino necesita un profesional, abre el directorio en vez
  de preguntar en el grupo o ir a su agenda": es la que la mata; la planilla
  nunca llegó a probarla (T2 not run) y el baseline contesta en minutos.
- B1, condición previa (feasibility) — "El proceso automático arma desde el
  chat exportado un directorio correcto: profesionales, rubros y frases de
  reputación bien atribuidas": si no, alguien tiene que corregir a mano y
  choca con "Martín no carga". Se puede chequear con la exportación que ya
  existe.
- Diseñado en `/design-solution-tests`. Ojo: un prototipo HTML mostrado da
  reacción y usabilidad; para la creencia de arriba hace falta ver si lo
  abren cuando necesitan a alguien.

## Value proposition: directorio-desde-el-chat (B1)

- **Pain relieved:** lo que el barrio dijo de cada profesional se pierde en
  el chat y hay que volver a preguntar, con la vergüenza que trae (V4) y el
  que recomienda repitiendo (real).
- **Gain created:** todo lo que el grupo recomendó en años, ordenado por
  rubro, con cuántos vecinos lo recomendaron y qué dijeron, sin preguntarle
  a nadie.
- **Replaces:** buscar a ciegas en el historial y preguntar en el grupo. Se
  cambiaría porque ya está todo junto con la reputación, y nadie tiene que
  cargarlo.
- **Deliberately does not:** no pide que nadie cargue ni edite (la fuente es
  el chat), no tiene estrellas ni calificaciones, no muestra lo negativo, no
  intermedia ni garantiza trabajos, no es público e incluye contactos sólo
  dentro de lo que permita la Ley 25.326.

## Beliefs

- [opportunity: encontrar-sin-preguntar] [value] Volver a preguntar en el grupo les cuesta a los vecinos lo suficiente como para buscar en otro lado cuando lo tienen a mano (registrada en `product/overview.md`, creencia 6, `weakened`).
- [feature: directorio-desde-el-chat] [value] Cuando un vecino necesita un profesional, abre el directorio en vez de preguntar en el grupo o ir a su agenda. *(propuesta; umbral lo fija `/design-solution-tests`)*
- [feature: directorio-desde-el-chat] [feasibility] El proceso automático arma desde el chat exportado un directorio correcto (profesionales, rubros y frases bien atribuidas) sin corrección manual. *(propuesta)*

## Discarded or parked

- **B2 bot-en-el-grupo — discarded (decisión del PM):** los vecinos se van a asustar de un bot en el grupo y no escala.
- **B3 numero-automatico — parked:** comparte la base de B1; vuelve si el directorio existe pero los vecinos prefieren preguntar a escribir en otro lado.
- **B4 subgrupo-de-oficios — parked:** con ~13 pedidos al año tendría poca vida; vuelve si el ruido para los que leen pasa a ser el foco.
- De la primera ronda: A1 queda absorbida en B1 (B1 es A1 alimentada por el chat); A2 discarded; A3 sigue sin evidencia; A4 parked por la restricción.

## Outcome

- **2026-12-07 — T1 (B1) continue, cambiada:** la importación encuentra a
  los profesionales con su rubro (41 de 41), pero las frases de reputación
  salieron mal con la versión con reglas. El PM decidió no importar
  reputaciones viejas: la web arranca con los 20 profesionales más
  compartidos y los vecinos puntúan y comentan desde cero. Ver
  `product/tests/2026-12-04-1700-encontrar-sin-preguntar.md`.
- **2026-12-09 — T2 (B1) change:** prototipo mostrado a 8 vecinos; 3
  puntuaron solos (umbral 5), 4 pidieron aviso; provenance real con
  confianza baja (datos reconstruidos después). El PM fija el foco en
  encontrar rápido; la reputación queda opcional. Próxima: creencia 9a.
