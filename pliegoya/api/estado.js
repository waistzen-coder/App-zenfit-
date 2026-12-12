// GET /api/estado                     →  { ia, listo, motivo? }   sin coste
// GET /api/estado?prueba=<PLIEGOYA_PRUEBA>  →  además analiza un pliego de ejemplo con el modelo
// real (unos céntimos) para comprobar de punta a punta que la web funciona.
import { createHash, timingSafeEqual } from "node:crypto";
import { analizarPliego, conexion, ErrorPliego, ipDe, limitar, PASARELA } from "../lib/pliego.js";
import { tokenOidc } from "./analizar.js";

export const config = { maxDuration: 300 };

// Pliego inventado para la prueba: no es un documento real.
export const PLIEGO_EJEMPLO = `[[Página 1]]
PLIEGO DE CLÁUSULAS ADMINISTRATIVAS PARTICULARES (EJEMPLO FICTICIO PARA PRUEBAS)
Contrato de servicio de mantenimiento de zonas verdes municipales. Órgano de contratación: Junta de Gobierno Local del Ayuntamiento de Villaejemplo.
Expediente 2026/PRUEBA-7. Procedimiento abierto simplificado. Tramitación ordinaria. Lote único.
Presupuesto base de licitación: 80.000 euros, IVA excluido. Valor estimado del contrato: 120.000 euros, incluida la prórroga.
Duración: dos años desde la firma del contrato, con una posible prórroga de un año.
[[Página 2]]
SOLVENCIA ECONÓMICA Y FINANCIERA: volumen anual de negocios, referido al mejor ejercicio de los tres últimos disponibles, igual o superior a 60.000 euros.
SOLVENCIA TÉCNICA: relación de servicios de igual o similar naturaleza realizados en los tres últimos años, cuyo importe anual acumulado en el año de mayor ejecución sea igual o superior a 42.000 euros.
No se exige clasificación. No se exige garantía provisional. Garantía definitiva: 5 por ciento del importe de adjudicación, IVA excluido.
Subrogación: el adjudicatario se subrogará en el personal que figura en el anexo III (dos jardineros a jornada completa).
La oferta se presentará en dos sobres electrónicos a través de la Plataforma de Contratación del Sector Público. Plazo de presentación: 20 días naturales desde la publicación del anuncio.
[[Página 3]]
CRITERIOS DE ADJUDICACIÓN.
Criterios evaluables mediante fórmula: oferta económica, hasta 55 puntos.
Criterios sujetos a juicio de valor: memoria técnica y plan de trabajo, hasta 30 puntos; mejoras medioambientales (uso de maquinaria eléctrica y gestión de residuos verdes), hasta 15 puntos.
Se considerará oferta anormalmente baja la inferior en más de 10 unidades porcentuales a la media aritmética de las ofertas presentadas.
La memoria técnica no superará 20 páginas en formato A4, letra Arial 11.
`;

function igual(a, b) {
  const h = (x) => createHash("sha256").update(String(x)).digest();
  return timingSafeEqual(h(a), h(b));
}

async function saldoPasarela(token, fetchFn) {
  const r = await fetchFn(`${PASARELA}/v1/credits`, { headers: { Authorization: `Bearer ${token}` } });
  if (r.status === 401 || r.status === 403) return { listo: false, motivo: "sin_acceso" };
  if (!r.ok) return { listo: false, motivo: "pasarela_no_responde" };
  const d = await r.json();
  const saldo = Number(d.balance || 0) + Number(d.token_pass?.remaining || 0);
  // El saldo solo va al registro de Vercel, no a la respuesta pública.
  console.log(JSON.stringify({ evento: "estado", saldo, gastado: Number(d.total_used || 0) }));
  return saldo > 0 ? { listo: true } : { listo: false, motivo: "sin_saldo" };
}

export default async function handler(req, res, opciones = {}) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Usa GET." });
  }
  res.setHeader("Cache-Control", "no-store");
  const fetchFn = opciones.fetch ?? fetch;
  let estado;
  let via;
  try {
    via = conexion({ oidc: tokenOidc(req), ...opciones });
    estado = via.pasarela && via.token
      ? { ia: "pasarela", ...(await saldoPasarela(via.token, fetchFn)) }
      : { ia: via.pasarela ? "pasarela" : "directa", listo: true };
  } catch (error) {
    estado = error instanceof ErrorPliego
      ? { ia: "sin_configurar", listo: false }
      : { ia: "desconocido", listo: false, motivo: "pasarela_no_responde" };
  }

  const clave = new URL(req.url ?? "/", "http://x").searchParams.get("prueba");
  const secreto = opciones.secretoPrueba ?? process.env.PLIEGOYA_PRUEBA;
  if (!clave) return res.status(200).json(estado);
  if (!secreto || secreto.length < 20 || !igual(clave, secreto)) return res.status(403).json({ error: "Prueba no autorizada." });
  try {
    limitar(`prueba:${ipDe(req)}`, { maximo: 5, mensaje: "Demasiadas pruebas seguidas." });
    const inicio = Date.now();
    const r = await analizarPliego(PLIEGO_EJEMPLO, { oidc: tokenOidc(req), ...opciones });
    const segundos = Math.round((Date.now() - inicio) / 100) / 10;
    console.log(JSON.stringify({ evento: "prueba", modelo: r.modelo, segundos, ...r.uso }));
    return res.status(200).json({ ...estado, prueba: { ok: true, segundos, modelo: r.modelo, uso: r.uso, analisis: r.analisis } });
  } catch (error) {
    console.error("prueba:", error?.status ?? "", error?.message ?? error);
    return res.status(200).json({ ...estado, prueba: { ok: false, estado: error?.estado ?? error?.status ?? null, error: error?.message ?? String(error) } });
  }
}
