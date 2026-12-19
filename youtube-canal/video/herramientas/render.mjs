// Renderiza los reels finales (MP4) y sus portadas (PNG) en out/.
// Uso: node herramientas/render.mjs [r01-sueldo ...]   (sin argumentos: todos)
// Antes: python herramientas/voz.py todos  y  python herramientas/musica.py
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const elegidos = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const reels = fs.readdirSync(path.join(raiz, "src/reels")).filter((d) => fs.existsSync(path.join(raiz, "src/reels", d, "timeline.json")));
const lista = elegidos.length ? elegidos : reels;
const CHROME = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const navegador = fs.existsSync(CHROME) ? CHROME : null;

for (const falta of ["public/musica/fondo.wav", "public/sfx/pop.wav"]) {
  if (!fs.existsSync(path.join(raiz, falta))) throw new Error(`Falta ${falta}: ejecuta antes python herramientas/musica.py`);
}

const serveUrl = await bundle({ entryPoint: path.join(raiz, "src/index.ts") });
const out = path.join(raiz, "out");
fs.mkdirSync(out, { recursive: true });

for (const reel of lista) {
  if (!fs.existsSync(path.join(raiz, "public", reel, "voz"))) throw new Error(`Falta la voz de ${reel}: ejecuta antes python herramientas/voz.py ${reel}`);
  const t0 = Date.now();
  const comp = await selectComposition({ serveUrl, id: `Reel-${reel}`, browserExecutable: navegador });
  const mp4 = path.join(out, `${reel}.mp4`);
  let ultimo = -1;
  await renderMedia({
    serveUrl, composition: comp, codec: "h264", outputLocation: mp4, crf: 20, pixelFormat: "yuv420p",
    imageFormat: "jpeg", jpegQuality: 92, audioBitrate: "192k", browserExecutable: navegador,
    onProgress: ({ progress }) => {
      const p = Math.floor(progress * 10);
      if (p !== ultimo) { ultimo = p; console.log(`${reel}: ${p * 10}%`); }
    },
  });
  // Los reels POV llevan explosiones y música de tensión: se normaliza el audio (-15 LUFS, pico -1,5 dB) sin tocar la imagen.
  const guion = JSON.parse(fs.readFileSync(path.join(raiz, "src/reels", reel, "guion.json"), "utf8"));
  if (guion.musica) {
    const tmp = mp4.replace(/\.mp4$/, "-n.mp4");
    execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", mp4, "-c:v", "copy", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", tmp]);
    fs.renameSync(tmp, mp4);
  }
  const portada = await selectComposition({ serveUrl, id: `Portada-${reel}`, browserExecutable: navegador });
  const png = path.join(out, `${reel}-portada.png`);
  await renderStill({ serveUrl, composition: portada, frame: 30, output: png, browserExecutable: navegador });
  console.log(`LISTO ${reel}: ${mp4} + portada (${Math.round((Date.now() - t0) / 1000)} s)`);
}
