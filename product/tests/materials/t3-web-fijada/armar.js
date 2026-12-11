// Arma index.html desde plantilla.html con la lista de profesionales cifrada con el código del barrio.
// Uso: node armar.js <directorio.json de T1> [codigo]
// Si no se pasa código, genera uno. El código NO se guarda en ningún archivo: anotarlo.
const fs = require("fs");
const path = require("path");
const { webcrypto } = require("crypto");
const subtle = webcrypto.subtle;
const getRandomValues = (a) => webcrypto.getRandomValues(a);

const [dirJson, codeArg] = process.argv.slice(2);
const here = __dirname;
let html = fs.readFileSync(path.join(here, "plantilla.html"), "utf8");

// Los 20 de la plantilla, con el nombre de origen en el directorio de T1
const ORIGEN = {
  modesto: "Modesto Viejo", valenti: "Valenti", maurio: "Maurio Camion", wilmar: "Wilmar Jardinero",
  cristian: "Cristian Jardinero", petrica: "Petrica Camion", estrella: "Camión atmosférico La Estrella",
  rodriguez: "Contenedores Rodriguez", julio: "CERRAJERIA JULIO CITY BELL CITY BELL", maxi: "Maxi Casi Huevos",
  lalo: "Volquetes Lalo", juanjo: "Juanjo Herrajes Cmno Belg", lescano: "Luis Lescano - Bomba Sumergible",
  eze: "Eze Lavadero", cesar: "Electricista Cesar", antonio: "Antonio Reigembor", yos: "Yos Jardinero",
  cristianpoda: "Cristian Poda", jorge: "Casi Jorge Pileta", pablo: "Pablo Plomero",
};
const arr = html.match(/const PROS = (\[[\s\S]*?\n\]);/);
if (!arr) throw new Error("no encontré PROS en la plantilla");
const pros = eval(arr[1]);
const dir = JSON.parse(fs.readFileSync(dirJson, "utf8"));
// Permisos: sólo se incluye el teléfono de quien respondió "sí" en permisos.csv
const permisosTxt = fs.readFileSync(path.join(here, "permisos.csv"), "utf8").replace(/^﻿/, "");
const conPermiso = new Set(permisosTxt.trim().split(/\r?\n/).slice(1)
  .map((l) => l.split(","))
  .filter((c) => (c[4] || "").trim().toLowerCase().startsWith("sí"))
  .map((c) => c[0].trim()));
const lista = pros.map((p) => {
  const d = dir.find((x) => x.nombre === ORIGEN[p.id]);
  if (!d) throw new Error("falta en el directorio: " + p.id);
  return { ...p, tel: conPermiso.has(p.id) ? d.telefono : null };
});
console.log("Con permiso: " + lista.filter((p) => p.tel).length + " de " + lista.length);

const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
const code = (codeArg || "sauces-" + Array.from(getRandomValues(new Uint8Array(6)), (b) => alphabet[b % alphabet.length]).join("")).trim().toLowerCase();

(async () => {
  const enc = new TextEncoder();
  const salt = getRandomValues(new Uint8Array(16));
  const iv = getRandomValues(new Uint8Array(12));
  const base = await subtle.importKey("raw", enc.encode(code), "PBKDF2", false, ["deriveKey"]);
  const key = await subtle.deriveKey({ name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const ct = new Uint8Array(await subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(JSON.stringify(lista))));
  const b64 = (u) => Buffer.from(u).toString("base64");
  const DATA = JSON.stringify({ salt: b64(salt), iv: b64(iv), ct: b64(ct), it: 310000 });

  html = html.replace(arr[0], "let PROS = [];\nconst DATA = " + DATA + ";");
  html = html.replace(
    "const p = PROS.find((x) => x.id === id); open = id; pick = 0;",
    `const p = PROS.find((x) => x.id === id); open = id; pick = 0;
  $("d-tel").textContent = p.tel || "Teléfono pendiente";
  $("d-copy").hidden = !p.tel; $("d-wa").hidden = !p.tel;
  if (p.tel) { let wa = p.tel.replace(/\\D/g, ""); if (!wa.startsWith("54")) wa = "549" + wa; $("d-wa").href = "https://wa.me/" + wa; }`
  );
  html = html.replace(
    "renderChips(); renderList();\n</script>",
    `$("d-copy").onclick = () => {
  const t = $("d-tel").textContent;
  try { navigator.clipboard.writeText(t).then(() => toast("Teléfono copiado"), () => selectTel()); } catch (e) { selectTel(); }
};
function selectTel() { const r = document.createRange(); r.selectNodeContents($("d-tel")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast("Teléfono seleccionado: copialo"); }
const CODE_KEY = "ofidi-sauces-codigo";
async function unlock(code) {
  const dec = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code.trim().toLowerCase()), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: dec(DATA.salt), iterations: DATA.it, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: dec(DATA.iv) }, key, dec(DATA.ct));
  PROS = JSON.parse(new TextDecoder().decode(plain));
  $("gate").hidden = true; $("app").hidden = false;
  renderChips(); renderList(); openFromHash();
}
$("gate").addEventListener("submit", async (e) => {
  e.preventDefault(); $("err").hidden = true; $("go").disabled = true;
  const c = $("code").value;
  try { await unlock(c); try { localStorage.setItem(CODE_KEY, c); } catch (x) {} }
  catch (x) { $("err").hidden = false; }
  $("go").disabled = false;
});
(async () => { let c = null; try { c = localStorage.getItem(CODE_KEY); } catch (x) {} if (c) { try { await unlock(c); } catch (x) {} } })();
</script>`
  );
  if (html.includes("const PROS = [") || !html.includes("async function unlock")) throw new Error("reemplazo fallido");
  fs.writeFileSync(path.join(here, "index.html"), html);
  console.log("Listo: index.html con " + lista.length + " profesionales cifrados.");
  console.log("CÓDIGO DEL BARRIO: " + code);
})();
