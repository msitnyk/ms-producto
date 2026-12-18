# Ofidi

mode: new · commercial

Ofidi (Oficios Diversos) es una web donde los vecinos de un barrio encuentran
profesionales de oficios (plomeros, cerrajeros, jardineros, atmosféricos…)
recomendados por otros vecinos. Cualquier vecino puede sugerir un profesional
(login con Google) y calificarlo; el profesional gana presencia gracias a la
reputación que le dan los vecinos. Arranca como piloto gratuito en el barrio
Los Sauces (barrio abierto de City Bell, La Plata), con el link fijado en el
grupo de WhatsApp, para reemplazar los pedidos de contactos que hoy se repiten
en el chat. Se empieza por web, no app, para probar primero si funciona; la
monetización queda para después (sponsors o fee a profesionales).

## Para quién

- **Vecinos de Los Sauces** (44 casas, ~44 usuarios): familias en casa con
  parque que necesitan mantenimiento recurrente y hoy piden y se pasan
  contactos en el grupo de WhatsApp del barrio. Son a la vez quienes consultan
  y quienes sugieren y califican.
- **Profesionales de oficios de la zona** que ya trabajan para el barrio por
  recomendación. En el piloto no necesitan hacer nada en la web.

## Lo que sabemos

Hechos con su fuente. Lo que no tiene fuente va a creencias o a hipótesis.

- El barrio tiene 44 casas y un consorcio con administrador externo y una
  comisión de vecinos — dicho por el PM, que vive en el barrio.
- 92 pedidos de recomendación en el grupo de WhatsApp entre mayo de 2019 y
  octubre de 2026 (~13 por año; 13 en 2025), de 32 solicitantes, con rubros
  que se repiten (atmosférico, plomero, cerrajero, jardinero, piletas) y pico
  de noviembre a enero (39%) — búsqueda de texto revisada a mano sobre
  `materiales/Chat de WhatsApp con Los Sauces 🍃/` (conteo unificado del
  2026-11-13; es un piso). Es señal de que el problema
  existe, no prueba de que cambien de hábito.
- 41 profesionales candidatos identificados a partir de los contactos
  compartidos en el chat, 3 confirmados para la demo —
  `materiales/candidatos-profesionales-interno.csv`.
