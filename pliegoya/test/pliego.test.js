import { test } from "node:test";
import assert from "node:assert/strict";
import {
  analizarPliego, codigoDesdeStripe, comprobarCodigo, conexion, crearCodigo, ESQUEMA_ANALISIS, ErrorPliego,
  limitar, MAX_CARACTERES, MODELO_PASARELA, PASARELA, peticionMemoria, redactarMemoria, validarTexto,
} from "../lib/pliego.js";
import analizar from "../api/analizar.js";
import codigoApi from "../api/codigo.js";
import estadoApi, { PLIEGO_EJEMPLO } from "../api/estado.js";
import memoria from "../api/memoria.js";

// Pliego inventado para las pruebas: no es un documento real.
const PLIEGO = `[[Página 1]]
PLIEGO DE CLÁUSULAS ADMINISTRATIVAS PARTICULARES. Contrato de servicio de limpieza de edificios municipales.
Órgano de contratación: Junta de Gobierno Local. Expediente 2026/EJ-001. Procedimiento abierto.
[[Página 2]]
Presupuesto base de licitación: 120.000 euros IVA excluido. Duración: dos años con una prórroga de un año.
La oferta se presentará en tres sobres. Garantía definitiva: 5 % del importe de adjudicación.
[[Página 3]]
Solvencia económica: volumen anual de negocios igual o superior a 90.000 euros en uno de los tres últimos ejercicios.
Solvencia técnica: relación de los principales servicios similares de los tres últimos años.
[[Página 4]]
Criterios de adjudicación: oferta económica hasta 60 puntos (fórmula). Memoria técnica hasta 30 puntos (juicio de valor).
Bolsa de horas adicionales hasta 10 puntos (fórmula). Lote único. Cláusula de subrogación del personal: 4 personas.
`.repeat(3);

const ANALISIS = Object.fromEntries(
  ESQUEMA_ANALISIS.required.map((k) => [k, ESQUEMA_ANALISIS.properties[k].type === "array" ? [] : "dato"]),
);

function clienteFalso({ respuesta, trozos = [], fallaEn = null, parada = "end_turn" } = {}) {
  const llamadas = [];
  const messages = {
        create: async (p) => {
          llamadas.push(p);
          return respuesta ?? {
            model: p.model, stop_reason: "end_turn",
            usage: { input_tokens: 1000, output_tokens: 200 },
            content: [{ type: "text", text: JSON.stringify(ANALISIS) }],
          };
        },
        stream: (p) => {
          llamadas.push(p);
          return {
            async *[Symbol.asyncIterator]() {
              for (const [i, t] of trozos.entries()) {
                if (fallaEn === i) throw Object.assign(new Error("conexión"), { status: 500 });
                yield { type: "content_block_delta", delta: { type: "text_delta", text: t } };
              }
            },
            finalMessage: async () => ({ stop_reason: parada, content: [] }),
          };
        },
  };
  // La API directa usa client.beta.messages; la pasarela de Vercel, client.messages.
  return { llamadas, beta: { messages }, messages };
}

function resFalsa() {
  const r = { estado: 0, cabeceras: {}, cuerpo: null, escrito: "", fin: false };
  r.status = (s) => ((r.estado = s), r);
  r.json = (j) => ((r.cuerpo = j), r);
  r.setHeader = (k, v) => (r.cabeceras[k] = v);
  r.write = (t) => (r.escrito += t);
  r.end = () => (r.fin = true);
  return r;
}

const req = (body, ip = "1.1.1.1", method = "POST") => ({ method, body, headers: { "x-forwarded-for": ip } });

test("el texto se valida antes de gastar en la API", () => {
  assert.throws(() => validarTexto(undefined), ErrorPliego);
  assert.throws(() => validarTexto("corto"), /demasiado corto/);
  assert.throws(() => validarTexto("x".repeat(2000)), /No parece un pliego/);
  assert.throws(() => validarTexto("pliego ".repeat(MAX_CARACTERES / 6)), (e) => e.estado === 413);
  assert.equal(validarTexto(`  ${PLIEGO}\u0000 `), PLIEGO.trim());
});

