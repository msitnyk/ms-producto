---
status: borrador
feature: directorio-desde-el-chat
opportunity: encontrar-sin-preguntar
solutions explored: product/solutions/2026-12-04-1639-encontrar-sin-preguntar.md
solutions tested: product/tests/2026-12-04-1700-encontrar-sin-preguntar.md
---

# Ofidi Los Sauces: la web con los profesionales que el grupo ya se pasó

> **Borrador.** Se escribió antes de que corra T3, la prueba de la creencia
> que más riesgo tiene (que los vecinos abran la web cuando necesitan a
> alguien). Se revisa cuando T3 termine.

## Problema
Cuando un vecino de Los Sauces necesita un profesional, lo que el grupo ya
recomendó está perdido en el chat o en agendas personales, y para
encontrarlo tiene que volver a preguntar. Eso llena el grupo de pedidos
repetidos que molestan a los que leen y le da vergüenza al que pregunta. Lo
dicho de cada profesional ("viene rápido", "cumplidor") también se pierde.
Ahora, porque es la temporada de más pedidos (noviembre a enero, 39% del
año) y la lista ya se puede armar desde el chat sin que nadie la cargue.
> Evidencia: "Le irrita ver mensajes repetitivos todas las semanas pidiendo el mismo servicio básico." — V6, `product/insights/2026-11-10-1510-entrevistas-evaluar-recomendar-contactos.md`
> Evidencia: "Al principio preguntaba mucho y le daba vergüenza porque notaba que algunos se fastidiaban con los pedidos reiterados." — V4, ídem
> Evidencia: 92 pedidos de recomendación en el grupo entre 2019 y 2026, con rubros que se repiten — `product/overview.md` (real)

## Para quién
- **Daniel Ocampo** (primary): el vecino que lee el grupo, casi no escribe y
  hoy busca en su agenda o en el historial. Es quien más se beneficia de
  encontrar sin preguntar.
- **Laura Benítez** (primary): le cuesta preguntar lo que ya se preguntó.
- **Gabriela Montero** (tertiary): administradora del grupo; fija el link y
  puede moderar la web.

## Recorrido del usuario
Daniel Ocampo, desde su punto de vista:
1. **Disparador:** se le tapa el pozo, o se le rompe la cerradura, y
   necesita a alguien rápido. Hoy busca en su agenda y en el historial del
   chat y, si no lo encuentra, piensa si preguntar en el grupo (V1, V6, V8;
   real).
2. Se acuerda del link fijado en el grupo (o lo ve en la descripción) y lo
   abre. *(Supuesto: que se acuerde y lo prefiera a preguntar es la
   creencia 9a, no probada.)*
3. La primera vez ingresa el código del barrio, que está en la descripción
   del grupo. Las siguientes entra directo.
4. Toca el rubro (por ejemplo, Atmosférico) o lo busca por nombre. Ve los
   profesionales que el grupo se pasó, cuántas veces y en qué año fue la
   última.
5. Elige uno, ve el teléfono y lo copia o le escribe por WhatsApp.
6. **Resultado:** tiene el contacto en menos de un minuto, sin haber
   escrito en el grupo y sin esperar a que alguien conteste.
7. Opcional: después de contratarlo, si quiere, le pone estrellas y un
   comentario para el próximo vecino.

## Historias de usuario críticas

### Encontrar un profesional por rubro
Como Daniel Ocampo, quiero ver los profesionales que el grupo ya
recomendó, ordenados por rubro, para encontrar uno sin preguntar en el
grupo.

Criterios de aceptación:
- [ ] Después de ingresar el código, la web muestra la lista de
  profesionales con su rubro.
- [ ] Tocar un rubro deja sólo los profesionales de ese rubro.
- [ ] Buscar por nombre o rubro (sin importar tildes ni mayúsculas) filtra
  la lista mientras se escribe.
