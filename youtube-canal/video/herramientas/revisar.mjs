// Saca un fotograma de cada escena de cada reel y los junta en una hoja de contacto.
// Uso: node herramientas/revisar.mjs [r01-sueldo ...] [--punto=0.7]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const punto = Number((args.find((a) => a.startsWith("--punto=")) ?? "--punto=0.7").split("=")[1]);
const elegidos = args.filter((a) => !a.startsWith("--"));
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const reels = fs.readdirSync(path.join(raiz, "src/reels")).filter((d) => fs.existsSync(path.join(raiz, "src/reels", d, "timeline.json")));
const lista = elegidos.length ? elegidos : reels;
const CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const navegador = fs.existsSync(CHROME) ? CHROME : null;

const serveUrl = await bundle({ entryPoint: path.join(raiz, "src/index.ts") });
const dir = path.join(raiz, "out/pruebas");
fs.mkdirSync(dir, { recursive: true });
for (const reel of lista) {
  const tl = JSON.parse(fs.readFileSync(path.join(raiz, "src/reels", reel, "timeline.json"), "utf8"));
  const comp = await selectComposition({ serveUrl, id: `Reel-${reel}`, browserExecutable: navegador });
  const pngs = [];
  for (const e of tl.escenas) {
    const frame = Math.min(tl.total - 1, e.inicio + Math.round(e.duracion * punto));
    const salida = path.join(dir, `${reel}-${String(frame).padStart(5, "0")}.png`);
    await renderStill({ serveUrl, composition: comp, frame, output: salida, scale: 0.3, browserExecutable: navegador });
    pngs.push(salida);
  }
  while (pngs.length % 4) pngs.push(pngs[pngs.length - 1]);
  const filas = [];
  for (let i = 0; i < pngs.length; i += 4) {
    const fila = path.join(dir, `_fila${i}.png`);
    execFileSync("ffmpeg", ["-v", "error", "-y", ...pngs.slice(i, i + 4).flatMap((p) => ["-i", p]), "-filter_complex", "hstack=4", fila]);
    filas.push(fila);
  }
  const hoja = path.join(dir, `hoja-${reel}.png`);
  execFileSync("ffmpeg", ["-v", "error", "-y", ...filas.flatMap((p) => ["-i", p]), "-filter_complex", filas.length > 1 ? `vstack=${filas.length}` : "null", hoja]);
  filas.forEach((f) => fs.unlinkSync(f));
  console.log("hoja:", hoja);
}
