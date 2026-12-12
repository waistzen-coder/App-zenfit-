// Servidor local para probar PliegoYa sin desplegar:
//   ANTHROPIC_API_KEY=... PLIEGOYA_SECRETO=... node scripts/servidor.js   →  http://localhost:3000
// Imita lo que hace Vercel: sirve public/ y pasa /api/* a las funciones.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import analizar from "../api/analizar.js";
import memoria from "../api/memoria.js";
import codigo from "../api/codigo.js";
import estado from "../api/estado.js";

const RAIZ = fileURLToPath(new URL("../public/", import.meta.url));
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png" };
const RUTAS = { "/api/analizar": analizar, "/api/memoria": memoria, "/api/codigo": codigo, "/api/estado": estado };

function adaptar(res) {
  res.status = (codigo) => ((res.statusCode = codigo), res);
  res.json = (datos) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(datos));
    return res;
  };
  return res;
}

export function crearServidor(opciones = {}) {
  return createServer(async (req, res) => {
    adaptar(res);
    const ruta = new URL(req.url, "http://localhost").pathname;
    const funcion = RUTAS[ruta];
    if (funcion) {
      const trozos = [];
      for await (const t of req) trozos.push(t);
      req.body = Buffer.concat(trozos).toString("utf8");
      return funcion(req, res, opciones);
    }
    const archivo = normalize(join(RAIZ, ruta === "/" ? "index.html" : ruta));
    try {
      if (!archivo.startsWith(RAIZ)) throw new Error("fuera de public/");
      const contenido = await readFile(archivo);
      res.setHeader("Content-Type", TIPOS[extname(archivo)] || "application/octet-stream");
      res.end(contenido);
    } catch {
      res.status(404).end("No encontrado");
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const puerto = Number(process.env.PORT) || 3000;
  crearServidor().listen(puerto, () => console.log(`PliegoYa en http://localhost:${puerto}`));
}
