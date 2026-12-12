// POST /api/memoria  { texto, analisis, empresa, codigo }  →  texto Markdown en streaming
import { comprobarCodigo, datosEmpresa, ErrorPliego, ipDe, limitar, redactarMemoria, validarTexto } from "../lib/pliego.js";
import { responderError, tokenOidc } from "./analizar.js";

export const config = { maxDuration: 300 };

export default async function handler(req, res, opciones = {}) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Usa POST." });
  }
  let cuerpo;
  try {
    cuerpo = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const codigo = comprobarCodigo(cuerpo.codigo, opciones.secreto ?? process.env.PLIEGOYA_SECRETO);
    validarTexto(cuerpo.texto);
    datosEmpresa(cuerpo.empresa);
    limitar(`memoria:${ipDe(req)}`, { maximo: 3, mensaje: "Has pedido varias memorias seguidas. Espera una hora y vuelve a intentarlo." });
    // Cada borrador pagado admite hasta 3 intentos (por si se corta). El contador vive en la
    // memoria del servidor: frena el uso repetido casual, no es un control contable.
    limitar(`codigo:${cuerpo.codigo.trim().split(".")[1]}`, {
      maximo: Math.max(1, Number(codigo.m) || 1) * 3,
      ventanaMs: 32 * 86_400_000,
      mensaje: "Este código ya se ha usado todas las veces que permite. Escríbenos si se cortó la redacción.",
    });
  } catch (error) {
    return responderError(res, error);
  }

  res.status(200);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Accel-Buffering", "no");
  try {
    for await (const trozo of redactarMemoria(cuerpo.texto, cuerpo.analisis, cuerpo.empresa, { oidc: tokenOidc(req), ...opciones })) {
      res.write(trozo);
    }
  } catch (error) {
    // La cabecera ya salió: avisamos dentro del texto con una marca que la web reconoce.
    const mensaje = error instanceof ErrorPliego ? error.message : "Se cortó la redacción. Vuelve a intentarlo con el mismo código.";
    if (!(error instanceof ErrorPliego)) console.error("memoria:", error?.status ?? "", error?.message ?? error);
    res.write(`\n\n[[ERROR]] ${mensaje}`);
  }
  res.end();
}
