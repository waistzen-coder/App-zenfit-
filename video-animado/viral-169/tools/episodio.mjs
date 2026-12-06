// Vídeo viral 169: «Expectativa vs realidad: hacer burpees». Narración en primera persona (Rubén).
// Expectativa: abajo, plancha, arriba y salto… como un resorte (cada palabra, una fase; luego dos seguidos, rápidos) /
// realidad: abajo… plancha… y ahí me quedo (se queda tumbado en el suelo). Expectativa: veinte seguidos, sin parar /
// realidad: al tercero… ¿esto cuenta como salto? (un saltito de nada, y se dobla con las manos hacia las rodillas).
// Consejo: hazlos a tu ritmo y, si cuesta, sin salto (y lo hace así, despacio). Sin promesas de salud: solo técnica.
// Un burpee son estados del cuerpo entero (giro, altura, brazos, sentadilla, inclinación): la plancha usa «gira» como
// las flexiones del 144 (el cuerpo gira sobre los pies).
const X0 = 3400; // los pies de Rubén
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
const PY_P = 1035, PY_R = 1060; // las píldoras, por encima del salto
// los estados del cuerpo
const B_ABAJO = { aL: 12, eL: 8, aR: 12, eR: 8 };
const DE_PIE = { gira: 0, y: SUELO, pose: B_ABAJO, agacha: 0, lean: 0 };
const CUCLILLAS = { gira: 0, y: SUELO, pose: { aL: -6, eL: -6, aR: -6, eR: -6 }, agacha: 0.8, lean: 14 };
const PLANCHA = { gira: 58, y: PY, pose: { aL: -58, eL: 0, aR: 58, eR: 0 }, agacha: 0, lean: 0 };
const SALTO = { gira: 0, y: SUELO - 75, pose: { aL: 125, eL: 10, aR: 125, eR: 10 }, agacha: 0, lean: 0 };
const SALTITO = { gira: 0, y: SUELO - 12, pose: { aL: 60, eL: 20, aR: 60, eR: 20 }, agacha: 0, lean: 0 };
const TUMBADO = { gira: 90, y: SUELO - 50, pose: { aL: -8, eL: 0, aR: 8, eR: 0 }, agacha: 0, lean: 0 };
const RODILLAS = { gira: 0, y: SUELO, pose: { aL: 6, eL: -12, aR: 6, eR: -12 }, agacha: 0.3, lean: 12 };
// un burpee rápido desde [palabra, segundos], f = duración de cada fase
const burpee = (w, d, f) => [
  [[w, d], DE_PIE], [[w, d + f], CUCLILLAS, "io"], [[w, d + 2 * f], PLANCHA, "io"], [[w, d + 3 * f], CUCLILLAS, "io"],
  [[w, d + 3 * f + 0.12], SALTO, "o"], [[w, d + 3 * f + 0.26], DE_PIE, "i"],
];
const RAPIDO = 0.1;
// la secuencia entera
const SEQ = [
  [0, DE_PIE], [["e1", -0.01], DE_PIE], [["abajo1", -0.05], DE_PIE],
  // expectativa: cada palabra, su fase
  [["abajo1", 0.2], CUCLILLAS, "io"], [["plancha1", -0.05], CUCLILLAS], [["plancha1", 0.15], PLANCHA, "io"], [["arriba1", -0.05], PLANCHA],
  [["arriba1", 0.15], CUCLILLAS, "io"], [["salto1", -0.05], CUCLILLAS], [["salto1", 0.09], SALTO, "o"], [["salto1", 0.23], DE_PIE, "i"],
  // …como un resorte: dos seguidos
  ...burpee("como1", 0, RAPIDO), ...burpee("como1", 0.58, RAPIDO),
  // realidad: abajo… plancha… y ahí me quedo
  [["r1", -0.01], DE_PIE], [["abajo2", -0.05], DE_PIE], [["abajo2", 0.3], CUCLILLAS, "io"], [["plancha2", -0.05], CUCLILLAS],
  [["plancha2", 0.3], PLANCHA, "io"], [["ahi", 0], PLANCHA], [["ahi", 0.3], TUMBADO, "i"], [["e2", -0.01], TUMBADO],
  // expectativa: veinte seguidos, sin parar
  [["e2", 0], DE_PIE, "step"], ...burpee("e2", 0.25, RAPIDO), ...burpee("veinte", 0, RAPIDO), ...burpee("veinte", 0.58, RAPIDO),
  ...burpee("veinte", 1.16, RAPIDO),
  // realidad: al tercero… ¿esto cuenta como salto?
  [["r2", -0.01], DE_PIE], [["r2", 0.05], DE_PIE, "step"], [["r2", 0.35], CUCLILLAS, "io"], [["al", 0], CUCLILLAS], [["tercero", 0.05], PLANCHA, "io"],
  [["tercero", 0.2], PLANCHA], [["esto", -0.1], CUCLILLAS, "io"], [["esto", 0.02], DE_PIE, "io"], [["esto", 0.12], SALTITO, "o"],
  [["esto", 0.22], DE_PIE, "i"], [["salto2", 0], DE_PIE], [["salto2", 0.3], RODILLAS, "io"], [["consejo", -0.01], RODILLAS],
  // consejo: a su ritmo, sin salto
  [["consejo", 0], DE_PIE, "step"], [["hazlos", 0], DE_PIE], [["hazlos", 0.4], CUCLILLAS, "io"], [["ritmo", 0], PLANCHA, "io"],
  [["y3", 0], PLANCHA], [["y3", 0.35], CUCLILLAS, "io"], [["sin", 0], CUCLILLAS], [["sin", 0.4], DE_PIE, "io"],
  // la llamada: se tumba en la esterilla («¡cuatro y me tumbo!»)
  [["cuantos", 0.1], DE_PIE], [["cuantos", 0.55], TUMBADO, "i"],
];
const pista = (k) => SEQ.map(([t, s, e]) => (e ? [t, s[k], e] : [t, s[k]]));