test("el esquema cumple lo que exigen las salidas estructuradas", () => {
  const recorrer = (nodo, ruta) => {
    if (nodo.type === "object") {
      assert.equal(nodo.additionalProperties, false, ruta);
      assert.deepEqual([...nodo.required].sort(), Object.keys(nodo.properties).sort(), ruta);
      for (const [k, v] of Object.entries(nodo.properties)) recorrer(v, `${ruta}.${k}`);
    }
    if (nodo.type === "array") recorrer(nodo.items, `${ruta}[]`);
  };
  recorrer(ESQUEMA_ANALISIS, "analisis");
});

test("el análisis pide JSON estructurado al modelo correcto con plan B ante rechazos", async () => {
  const c = clienteFalso();
  const r = await analizarPliego(PLIEGO, { client: c });
  const p = c.llamadas[0];
  assert.equal(p.model, "claude-opus-5-5");
  assert.equal(p.fallbacks, "default");
  assert.deepEqual(p.betas, ["server-side-fallback-2026-07-01"]);
  assert.equal(p.output_config.format.type, "json_schema");
  assert.ok(p.messages[0].content.includes("[[Página 4]]"));
  assert.equal(r.analisis.objeto, "dato");
  assert.deepEqual(r.uso, { entrada: 1000, salida: 200 });
});

test("respuestas raras del modelo se convierten en errores comprensibles", async () => {
  const casos = [
    [{ stop_reason: "refusal", content: [] }, 422],
    [{ stop_reason: "max_tokens", content: [] }, 422],
    [{ stop_reason: "end_turn", content: [{ type: "text", text: "{no es json" }] }, 502],
    [{ stop_reason: "end_turn", content: [{ type: "text", text: "{}" }] }, 502],
    [{ stop_reason: "end_turn", content: [] }, 502],
  ];
  for (const [respuesta, estado] of casos) {
    await assert.rejects(analizarPliego(PLIEGO, { client: clienteFalso({ respuesta }) }), (e) => e.estado === estado);
  }
});

test("sin clave de API el servicio dice que no está configurado", async () => {
  const antes = process.env.ANTHROPIC_API_KEY;
  delete process.env.ANTHROPIC_API_KEY;
  await assert.rejects(analizarPliego(PLIEGO), (e) => e.estado === 503);
  if (antes) process.env.ANTHROPIC_API_KEY = antes;
});

test("los códigos de acceso firmados no se pueden falsificar y caducan", () => {
  const secreto = "s".repeat(32);
  const codigo = crearCodigo({ dias: 1, memorias: 2, ref: "pedido 7" }, secreto);
  assert.deepEqual(
    (({ m, r }) => ({ m, r }))(comprobarCodigo(codigo, secreto)),
    { m: 2, r: "pedido 7" },
  );
  const [datos, firma] = codigo.split(".");
  const alterado = Buffer.from(JSON.stringify({ c: Date.now() + 9e12, m: 99, r: "" })).toString("base64url");
  assert.throws(() => comprobarCodigo(`${alterado}.${firma}`, secreto), (e) => e.estado === 401);
  assert.throws(() => comprobarCodigo(`${datos}.${firma}`, "otro-secreto-largo-1234"), (e) => e.estado === 401);
  assert.throws(() => comprobarCodigo(codigo, secreto, Date.now() + 2 * 86_400_000), /caducado/);
  assert.throws(() => comprobarCodigo("basura", secreto), (e) => e.estado === 401);
  assert.throws(() => comprobarCodigo(codigo, ""), (e) => e.estado === 503);
  assert.throws(() => crearCodigo({}, "corto"));
});

test("el límite por visitante frena al sexto intento y no afecta a otros", () => {
  const t = 1_000_000;
  for (let i = 0; i < 5; i++) limitar("prueba:a", {}, t + i);
  assert.throws(() => limitar("prueba:a", {}, t + 10), (e) => e.estado === 429);
  limitar("prueba:b", {}, t + 10);
  limitar("prueba:a", {}, t + 3_700_000); // pasada la hora, vuelve a dejar
});

