// Núcleo de PliegoYa: validación de la entrada, llamadas a Claude y códigos de acceso.
// Las funciones aceptan un cliente falso en opciones.client para probarlas sin red
// (ver test/).
import Anthropic from "@anthropic-ai/sdk";
import { createHmac, timingSafeEqual } from "node:crypto";

export const MODELO = process.env.PLIEGOYA_MODEL || "claude-opus-5-5";
// El mismo modelo con el nombre que usa la pasarela de IA de Vercel.
export const MODELO_PASARELA = process.env.PLIEGOYA_MODEL_PASARELA || "anthropic/claude-opus-5.5";
export const PASARELA = "https://ai-gateway.vercel.sh";
export const MIN_CARACTERES = 1500;
export const MAX_CARACTERES = 600_000; // ~150.000 tokens: un pliego grande con anexos
const NO_CONSTA = "No consta en el texto aportado";

// Palabras que aparecen en cualquier pliego español. Exigir varias evita que el
// análisis gratuito se use como chat de propósito general.
const SENALES = [
  "pliego", "contrat", "licitaci", "adjudicaci", "solvencia", "oferta",
  "presupuesto", "cláusula", "clausula", "lote", "órgano", "organo", "garantía", "garantia",
];

export class ErrorPliego extends Error {
  constructor(mensaje, estado = 400) {
    super(mensaje);
    this.estado = estado;
  }
}

export function validarTexto(texto) {
  if (typeof texto !== "string") throw new ErrorPliego("Falta el texto del pliego.");
  const limpio = texto.replace(/\u0000/g, "").trim();
  if (limpio.length < MIN_CARACTERES) {
    throw new ErrorPliego(
      "El texto es demasiado corto para ser un pliego. Si el PDF es escaneado no tiene texto: pega el contenido o usa un PDF con texto.",
    );
  }
  if (limpio.length > MAX_CARACTERES) {
    throw new ErrorPliego(
      `El texto supera los ${MAX_CARACTERES.toLocaleString("es-ES")} caracteres. Sube solo el pliego de cláusulas administrativas y el de prescripciones técnicas, sin anexos de planos.`,
      413,
    );
  }
  const minusculas = limpio.toLowerCase();
  const encontradas = SENALES.filter((s) => minusculas.includes(s)).length;
  if (encontradas < 3) {
    throw new ErrorPliego("No parece un pliego de contratación pública. Revisa que hayas subido el documento correcto.");
  }
  return limpio;
}

// ---------------------------------------------------------------- análisis

const texto = { type: "string" };
const lista = (propiedades) => ({
  type: "array",
  items: {
    type: "object",
    properties: propiedades,
    required: Object.keys(propiedades),
    additionalProperties: false,
  },
});
const pagina = { type: "integer", description: "Página de la marca [[Página N]]; 0 si no se puede situar." };

export const ESQUEMA_ANALISIS = {
  type: "object",
  additionalProperties: false,
  properties: {
    resumen: { type: "string", description: "3-5 frases: qué se contrata, para quién, por cuánto y lo más delicado." },
    objeto: texto,
    organo: texto,
    expediente: texto,
    procedimiento: texto,
    presupuesto_base: { type: "string", description: "Tal como lo da el pliego, indicando si lleva IVA." },
    valor_estimado: texto,
    duracion: { type: "string", description: "Duración y prórrogas." },
    plazo_presentacion: { type: "string", description: "Fecha y hora límite tal como aparecen." },
    garantia_provisional: texto,
    garantia_definitiva: texto,
    clasificacion: { type: "string", description: "Clasificación empresarial exigida o admitida." },
    baja_anormal: { type: "string", description: "Cómo se calcula la oferta anormalmente baja." },
    subrogacion: { type: "string", description: "Si hay subrogación de personal y de cuántas personas." },
    lotes: lista({ numero: texto, descripcion: texto, importe: texto }),
    solvencia_economica: lista({ requisito: texto, pagina }),
    solvencia_tecnica: lista({ requisito: texto, pagina }),
    criterios: lista({
      criterio: texto,
      tipo: { type: "string", enum: ["formula", "juicio_de_valor"] },
      puntos: { type: "string", description: "Puntuación máxima tal como aparece, p. ej. «40» o «hasta 10»." },
      como_puntuar: { type: "string", description: "Qué hay que ofrecer o demostrar para sacar la máxima nota." },
      pagina,
    }),
    sobres: lista({ sobre: texto, contenido: texto }),
    riesgos: lista({
      riesgo: texto,
      gravedad: { type: "string", enum: ["alta", "media", "baja"] },
      pagina,
    }),
    preguntas_previas: lista({
      pregunta: { type: "string", description: "Pregunta de sí/no que la empresa debe responder antes de presentarse." },
      motivo: texto,
    }),
    indice_memoria: lista({
      apartado: texto,
      que_valora: { type: "string", description: "Qué valorará la mesa en este apartado, según el pliego." },
      extension: { type: "string", description: "Límite de páginas o formato si el pliego lo fija; si no, «sin límite indicado»." },
    }),
    no_encontrado: { type: "array", items: texto, description: "Datos importantes que no están en el texto aportado." },
  },
};
ESQUEMA_ANALISIS.required = Object.keys(ESQUEMA_ANALISIS.properties);