export default {
  numero: 169,
  sinMarcador: true,
  palabras: {
    hacer: ["hacer"], e1: ["Expectativa", 2], abajo1: ["abajo", 1], plancha1: ["plancha", 1], arriba1: ["arriba"], salto1: ["salto", 1],
    como1: ["como", 1], resorte: ["resorte"], r1: ["Realidad", 2], abajo2: ["abajo", 2], plancha2: ["plancha", 2], y2: ["y", 2], ahi: ["ahí"],
    e2: ["Expectativa", 3], veinte: ["veinte"], sin1: ["sin", 1], r2: ["Realidad", 3], al: ["al"], tercero: ["tercero"], esto: ["esto"],
    salto2: ["salto", 2], consejo: ["Consejo"], hazlos: ["hazlos"], ritmo: ["ritmo"], y3: ["y", 3], sin: ["sin", 2], cuantos: ["Cuántos"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "burpees", "abajo", "plancha", "arriba", "salto", "resorte", "quedo", "veinte", "seguidos", "parar",
    "tercero", "cuenta", "consejo", "ritmo", "cuesta", "sin", "cuantos", "aguantas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], P),
    ...plano("r1", ["e2", -0.01], R),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["consejo", -0.25], R),
    [["consejo", 0.2], CX, 1220, 0.95, "io3"],
    [["cuantos", -0.45], CX, 1220, 0.95, "s"],
    [["cuantos", -0.05], CX, 1180, 0.97, "io3"],
    [["fin", 0.5], CX, 1179, 0.99, "s"],
  ],
  sacudidas: [[["ahi", 0.3], 0.08, 3]],

  actores: {
    ruben: {
      x: [[0, X0]],
      face: [[0, 1]],
      sinPasos: [[-1, 99]],
      gira: pista("gira"),
      y: pista("y"),
      pose: pista("pose"),
      agacha: pista("agacha"),
      lean: pista("lean"),
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "esfuerzo"], ["ahi", "cansado"], ["e2", "orgullo"], ["r2", "esfuerzo"], ["esto", "miedo"],
        ["salto2", "cansado"], ["consejo", "serio"], ["ritmo", "sonrisa"], [["cuantos", 0.4], "cansado"], ["comenta", "sonrisa"]],
      mira: [[0, 0.6, 0], ["ahi", 0.6, 0.3], ["e2", 0.6, 0], ["esto", 0.3, 0.6], ["consejo", 0.6, 0]],
      temblor: [[0, 0], [["plancha2", 0.2], 0], [["plancha2", 0.3], 0.7], [["ahi", 0.3], 0.7], [["ahi", 0.4], 0], [["tercero", 0.1], 0],
        [["tercero", 0.2], 0.6], [["esto", -0.1], 0.6], [["esto", 0], 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X0 + 200, y: SUELO + 2, s: 1.4, color: "#16A34A", fondo: true, t0: -1 },
    { tipo: "brillos", quien: "ruben", t0: "e1", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "ruben", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "ruben", t0: "plancha2", t1: ["e2", -0.05] },
    { tipo: "gotas", quien: "ruben", t0: "r2", t1: ["consejo", -0.05] },
    { tipo: "icono", x: X0 + 480, y: 1330, icono: "spiral", color: "#22C55E", size: 90, tiembla: true, deco: true, t0: "como1", t1: ["r1", -0.05] },
    { tipo: "icono", x: X0 + 520, y: 1560, icono: "smiley-x-eyes", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: "ahi", t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 + 480, y: 1330, icono: "lightning", color: "#F59E0B", size: 90, deco: true, t0: "veinte", t1: ["r2", -0.05] },
    { tipo: "icono", x: X0 + 420, y: 1360, icono: "question", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "esto", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1050, texto: "HACER BURPEES", icono: "person-simple-run", color: "#16A34A", t0: "hacer", t1: ["e1", -0.25], size: 56, w: 700 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "ABAJO, PLANCHA…", icono: "arrow-fat-down", color: "#22C55E", t0: "abajo1", t1: ["arriba1", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…ARRIBA Y SALTO…", icono: "arrow-fat-up", color: "#22C55E", t0: "arriba1", t1: ["como1", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…¡COMO UN RESORTE!", icono: "spiral", color: "#22C55E", t0: "como1", t1: ["r1", -0.25], size: 48, w: 760 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "ABAJO… PLANCHA…", icono: "arrow-fat-down", color: "#6B7280", t0: "abajo2", t1: ["y2", -0.05], size: 46, w: 640 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "…Y AHÍ ME QUEDO", icono: "smiley-x-eyes", color: "#EF4444", t0: "y2", t1: ["e2", -0.25], size: 46, w: 640 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "¡20 SEGUIDOS!", icono: "lightning", color: "#22C55E", t0: "veinte", t1: ["sin1", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…SIN PARAR", icono: "repeat", color: "#22C55E", t0: "sin1", t1: ["r2", -0.25], size: 48, w: 480 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "AL TERCERO…", icono: "hourglass", color: "#6B7280", t0: "al", t1: ["esto", -0.05], size: 46, w: 480 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "¿ESTO CUENTA COMO SALTO?", icono: "question", color: "#EF4444", t0: "esto", t1: ["consejo", -0.25], size: 46, w: 850 },
  ],
  tarjeta: {
    x: CX - 500, y: 725, w: 1000, t0: "consejo", hasta: "cuantos", cierra: ["cuantos", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "hazlos", icono: "hourglass", color: "#16A34A", texto: "HAZLOS A TU RITMO", size: 54 },
      { t: "sin", icono: "arrow-fat-down", color: "#1D6BFF", texto: "SI CUESTA, SIN SALTO", size: 54 },
    ],
  },
  cta: { t: ["cuantos", -0.25], siguenos: "comenta", x: CX, y: 902, titulo: "¿CUÁNTOS AGUANTAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡cuatro y me tumbo!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    [["salto1", 0.23], "pop-2", -20, "aterriza"],
    [["como1", 0.56], "boing", -21, "resorte"],
    [["como1", 1.14], "boing", -21, "resorte"],
    [["ahi", 0.3], "golpe-madera", -14, "se queda en el suelo"],
    ["veinte", "campanilla", -16, "¡veinte!"],
    ...[0.56, 1.14, 1.72].map((d) => [["veinte", d], "pop-2", -22, "aterriza"]),
    [["esto", 0.22], "pop-3", -18, "saltito"],
    [["salto2", 0.3], "whoosh-1", -19, "se dobla"],
    ["consejo", "pop-1", -11, "consejo"],
    ["hazlos", "pop-2", -14, "fila"],
    ["sin", "pop-2", -14, "fila"],
    [["cuantos", -0.3], "whoosh-3", -13, "llamada"],
    [["cuantos", 0.55], "golpe-madera", -18, "se tumba"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
