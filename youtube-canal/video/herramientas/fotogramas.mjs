// Renderiza fotogramas sueltos de un reel y los junta en una hoja (varios a la vez, con un solo navegador).
// Uso: node herramientas/fotogramas.mjs <reel> 0 5 12 30 … [--escala=0.3] [--cols=8] [--salida=nombre] [--mudo] [--cada=15 --de=0 --a=300]
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const op = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) ?? `--${n}=${d}`).split("=")[1];
const [reel, ...sueltos] = args.filter((a) => !a.startsWith("--"));
const escala = Number(op("escala", 0.3));
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const browserExecutable = fs.existsSync(CHROME) ? CHROME : null;
const dir = path.join(raiz, "out/pruebas");
fs.mkdirSync(dir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(raiz, "src/index.ts") });
const navegador = await openBrowser("chrome", { browserExecutable });
const composition = await selectComposition({ serveUrl, id: `${args.includes("--mudo") ? "Portada" : "Reel"}-${reel}`, browserExecutable, puppeteerInstance: navegador });
const cada = Number(op("cada", 0));
const frames = sueltos.map(Number);
if (cada) for (let f = Number(op("de", 0)); f < Math.min(Number(op("a", 1e9)), composition.durationInFrames); f += cada) frames.push(f);
const nombre = (fr) => path.join(dir, `_f-${reel}-${fr}.png`);
const cola = [...new Set(frames)];
const lista = [...cola];
await Promise.all(Array.from({ length: 4 }).map(async () => {
  while (cola.length) {
    const fr = cola.shift();
    await renderStill({ serveUrl, composition, frame: fr, output: nombre(fr), scale: escala, browserExecutable, puppeteerInstance: navegador });
  }
}));
await navegador.close({ silent: true });
const cols = Math.min(Number(op("cols", 8)), lista.length);
while (lista.length % cols) lista.push(lista[lista.length - 1]);
const salida = path.join(dir, `${op("salida", `fotogramas-${reel}`)}.png`);
const pos = lista.map((_, k) => `${k % cols ? Array.from({ length: k % cols }, (_, j) => `w${j}`).join("+") : 0}_${Math.floor(k / cols) ? Array.from({ length: Math.floor(k / cols) }, (_, j) => `h${j * cols}`).join("+") : 0}`).join("|");
execFileSync("ffmpeg", ["-v", "error", "-y", ...lista.flatMap((f) => ["-i", nombre(f)]), "-filter_complex", lista.length > 1 ? `xstack=inputs=${lista.length}:layout=${pos}` : "null", salida]);
for (const f of new Set(lista)) fs.rmSync(nombre(f));
console.log("ok", path.relative(raiz, salida));