- [ ] Cada profesional muestra cuántas veces se lo pasó en el grupo y el año
  de la última vez.
- [ ] Si la búsqueda no encuentra a nadie, se ve un mensaje que lo dice (no
  una pantalla vacía).

Se basa en: `product/insights/2026-11-10-1510-entrevistas-evaluar-recomendar-contactos.md` (rodeo de agenda e historial; dolor de la repetición); T1 en el archivo de pruebas.

### Contactar en un toque
Como Daniel Ocampo, quiero copiar el teléfono o abrir un WhatsApp con el
profesional desde la web, para contactarlo sin pasos de más.

Criterios de aceptación:
- [ ] La ficha de cada profesional muestra su teléfono como texto que se
  puede seleccionar.
- [ ] El botón "Copiar" copia el número; si el teléfono no lo permite, lo
  deja seleccionado y avisa.
- [ ] El botón "WhatsApp" abre un chat con ese número.
- [ ] Un número guardado sin código de país (por ejemplo, 2215570160) abre
  igual el chat correcto.
- [ ] La ficha tiene "Copiar link de esta ficha"; ese link, pegado en el
  grupo, abre directamente la ficha de ese profesional (después del código
  la primera vez). *(Agregado el 2026-12-09 por la crítica de personas:
  que el que responde en el grupo mande la ficha en vez del número.)*

Se basa en: el baseline (respuesta en minutos en el grupo, mediana de 3); la web tiene que ser más rápida que preguntar.

### Entrar con el código del barrio
Como vecino de Los Sauces, quiero entrar con un código que está en la
descripción del grupo, para que sólo los vecinos vean los teléfonos.

Criterios de aceptación:
- [ ] Sin el código, la web no muestra ningún nombre ni teléfono, ni
  siquiera en el código fuente de la página.
- [ ] Con un código incorrecto aparece "Ese código no es. Revisalo en la
  descripción del grupo."
- [ ] Con el código correcto, la lista aparece y el teléfono lo recuerda
  para la próxima vez.
- [ ] Si se cambia el código, quien tenía el viejo vuelve a ver la pantalla
  de ingreso.
- [ ] Sólo se muestra el teléfono de los profesionales que dieron su
  permiso; los demás aparecen con "Teléfono pendiente" y no tienen botón de
  WhatsApp.

Se basa en: restricción de datos de contacto en `product/overview.md` (Ley 25.326); decisión del PM del 2026-12-09, después de la crítica de personas, de pedir permiso a los profesionales (`product/corrections.md`, `product/insights/2026-12-09-1710-critique-directorio-desde-el-chat.md`). El código queda como capa extra.

### Dejar un puntaje, si quiere
Como vecino que acaba de contratar a alguien de la lista, quiero ponerle
estrellas y un comentario, para que el próximo vecino sepa cómo le fue. Es
opcional.

Criterios de aceptación:
- [ ] Desde la ficha se puede poner de 1 a 5 estrellas y, si se quiere, un
  comentario de hasta 600 caracteres.
- [ ] No hace falta puntuar para ver el teléfono ni para usar la web.
- [ ] El puntaje y el comentario se ven para los demás vecinos, sin el
  nombre de quien los dejó ("Un vecino").
- [ ] Cada comentario tiene "Reportar", que avisa a los administradores.

Se basa en: T2 (3 de 8 puntuaron solos; los que lo hicieron habían contratado hace poco) y `product/insights/2026-11-10-1538-ricardo-ferraro-validacion-web.md` (una nota pública expone a quien recomienda; por eso sin nombre).

### Moderar y mantener la lista al día
Como Gabriela Montero, administradora, quiero sacar comentarios fuera de
lugar y profesionales que ya no trabajan, y que la lista sume a los nuevos
que se recomiendan en el grupo, para que la web no envejezca como el chat.

Criterios de aceptación:
- [ ] Un administrador puede borrar un comentario reportado.
- [ ] Un administrador puede dar de baja a un profesional, y deja de
  aparecer en la lista.
