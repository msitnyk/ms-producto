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
// Links cortos por ficha: columna 5 de links-ficha.csv (sólo https://)
const cortos = new Map();
const linksPath = path.join(here, "links-ficha.csv");
if (fs.existsSync(linksPath)) {
  fs.readFileSync(linksPath, "utf8").replace(/^﻿/, "").trim().split(/\r?\n/).slice(1).forEach((l) => {
    const c = l.split(",");
    let corto = (c[4] || "").trim();
    if (!corto) return;
    if (!/^https?:\/\//.test(corto)) corto = "https://" + corto; // bit.ly a veces lo muestra sin https://
    corto = corto.replace(/^http:\/\//, "https://");
    if (!/^https:\/\/\S+$/.test(corto)) throw new Error("link corto inválido para " + c[0] + ": " + corto);
    cortos.set(c[0].trim(), corto);
  });
}
const lista = pros.map((p) => {
  const d = dir.find((x) => x.nombre === ORIGEN[p.id]);
  if (!d) throw new Error("falta en el directorio: " + p.id);
  return { ...p, tel: conPermiso.has(p.id) ? d.telefono : null, corto: cortos.get(p.id) || null };
});
console.log("Con permiso: " + lista.filter((p) => p.tel).length + " de " + lista.length);
console.log("Con link corto: " + lista.filter((p) => p.corto).length + " de " + lista.length);

// Normaliza el código igual que la página: sin tildes, mayúsculas, espacios ni "Los" adelante
const normCode = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^(barrio)?(los)?/, "");
const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
const code = normCode(codeArg || "sauces-" + Array.from(getRandomValues(new Uint8Array(6)), (b) => alphabet[b % alphabet.length]).join(""));
if (!code) throw new Error("el código quedó vacío");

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
  if (html.includes("const PROS = [") || !html.includes("async function unlock")) throw new Error("reemplazo fallido");
  fs.writeFileSync(path.join(here, "index.html"), html);
  console.log("Listo: index.html con " + lista.length + " profesionales cifrados.");
  console.log("CÓDIGO DEL BARRIO: " + code);
})();
