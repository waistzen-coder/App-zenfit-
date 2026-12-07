// Vídeo viral 189: «Expectativa vs realidad: hacer la plancha lateral». Narración en primera persona (Laura).
// Expectativa: de lado, apoyada en el codo, el cuerpo recto y el brazo arriba; ¡treinta segundos! / realidad: a los
// cinco segundos la cadera se cae sola, ¡plof! Expectativa: cambio de lado, como si nada / realidad: al otro lado,
// tiemblo como un flan. Consejo: el codo debajo del hombro y, si cuesta, apoya las rodillas (y lo hace así). Sin
// promesas de salud: solo técnica. La plancha lateral es la plancha del 169/174 («gira» sobre los pies) vista de
// frente: el brazo de abajo, en el suelo con el codo doblado; el de arriba, al cielo. El otro lado, con «face» -1.
const X0 = 3400; // los pies de Laura (primer lado)
const SUELO = 1800;
const LARGO = 610; // de los pies a la punta del pelo, en la plancha
const XM = X0 + 300; // el centro del cuerpo
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [XM, 1420, 0.95];
const P = [XM, 1560, 1.18]; // las expectativas
const R = [XM, 1600, 1.3]; // las realidades, más cerca
const CX = XM;
const PY_P = 1250, PY_R = 1400; // las píldoras
// los estados del cuerpo
const APOYO = { aR: 75, eR: 90 }; // el brazo de abajo: vertical, con el antebrazo en el suelo
const DE_PIE = { x: XM, y: SUELO, gira: 0, face: 1, lean: 0, pose: "reposo" };
const LAT = (cara, pose) => ({ x: cara > 0 ? X0 : X0 + LARGO, y: SUELO - 20, gira: 75 * cara, face: cara, lean: 0, pose });
const L1 = LAT(1, { aL: 6, eL: 0, ...APOYO }); // el brazo de arriba, en la cadera
const L1A = LAT(1, { aL: 105, eL: 0, ...APOYO }); // …y al cielo
const L2 = LAT(-1, { aL: 6, eL: 0, ...APOYO });
const L2A = LAT(-1, { aL: 105, eL: 0, ...APOYO });
const CAE = { ...L1, y: SUELO - 12, gira: 84, lean: -16, pose: { aL: 6, eL: 0, aR: 66, eR: 96 } }; // la cadera, al suelo
const PLOF = { ...L1, y: SUELO - 50, gira: 90, lean: 0, pose: { aL: -8, eL: 0, aR: 8, eR: 0 } }; // tumbada del todo
// con las rodillas en el suelo: la cadera más baja, el tronco más levantado y las piernas dobladas hacia atrás
const RODILLAS = { ...L1, y: SUELO + 15, gira: 69, pose: { aL: 105, eL: 0, aR: 69, eR: 90 } };
const PIE0 = { L: 0, R: 0, kL: 0, kR: 0 }, DOBLA = { L: 0, R: 0, kL: 95, kR: 95 };
const SEQ = [
  [0, DE_PIE], [["e2", -0.01], DE_PIE], [["e2", 0], L1, "step"],
  [["y1", 0], L1], [["arriba", 0.1], L1A, "io"],
  [["r2", -0.01], L1A], [["r2", 0], L1, "step"], [["cadera", 0], L1], [["sola", 0.3], CAE, "io"],
  [["plof", -0.05], CAE], [["plof", 0.15], PLOF, "i"],
  [["e3", -0.01], PLOF], [["e3", 0], L2A, "step"],
  [["r3", -0.01], L2A], [["r3", 0], L2, "step"],
  [["consejo", -0.01], L2], [["consejo", 0], L1A, "step"], [["apoya", -0.1], L1A], [["apoya", 0.3], RODILLAS, "io"],
];
const pista = (k) => SEQ.map(([t, s, e]) => (e ? [t, s[k], e] : [t, s[k]]));
const pw = (t, s) => Math.round(t.length * s * 0.62 + s * 2.6 + 40);

