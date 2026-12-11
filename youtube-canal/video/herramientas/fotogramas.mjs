// Pone en fila varios fotogramas concretos de un reel, para revisar un momento (por ejemplo el gancho).
// Uso: node herramientas/fotogramas.mjs r02-cerveza 0 4 10 60   → out/pruebas/fotogramas-r02-cerveza.png
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const [reel, ...frames] = process.argv.slice(2);
if (!reel || !frames.length) {
  console.error("Uso: node herramientas/fotogramas.mjs <reel> <fotograma> [fotograma…]");
  process.exit(1);
}
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const browserExecutable = fs.existsSync(CHROME) ? CHROME : null;
const dir = path.join(raiz, "out/pruebas");
fs.mkdirSync(dir, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(raiz, "src/index.ts") });
const composition = await selectComposition({ serveUrl, id: `Reel-${reel}`, browserExecutable });
const pngs = [];
for (const fr of frames) {
  const output = path.join(dir, `_f-${reel}-${fr}.png`);
  await renderStill({ serveUrl, composition, frame: Number(fr), output, scale: 0.3, browserExecutable });
  pngs.push(output);
}
const salida = path.join(dir, `fotogramas-${reel}.png`);
execFileSync("ffmpeg", ["-v", "error", "-y", ...pngs.flatMap((p) => ["-i", p]), "-filter_complex", pngs.length > 1 ? `hstack=${pngs.length}` : "null", salida]);
for (const p of pngs) fs.rmSync(p);
console.log("ok", path.relative(raiz, salida));
