// Foto de perfil del canal (800 × 800, la medida que pide YouTube), con y sin el nombre.
// Uso: node herramientas/perfil.mjs → out/perfil.png, out/perfil-sin-texto.png y out/pruebas/perfil-circulos.png
// (esta última simula cómo se ve recortada en círculo a varios tamaños).
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const browserExecutable = fs.existsSync(CHROME) ? CHROME : null;
fs.mkdirSync(path.join(raiz, "out/pruebas"), { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(raiz, "src/index.ts") });
const salidas = [];
for (const [id, nombre] of [["Perfil", "perfil"], ["Perfil-sin-texto", "perfil-sin-texto"]]) {
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  const output = path.join(raiz, "out", `${nombre}.png`);
  await renderStill({ serveUrl, composition, frame: 0, output, browserExecutable });
  salidas.push(output);
  console.log("ok", output);
}

// Vista previa en círculo a 400, 176 y 98 px (canal, página del canal y comentarios).
const prueba = path.join(raiz, "out/pruebas/perfil-circulos.png");
const filtros = [];
const entradas = [];
salidas.forEach((s, i) => {
  entradas.push("-i", s);
  [400, 176, 98].forEach((t) => {
    filtros.push(`[${i}]scale=${t}:${t},format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(hypot(X-${t / 2},Y-${t / 2}),${t / 2}),255,0)',pad=420:420:(420-${t})/2:(420-${t})/2:color=white@0[c${i}${t}]`);
  });
});
const celdas = salidas.flatMap((_, i) => [400, 176, 98].map((t) => `[c${i}${t}]`)).join("");
filtros.push(`${celdas}xstack=inputs=6:layout=0_0|420_0|840_0|0_420|420_420|840_420:fill=white`);
execFileSync("ffmpeg", ["-v", "error", "-y", ...entradas, "-filter_complex", filtros.join(";"), "-frames:v", "1", prueba]);
console.log("ok", prueba);
