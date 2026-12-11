---
name: write-update
description: Redacta un update del trabajo de producto para una persona de la empresa (CEO, Legal, Marketing, Ingeniería…) a partir de lo guardado en product/. Usar cuando el usuario pida un update, un reporte de avance, un status, un resumen para un stakeholder o "contarle a X en qué estamos", aunque no nombre la skill. No usar para mensajes a usuarios, vecinos o clientes.
argument-hint: "[audiencia]"
---

# write-update

Redacta un update corto, basado en `product/`, para que una persona de la
empresa pueda decidir o quedarse tranquila. Escribí en el idioma de la
conversación.

## 1. Preguntar, de a una

Hacé las tres preguntas en este orden, **una por mensaje**, y esperá cada
respuesta. Usá AskUserQuestion si está disponible; si no, opciones numeradas en
texto. Cada pregunta lleva 2 a 4 opciones de ejemplo y la posibilidad de
escribir la propia (AskUserQuestion ya agrega "Other"). Antes de preguntar,
mirá `product/overview.md` para que los ejemplos salgan de este producto.

1. **Para quién es y qué decisión toma o qué le preocupa.** Cada opción junta
   las dos cosas: "CEO: si seguimos invirtiendo", "Legal: datos personales de
   terceros".
2. **Qué le vas a pedir:** una decisión, un recurso, una aprobación o nada. Si
   hay pedido, hace falta saber qué exactamente y para cuándo; si la respuesta
   no lo dice, repreguntá sólo eso.
3. **Qué largo.** Por defecto, dos minutos de lectura: no más de 250 palabras.

Si el usuario ya respondió alguna al invocar la skill, no la repitas. Si dio
sólo una parte (por ejemplo, la audiencia sin qué le preocupa), preguntá lo
que falta.

## 2. Leer product/

| Qué | Dónde suele estar |
|---|---|
| Overview | `product/overview.md` |
| Oportunidad | `product/opportunities/` |
| Pruebas de solución | `product/tests/` |
| Spec | `product/specs/` |
| Plan de exposición | `product/exposure-plans/` |
| Análisis de métricas y de feedback | `product/metrics/`, `product/feedback/`, `product/insights/` |

Las carpetas pueden llamarse distinto: listá `product/` antes de dar algo por
inexistente. Lo que no existe se omite, sin mencionarlo en el update.

- Leé la versión vigente: si una oportunidad o una creencia fue reemplazada,
  contá la actual.
- Si dos archivos se contradicen en un dato que vas a usar, no elijas en
  silencio: avisale al usuario al mostrar el borrador.
- **No inventes datos.** Ni números, ni fechas, ni plazos, ni nombres. Lo que
  falta se le pregunta al usuario o se deja afuera.

## 3. Escribir

```markdown
# Update para {audiencia}: {tema} — {AAAA-MM-DD}

## Qué creíamos
La apuesta, en una o dos líneas.

## Qué aprendimos
Los resultados que le importan a esta persona.

## Qué decidimos
Qué hacemos ahora y por qué.

## Qué pedimos
Un pedido concreto, con plazo. Si no hay: "No necesitamos nada de tu parte."
```

Los títulos van traducidos si la conversación es en otro idioma.

- **Para quien lo lee.** Entra lo que le sirve para decidir, no todo lo que se
  hizo. El mismo trabajo da updates distintos para Legal y para el CEO.
- **Números con su base y su origen.** "0 de 6 vecinos (real)", no "nadie".
  Cada dato dice si es **real** o **sintético**. Lo sintético es una hipótesis
  y nunca se suma con lo real. Respetá el origen declarado en el archivo
  (`provenance`, `source`); si no figura, preguntá.
- **No maquillar.** Si algo no funcionó, se dice, junto con qué se hace. Un
  resultado no concluyente no es ni éxito ni fracaso. Si la prueba se cortó
  antes o se apartó del diseño y eso cambia cuánto se puede confiar en el
  resultado, se dice en media línea.
- **Sin jerga.** Nada de "T4", "creencia 7b", "A2" o "concierge" sin explicar:
  nombrá la cosa ("la planilla compartida"). Sin nombres de archivos.
- **Cuidar los datos personales.** Sin teléfonos ni nombres de participantes
  o terceros, salvo que el usuario lo pida.
- **Largo.** Contá las palabras, sin el título. Si te pasás, recortá
  detalle; no recortes el resultado malo ni el pedido.

## 4. Mostrar y esperar el OK

Mostrá el **borrador completo** en el chat, con la cantidad de palabras.
Aparte, fuera del update, listá las dudas o contradicciones que encontraste y
de qué archivo sale cada dato, para que el usuario pueda verificarlo.

Preguntá si está OK. Si pide cambios, mostrá de nuevo el borrador completo y
volvé a esperar. Pedir cambios no es un OK: no guardes nada hasta que lo
apruebe explícitamente.

## 5. Guardar

Con el OK, guardá el texto aprobado, sin cambios, en
`product/comms/AAAA-MM-DD-{audiencia}.md` (audiencia en minúsculas, sin
acentos y con guiones: `2026-11-25-ceo.md`). Creá la carpeta si no existe. Si
el archivo ya existe, no lo pises: agregá `-2`, `-3`… Pasale el link al
usuario. No hagas commit ni envíes el update.
