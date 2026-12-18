---
opportunity: encontrar-sin-preguntar
solutions: product/solutions/2026-12-04-1639-encontrar-sin-preguntar.md
status: ready
---

# Solution tests for: Lo que el grupo ya recomendó no se encuentra, y se vuelve a preguntar

Segunda ronda. Las pruebas de la primera (A2 y A3) están en
`product/tests/2026-11-16-1111-encontrar-sin-preguntar.md`.

## Why test
En prueba: B1 (directorio armado desde el chat). Nadie reaccionó todavía a
esta solución, y no sabemos si un proceso automático puede armar el
directorio desde el chat sin que alguien lo corrija a mano. Si no puede,
B1 choca con la restricción "Martín no carga" antes de mostrársela a nadie.
Orden: **T1 (9b, factibilidad) → T2 (9a, valor, a diseñar después de T1).**

## T1. directorio-desde-el-chat: extracción automática desde el chat
- **Test status:** analyzed
- **Belief under test:** "El proceso automático arma desde el chat exportado un directorio correcto (profesionales, rubros y frases de reputación bien atribuidas) sin corrección manual." (`product/overview.md`, creencia 9b)
- **Risk:** [feasibility]
- **Test type:** technical-test
- **What we do:** sobre la exportación del chat (may-2019 a oct-2026, 19.214
  líneas, 202 tarjetas de contacto), un proceso automático detecta las
  recomendaciones (tarjeta de contacto compartida o texto que recomienda a
  alguien), agrupa por profesional, asigna rubro y junta las frases de
  reputación con quién las dijo. Se corre una vez, sin corrección manual, y
  se compara contra dos claves.
- **With whom:** sin participantes. Claves: (1) los 41 candidatos de
  `materiales/candidatos-profesionales-interno.csv`, armados a mano desde las
  tarjetas del chat (servicios para la casa); (2) una muestra al azar de 20
  frases de reputación del resultado, que el PM revisa contra el chat.
- **Material needed:** el script o prompt de extracción, su salida (directorio
  por profesional) y la hoja de captura (por candidato: encontrado sí/no,
  rubro correcto sí/no; por frase: profesional correcto, autor correcto,
  es reputación sí/no). Queda afuera: diseño visual, prototipo HTML, datos
  posteriores a oct-2026.
- **Material:** `product/tests/materials/t1-importacion-chat/` (`importar.js`, versión con reglas: palabras clave y ventanas de mensajes, sin modelo de lenguaje porque no hay clave de API). La salida (`salida/`: directorio, cobertura, muestra de 20 frases) tiene datos personales y está en `.gitignore`.
- **Duration:** una corrida y la revisión del PM (una tarde).
- **Signal and threshold:**
  - **Cobertura:** al menos 35 de los 41 candidatos aparecen con el rubro
    correcto.
  - **Atribución:** al menos 18 de las 20 frases muestreadas son reputación
    del profesional correcto, atribuidas al vecino correcto.
  - Pasa si se cumplen las dos. Dato extra, fuera del umbral: profesionales
    recomendados sólo por texto (sin tarjeta) que el proceso encuentra y
    que no están en los 41.
