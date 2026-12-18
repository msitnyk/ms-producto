---
spec: product/specs/2026-12-09-1702-directorio-desde-el-chat.md
feature: directorio-desde-el-chat
---

# Plan de exposición: Ofidi Los Sauces (`directorio-desde-el-chat`)

**Hipótesis que resuelve** (de la especificación, textual): Creemos que los vecinos de Los Sauces van a abrir la web fijada en el grupo cuando necesiten un profesional, en vez de preguntar en el grupo, porque encuentran el contacto más rápido y sin exponerse a preguntar lo mismo otra vez. Estamos equivocados si, en las 4 semanas después de fijarla en temporada alta, el link tiene menos de 5 clics entre el día 4 y el día 28, o ningún vecino que no sea Martín manda a otro a la web.

## Secuencia de creencias
1. Los vecinos abren la web cuando necesitan a alguien, en vez de preguntar en el grupo (creencia 9a). Si no se sostiene, las siguientes no importan.
2. Los vecinos siguen volviendo a la web pasado el primer mes, porque encuentran también lo que se recomendó hace poco en el grupo.
3. Los vecinos que contrataron a alguien de la lista marcan "Me sirvió" cuando ven que a otros vecinos también les sirvió (creencia 3, ahora opcional; desde el 2026-12-11 con "Me sirvió" en lugar de estrellas).

## Nivel 1: La lista fijada en el grupo
- **Qué se revela:** la web con el código del barrio y el diseño de historias: los 20 profesionales más compartidos, rubros como historias, lista con botón de WhatsApp en cada fila, buscador, ficha con teléfono, "Copiar" y link propio, y "Guardados"; link fijado en el grupo y en su descripción. "Me sirvió" y los comentarios existen pero sólo se guardan en el teléfono de cada vecino. Siguen sin revelarse: "Me sirvió" y comentarios compartidos, moderación y actualización desde el chat.
- **Creencia:** cuando un vecino necesita un profesional, abre la web en vez de preguntar en el grupo.
- **Audiencia:** el grupo de WhatsApp de Los Sauces (44 casas).
- **Duración:** 4 semanas desde que se fija, en temporada alta (es T3 en `product/tests/2026-12-04-1700-encontrar-sin-preguntar.md`).
- **Validación:** **Avanzar si:** 15 clics o más entre el día 4 y el 28, y al menos un vecino que no es Martín manda a otro a la web. **Detenerse si:** menos de 5 clics en ese período, o ningún vecino que no es Martín manda a otro a la web. Cuentan los clics del link fijado.
- **Señales secundarias (sin umbral):** clics en los links de ficha (visitas referidas), clics únicos si el acortador los da, y pedidos nuevos en el grupo contra las mismas semanas de años anteriores.

## Nivel 2: La lista que se actualiza sola
- **Qué se revela:** todo lo del Nivel 1, y además los profesionales que se recomiendan en el grupo aparecen en la web al reexportar el chat, marcados como "Nuevo"; los 2 o 3 administradores pueden dar de baja profesionales. Siguen sin revelarse: "Me sirvió" y comentarios compartidos.
- **Creencia:** los vecinos siguen volviendo a la web pasado el primer mes, porque encuentran también lo que se recomendó hace poco.
- **Audiencia:** el mismo grupo.
- **Duración:** 3 semanas, con al menos una reexportación del chat en ese tiempo.
- **Validación:** **Avanzar si:** al menos 10 clics en el período y al menos un pedido del grupo resuelto con un profesional que entró por la reexportación. **Detenerse si:** menos de 3 clics (fue curiosidad del primer mes y el grupo volvió a su costumbre), o hubo pedidos de un rubro con un profesional nuevo y ninguno se resolvió con uno de ellos. **Extender si:** no hubo ningún pedido así; se suman 3 semanas una sola vez y, si tampoco aparece, se decide sólo con los clics.
- **Cómo se atribuye:** cada profesional nuevo lleva la fecha y la reexportación en la que entró, y su propio link de ficha. Si resolvió un pedido se confirma en el chat o preguntándole al vecino: los clics no lo prueban.

## Nivel 3: "Me sirvió" y comentarios que ven todos
- **Qué se revela:** todo lo anterior, y además a cuántos vecinos les sirvió cada profesional y los comentarios, visibles para todos, sin el nombre de quien los deja ("Un vecino"); "Reportar" en cada comentario, y los administradores pueden borrar los reportados.
- **Creencia:** los vecinos que contrataron a alguien de la lista marcan "Me sirvió" cuando ven que otros vecinos también lo hacen.
- **Audiencia:** el mismo grupo.
- **Duración:** 3 semanas.
- **Validación:** **Avanzar si:** al menos 4 casas distintas marcan "Me sirvió". **Detenerse si:** 1 casa o ninguna; "Me sirvió" se saca o queda en segundo plano y la web sigue sólo como lista.
- **Señal secundaria (sin umbral):** clics por semana contra los del Nivel 2. Si bajan, revisar si "Me sirvió" y los comentarios molestan; también puede ser el fin de la temporada.

## Mecanismo de revelación
Se recomienda **incremental**: publicar cada nivel cuando está listo, sin interruptores. Motivo: los tres niveles tienen la misma audiencia (el grupo entero) y la web es una página que se vuelve a publicar en el mismo link; ningún nivel necesita mostrar algo a una parte del barrio y no al resto. La decisión final es de quien construya la web.

## Validaciones en paralelo
- **Teléfonos sin permiso (creencia 9f):** se muestran los 20 teléfonos tal como se compartieron en el grupo, sin pedir permiso, y se saca a quien lo pida (`bajas.csv`). Decisión del PM del 2026-12-15, que revierte la del 2026-12-09. Vigilar reclamos de profesionales durante el Nivel 1.
- **Teléfonos vigentes (creencia 9d):** al no pedir permiso, nadie verifica antes qué números siguen andando. Se anota cuando un vecino avisa que un número no anda; si fallan varios, el Nivel 1 puede fallar por eso y no por la idea.
- **Reexportación (creencia 9e):** medir cuánto tarda una reexportación de punta a punta antes del Nivel 2.

## Preguntas abiertas para el equipo de producto
- "Me sirvió" y los comentarios compartidos del Nivel 3 necesitan una web con base de datos: la página actual no puede guardarlos para todos, porque los vecinos no tienen cuenta en claude.ai. ¿Quién la construye y dónde se aloja?
- Hay pocos pedidos (unos 13 por año, unos 5 por temporada), y el Nivel 3 cae en febrero, fuera de la temporada alta. ¿Se acepta medir con tan poco volumen o se estira la duración?
- ¿Quiénes son los 2 o 3 administradores? ¿Gabriela, como administradora del grupo, acepta el rol?
- ¿El código se cambia cada tanto? Si se cambia, todos los vecinos lo vuelven a ingresar.