- Entre el 16-nov y el 1-dic de 2026 el grupo siguió recomendando por su
  cuenta, fuera de las pruebas: un pedido de atmosférico (16-nov) se
  respondió en 17 minutos con un profesional que no está en los 41 y con
  contexto ("si no querés esperar a los de La Estrella, que te dan turno
  para más adelante, este viene rápido"); una vecina que no era editora de
  la planilla recomendó sin que nadie preguntara a una empleada doméstica,
  contacto adjunto (1-dic; según el PM, lo hizo dos veces), y ese mismo día
  otro vecino pidió un contacto de comida — mensajes del grupo pegados por
  el PM el 2026-12-04 (real, observación, n chico). Es señal de que los
  vecinos aportan en el chat y de que la oferta se renueva más rápido que
  una lista armada a mano, no prueba de qué solución sirve.
- Los dos editores que actuaron en la planilla precargada (T4) escribieron
  reputación del profesional ("cumplidor, trabaja hasta los domingos";
  "vienen en dos días como mucho"), no sólo el contacto —
  `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md` (real, n = 2).

## Restricciones y decisiones de diseño

- **Restricción:** los datos de contacto de los profesionales no son públicos
  (protección de datos personales, Ley 25.326). Esto no se negocia.
  - 2026-12-15 (decisión del PM): en el piloto se muestran los teléfonos de
    los 20 profesionales sin pedirles permiso, detrás del código "sauces" y
    con baja a pedido (`bajas.csv`). Va contra esta restricción tal como está
    escrita; el riesgo queda en la creencia 9f. Ver `product/corrections.md`.
- **Restricción (decisión del PM, 2026-11-17, registrada el 2026-12-04):**
  Martín no es el cargador ni quien atiende los pedidos de profesionales.
  Ninguna solución puede depender de que él cargue, mantenga o responda.
  Por esto A4 (número de WhatsApp a pedido) queda parked aunque se cumplió
  su condición para volver.
- **Decisión de diseño (hipótesis):** el acceso es con login de Google más un
  código de invitación del barrio compartido en el grupo. Agrega fricción que
  pega directo en la creencia 1; se mide el embudo clic en el link → registro →
  primera búsqueda. Alternativa si la fricción pesa: mostrar sin login nombre,
  rubro y reseñas, y revelar el contacto sólo después del login.
- **Hipótesis a validar indirectamente:** los profesionales son poco
  tecnológicos y no van a usar la web. Por eso el piloto no los incorpora como
  usuarios. Si fuera falsa, cambiaría el diseño (perfiles gestionados por ellos).

## Creencias no verificadas

Ordenadas por impacto × incertidumbre — la primera es la próxima a atacar.

1. [product] [value] Ofidi se convierte en la respuesta del grupo: cuando
   alguien pide un profesional en el WhatsApp, otros vecinos contestan
   "fijate en Ofidi" en lugar de pasar el contacto. En las primeras 12 semanas
   del piloto, al menos la mitad de los pedidos de recomendación en el grupo se
   responden con Ofidi, y al menos 22 de las 44 casas buscan un profesional en
   la web.
   - **Se refuta si:** a las 12 semanas, menos del 50% de los pedidos del grupo
     reciben una respuesta con Ofidi, o menos de 22 casas distintas hicieron al
     menos una búsqueda.
   - **Dato exacto:** pedidos de recomendación y respuestas que mencionan Ofidi
     o el link, contados sobre una exportación del chat con la misma búsqueda
     de texto usada para el histórico; casas únicas con al menos una búsqueda
     (analytics por usuario logueado).
   - **Dato complementario:** casas únicas con al menos un clic en "contactar"
     a un profesional. Muestra que la web resuelve (encontró y contactó), no
     que el grupo redirija; se lee junto al chat: muchos clics sin
     redirección en el grupo = la web sirve pero el hábito no cambió; grupo
     que redirige con pocos clics = falta oferta en la base.
   - **Por qué primero:** si es falsa, el resto no importa. Y es la más incierta:
     el chat muestra que los vecinos *piden*, pero no hay ninguna señal todavía
     de que vayan a *redirigir* a una web en vez de pasar el número.
   - **Ojo con la estacionalidad:** el piloto cae en verano, la temporada alta
     de jardinería y piletas. Más pedidos dan más volumen para medir, pero
     comparar contra el mismo período de años anteriores del chat, no contra
     el invierno.
   — weakened by product/insights/2026-11-13-1817-sintesis-entrevistas-noviembre.md (2026-11-13)
2. [opportunity: contexto-recomendaciones] [value] Elegir entre contactos
   sueltos les cuesta a los vecinos lo suficiente como para hacer algo al
   respecto hoy: en entrevistas, al menos 5 de 8 vecinos que pidieron un
   profesional en el último año cuentan un caso concreto en que hicieron
   trabajo extra para elegir (preguntaron por privado, pidieron opiniones,
   buscaron en Google) o eligieron mal por falta de contexto (precio, para qué
   trabajo sirve, cómo le fue a otro vecino).
   - **Se refuta si:** menos de 5 de 8 tienen un caso así: llaman al primero
     que les pasan y les va bien.
   - **Dato exacto:** casos concretos relatados en entrevistas a vecinos
     identificados en el chat como quienes pidieron un profesional.
   - **Brief:** `product/opportunities/2026-10-27-1158-contexto-recomendaciones.md`.
   — contradicted by product/insights/2026-11-10-1510-entrevistas-evaluar-recomendar-contactos.md (2026-11-10)
   - **Reemplazada por la creencia 6** (oportunidad reencuadrada).
3. [product] [value] Los vecinos van a alimentar la base, no sólo consultarla:
   al menos 10 casas sugieren o califican un profesional en las primeras 12
   semanas. Sin aportes, la base envejece como el chat.
   - **Se refuta si:** a las 12 semanas, menos de 10 casas distintas crearon una
     sugerencia o dejaron una calificación.
   - **Dato exacto:** eventos `sugerencia_creada` y `calificacion_creada` por
     usuario logueado, agrupados por casa.
4. [product] [viability] Al menos 3 comercios locales (corralones, viveros,
   ferreterías de City Bell) pagarían [monto a definir] por mes por aparecer
   como sponsor ante los vecinos del barrio.
   - **Se refuta si:** en 5–7 conversaciones con dueños o encargados, ninguno
     acepta ese rango o no tiene presupuesto para algo así.
   - **Quién la responde:** los dueños de los comercios, no los vecinos. No se
     ataca durante el piloto: depende de que el piloto funcione.
5. [product] [viability] Más adelante, al menos el 30% de los profesionales que
   consigan al menos un trabajo por mes a través de Ofidi pagarían
   [monto a definir] por mes o por contacto por estar listados, aunque sean poco
   tecnológicos.
   - **Se refuta si:** en conversaciones con los profesionales listados, menos
     del 30% acepta pagar, o rechazan el cobro de plano.
   - **Quién la responde:** los profesionales. No se prueba en el piloto.
6. [opportunity: encontrar-sin-preguntar] [value] Volver a preguntar en el
   grupo les cuesta a los vecinos lo suficiente como para buscar en otro lado
   cuando lo tienen a mano. Para que se sostenga tienen que darse dos cosas: en
   el chat de 2025 hay en promedio al menos 2 pedidos de recomendación por mes,
   y en charlas con al menos 6 vecinos que pidieron en el grupo en el último
   año, al menos 4 cuentan un episodio concreto en que buscaron primero en el
   historial o en la agenda, postergaron o evitaron preguntar, o se sintieron
   incómodos al hacerlo.
   - **Se refuta si:** el recuento del chat de 2025 da menos de 2 pedidos por
     mes, o menos de 4 de 6 vecinos cuentan un episodio así.
   - **Dato exacto:** pedidos de recomendación por mes en la exportación del
     chat de 2025, contados a mano además de la búsqueda heurística; episodios
     relatados en las charlas.
   - **Por qué importa ahora:** las entrevistas muestran una tensión. Los
     vecinos describen repetición "todas las semanas", pero la búsqueda en el
     chat da ~1 pedido por mes. Si son pocos, el dolor es más percepción que
     volumen, y eso también afecta la métrica de la creencia 1.
   - **Brief:** `product/opportunities/2026-11-10-1519-encontrar-sin-preguntar.md`.
   — weakened by product/insights/2026-11-13-1817-sintesis-entrevistas-noviembre.md (2026-11-13)
7. Partida el 2026-11-16 en 7a y 7b (`/design-solution-tests`): juntaba dos
   cosas que pueden fallar por separado. Solutions:
   `product/solutions/2026-11-13-1845-encontrar-sin-preguntar.md` (A2).
   - **7a.** [feature: planilla-compartida] [value] Cuando un vecino necesita
     un profesional, abre la planilla en vez de ir a su agenda o al grupo. En
     8 semanas, durante la temporada de noviembre a enero, al menos 15 de las
     44 casas la abren.
     - **Se refuta si:** a las 8 semanas, menos de 15 casas distintas la
       abrieron.
     - **Dato exacto:** cuentas con acceso que la abrieron (actividad del
       archivo en Google Drive).
   - **7b.** [feature: planilla-compartida] [value] La planilla se mantiene
     viva con editores además de Martín: al menos 3 personas además de Martín
     agregan o corrigen un profesional.
     — weakened by `product/tests/2026-11-16-1111-encontrar-sin-preguntar.md` (2026-11-17; recuento cerrado el 2026-12-04: con la planilla precargada, 1 de 6 editores llegó a 2 acciones en 48 h y otro a 1)
     - **Se refuta si:** sólo Martín la edita.
     - **Dato exacto:** historial de versiones por editor.
   - **Umbrales:** los de arriba son los del piloto de 8 semanas (paso
     tardío). El primer paso de cada una lo fija
     `/design-solution-tests`.
8. Partida el 2026-11-16 en 8a y 8b (`/design-solution-tests`): son dos pasos
   que se ven en momentos distintos. Solutions:
   `product/solutions/2026-11-13-1845-encontrar-sin-preguntar.md` (A3).
   - **8a.** [feature: contactos-a-la-agenda] [value] Las casas que reciben el
     paquete de contactos lo importan a la agenda: al menos la mitad de las
     casas que lo reciben.
     - **Se refuta si:** menos de la mitad lo importa.
     - **Dato exacto:** confirmación de importación por casa.
   - **8b.** [feature: contactos-a-la-agenda] [value] Las casas que importaron
     el paquete usan sus contactos cuando contratan: al menos 1 de cada 3 de
     las que contratan en las 8 semanas siguientes usa un contacto del
     paquete.
     - **Se refuta si:** menos de 1 de cada 3 casas que contrataron usó un
       contacto del paquete.
     - **Dato exacto:** consulta a las casas que contrataron en el período.
   - **Umbrales:** el primer paso lo fija `/design-solution-tests`.

9. Agregada el 2026-12-04 (`/explore-solutions`, segunda ronda). Solutions:
   `product/solutions/2026-12-04-1639-encontrar-sin-preguntar.md` (B1).
   - **9a.** [feature: directorio-desde-el-chat] [value] Cuando un vecino
     necesita un profesional, abre el directorio armado desde el chat en vez
     de preguntar en el grupo o ir a su agenda.
     - **Se refuta si:** el umbral lo fija `/design-solution-tests`.
   - **9b.** [feature: directorio-desde-el-chat] [feasibility] El proceso
     automático arma desde el chat exportado un directorio correcto
     (profesionales, rubros y frases de reputación bien atribuidas) sin
     corrección manual.
     - **Se refuta si:** el umbral lo fija `/design-solution-tests`.
   - **9c.** [feature: directorio-desde-el-chat] [usability] Los vecinos
     entran con el código del barrio sin trabarse: el código no los hace
     volver a preguntar en el grupo. *(registrada el 2026-12-09 desde la
     spec `product/specs/2026-12-09-1702-directorio-desde-el-chat.md`)*
     - **Se refuta si:** vecinos que abrieron el link avisan que no
       pudieron entrar, o preguntan en el grupo después de abrirlo.
     - 2026-12-11: el PM cuenta que a muchos vecinos no les funcionó el
       código largo (`sauces-` y seis letras). Se cambió a "sauces", que
       acepta mayúsculas, tildes, espacios y "Los" adelante. Señal real
       pero sin conteo (cuántos, qué escribieron) y antes de T3: no mueve
       la creencia; sirve para vigilarla en T3. Con "sauces" el código es
       fácil de adivinar: protege poco, y lo que cuida los datos es el
       permiso de cada profesional.
     - 2026-12-15: ya no se pide permiso (ver 9f); el código es la única
       barrera, y es débil.
   - **9d.** [feature: directorio-desde-el-chat] [value] La mayoría de los
     teléfonos de la lista siguen andando: al menos 16 de 20 atienden o
     responden. *(ídem; varios se pasaron por última vez entre 2020 y
     2022)*
     - **Se refuta si:** menos de 16 de 20 atienden o responden.
     - 2026-12-15: al no pedir permiso, los números no se verifican antes
       de fijar el link. Se lee durante T3 (vecinos que avisan que un número
       no anda, anotado en la hoja de pedidos); si varios fallan, T3 puede
       fallar por eso y no por la idea.
   - **9e.** [feature: directorio-desde-el-chat] [feasibility] Reexportar
     el chat cada tanto mantiene la lista al día sin que nadie cargue a
     mano: lo hace un administrador en pocos minutos. — owner: PM *(ídem)*
     - **Se refuta si:** actualizar la lista exige corregir a mano o lleva
       más de unos minutos.
   - **9f.** *(retirada el 2026-12-09 al decidir pedir permiso; reactivada
     el 2026-12-15: el PM decidió no pedir permiso a nadie y mostrar los 20
     teléfonos, con baja a pedido)*
     [feature: directorio-desde-el-chat] [viability] Mostrar los
     teléfonos detrás del código, sin consentimiento de cada profesional,
     no genera reclamos ni problemas legales. — owner: PM (con consulta
     legal) *(ídem; ver `product/corrections.md`, 2026-12-09)*
     - **Se refuta si:** un profesional reclama o una consulta legal dice
       que hace falta consentimiento.

**Estado al 2026-12-04:** las pruebas de noviembre terminaron. A2
(planilla compartida) quedó discarded: con la planilla vacía nadie cargó y
con la precargada sólo 1 de 6 editores llegó al mínimo. A3 (paquete de
contactos) sigue sin evidencia y 8a queda abierta. Las creencias 1 y 6
siguen debilitadas: el grupo recibe ~13 pedidos por año y los contesta
rápido, demasiado pocos para medir adopción ahí.

**Lectura del PM, sin probar (2026-12-04):** lo que se pierde en el chat no
es el contacto sino la reputación de cada profesional (lo que los vecinos
dijeron de cómo trabaja). A favor: los que cargaron escribieron reputación,
y en las entrevistas V6 espera ver un contacto recomendado 2 o 3 veces. En
contra: sólo 1 de 10 hace trabajo extra para evaluar, lo negativo no se
publica y una calificación pública expone a quien recomienda
(`product/insights/2026-11-10-1510-entrevistas-evaluar-recomendar-contactos.md`,
`product/insights/2026-11-10-1538-ricardo-ferraro-validacion-web.md`).

**Próxima a atacar: la creencia 9a** (que abran la web cuando necesitan a
alguien, en vez de preguntar en el grupo). Al 2026-12-09: la importación
desde el chat funciona para contactos y rubros (T1); en el prototipo, 3 de
8 vecinos puntuaron solos y 4 pidieron aviso (T2, change, confianza baja).
El PM fijó el foco en encontrar rápido y dejó la reputación opcional.
Requisito para probar la 9a: consentimiento de los profesionales para
mostrar sus teléfonos (hoy 3 de 20).