export const SISTEMA_ANALISIS = `Eres analista de contratación pública en España (Ley 9/2017 de Contratos del Sector Público). Recibes el texto de los pliegos de una licitación, con marcas [[Página N]] al principio de cada página. Tu lector es una pyme que decide si se presenta.

Reglas:
- Usa solo el texto aportado. Si un dato no aparece, escribe exactamente «${NO_CONSTA}». Nunca rellenes con valores típicos.
- Copia importes, plazos y fechas tal como aparecen, diciendo si llevan IVA cuando el pliego lo diga.
- En cada requisito, criterio y riesgo indica la página según la marca [[Página N]] anterior al dato; 0 si no puedes situarlo.
- Distingue los criterios que se evalúan con fórmulas de los sujetos a juicio de valor.
- Señala como riesgo, con su gravedad: plazos muy cortos, solvencia desproporcionada, penalidades altas, subrogación de personal, umbral de baja anormal, clasificación obligatoria, visitas obligatorias, criterios ambiguos y cualquier causa de exclusión fácil de cometer (por ejemplo, incluir datos de la oferta económica en el sobre técnico).
- Las preguntas previas deben poder contestarse con sí o no y ayudar a decidir si presentarse.
- El índice de la memoria sigue los criterios de juicio de valor, de mayor a menor puntuación.
- Español claro, frases cortas. No des asesoramiento jurídico: si algo es dudoso, dilo y recomienda preguntar al órgano de contratación.`;

// Dos caminos hasta Claude:
// - Directo, con ANTHROPIC_API_KEY (cuenta propia en la plataforma de Anthropic).
// - La pasarela de IA de Vercel (AI Gateway): sin cuenta en Anthropic; se paga con saldo
//   de Vercel. En Vercel se identifica sola con el token OIDC que llega en cada petición
//   (cabecera x-vercel-oidc-token), así que no hay ninguna clave que guardar.
export function conexion(opciones = {}) {
  if (opciones.client) return { client: opciones.client, pasarela: Boolean(opciones.pasarela) };
  if (process.env.ANTHROPIC_API_KEY) return { client: new Anthropic(), pasarela: false };
  const token = process.env.AI_GATEWAY_API_KEY || opciones.oidc || process.env.VERCEL_OIDC_TOKEN;
  if (token) return { client: new Anthropic({ apiKey: token, baseURL: PASARELA }), pasarela: true, token };
  console.error("pliegoya: sin acceso a Claude: ni ANTHROPIC_API_KEY ni token de la pasarela de IA de Vercel");
  throw new ErrorPliego("El análisis no está disponible en este momento. Vuelve a intentarlo más tarde.", 503);
}

// La pasarela ya reparte entre proveedores si uno falla: allí no se envían las opciones beta.
function enviar({ client, pasarela }, peticion, { flujo = false } = {}) {
  if (!pasarela) return flujo ? client.beta.messages.stream(peticion) : client.beta.messages.create(peticion);
  const { betas, fallbacks, ...resto } = peticion;
  const cuerpo = { ...resto, model: MODELO_PASARELA };
  return flujo ? client.messages.stream(cuerpo) : client.messages.create(cuerpo);
}

