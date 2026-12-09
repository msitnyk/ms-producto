// T1 · Importación automática del chat al directorio (creencia 9b).
// Uso: node importar.js <carpeta-del-chat-exportado> <candidatos.csv> <carpeta-de-salida>
// Una sola corrida, sin corrección manual. La salida tiene datos personales:
// va a una carpeta fuera del control de versiones.
const fs = require("fs");
const path = require("path");

const [chatDir, candidatosCsv, outDir] = process.argv.slice(2);
if (!chatDir || !candidatosCsv || !outDir) {
  console.error("uso: node importar.js <chatDir> <candidatos.csv> <outDir>");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

// ---------- 1. Mensajes ----------
const txtFile = fs.readdirSync(chatDir).find((f) => f.endsWith(".txt"));
const raw = fs.readFileSync(path.join(chatDir, txtFile), "utf8").replace(/^﻿/, "");
const head = /^(\d{1,2})\/(\d{1,2})\/(\d{2}),? (\d{1,2}):(\d{2})[\s ]?([ap])\.[\s ]?m\.\s-\s(.*)$/;
const msgs = [];
raw.split(/\r?\n/).forEach((line, idx) => {
  const m = line.match(head);
  if (m) {
    const [, d, mo, y, h, mi, ap, rest] = m;
    let hh = +h % 12 + (ap === "p" ? 12 : 0);
    const date = new Date(2000 + +y, +mo - 1, +d, hh, +mi);
    const c = rest.indexOf(": ");
    if (c < 0) return msgs.push({ line: idx + 1, date, author: null, text: rest, system: true });
    msgs.push({ line: idx + 1, date, author: rest.slice(0, c).trim(), text: rest.slice(c + 2).replace(/‎/g, "") });
  } else if (msgs.length) {
    msgs[msgs.length - 1].text += "\n" + line;
  }
});
const chat = msgs.filter((m) => !m.system);

// ---------- 2. Rubros ----------
// Orden importa: el primero que matchea gana como principal, pero se guardan todos.
const RUBROS = [
  ["Car wash/lavadero", /lavadero|car ?wash|lava ?autos|lavado de auto/i],
  ["Atmosferico", /atmosf|desagot/i],
  ["Pozos/pozero", /pozero|perforaci/i],
  ["Bombas", /bomba|bobinad/i],
  ["Cerrajeria", /cerraj/i],
  ["Contenedores", /contenedor/i],
  ["Volquetes", /volquet/i],
  ["Electricistas", /electric/i],
  ["Plomeria/piletas", /plomer|pileter|pileta|piscina/i],
  ["Jardineria/poda/cesped", /jardin|poda|parquer|pasto|c[eé]sped|desmalez/i],
  ["Gasista", /gasista|\bgas\b/i],
  ["Albañileria", /alba[ñn]il/i],
  ["Pintura", /pintor|pintura/i],
  ["Herreria", /herrer/i],
  ["Carpinteria", /carpinter/i],
  ["Techos", /techista|zinguer|\btecho/i],
  ["Aire acondicionado", /aire acond|refriger/i],
  ["Fumigacion", /fumig|plaga/i],
  ["Domestica/limpieza", /dom[eé]stic|limpieza|empleada/i],
  ["Alambrados", /alambr/i],
  ["Vidrieria", /vidri/i],
  ["Fletes/mudanzas", /flete|mudanz/i],
  ["Comida", /pizza|empanad|delicias|comida|pasta|panader|sandwich|s[aá]ng|helad|asado|rotiser/i],
];
const rubrosDe = (s) => RUBROS.filter(([, re]) => re.test(s || "")).map(([r]) => r);

// ---------- 3. Teléfonos y tarjetas ----------
const digits = (s) => (s || "").replace(/\D/g, "");
const key8 = (s) => { const d = digits(s); return d.length >= 8 ? d.slice(-8) : null; };
function leerVcf(file) {
  const p = path.join(chatDir, file);
  if (!fs.existsSync(p)) return null;
  const t = fs.readFileSync(p, "utf8");
  const fn = (t.match(/^FN:(.*)$/m) || [])[1];
  const tels = [...t.matchAll(/TEL[^:]*:(.*)$/gm)].map((m) => m[1].trim());
  return { fn: fn ? fn.trim() : file.replace(/\.vcf$/i, ""), tels };
}

// ---------- 4. Eventos de recomendación ----------
const PEDIDO = /alguien (tiene|conoce|me pasa|sabe)|tienen (para|el|un|algun)|me (pasan|recomiendan|pasar[ií]an)|necesito (un|una)|busco (un|una)|recomiend[ae]n\b.*\?|\?$/i;
const TEL_TXT = /(\+?54[\s-]?9?[\s-]?)?(\(?\d{2,4}\)?[\s-]?)?\d{2,4}[\s-]?\d{2}[\s-]?\d{2,4}/g;
const eventos = [];
chat.forEach((m, i) => {
  const vcfs = [...m.text.matchAll(/([^\n]*?\.vcf) \(archivo adjunto\)/gi)].map((x) => x[1].trim());
  vcfs.forEach((f) => {
    const v = leerVcf(f);
    if (!v || !v.tels.length) return;
    eventos.push({ i, tipo: "tarjeta", nombre: v.fn, tel: v.tels[0], archivo: f, autor: m.author });
  });
  if (!vcfs.length && !PEDIDO.test(m.text)) {
    const nums = (m.text.match(TEL_TXT) || []).filter((n) => digits(n).length >= 10);
    nums.forEach((n) => {
      const antes = m.text.split(n)[0].replace(/\n/g, " ").trim().split(/\s+/).slice(-5).join(" ");
      eventos.push({ i, tipo: "texto", nombre: antes || "(sin nombre)", tel: n, autor: m.author });
    });
  }
});

// Rubro de cada evento: nombre de la tarjeta; si no, el pedido previo (hasta 15
// mensajes / 48 h antes) o el texto del propio mensaje y los 2 siguientes del autor.
function rubroEvento(e) {
  const r = rubrosDe(e.nombre);
  if (r.length) return { rubros: r, fuente: "nombre" };
  const own = [chat[e.i], ...chat.slice(e.i + 1, e.i + 3).filter((m) => m.author === e.autor)];
  const r2 = rubrosDe(own.map((m) => m.text).join(" "));
  if (r2.length) return { rubros: r2, fuente: "mensaje" };
  for (let j = e.i - 1; j >= Math.max(0, e.i - 15); j--) {
    if (chat[e.i].date - chat[j].date > 48 * 3600e3) break;
    if (PEDIDO.test(chat[j].text)) {
      const r3 = rubrosDe(chat[j].text);
      if (r3.length) return { rubros: r3, fuente: "pedido previo" };
    }
  }
  return { rubros: ["Sin rubro"], fuente: "ninguna" };
}

// ---------- 5. Agrupar por profesional (teléfono) ----------
const profs = new Map();
eventos.forEach((e) => {
  const k = key8(e.tel);
  if (!k) return;
  const { rubros, fuente } = rubroEvento(e);
  if (!profs.has(k)) profs.set(k, { k, nombres: new Set(), tel: e.tel, rubros: new Map(), eventos: [], frases: [] });
  const p = profs.get(k);
  p.nombres.add(e.nombre);
  rubros.forEach((r) => p.rubros.set(r, (p.rubros.get(r) || 0) + (fuente === "nombre" ? 3 : 1)));
  p.eventos.push({ linea: chat[e.i].line, fecha: chat[e.i].date, autor: e.autor, tipo: e.tipo, fuenteRubro: fuente });
  e.prof = p;
});

// ---------- 6. Frases de reputación ----------
const REPUT = /recomiend|recomendable|buen[oa]s?\b|buen[ií]sim|excelente|genio|cumplid|responsab|prolij|puntual|r[aá]pid|confiable|honest|impecable|barat|car[oa]\b|precio|cobra|de confianza|s[uú]per|muy bien|un lujo|serio|amable|atent|trabaja bien|labura|lo mejor|10 puntos|me sirvi[oó]|qued[eé] (muy )?conforme|no viene|no vino|no cumpl|no lo recomiendo|un desastre/i;
const usados = new Set();
eventos.forEach((e) => {
  if (!e.prof) return;
  const t0 = chat[e.i].date;
  for (let j = Math.max(0, e.i - 2); j <= Math.min(chat.length - 1, e.i + 8); j++) {
    const m = chat[j];
    if (Math.abs(m.date - t0) > 6 * 3600e3) continue;
    if (/\.vcf \(archivo adjunto\)/i.test(m.text) && j !== e.i) continue;
    const txt = m.text.replace(/[^\n]*\.vcf \(archivo adjunto\)/gi, "").trim();
    if (!txt || txt.length > 400 || /\?\s*$/.test(txt) || PEDIDO.test(txt) || !REPUT.test(txt)) continue;
    // si hay otro evento más cerca, la frase es de ese
    const cercano = eventos.filter((x) => x.prof && Math.abs(x.i - j) < Math.abs(e.i - j)).length;
    if (cercano) continue;
    const id = j + "|" + e.prof.k;
    if (usados.has(id)) continue;
    usados.add(id);
    e.prof.frases.push({ linea: m.line, fecha: m.date, autor: m.author, texto: txt.replace(/\n/g, " ") });
  }
});

// ---------- 7. Salida del directorio ----------
const lista = [...profs.values()].map((p) => {
  const rubros = [...p.rubros.entries()].sort((a, b) => b[1] - a[1]).map(([r]) => r);
  const recomendadores = new Set(p.eventos.map((e) => e.autor));
  return {
    nombre: [...p.nombres][0], alias: [...p.nombres].slice(1), telefono: p.tel, clave: p.k,
    rubro: rubros[0], otrosRubros: rubros.slice(1), vecesCompartido: p.eventos.length,
    vecinosQueLoPasaron: recomendadores.size, fuenteRubro: p.eventos[0].fuenteRubro,
    soloTexto: p.eventos.every((e) => e.tipo === "texto"), frases: p.frases,
    primera: p.eventos[0].fecha, ultima: p.eventos[p.eventos.length - 1].fecha,
  };
}).sort((a, b) => a.rubro.localeCompare(b.rubro) || b.vecesCompartido - a.vecesCompartido);
fs.writeFileSync(path.join(outDir, "directorio.json"), JSON.stringify(lista, null, 2));
const fmt = (d) => d.toISOString().slice(0, 10);
let md = "# Directorio importado del chat (T1, sin corrección manual)\n\n";
let rub = null;
lista.forEach((p) => {
  if (p.rubro !== rub) { rub = p.rubro; md += `\n## ${rub}\n\n`; }
  md += `- **${p.nombre}**${p.alias.length ? " (también: " + p.alias.join("; ") + ")" : ""} · ${p.telefono} · compartido ${p.vecesCompartido} vez/veces por ${p.vecinosQueLoPasaron} vecino(s) · ${fmt(p.primera)} a ${fmt(p.ultima)}${p.soloTexto ? " · sólo por texto" : ""}\n`;
  p.frases.forEach((f) => (md += `  - "${f.texto}" — ${f.autor}, ${fmt(f.fecha)} (línea ${f.linea})\n`));
});
fs.writeFileSync(path.join(outDir, "directorio.md"), md);

// ---------- 8. Cobertura contra los 41 candidatos ----------
const csv = fs.readFileSync(candidatosCsv, "utf8").replace(/^﻿/, "").trim().split(/\r?\n/);
const cand = csv.slice(1).map((l) => (l.match(/"([^"]*)"/g) || []).map((s) => s.slice(1, -1)));
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
let encontrados = 0, rubroOk = 0;
const cob = [["Candidato", "Encontrado", "Cómo", "Rubro esperado", "Rubro extraído", "Rubro correcto"]];
cand.forEach(([name, phone, cats]) => {
  const esperados = cats.split(";").map((s) => s.trim());
  let p = key8(phone) && lista.find((x) => x.clave === key8(phone));
  let como = p ? "teléfono" : "";
  if (!p) {
    const tok = norm(name).split(/[^a-z]+/).filter((t) => t.length > 3);
    p = lista.find((x) => [x.nombre, ...x.alias].some((n) => tok.length && tok.every((t) => norm(n).includes(t))));
    como = p ? "nombre" : "";
  }
  const extraidos = p ? [p.rubro, ...p.otrosRubros] : [];
  const ok = p && esperados.some((r) => extraidos.includes(r));
  if (p) encontrados++;
  if (ok) rubroOk++;
  cob.push([name, p ? "sí" : "no", como, cats, extraidos.join("; "), ok ? "sí" : "no"]);
});
const toCsv = (rows) => rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
fs.writeFileSync(path.join(outDir, "cobertura.csv"), "﻿" + toCsv(cob));

// ---------- 9. Muestra de 20 frases para que revise el PM (semilla fija) ----------
const todas = lista.flatMap((p) => p.frases.map((f) => ({ ...f, prof: p.nombre, rubro: p.rubro })));
let seed = 20261204;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pool = [...todas];
const muestra = [];
while (muestra.length < 20 && pool.length) muestra.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
const mu = [["#", "Línea del chat", "Fecha", "Frase", "Autor según el proceso", "Profesional según el proceso", "Rubro", "¿Es reputación? (sí/no)", "¿Profesional correcto? (sí/no)", "¿Autor correcto? (sí/no)", "Notas"]];
muestra.forEach((f, n) => mu.push([n + 1, f.linea, fmt(f.fecha), f.texto, f.autor, f.prof, f.rubro, "", "", "", ""]));
fs.writeFileSync(path.join(outDir, "muestra-atribucion.csv"), "﻿" + toCsv(mu));

// ---------- 10. Resumen (sin datos personales) ----------
const resumen = {
  mensajes: chat.length, eventosRecomendacion: eventos.length,
  eventosTarjeta: eventos.filter((e) => e.tipo === "tarjeta").length,
  eventosTexto: eventos.filter((e) => e.tipo === "texto").length,
  profesionales: lista.length, porRubro: lista.reduce((a, p) => ((a[p.rubro] = (a[p.rubro] || 0) + 1), a), {}),
  conFrases: lista.filter((p) => p.frases.length).length, frases: todas.length,
  soloTexto: lista.filter((p) => p.soloTexto).length,
  candidatos: cand.length, encontrados, rubroCorrecto: rubroOk, muestra: muestra.length,
};
fs.writeFileSync(path.join(outDir, "resumen.json"), JSON.stringify(resumen, null, 2));
console.log(JSON.stringify(resumen, null, 2));