export default {
  numero: 189,
  sinMarcador: true,
  // leggings claros para que se vean bien las piernas sobre la esterilla
  ropa: { laura: { pantalon: "#7C6BD6" } },
  palabras: {
    hacer: ["hacer"], e2: ["Expectativa", 2], lado1: ["lado", 1], apoyada: ["apoyada"], codo1: ["codo", 1], cuerpo: ["cuerpo"],
    recto: ["recto"], y1: ["y", 1], brazo: ["brazo"], arriba: ["arriba"], treinta: ["Treinta"], r2: ["Realidad", 2], cinco: ["cinco"],
    la2: ["la", 2], cadera: ["cadera"], cae: ["cae"], sola: ["sola"], plof: ["Plof"], e3: ["Expectativa", 3], cambio: ["cambio"],
    como1: ["como", 1], nada: ["nada"], r3: ["Realidad", 3], otro: ["otro"], tiemblo: ["tiemblo"], flan: ["flan"], consejo: ["Consejo"],
    codo2: ["codo", 2], hombro: ["hombro"], si2: ["si", 2], cuesta: ["cuesta"], apoya: ["apoya"], rodillas: ["rodillas"], tu: ["Tú"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "plancha", "lateral", "lado", "apoyada", "codo", "cuerpo", "recto", "brazo", "arriba", "treinta",
    "segundos", "cinco", "cadera", "cae", "sola", "plof", "cambio", "nada", "otro", "tiemblo", "flan", "consejo", "debajo", "hombro",
    "cuesta", "apoya", "rodillas", "aguantas", "caes", "comenta"],

  cam: [
    ...plano(0, ["e2", -0.01], W, true),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["e3", -0.01], R),
    ...plano("e3", ["r3", -0.01], P),
    ...plano("r3", ["consejo", -0.25], R),
    [["consejo", 0.2], CX, 1330, 0.95, "io3"],
    [["tu", -0.45], CX, 1330, 0.95, "s"],
    [["tu", -0.05], CX, 1230, 0.97, "io3"],
    [["fin", 0.5], CX, 1229, 0.99, "s"],
  ],

  actores: {
    laura: {
      x: pista("x"),
      y: pista("y"),
      gira: pista("gira"),
      face: pista("face"),
      lean: pista("lean"),
      pose: pista("pose"),
      sinPasos: [[-1, 99]],
      patas: [[0, PIE0], [["apoya", -0.1], PIE0], [["apoya", 0.3], DOBLA, "io"]],
      gesto: [[0, "sonrisa"], ["e2", "orgullo"], ["r2", "neutro"], ["cinco", "esfuerzo"], ["cadera", "miedo"], [["plof", 0.15], "cansado"],
        ["e3", "orgullo"], ["r3", "neutro"], ["tiemblo", "esfuerzo"], ["consejo", "serio"], [["apoya", 0.3], "sonrisa"]],
      mira: [[0, 0.6, 0]],
      temblor: [[0, 0], [["cinco", 0], 0], [["cinco", 0.1], 0.4], [["plof", 0], 0.4], [["plof", 0.05], 0],
        [["tiemblo", -0.1], 0], [["tiemblo", 0], 1], [["consejo", -0.02], 1], [["consejo", 0], 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0], [["e3", -0.01], 0], ["e3", 0.14], [["r3", -0.01], 0.14], ["r3", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r2", -0.01], 0], ["r2", 0.3], [["e3", -0.01], 0.3], ["e3", 0], [["r3", -0.01], 0], ["r3", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: XM + 10, y: SUELO + 2, s: 1.35, color: "#1D6BFF", fondo: true, t0: -1 },
    { tipo: "brillos", quien: "laura", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "brillos", quien: "laura", t0: "e3", t1: ["r3", -0.05] },
    { tipo: "gotas", quien: "laura", t0: "cinco", t1: ["e3", -0.1] },
    { tipo: "gotas", quien: "laura", t0: "tiemblo", t1: ["consejo", -0.1] },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1050, texto: "LA PLANCHA LATERAL", icono: "person-simple", color: "#F59E0B", t0: "hacer", t1: ["e2", -0.25], size: 54, w: pw("LA PLANCHA LATERAL", 54) },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "DE LADO, EN EL CODO…", icono: "check-circle", color: "#22C55E", t0: "lado1", t1: ["cuerpo", -0.05], size: 44, w: pw("DE LADO, EN EL CODO…", 44) },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…EL CUERPO RECTO…", icono: "ruler", color: "#22C55E", t0: "cuerpo", t1: ["y1", -0.05], size: 44, w: pw("…EL CUERPO RECTO…", 44) },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…Y EL BRAZO ARRIBA", icono: "arrow-fat-up", color: "#22C55E", t0: "y1", t1: ["treinta", -0.05], size: 44, w: pw("…Y EL BRAZO ARRIBA", 44) },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "¡30 SEGUNDOS!", icono: "timer", color: "#F59E0B", t0: "treinta", t1: ["r2", -0.25], size: 46, w: pw("¡30 SEGUNDOS!", 46) },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "A LOS 5 SEGUNDOS…", icono: "timer", color: "#6B7280", t0: "cinco", t1: ["la2", -0.05], size: 42, w: pw("A LOS 5 SEGUNDOS…", 42) },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "…LA CADERA SE CAE SOLA", icono: "arrow-fat-down", color: "#6B7280", t0: "la2", t1: ["plof", -0.05], size: 40, w: pw("…LA CADERA SE CAE SOLA", 40) },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "¡PLOF!", icono: "smiley-x-eyes", color: "#EF4444", t0: "plof", t1: ["e3", -0.25], size: 46, w: pw("¡PLOF!", 46) },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "CAMBIO DE LADO…", icono: "arrows-left-right", color: "#22C55E", t0: "cambio", t1: ["como1", -0.05], size: 46, w: pw("CAMBIO DE LADO…", 46) },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…COMO SI NADA", icono: "sparkle", color: "#F59E0B", t0: "como1", t1: ["r3", -0.25], size: 46, w: pw("…COMO SI NADA", 46) },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "AL OTRO LADO…", icono: "arrows-left-right", color: "#6B7280", t0: "otro", t1: ["tiemblo", -0.05], size: 42, w: pw("AL OTRO LADO…", 42) },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "¡TIEMBLO COMO UN FLAN!", icono: "vibrate", color: "#EF4444", t0: "tiemblo", t1: ["consejo", -0.25], size: 40, w: pw("¡TIEMBLO COMO UN FLAN!", 40) },
  ],
  tarjeta: {
    x: CX - 500, y: 790, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "codo2", icono: "check-circle", color: "#16A34A", texto: "CODO DEBAJO DEL HOMBRO", size: 52 },
      { t: "cuesta", icono: "hand-palm", color: "#F59E0B", texto: "¿CUESTA? APOYA RODILLAS", size: 52 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 995, titulo: "¿AGUANTAS O TE CAES?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yo me caigo al segundo!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e2", "r2", "e3", "r3"].map((k) => [k, "whoosh-3", -18, "corte"]),
    [["y1", 0.1], "whoosh-1", -19, "el brazo arriba"],
    ["treinta", "campanilla", -16, "¡treinta segundos!"],
    [["sola", 0], "rebobinado", -21, "la cadera baja"],
    [["plof", 0.12], "golpe-madera", -15, "¡plof!"],
    ["nada", "campanilla", -17, "como si nada"],
    ["tiemblo", "boing", -19, "tiembla"],
    ["consejo", "pop-1", -11, "consejo"],
    ...["codo2", "cuesta"].map((k) => [k, "pop-2", -14, "fila"]),
    [["apoya", 0.1], "whoosh-1", -20, "las rodillas"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