function comprobarParada(respuesta) {
  if (respuesta.stop_reason === "refusal") {
    throw new ErrorPliego("El modelo no ha podido procesar este documento. Prueba con otro pliego.", 422);
  }
  if (respuesta.stop_reason === "max_tokens") {
    throw new ErrorPliego("El análisis no cabía en una respuesta. Sube solo el pliego administrativo.", 422);
  }
}

export async function analizarPliego(textoPliego, opciones = {}) {
  const limpio = validarTexto(textoPliego);
  const respuesta = await enviar(conexion(opciones), {
    model: MODELO,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "medium", format: { type: "json_schema", schema: ESQUEMA_ANALISIS } },
    system: SISTEMA_ANALISIS,
    messages: [
      {
        role: "user",
        content: `<pliego>\n${limpio}\n</pliego>\n\nAnaliza este pliego para una pyme que decide si presentarse.`,
      },
    ],
  });
  comprobarParada(respuesta);
  const bloque = respuesta.content.find((b) => b.type === "text");
  if (!bloque) throw new ErrorPliego("El modelo no devolvió el análisis. Inténtalo de nuevo.", 502);
  let analisis;
  try {
    analisis = JSON.parse(bloque.text);
  } catch {
    throw new ErrorPliego("El análisis llegó incompleto. Inténtalo de nuevo.", 502);
  }
  for (const campo of ESQUEMA_ANALISIS.required) {
    if (!(campo in analisis)) throw new ErrorPliego("El análisis llegó incompleto. Inténtalo de nuevo.", 502);
  }
  return {
    analisis,
    modelo: respuesta.model,
    uso: { entrada: respuesta.usage?.input_tokens ?? 0, salida: respuesta.usage?.output_tokens ?? 0 },
  };
}

// ----------------------------------------------------------------- memoria

export const SISTEMA_MEMORIA = `Eres redactor de memorias técnicas para licitaciones públicas en España. Escribes un borrador que la empresa revisará, completará y firmará.

Reglas:
- Sigue el orden de los criterios sujetos a juicio de valor del pliego, de mayor a menor puntuación, y usa sus mismos títulos. Cada apartado responde exactamente a lo que el pliego dice que se valorará.
- Usa solo los datos de la empresa que se te dan. Donde falte un dato concreto (personas, certificados, maquinaria, nombres, cifras), escribe un marcador visible como [COMPLETAR: número de operarios]. No inventes nunca datos de la empresa.
- Si el pliego fija extensión, tipo de letra o formato, dilo al principio y ajústate. Si no la fija, escribe entre 3.000 y 5.000 palabras en total, repartidas según los puntos de cada criterio.
- Advierte al principio que no debe incluirse en este sobre ningún dato de los criterios evaluables con fórmulas ni de la oferta económica, porque puede causar la exclusión.
- Sé concreto: calendarios, protocolos, indicadores medibles, medios asignados, plan de calidad, medio ambiente y prevención cuando el pliego los valore.
- Formato Markdown: # para el título, ## para cada apartado, listas y tablas donde ayuden.
- Termina con «Antes de presentar»: la lista de marcadores [COMPLETAR] y de comprobaciones pendientes.`;

const CAMPOS_EMPRESA = ["nombre", "actividad", "experiencia", "medios", "certificaciones", "enfoque"];

export function datosEmpresa(empresa = {}) {
  const fuera = {};
  for (const c of CAMPOS_EMPRESA) {
    const v = typeof empresa[c] === "string" ? empresa[c].trim().slice(0, 4000) : "";
    fuera[c] = v;
  }
  if (!fuera.nombre) throw new ErrorPliego("Indica al menos el nombre de la empresa.");
  return fuera;
}