- [ ] Hay 2 o 3 administradores; ninguno tiene que cargar profesionales a
  mano.
- [ ] Al reexportar el chat, la lista suma a los profesionales nuevos que se
  pasaron en el grupo desde la última vez, sin repetir los que ya están.

Se basa en: decisión del PM sobre administradores (solución B1) y la restricción "Martín no carga" (`product/overview.md`).

## Hipótesis
Creemos que los vecinos de Los Sauces van a abrir la web fijada en el grupo
cuando necesiten un profesional, en vez de preguntar en el grupo, porque
encuentran el contacto más rápido y sin exponerse a preguntar lo mismo
otra vez.
Estamos equivocados si, en las 4 semanas después de fijarla en temporada
alta, el link tiene menos de 5 clics entre el día 4 y el día 28, o ningún
vecino que no sea Martín manda a otro a la web.

## Alternativas consideradas
Explorado en: `product/solutions/2026-12-04-1639-encontrar-sin-preguntar.md` (y la primera ronda, `product/solutions/2026-11-13-1845-encontrar-sin-preguntar.md`)
- Bot en el grupo — discarded: los vecinos se asustarían de un bot que lee el grupo y no escala.
- Número automático — parked: comparte la base de esta web; vuelve si prefieren preguntar a escribir en otro lado.
- Subgrupo de oficios — parked: con ~13 pedidos al año tendría poca vida.
- Planilla compartida (primera ronda) — discarded: con la planilla precargada, 1 de 6 editores llegó al mínimo.
- Paquete de contactos para la agenda (primera ronda) — sin evidencia (prueba cerrada antes de tiempo).
- Número de WhatsApp atendido por Martín (primera ronda) — parked: Martín no carga ni atiende.

## Probado antes de la especificación
Probado en: `product/tests/2026-12-04-1700-encontrar-sin-preguntar.md`
- T1 importación automática desde el chat — continue (real) · 9b: encuentra a los profesionales con su rubro (41 de 41); la importación de reputaciones quedó afuera por decisión del PM.
- T2 prototipo mostrado a 8 vecinos — change (real, confianza baja, n=8) · creencia 3: 3 de 8 puntuaron solos; el PM dejó el puntaje como opcional.
- T3 web fijada en el grupo — not run (en curso) · 9a.
- riskiest belief not tested (declared): 9a, que la abran cuando necesitan a alguien.

## Supuestos
- [feature: directorio-desde-el-chat] [value] Cuando un vecino necesita un profesional, abre el directorio armado desde el chat en vez de preguntar en el grupo o ir a su agenda. *(creencia 9a; T3 en curso)*
- [feature: directorio-desde-el-chat] [feasibility] El proceso automático arma desde el chat exportado un directorio correcto sin corrección manual. *(creencia 9b; para contactos y rubros, T1 continue)*
- [product] [value] Los vecinos van a alimentar la base, no sólo consultarla. *(creencia 3; T2 change; ya no es condición, el puntaje es opcional)*
- [feature: directorio-desde-el-chat] [usability] Los vecinos entran con el código del barrio sin trabarse: el código no los hace volver a preguntar en el grupo. *(creencia 9c)*
- [feature: directorio-desde-el-chat] [value] La mayoría de los teléfonos de la lista siguen andando: al menos 16 de 20 atienden o responden. *(creencia 9d)*
- [feature: directorio-desde-el-chat] [feasibility] Reexportar el chat cada tanto mantiene la lista al día sin que nadie cargue a mano: lo hace un administrador en pocos minutos. — owner: PM *(creencia 9e)*
- ~~[feature: directorio-desde-el-chat] [viability] Mostrar los teléfonos detrás del código, sin consentimiento de cada profesional, no genera reclamos ni problemas legales.~~ *(creencia 9f, retirada el 2026-12-09: se pide permiso a cada profesional)*
