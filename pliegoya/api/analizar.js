// POST /api/analizar  { texto, web }  →  { analisis, modelo, uso }
import { analizarPliego, ErrorPliego, ipDe, limitar } from "../lib/pliego.js";

export const config = { maxDuration: 300 };

export default async function handler(req, res, opciones = {}) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Usa POST." });
  }
  try {
    const cuerpo = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    // Campo trampa: invisible para personas; los robots lo rellenan.
    if (cuerpo.web) return res.status(400).json({ error: "Solicitud no válida." });
    limitar(`analisis:${ipDe(req)}`, { maximo: Number(process.env.PLIEGOYA_ANALISIS_HORA) || 5 });
    const resultado = await analizarPliego(cuerpo.texto, opciones);
    // Registro para medir la prueba de mercado y el coste real; sin datos personales.
    console.log(JSON.stringify({ evento: "analisis", modelo: resultado.modelo, ...resultado.uso }));
    return res.status(200).json(resultado);
  } catch (error) {
    return responderError(res, error);
  }
}

export function responderError(res, error) {
  if (error instanceof ErrorPliego) return res.status(error.estado).json({ error: error.message });
  if (error instanceof SyntaxError) return res.status(400).json({ error: "La solicitud no es JSON válido." });
  console.error("analizar:", error?.status ?? "", error?.message ?? error);
  const estado = error?.status === 429 || error?.status === 529 ? 503 : 502;
  return res.status(estado).json({ error: "El servicio de análisis no responde ahora. Inténtalo en unos minutos." });
}