export function peticionMemoria(textoPliego, analisis, empresa) {
  const limpio = validarTexto(textoPliego);
  const datos = datosEmpresa(empresa);
  const fichaEmpresa = CAMPOS_EMPRESA.map((c) => `${c}: ${datos[c] || "(no indicado)"}`).join("\n");
  const indice = Array.isArray(analisis?.indice_memoria)
    ? JSON.stringify(analisis.indice_memoria).slice(0, 20000)
    : "(sin análisis previo)";
  return {
    model: MODELO,
    // Medio y con tope: la función de Vercel corta a los 300 s (800 s en el plan Pro).
    max_tokens: 32000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "medium" },
    system: SISTEMA_MEMORIA,
    messages: [
      {
        role: "user",
        content: `<pliego>\n${limpio}\n</pliego>\n\n<indice_propuesto>\n${indice}\n</indice_propuesto>\n\n<empresa>\n${fichaEmpresa}\n</empresa>\n\nRedacta el borrador de la memoria técnica.`,
      },
    ],
  };
}

// Devuelve un iterador de trozos de texto para enviarlos al navegador según llegan.
export async function* redactarMemoria(textoPliego, analisis, empresa, opciones = {}) {
  const peticion = peticionMemoria(textoPliego, analisis, empresa);
  const flujo = enviar(conexion(opciones), peticion, { flujo: true });
  for await (const evento of flujo) {
    if (evento.type === "content_block_delta" && evento.delta?.type === "text_delta") {
      yield evento.delta.text;
    }
  }
  const final = await flujo.finalMessage();
  comprobarParada(final);
  console.log(JSON.stringify({ evento: "memoria", modelo: final.model, entrada: final.usage?.input_tokens ?? 0, salida: final.usage?.output_tokens ?? 0 }));
}

// ------------------------------------------------------- códigos de acceso
// Un código firmado no necesita base de datos: lleva su caducidad dentro y solo
// quien conoce PLIEGOYA_SECRETO puede fabricarlo. Formato: <datos>.<firma>.

function firmar(datos, secreto) {
  return createHmac("sha256", secreto).update(datos).digest("base64url").slice(0, 22);
}

// `caduca` (milisegundos) fija la fecha exacta: así el mismo pago da siempre el mismo código.
export function crearCodigo({ dias = 30, memorias = 1, ref = "", caduca } = {}, secreto = process.env.PLIEGOYA_SECRETO) {
  if (!secreto || secreto.length < 16) throw new Error("PLIEGOYA_SECRETO debe tener al menos 16 caracteres.");
  const c = Number.isFinite(caduca) ? caduca : Date.now() + dias * 86_400_000;
  const datos = Buffer.from(JSON.stringify({ c, m: memorias, r: String(ref).slice(0, 40) })).toString("base64url");
  return `${datos}.${firmar(datos, secreto)}`;
}

// --------------------------------------------------- código tras pagar en Stripe
// El enlace de pago de Stripe redirige a /gracias.html?session_id={CHECKOUT_SESSION_ID}.
// Con ese identificador preguntamos a Stripe si está pagado y devolvemos el código.
// Basta una clave restringida de solo lectura (Checkout Sessions y Subscriptions).

export const MEMORIA_DIAS = 7;
export const PLAN_MEMORIAS = 2;
const SESION = /^cs_(test|live)_[A-Za-z0-9]{10,200}$/;

