// Vídeo viral 174: «Expectativa vs realidad: hacer mountain climbers». Narración en primera persona (el flaco).
// Expectativa: plancha perfecta y rodillas al pecho, rápido, rápido, rápido / realidad: la cadera por las nubes y los
// pies, arrastrando. Expectativa: un minuto entero / realidad: a los diez segundos… ¿ya ha pasado el minuto? (se
// desploma en la esterilla). Consejo: espalda recta y empieza despacio, sin prisa (y lo hace así). Sin promesas de
// salud: solo técnica. La plancha es la del 169 («gira» sobre los pies); las rodillas al pecho, con «patas».
const X0 = 3400; // los pies del flaco
const SUELO = 1800;
const PY = SUELO - 32; // en la plancha, los pies en las puntas
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X0 + 150, 1400, 0.9];
const P = [X0 + 150, 1440, 0.98]; // expectativa
const R = [X0 + 150, 1440, 1.06]; // realidad, más cerca
const CX = X0 + 260;
const PY_P = 1035, PY_R = 1060; // las píldoras
// los estados del cuerpo
const B_ABAJO = { aL: 12, eL: 8, aR: 12, eR: 8 };
const DE_PIE = { gira: 0, y: SUELO, pose: B_ABAJO, agacha: 0, lean: 0 };
const CUCLILLAS = { gira: 0, y: SUELO, pose: { aL: -6, eL: -6, aR: -6, eR: -6 }, agacha: 0.8, lean: 14 };
const PLANCHA = { gira: 58, y: PY, pose: { aL: -58, eL: 0, aR: 58, eR: 0 }, agacha: 0, lean: 0 };
const CADERA = { gira: 12, y: PY, pose: { aL: -152, eL: 0, aR: 152, eR: 0 }, agacha: 0, lean: 100 }; // la cadera por las nubes
const TUMBADO = { gira: 90, y: SUELO - 50, pose: { aL: -8, eL: 0, aR: 8, eR: 0 }, agacha: 0, lean: 0 };
const SEQ = [
  [0, DE_PIE], [["plancha", -0.45], DE_PIE], [["plancha", -0.15], CUCLILLAS, "io"], [["plancha", 0.15], PLANCHA, "io"],
  [["r2", -0.01], PLANCHA], [["cadera", -0.1], PLANCHA], [["cadera", 0.35], CADERA, "io"], [["e3", -0.01], CADERA],
  [["e3", 0], PLANCHA, "step"], [["ya", -0.05], PLANCHA], [["ya", 0.3], TUMBADO, "i"], [["consejo", -0.01], TUMBADO],
  [["consejo", 0], DE_PIE, "step"], [["espalda", -0.35], DE_PIE], [["espalda", -0.1], CUCLILLAS, "io"], [["espalda", 0.2], PLANCHA, "io"],
  [["cuanto", 0.1], PLANCHA], [["cuanto", 0.55], TUMBADO, "i"],
];
const pista = (k) => SEQ.map(([t, s, e]) => (e ? [t, s[k], e] : [t, s[k]]));
// las rodillas al pecho, una y otra, desde [palabra, d0] hasta d1 (segundos desde la misma palabra), cada «paso» segundos
const PIE0 = { L: 0, R: 0, kL: 0, kR: 0 };
const RODILLA = [{ L: 78, R: 0, kL: 105, kR: 0 }, { L: 0, R: 78, kL: 0, kR: 105 }];
const ARRASTRA = [{ L: 22, R: 0, kL: 30, kR: 0 }, { L: 0, R: 22, kL: 0, kR: 30 }];
const escala = (w, d0, d1, paso, tipo) => {
  const k = [[[w, d0], PIE0]];
  let n = 0;
  for (let d = d0 + paso; d < d1 - 0.05; d += paso, n++) k.push([[w, +d.toFixed(3)], tipo[n % 2], "io"]);
  k.push([[w, d1], PIE0, "io"]);
  return k;
};