- **Decision rule:** continue si pasan las dos (sigue T2, el prototipo con
  el directorio de esta corrida) · change si la cobertura pasa pero la
  atribución da 14 a 17 de 20 (versión sin autor de cada frase: "recomendado
  N veces" y frases sin nombre, y se re-testea la atribución) · discard B1
  si la cobertura da menos de 30 de 41 o la atribución menos de 14 de 20
  (el directorio necesitaría un cargador). Entre 30 y 34 de cobertura:
  change (revisar la detección) y se vuelve a correr.
- **Expected provenance:** real (datos reales del chat; revisión del PM).
- **Next step if it passes:** T2, prueba de valor de la creencia 9a con el
  directorio real; a diseñar con `/design-solution-tests`.
- **Cuidado de datos:** la salida contiene teléfonos y nombres de vecinos.
  Queda local, fuera del repo (no se commitea), hasta definir qué se puede
  mostrar (Ley 25.326).

## T2. directorio-desde-el-chat: prototipo mostrado a vecinos
- **Test status:** analyzed
- **Belief under test:** "Los vecinos van a alimentar la base, no sólo consultarla: al menos 10 casas sugieren o califican un profesional en las primeras 12 semanas." (`product/overview.md`, creencia 3; este es el primer paso, con umbral propio)
- **Risk:** [value]
- **Test type:** prototype-shown
- **What we do:** Martín le muestra el prototipo en persona a cada vecino
  (en su teléfono o en el del vecino) con una sola consigna: "es la lista
  de los que se pasan en el grupo, mirala". No pide que puntúen ni explica
  cómo. Observa y anota. Al final no pregunta si le gustó.
- **With whom:** 8 vecinos de Los Sauces que hayan contratado a alguien en
  el último año, distintos de los 6 editores de la planilla si se puede
  (se anota si alguno lo fue).
- **Material needed:** el prototipo con los 20 profesionales más
  compartidos, puntaje y comentario; sin teléfonos. Hoja de captura por
  vecino.
- **Material:** `product/tests/materials/t2-prototipo-web/` (`index.html`,
  publicado en https://claude.ai/artifact/AhLZsKPtjryV3mBLU9FoWV;
  `hoja-de-captura.csv`). Los puntajes quedan en el teléfono donde se
  cargan: si se usa el teléfono de Martín, se anotan en la hoja.
- **Duration:** hasta completar los 8 vecinos, como máximo 14 días
  (2026-12-21). Se cierra recién con los 8 o al vencer el plazo.
- **Signal and threshold:** vecinos que puntúan o comentan al menos un
  profesional sin que se lo pidan. Pasa con 5 de 8 o más; falla con 2 o
  menos. Dato extra, fuera del umbral: cuántos piden que les avisen cuando
  esté andando, y comentarios espontáneos. "Me gusta" o "qué bueno" no
  cuentan.
- **Decision rule:** continue si 5 o más de 8 (siguiente paso: versión con
  puntajes compartidos entre vecinos, uso real en el grupo) · change si 3 o
  4 (revisar qué los frenó: puntaje público, no haber contratado a ninguno
  de los 20, etc.) · discard B1 si 2 o menos (la web también depende de que
  aporten, como la planilla).
- **Expected provenance:** real
- **Next step if it passes:** versión con puntajes compartidos, para medir
  la creencia 3 y la 9a con uso real.

## T3. directorio-desde-el-chat: web fijada en el grupo
- **Test status:** ready
- **Belief under test:** "Cuando un vecino necesita un profesional, abre el directorio armado desde el chat en vez de preguntar en el grupo o ir a su agenda." (`product/overview.md`, creencia 9a; primer paso)
- **Risk:** [value]
- **Test type:** fake-door / uso real (la web funciona; se mide si la usan)
- **What we do:** Martín fija en el grupo de WhatsApp el link acortado a la
  web (con contador de clics) y pone link y código del barrio en la
  descripción del grupo. Cada vez que alguien pide un profesional, Martín
  responde "fijate en la web". Se anota cada pedido del período y quién
  respondió con la web.
- **With whom:** el grupo de Los Sauces (44 casas).
- **Material needed:** la web con los 20 profesionales más compartidos,
  detrás del código del barrio (datos cifrados con el código), con
  el teléfono de los 20 tal como se compartió en el grupo, sin pedir
  permiso y con baja a pedido en `bajas.csv` (decisión del PM del
  2026-12-15, que revierte la del 2026-12-09 de pedir permiso; ver
  `product/corrections.md`); link acortado con estadísticas; hoja de
  pedidos. `permisos.csv` y `mensaje-permiso.md` quedan sin uso. La web tiene además "Copiar
  link de esta ficha" (agregado el 2026-12-09, antes de correr); un link de
  ficha pegado en el grupo por un vecino que no es Martín cuenta como
  "manda a otro a la web". **Antes de fijar, también:** crear un link
  acortado con contador por ficha (20, uno por profesional; destino: el
  link de la web + `#p-{id}`, con los `id` de `plantilla.html`) y ponerlos
  en ese botón. Los 20 destinos están en `links-ficha.csv` (2026-12-11):
  el link corto de cada uno se pega ahí y `armar.js` lo pone en el botón;
  la ficha que no tiene link corto sigue copiando el link directo, que no
  cuenta clics. **Diseño (2026-12-11, antes de correr):** el PM eligió el
  diseño de historias (`product/tests/materials/alternativa-historias/`).
  `plantilla.html` ya está en ese diseño, con el código, los permisos y los
  links cortos, y se publicó en el mismo link (versión 3, 2026-12-11). No
  cambia lo que mide T3 (que abran la web), pero la web no se cambia
  durante las 4 semanas; sólo se rearma para sumar links cortos o sacar a
  un profesional que pida la baja. Versión 5 (2026-12-15): los 20 con
  teléfono.
- **Material:** `product/tests/materials/t3-web-fijada/` (`plantilla.html`,
  `armar.js`; `index.html` publicado en
  https://claude.ai/artifact/4SN2jeSiZWwpxBkj4F9gUi). El código no está en
  ningún archivo del repo. La web tiene que compartirse desde el menú
  Share para que la abran los vecinos.
- **Duration:** 4 semanas desde que se fija. No se cierra antes.
- **Signal and threshold:** clics en el link acortado entre el día 4 y el
  día 28 (los primeros 3 días son curiosidad), y pedidos en el grupo
  respondidos con la web por alguien que no es Martín. Pasa con 15 clics o
  más entre el día 4 y el 28 y al menos 1 vecino que no es Martín manda a
  otro a la web. Falla con menos de 5 clics en ese período, o si ningún
  vecino que no es Martín manda a otro a la web (alineado con la hipótesis
  de la spec el 2026-12-10, antes de correr). Los clics del umbral son sólo
  los del link fijado: quien abre una ficha que le mandaron llegó referido,
  no abrió la web por su cuenta.
- **Datos extra, fuera del umbral** (agregados el 2026-12-11 por el feedback
  del tutor, antes de correr):
  - Clics en los links de ficha, por profesional: visitas referidas.
  - Clics únicos del link fijado, si el acortador los da. Son dispositivos,
    no casas.
  - Pedidos nuevos en el grupo durante las 4 semanas, contra las mismas
    semanas de años anteriores en el chat. Si hay clics y los pedidos no
    bajan, puede ser curiosidad y no sustitución; con ~5 pedidos por
    temporada, la diferencia sola no alcanza para concluir.
- **Decision rule:** continue si pasa (siguiente paso: actualización desde
  el chat y, después, puntajes compartidos) · change si queda en el medio, es decir,
  5 a 14 clics y al menos 1 vecino que no es Martín manda a otro (revisar
  qué frena: código, rubros que faltan, teléfonos que no andan) · discard
  B1 si falla.
- **Expected provenance:** real
- **Next step if it passes:** versión con reexportación periódica del chat y,
  después, puntajes compartidos entre vecinos.

## Results

### T1. directorio-desde-el-chat: extracción automática desde el chat
- **Observado (corrida única, 2026-12-04, versión con reglas):** 17.404
  mensajes, 342 recomendaciones detectadas (250 tarjetas, 92 por texto), 234
  "profesionales", de los cuales 136 sin rubro y con basura (mails, links,
  portería, vecinos). Cobertura: 41 de 41 candidatos con el rubro correcto
  (circular: la clave salió de las mismas tarjetas, y el rubro suele estar
  en el nombre). Atribución: en la muestra de 20 frases, 9 claramente mal
  según la IA (no son reputación, "Caro" leído como precio, profesional
  equivocado); como mucho 11 de 20. El PM no llegó a revisar la muestra.
- **Provenance:** real
- **Result:** la cobertura pasó; la atribución quedó sin cerrar porque el PM
  cambió el alcance antes de revisarla (2026-12-07): no se importan las
  reputaciones viejas (ver Decision). Para la versión que sigue (sólo
  contactos y rubro de los más compartidos), T1 da `passed` en lo que
  importa, con una limpieza única de la precarga (2 nombres rotos en los
  20 primeros).
- **Decision:** continue con B1 en su versión nueva.

### T2. directorio-desde-el-chat: prototipo mostrado a vecinos
- **Observado (2026-12-07 a 2026-12-09, versión "en limpio" del PM):** 8
  vecinos; 4 en persona en el teléfono de Martín, 4 por WhatsApp con el
  link.
  - **Puntuaron solos, 3 de 8:**
    - Vecino 1: un jardinero, 5★, "Muy prolijo con el corte, viene siempre".
    - Vecino 3: Petrica (atmosférico), 4★, "Cumple con los horarios, recomendado".
    - Vecino 4: un jardinero, 5★, sin comentario. Primero tocó el nombre
      esperando que se abra el perfil.
  - **No puntuaron, 5 de 8:** dos revisaron si estaban los contactos que
    ellos habían pasado o les faltaba uno que usan, uno dijo que después lo
    mira, y dos miraron la lista sin tocar nada (uno elogió por escrito la
    función de puntuar y no la usó).
  - **Pidieron que les avisen cuando esté andando:** 4 de 8 (1, 3, 4 y 7).
- **Con quién y cuántos:** 8 vecinos; no se anotó cuáles fueron editores
  de la planilla ni si habían contratado a alguien en el último año.
- **Provenance:** real, pero reconstruido después y con inconsistencias.
  Llegaron tres versiones: (a) 8 textos elogiosos que el PM aclaró después
  que eran audios pasados en limpio o resúmenes suyos; (b) notas por
  persona; (c) la versión "en limpio". (b) y (c) dan el mismo conteo (3 de
  8), pero no coinciden en quién puntuó ni en a quién: en (b) el vecino 1
  puntuó a un plomero y el 6 a un jardinero; en (c), el 1 a un jardinero y
  el 6 a nadie; el vecino 3 aparece con un "gasista" (rubro que el
  prototipo no tiene), después como jardinero y al final con Petrica. Se
  usa (c), la versión declarada final. Los puntajes hechos en el teléfono
  de Martín se pueden verificar en el propio prototipo; los de WhatsApp,
  no. La hoja de captura no se completó en el momento.
- **Result:** franja intermedia: 3 de 8 (pasa con 5, falla con 2 o menos).
  Confianza baja por la provenance.
- **Decision:** change (regla escrita antes de correr).
- **Dato cualitativo:** los que puntuaron tenían a alguien de la lista para
  puntuar; los demás miraron y devolvieron el teléfono. Dos de los que no
  puntuaron hablaron de contactos que faltan, pero se los pidieron a
  Martín en vez de agregarlos. Faltan rubros (fletes, herrería, gasista).

## Decision

**B1 sigue, cambiada (decisión del PM, 2026-12-07):** la web arranca con los
20 profesionales más compartidos en el chat, sin las reputaciones viejas.
Los vecinos empiezan de cero: puntúan, comentan y con eso suben o bajan
profesionales; 2 o 3 administradores moderan. La importación de
reputaciones desde el chat queda fuera, así que la parte de atribución de
T1 ya no aplica. Ojo: sin la reputación del chat, la web vuelve a depender
de que los vecinos aporten (creencia 3), que es lo que en la planilla
precargada (T4, primera ronda) hizo sólo 1 de 6 editores. Eso es lo que
tiene que probar T2.

**Después de T2 (decisión del PM, 2026-12-09):** el cambio es de foco. El
valor de la web es encontrar rápido un profesional; la reputación queda
opcional y no se mide como condición. La creencia 3 (que los vecinos
alimenten la base) deja de ser la que decide; la próxima es la 9a (que la
abran cuando necesitan a alguien en vez de preguntar en el grupo), que
todavía no se probó: que les guste tener todo centralizado es opinión.
Para probarla hace falta un link que los vecinos puedan usar con
teléfonos visibles, es decir, el consentimiento de los profesionales.
