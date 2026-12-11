// GET /api/codigo?session_id=cs_...  →  { tipo, memorias, caduca, codigo }
// Página de destino del enlace de pago de Stripe: entrega el código sin intervención manual.
import { codigoDesdeStripe, ipDe, limitar } from "../lib/pliego.js";
import { responderError } from "./analizar.js";

export default async function handler(req, res, opciones = {}) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Usa GET." });
  }
  res.setHeader("Cache-Control", "no-store");
  try {
    limitar(`codigo-stripe:${ipDe(req)}`, { maximo: 30, mensaje: "Demasiados intentos. Espera un rato." });
    const id = new URL(req.url, "http://x").searchParams.get("session_id");
    return res.status(200).json(await codigoDesdeStripe(id, opciones));
  } catch (error) {
    return responderError(res, error);
  }
}