export default {
  numero: 174,
  sinMarcador: true,
  palabras: {
    hacer: ["hacer"], e2: ["Expectativa", 2], plancha: ["plancha"], y1: ["y", 1], rodillas: ["rodillas"], rapido1: ["rápido", 1], r2: ["Realidad", 2],
    la: ["la"], cadera: ["cadera"], nubes: ["nubes"], y2: ["y", 2], pies: ["pies"], e3: ["Expectativa", 3], un: ["un"], r3: ["Realidad", 3],
    a: ["a"], ya: ["ya"], consejo: ["Consejo"], espalda: ["espalda"], empieza: ["empieza"], despacio: ["despacio"], cuanto: ["Cuánto"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "mountain", "climbers", "plancha", "perfecta", "rodillas", "pecho", "rapido", "cadera", "nubes", "pies",
    "arrastrando", "minuto", "entero", "diez", "segundos", "pasado", "consejo", "espalda", "recta", "despacio", "prisa", "aguantas", "comenta"],

  cam: [
    ...plano(0, ["e2", -0.01], W, true),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["e3", -0.01], R),
    ...plano("e3", ["r3", -0.01], P),
    ...plano("r3", ["consejo", -0.25], R),
    [["consejo", 0.2], CX, 1220, 0.95, "io3"],
    [["cuanto", -0.45], CX, 1220, 0.95, "s"],
    [["cuanto", -0.05], CX, 1180, 0.97, "io3"],
    [["fin", 0.5], CX, 1179, 0.99, "s"],
  ],
  sacudidas: [[["ya", 0.3], 0.08, 3]],

  actores: {
    flaco: {
      x: [[0, X0]],
      face: [[0, 1]],
      sinPasos: [[-1, 99]],
      gira: pista("gira"),
      y: pista("y"),
      pose: pista("pose"),
      agacha: pista("agacha"),
      lean: pista("lean"),
      patas: [[0, PIE0], ...escala("rodillas", 0.05, 3.05, 0.17, RODILLA), ...escala("y2", 0, 1.5, 0.38, ARRASTRA), ...escala("e3", 0.45, 2.08, 0.15, RODILLA),
        ...escala("r3", 0.4, 1.57, 0.4, RODILLA), ...escala("despacio", 0, 1.26, 0.42, RODILLA)],
      gesto: [[0, "sonrisa"], ["e2", "orgullo"], ["r2", "esfuerzo"], ["nubes", "cansado"], ["e3", "orgullo"], ["r3", "esfuerzo"], ["ya", "cansado"],
        ["consejo", "serio"], ["despacio", "sonrisa"], [["cuanto", 0.4], "cansado"], ["comenta", "sonrisa"]],
      mira: [[0, 0.6, 0]],
      temblor: [[0, 0], [["r2", 0], 0], [["r2", 0.1], 0.5], [["e3", -0.01], 0.5], ["e3", 0], [["r3", 0], 0], [["r3", 0.1], 0.7], [["ya", 0.3], 0.7],
        [["ya", 0.4], 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0], [["e3", -0.01], 0], ["e3", 0.14], [["r3", -0.01], 0.14], ["r3", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r2", -0.01], 0], ["r2", 0.3], [["e3", -0.01], 0.3], ["e3", 0], [["r3", -0.01], 0], ["r3", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X0 + 200, y: SUELO + 2, s: 1.4, color: "#1D6BFF", fondo: true, t0: -1 },
    { tipo: "brillos", quien: "flaco", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "e3", t1: ["r3", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "r2", t1: ["e3", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "r3", t1: ["consejo", -0.05] },
    { tipo: "icono", x: X0 + 480, y: 1330, icono: "mountains", color: "#22C55E", size: 90, deco: true, t0: "rodillas", t1: ["rapido1", -0.05] },
    { tipo: "icono", x: X0 + 480, y: 1330, icono: "lightning", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "rapido1", t1: ["r2", -0.05] },
    { tipo: "icono", x: X0 + 160, y: 1330, icono: "cloud", color: "#E5E7EB", size: 100, tiembla: true, deco: true, t0: "nubes", t1: ["e3", -0.05] },
    { tipo: "icono", x: X0 - 160, y: 1640, icono: "footprints", color: "#F59E0B", size: 80, tiembla: true, deco: true, t0: "pies", t1: ["e3", -0.05] },
    { tipo: "icono", x: X0 + 480, y: 1330, icono: "timer", color: "#22C55E", size: 90, deco: true, t0: "un", t1: ["r3", -0.05] },
    { tipo: "icono", x: X0 + 520, y: 1560, icono: "smiley-x-eyes", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: "ya", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1050, texto: "HACER MOUNTAIN CLIMBERS", icono: "mountains", color: "#16A34A", t0: "hacer", t1: ["e2", -0.25], size: 54, w: 960 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "PLANCHA PERFECTA…", icono: "sparkle", color: "#22C55E", t0: "plancha", t1: ["y1", -0.05], size: 48, w: 700 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…Y RODILLAS AL PECHO", icono: "arrow-fat-up", color: "#22C55E", t0: "y1", t1: ["rapido1", -0.05], size: 48, w: 800 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "¡RÁPIDO, RÁPIDO, RÁPIDO!", icono: "lightning", color: "#22C55E", t0: "rapido1", t1: ["r2", -0.25], size: 48, w: 860 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "LA CADERA POR LAS NUBES…", icono: "cloud", color: "#6B7280", t0: "la", t1: ["y2", -0.05], size: 46, w: 850 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "…Y LOS PIES, ARRASTRANDO", icono: "footprints", color: "#EF4444", t0: "y2", t1: ["e3", -0.25], size: 46, w: 850 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "UN MINUTO ENTERO", icono: "timer", color: "#22C55E", t0: "un", t1: ["r3", -0.25], size: 48, w: 680 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "A LOS 10 SEGUNDOS…", icono: "hourglass", color: "#6B7280", t0: "a", t1: ["ya", -0.05], size: 46, w: 680 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "¿YA HA PASADO EL MINUTO?", icono: "question", color: "#EF4444", t0: "ya", t1: ["consejo", -0.25], size: 46, w: 850 },
  ],
  tarjeta: {
    x: CX - 500, y: 725, w: 1000, t0: "consejo", hasta: "cuanto", cierra: ["cuanto", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "espalda", icono: "ruler", color: "#16A34A", texto: "ESPALDA RECTA", size: 54 },
      { t: "empieza", icono: "hourglass", color: "#1D6BFF", texto: "EMPIEZA DESPACIO", size: 54 },
    ],
  },
  cta: { t: ["cuanto", -0.25], siguenos: "comenta", x: CX, y: 902, titulo: "¿CUÁNTO AGUANTAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡doce segundos!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e2", "r2", "e3", "r3"].map((k) => [k, "whoosh-3", -18, "corte"]),
    [["plancha", 0.15], "pop-2", -18, "plancha"],
    ...[0, 0.55, 1.04].map((d) => [["rapido1", d], "pop-3", -19, "¡rápido!"]),
    [["cadera", 0.35], "boing", -18, "la cadera por las nubes"],
    [["pies", 0.1], "whoosh-2", -21, "arrastrando"],
    ["un", "campanilla", -16, "¡un minuto!"],
    [["ya", 0.3], "golpe-madera", -14, "se desploma"],
    ["consejo", "pop-1", -11, "consejo"],
    ["espalda", "pop-2", -14, "fila"],
    ["empieza", "pop-2", -14, "fila"],
    [["cuanto", -0.3], "whoosh-3", -13, "llamada"],
    [["cuanto", 0.55], "golpe-madera", -18, "se tumba"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