export async function codigoDesdeStripe(sesionId, opciones = {}) {
  const {
    clave = process.env.STRIPE_SECRET_KEY,
    secreto = process.env.PLIEGOYA_SECRETO,
    enlaces = process.env.PLIEGOYA_STRIPE_ENLACES,
    fetch: pedir = globalThis.fetch,
    ahora = Date.now(),
  } = opciones;
  if (typeof sesionId !== "string" || !SESION.test(sesionId)) throw new ErrorPliego("Enlace de pago no válido.", 400);
  if (!clave || !secreto) {
    console.error("pliegoya: faltan STRIPE_SECRET_KEY o PLIEGOYA_SECRETO");
    throw new ErrorPliego("Los pagos no están activados todavía.", 503);
  }
  const url = `https://api.stripe.com/v1/checkout/sessions/${sesionId}?expand[]=subscription`;
  let r;
  try {
    r = await pedir(url, { headers: { Authorization: `Bearer ${clave}` } });
  } catch {
    throw new ErrorPliego("No hemos podido comprobar el pago. Recarga la página en un minuto.", 502);
  }
  if (r.status === 404) throw new ErrorPliego("No encontramos ese pago.", 404);
  if (!r.ok) {
    console.error("pliegoya: Stripe respondió", r.status);
    throw new ErrorPliego("No hemos podido comprobar el pago. Recarga la página en un minuto.", 502);
  }
  const s = await r.json();
  const permitidos = String(enlaces || "").split(",").map((x) => x.trim()).filter(Boolean);
  if (permitidos.length && !permitidos.includes(s.payment_link)) throw new ErrorPliego("Este pago no corresponde a PliegoYa.", 403);
  if (s.status !== "complete") throw new ErrorPliego("El pago todavía no se ha completado.", 402);

  if (s.mode === "subscription") {
    const sub = s.subscription && typeof s.subscription === "object" ? s.subscription : null;
    if (!sub || !["active", "trialing"].includes(sub.status)) {
      throw new ErrorPliego("La suscripción no está activa. Si es un error, escríbenos.", 402);
    }
    const fin = sub.current_period_end ?? sub.items?.data?.[0]?.current_period_end;
    if (!Number.isFinite(fin)) throw new ErrorPliego("No hemos podido leer el periodo de la suscripción.", 502);
    const caduca = fin * 1000;
    console.log(JSON.stringify({ evento: "codigo", tipo: "plan" }));
    return {
      tipo: "plan",
      memorias: PLAN_MEMORIAS,
      caduca,
      codigo: crearCodigo({ caduca, memorias: PLAN_MEMORIAS, ref: `${sub.id}:${fin}` }, secreto),
    };
  }

  if (s.payment_status !== "paid") throw new ErrorPliego("El pago todavía no se ha completado.", 402);
  const caduca = s.created * 1000 + MEMORIA_DIAS * 86_400_000;
  if (caduca < ahora) throw new ErrorPliego("El código de este pago ya ha caducado. Escríbenos si no llegaste a usarlo.", 410);
  console.log(JSON.stringify({ evento: "codigo", tipo: "memoria" }));
  return { tipo: "memoria", memorias: 1, caduca, codigo: crearCodigo({ caduca, memorias: 1, ref: s.id }, secreto) };
}

export function comprobarCodigo(codigo, secreto = process.env.PLIEGOYA_SECRETO, ahora = Date.now()) {
  if (!secreto) throw new ErrorPliego("Las memorias de pago no están activadas todavía.", 503);
  if (typeof codigo !== "string" || !codigo.includes(".")) throw new ErrorPliego("Código de acceso no válido.", 401);
  const [datos, firma] = codigo.trim().split(".");
  const esperada = firmar(datos, secreto);
  const a = Buffer.from(firma || "");
  const b = Buffer.from(esperada);
  if (a.length !== b.length || !timingSafeEqual(a, b)) throw new ErrorPliego("Código de acceso no válido.", 401);
  let contenido;
  try {
    contenido = JSON.parse(Buffer.from(datos, "base64url").toString("utf8"));
  } catch {
    throw new ErrorPliego("Código de acceso no válido.", 401);
  }
  if (!Number.isFinite(contenido.c) || contenido.c < ahora) throw new ErrorPliego("El código ha caducado.", 401);
  return contenido;
}

// ------------------------------------------------------- límite por visitante
// Memoria de proceso: frena el abuso casual. Para un límite global de verdad hay
// que poner el tope de gasto mensual en la consola de Anthropic.

const visitas = new Map();

export function limitar(
  clave,
  { maximo = 5, ventanaMs = 3_600_000, mensaje = "Has llegado al límite de análisis gratuitos por hora. Vuelve en un rato." } = {},
  ahora = Date.now(),
) {
  const recientes = (visitas.get(clave) || []).filter((t) => ahora - t < ventanaMs);
  if (recientes.length >= maximo) throw new ErrorPliego(mensaje, 429);
  recientes.push(ahora);
  visitas.set(clave, recientes);
  if (visitas.size > 5000) visitas.delete(visitas.keys().next().value);
}

export function ipDe(req) {
  const xff = req.headers?.["x-forwarded-for"];
  return (Array.isArray(xff) ? xff[0] : xff || "").split(",")[0].trim() || req.socket?.remoteAddress || "desconocida";
}