test("la petición de memoria no inventa datos y lleva los de la empresa", () => {
  const p = peticionMemoria(PLIEGO, { indice_memoria: [{ apartado: "Plan de trabajo" }] }, { nombre: "Limpiezas Norte SL" });
  assert.equal(p.max_tokens, 32000);
  assert.equal(p.output_config.effort, "medium");
  assert.match(p.system, /3\.000 y 5\.000 palabras/);
  assert.match(p.system, /\[COMPLETAR/);
  assert.match(p.messages[0].content, /nombre: Limpiezas Norte SL/);
  assert.match(p.messages[0].content, /experiencia: \(no indicado\)/);
  assert.throws(() => peticionMemoria(PLIEGO, {}, {}), /nombre de la empresa/);
});

test("API de análisis: método, robots, éxito y caída del proveedor", async () => {
  let r = resFalsa();
  await analizar(req({}, "2.2.2.2", "GET"), r);
  assert.equal(r.estado, 405);

  r = resFalsa();
  await analizar(req({ texto: PLIEGO, web: "spam" }, "2.2.2.3"), r);
  assert.equal(r.estado, 400);

  r = resFalsa();
  await analizar(req(JSON.stringify({ texto: PLIEGO }), "2.2.2.4"), r, { client: clienteFalso() });
  assert.equal(r.estado, 200);
  assert.equal(r.cuerpo.analisis.organo, "dato");

  r = resFalsa();
  const caido = { beta: { messages: { create: async () => { throw Object.assign(new Error("overloaded"), { status: 529 }); } } } };
  const errorOriginal = console.error;
  console.error = () => {};
  await analizar(req({ texto: PLIEGO }, "2.2.2.5"), r, { client: caido });
  console.error = errorOriginal;
  assert.equal(r.estado, 503);

  r = resFalsa();
  await analizar(req("{roto", "2.2.2.6"), r);
  assert.equal(r.estado, 400);
});

test("API de memoria: exige código y envía el texto según llega", async () => {
  const secreto = "x".repeat(32);
  const codigo = crearCodigo({}, secreto);
  const cuerpo = { texto: PLIEGO, analisis: ANALISIS, empresa: { nombre: "Limpiezas Norte SL" }, codigo };

  let r = resFalsa();
  await memoria(req({ ...cuerpo, codigo: "falso.falso" }, "3.3.3.1"), r, { secreto });
  assert.equal(r.estado, 401);

  r = resFalsa();
  await memoria(req(cuerpo, "3.3.3.2"), r, { secreto, client: clienteFalso({ trozos: ["# Memoria", "\n\n## Plan"] }) });
  assert.equal(r.estado, 200);
  assert.equal(r.escrito, "# Memoria\n\n## Plan");
  assert.ok(r.fin);

  r = resFalsa();
  const errorOriginal = console.error;
  console.error = () => {};
  await memoria(req(cuerpo, "3.3.3.3"), r, { secreto, client: clienteFalso({ trozos: ["# A", "B"], fallaEn: 1 }) });
  console.error = errorOriginal;
  assert.match(r.escrito, /^# A\n\n\[\[ERROR\]\] Se cortó/);
  assert.ok(r.fin);
});

test("API de memoria: un código de un borrador admite 3 intentos, no más", async () => {
  const secreto = "y".repeat(32);
  const codigo = crearCodigo({ memorias: 1 }, secreto);
  const cuerpo = { texto: PLIEGO, analisis: ANALISIS, empresa: { nombre: "Limpiezas Norte SL" }, codigo };
  for (let i = 0; i < 3; i++) {
    const r = resFalsa();
    await memoria(req(cuerpo, `4.4.4.${i}`), r, { secreto, client: clienteFalso({ trozos: ["ok"] }) });
    assert.equal(r.estado, 200);
  }
  const r = resFalsa();
  await memoria(req(cuerpo, "4.4.4.9"), r, { secreto, client: clienteFalso({ trozos: ["ok"] }) });
  assert.equal(r.estado, 429);
  assert.match(r.cuerpo.error, /todas las veces/);
});

test("el límite admite un mensaje propio", () => {
  for (let i = 0; i < 2; i++) limitar("prueba:c", { maximo: 2, mensaje: "Para." }, 5 + i);
  assert.throws(() => limitar("prueba:c", { maximo: 2, mensaje: "Para." }, 9), /^Error: Para\.$|Para\./);
});

// ------------------------------------------------------------------ Stripe

const SECRETO_PAGOS = "z".repeat(32);
const AHORA = Date.UTC(2026, 11, 11);
const ID = "cs_test_a1B2c3D4e5F6g7H8";
function stripeFalso(sesion, estado = 200) {
  const llamadas = [];
  const fetch = async (url, init) => {
    llamadas.push({ url, init });
    return { status: estado, ok: estado < 300, json: async () => sesion };
  };
  return { fetch, llamadas };
}
const pago = (extra = {}) => ({
  id: ID, mode: "payment", status: "complete", payment_status: "paid",
  created: AHORA / 1000 - 3600, payment_link: "plink_memoria", ...extra,
});
const opcionesPago = (f, extra = {}) => ({ clave: "rk_test_x", secreto: SECRETO_PAGOS, fetch: f.fetch, ahora: AHORA, enlaces: "", ...extra });

test("Stripe: un pago completado da siempre el mismo código de un borrador", async () => {
  const f = stripeFalso(pago());
  const a = await codigoDesdeStripe(ID, opcionesPago(f));
  const b = await codigoDesdeStripe(ID, opcionesPago(f));
  assert.equal(a.tipo, "memoria");
  assert.equal(a.codigo, b.codigo);
  assert.equal(comprobarCodigo(a.codigo, SECRETO_PAGOS, AHORA).m, 1);
  assert.equal(a.caduca, AHORA - 3_600_000 + 7 * 86_400_000);
  assert.match(f.llamadas[0].url, /checkout\/sessions\/cs_test_a1B2c3D4e5F6g7H8\?expand\[\]=subscription$/);
  assert.equal(f.llamadas[0].init.headers.Authorization, "Bearer rk_test_x");
});

test("Stripe: rechaza enlaces raros, pagos sin completar, caducados y ajenos", async () => {
  const estado = (e) => (x) => x instanceof ErrorPliego && x.estado === e;
  await assert.rejects(codigoDesdeStripe("cs_live_<script>", opcionesPago(stripeFalso(pago()))), estado(400));
  await assert.rejects(codigoDesdeStripe(ID, opcionesPago(stripeFalso(pago()), { clave: "" })), estado(503));
  await assert.rejects(codigoDesdeStripe(ID, opcionesPago(stripeFalso({}, 404))), estado(404));
  const errorOriginal = console.error;
  console.error = () => {};
  await assert.rejects(codigoDesdeStripe(ID, opcionesPago(stripeFalso({}, 500))), estado(502));
  console.error = errorOriginal;
  await assert.rejects(codigoDesdeStripe(ID, opcionesPago(stripeFalso(pago({ status: "open", payment_status: "unpaid" })))), estado(402));
  await assert.rejects(codigoDesdeStripe(ID, opcionesPago(stripeFalso(pago()), { ahora: AHORA + 8 * 86_400_000 })), estado(410));
  await assert.rejects(codigoDesdeStripe(ID, opcionesPago(stripeFalso(pago()), { enlaces: "plink_otro, plink_plan" })), estado(403));
  await codigoDesdeStripe(ID, opcionesPago(stripeFalso(pago()), { enlaces: "plink_plan,plink_memoria" }));
});

test("Stripe: una suscripción activa da 2 borradores hasta el fin del periodo", async () => {
  const fin = AHORA / 1000 + 20 * 86_400;
  const sub = { id: "sub_1", status: "active", items: { data: [{ current_period_end: fin }] } };
  const r = await codigoDesdeStripe(ID, opcionesPago(stripeFalso(pago({ mode: "subscription", payment_status: "paid", subscription: sub }))));
  assert.deepEqual([r.tipo, r.memorias, r.caduca], ["plan", 2, fin * 1000]);
  assert.equal(comprobarCodigo(r.codigo, SECRETO_PAGOS, AHORA).m, 2);
  const cancelada = { ...sub, status: "canceled" };
  await assert.rejects(
    codigoDesdeStripe(ID, opcionesPago(stripeFalso(pago({ mode: "subscription", subscription: cancelada })))),
    (e) => e.estado === 402,
  );
});

test("API de código: solo GET y lee session_id de la URL", async () => {
  let r = resFalsa();
  await codigoApi({ method: "POST", url: "/api/codigo", headers: {} }, r);
  assert.equal(r.estado, 405);
  r = resFalsa();
  await codigoApi({ method: "GET", url: `/api/codigo?session_id=${ID}`, headers: { "x-forwarded-for": "5.5.5.5" } }, r, opcionesPago(stripeFalso(pago())));
  assert.equal(r.estado, 200);
  assert.equal(r.cuerpo.tipo, "memoria");
  assert.equal(r.cabeceras["Cache-Control"], "no-store");
});

// ------------------------------------------------- pasarela de IA de Vercel

test("por la pasarela de Vercel: mismo pedido, nombre de modelo de la pasarela y sin opciones beta", async () => {
  const c = clienteFalso();
  await analizarPliego(PLIEGO, { client: c, pasarela: true });
  const p = c.llamadas[0];
  assert.equal(p.model, MODELO_PASARELA);
  assert.equal(p.betas, undefined);
  assert.equal(p.fallbacks, undefined);
  assert.equal(p.output_config.format.type, "json_schema");
  assert.equal(p.output_config.effort, "medium");

  const m = clienteFalso({ trozos: ["# Memoria"] });
  const trozos = [];
  for await (const t of redactarMemoria(PLIEGO, ANALISIS, { nombre: "Ejemplo SL" }, { client: m, pasarela: true })) trozos.push(t);
  assert.deepEqual(trozos, ["# Memoria"]);
  assert.equal(m.llamadas[0].model, MODELO_PASARELA);
  assert.equal(m.llamadas[0].betas, undefined);
});

test("sin clave de Anthropic, el token OIDC de Vercel abre la pasarela; sin nada, 503", () => {
  const guardadas = ["ANTHROPIC_API_KEY", "AI_GATEWAY_API_KEY", "VERCEL_OIDC_TOKEN"].map((k) => [k, process.env[k]]);
  for (const [k] of guardadas) delete process.env[k];
  try {
    const via = conexion({ oidc: "token-de-prueba" });
    assert.equal(via.pasarela, true);
    assert.equal(via.token, "token-de-prueba");
    assert.equal(via.client.baseURL, PASARELA);
    assert.throws(() => conexion({}), (e) => e.estado === 503);
  } finally {
    for (const [k, v] of guardadas) if (v !== undefined) process.env[k] = v;
  }
});

test("un 402 de la pasarela (sin saldo) llega al visitante como servicio no disponible", async () => {
  const r = resFalsa();
  const sinSaldo = { messages: { create: async () => { throw Object.assign(new Error("no credits"), { status: 402 }); } } };
  await analizar(req({ texto: PLIEGO }, "2.2.2.9"), r, { client: sinSaldo, pasarela: true });
  assert.equal(r.estado, 503);
  assert.match(r.cuerpo.error, /no responde ahora/);
});

test("api/estado: dice si la IA está lista sin gastar y la prueba real exige la clave", async () => {
  const guardadas = ["ANTHROPIC_API_KEY", "AI_GATEWAY_API_KEY", "VERCEL_OIDC_TOKEN"].map((k) => [k, process.env[k]]);
  for (const [k] of guardadas) delete process.env[k];
  const pedir = (url, cabeceras = {}) => ({ method: "GET", url, headers: { "x-forwarded-for": "6.6.6.6", ...cabeceras } });
  const saldo = (balance) => async (url, init) => {
    assert.equal(url, `${PASARELA}/v1/credits`);
    assert.equal(init.headers.Authorization, "Bearer t-oidc");
    return { ok: true, status: 200, json: async () => ({ balance, total_used: "0" }) };
  };
  try {
    let r = resFalsa();
    await estadoApi(pedir("/api/estado"), r);
    assert.deepEqual(r.cuerpo, { ia: "sin_configurar", listo: false });

    r = resFalsa();
    await estadoApi(pedir("/api/estado", { "x-vercel-oidc-token": "t-oidc" }), r, { fetch: saldo("4.80") });
    assert.deepEqual(r.cuerpo, { ia: "pasarela", listo: true });
    assert.equal(r.cabeceras["Cache-Control"], "no-store");

    r = resFalsa();
    await estadoApi(pedir("/api/estado", { "x-vercel-oidc-token": "t-oidc" }), r, { fetch: saldo("0") });
    assert.deepEqual(r.cuerpo, { ia: "pasarela", listo: false, motivo: "sin_saldo" });

    const secretoPrueba = "p".repeat(24);
    r = resFalsa();
    await estadoApi(pedir("/api/estado?prueba=mala"), r, { secretoPrueba, client: clienteFalso() });
    assert.equal(r.estado, 403);

    r = resFalsa();
    await estadoApi(pedir(`/api/estado?prueba=${secretoPrueba}`), r, { secretoPrueba, client: clienteFalso(), pasarela: true });
    assert.equal(r.cuerpo.prueba.ok, true);
    assert.equal(r.cuerpo.prueba.modelo, MODELO_PASARELA);
    assert.doesNotThrow(() => validarTexto(PLIEGO_EJEMPLO));
  } finally {
    for (const [k, v] of guardadas) if (v !== undefined) process.env[k] = v;
  }
});
