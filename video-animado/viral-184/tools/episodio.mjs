// Vídeo viral 184: «Expectativa vs realidad: hacer el puente de glúteo». Narración en primera persona (Laura).
// Expectativa: tumbada, pies en el suelo, subo la cadera y bajo; ¡uno, dos, tres! / realidad: me tumbo, se está tan a
// gusto… que me quedo dormida. Expectativa: con una pesa encima, como en el gym / realidad: con la pesa no subo ni un
// centímetro. Consejo: empieza sin peso y aprieta arriba un segundo, sin arquear la espalda (y lo hace así). Sin
// promesas de salud: solo técnica. Tumbada como en el 154 (el tronco con «lean», -80 tumbada); los pies, fijos en el
// suelo con «remo»/«rema» (las rodillas se doblan solas cuando sube la cadera).
const X0 = 3400; // la cadera de Laura
const SUELO = 1800;
const YS = SUELO - 12 + 216; // tumbada: la pelvis en la esterilla
const PIES = [X0 + 165, SUELO - 6];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X0 - 40, 1420, 0.95];
const P = [X0 - 70, 1560, 1.35]; // las expectativas
const R = [X0 - 90, 1590, 1.45]; // las realidades, más cerca
const CX = X0 - 70;
const PY_P = 1380, PY_R = 1410; // las píldoras
// los estados del cuerpo
const DE_PIE = { x: X0 + 40, y: SUELO, lean: 0, pose: "reposo" };
const BRAZOS = { aL: -14, eL: 0, aR: -14, eR: 0 }; // tumbada: los dos brazos a lo largo del cuerpo, sobre la esterilla
const TUMB = { x: X0, y: YS, lean: -80, pose: BRAZOS };
const PUENTE = { x: X0, y: YS - 100, lean: -110, pose: BRAZOS }; // la cadera arriba, los hombros en el suelo
const MEDIO = { x: X0, y: YS - 16, lean: -84, pose: BRAZOS }; // con la pesa: casi nada
const RELAX = { x: X0, y: YS, lean: -80, pose: { aL: 160, eL: 60, aR: 160, eR: 60 } }; // las manos detrás de la cabeza
const rep = (w, d, sube, baja) => [[[w, d], TUMB], [[w, d + sube], PUENTE, "io"], [[w, d + sube + baja], TUMB, "io"]];
const SEQ = [
  [0, DE_PIE], [["e2", -0.01], DE_PIE], [["e2", 0], TUMB, "step"],
  [["subo1", 0], TUMB], [["cadera", 0.3], PUENTE, "io"], [["y1", 0], PUENTE], [["bajo", 0.25], TUMB, "io"],
  ...rep("uno", -0.05, 0.11, 0.11), ...rep("dos", -0.03, 0.11, 0.12), ...rep("tres", -0.05, 0.18, 0.28),
  [["r2", -0.01], TUMB], [["r2", 0], TUMB, "step"], [["gusto", -0.3], TUMB], [["gusto", 0.2], RELAX, "io"],
  [["e3", -0.01], RELAX], [["e3", 0], TUMB, "step"],
  ...rep("pesa1", 0, 0.4, 0.4), ...rep("como", 0, 0.4, 0.4),
  [["r3", -0.01], TUMB], [["r3", 0], TUMB, "step"], [["no", 0], TUMB], [["no", 0.3], MEDIO, "io"], [["centimetro", 0.6], MEDIO],
  [["centimetro", 0.9], TUMB, "i"],
  [["consejo", -0.01], TUMB], [["consejo", 0], TUMB, "step"], [["aprieta", 0], TUMB], [["aprieta", 0.4], PUENTE, "io"], [["segundo", 0.4], PUENTE],
  [["espalda", 0.3], TUMB, "io"],
];
const pista = (k) => SEQ.map(([t, s, e]) => (e ? [t, s[k], e] : [t, s[k]]));
// la pesa, encima de la cadera: sube y baja con ella (la misma pista que la «y» de Laura)
const PESA_Y = YS - 292;
const pistaPesa = SEQ.filter(([t]) => t !== 0).map(([t, s, e]) => (e ? [t, s.y - YS, e] : [t, s.y - YS]));

export default {
  numero: 184,
  sinMarcador: true,
  // leggings claros para que se vean bien las piernas sobre la esterilla
  ropa: { laura: { pantalon: "#7C6BD6" } },
  palabras: {
    hacer: ["hacer"], e2: ["Expectativa", 2], tumbada: ["tumbada"], pies: ["pies"], subo1: ["subo", 1], cadera: ["cadera"], y1: ["y", 1],
    bajo: ["bajo"], uno: ["Uno"], dos: ["dos"], tres: ["tres"], r2: ["Realidad", 2], tumbo: ["tumbo"], gusto: ["gusto"], que: ["que"],
    dormida: ["dormida"], e3: ["Expectativa", 3], con1: ["con", 1], pesa1: ["pesa", 1], como: ["como"], r3: ["Realidad", 3], con2: ["con", 2],
    no: ["no"], centimetro: ["centímetro"], consejo: ["Consejo"], empieza: ["empieza"], aprieta: ["aprieta"], segundo: ["segundo"],
    sin2: ["sin", 2], espalda: ["espalda"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "puente", "gluteo", "tumbada", "pies", "suelo", "subo", "cadera", "bajo", "uno", "dos", "tres", "tumbo",
    "gusto", "dormida", "pesa", "encima", "gym", "centimetro", "consejo", "empieza", "peso", "aprieta", "arriba", "segundo", "arquear",
    "espalda", "subes", "duermes", "comenta"],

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
      lean: pista("lean"),
      pose: pista("pose"),
      face: [[0, 1]],
      sinPasos: [[-1, 99]],
      remo: PIES,
      rema: [[["e2", 0], 99]],
      gesto: [[0, "sonrisa"], ["e2", "orgullo"], ["r2", "neutro"], ["gusto", "sonrisa"], ["dormida", "dormido"], ["e3", "orgullo"], ["r3", "neutro"],
        ["no", "esfuerzo"], [["centimetro", 0.9], "cansado"], ["consejo", "serio"], ["aprieta", "esfuerzo"], [["espalda", 0.3], "sonrisa"]],
      mira: [[0, 0.6, 0]],
      temblor: [[0, 0], [["no", 0.3], 0], [["no", 0.4], 0.7], [["centimetro", 0.6], 0.7], [["centimetro", 0.65], 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0], [["e3", -0.01], 0], ["e3", 0.14], [["r3", -0.01], 0.14], ["r3", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r2", -0.01], 0], ["r2", 0.3], [["e3", -0.01], 0.3], ["e3", 0], [["r3", -0.01], 0], ["r3", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X0 - 70, y: SUELO + 2, color: "#1D6BFF", fondo: true, t0: -1 },
    // la pesa, encima de la cadera (en la expectativa sube con ella; en la realidad, casi nada)
    { tipo: "prop", que: "mancuerna", x: X0 + 20, y: PESA_Y + 2004 - YS, s: 1.7, t0: ["pesa1", -0.05], t1: ["consejo", -0.02], yk: [[0, 0], ...pistaPesa] },
    { tipo: "brillos", quien: "laura", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "brillos", quien: "laura", t0: "e3", t1: ["r3", -0.05] },
    { tipo: "zzz", quien: "laura", dx: 40, dy: -60, t0: "dormida", t1: ["e3", -0.05] },
    { tipo: "gotas", quien: "laura", t0: "no", t1: ["consejo", -0.1] },
    { tipo: "icono", x: X0 + 150, y: 1500, icono: "moon-stars", color: "#FDE68A", size: 80, deco: true, t0: "dormida", t1: ["e3", -0.05] },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EL PUENTE DE GLÚTEO", icono: "arrows-down-up", color: "#F59E0B", t0: "hacer", t1: ["e2", -0.25], size: 54, w: 860 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "TUMBADA, PIES EN EL SUELO…", icono: "bed", color: "#22C55E", t0: "tumbada", t1: ["subo1", -0.05], size: 36, w: 700 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "SUBO LA CADERA…", icono: "arrow-fat-up", color: "#22C55E", t0: "subo1", t1: ["y1", -0.05], size: 40, w: 560 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…Y BAJO", icono: "arrows-down-up", color: "#22C55E", t0: "y1", t1: ["uno", -0.05], size: 40, w: 360 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "¡UNO, DOS, TRES!", icono: "lightning", color: "#F59E0B", t0: "uno", t1: ["r2", -0.25], size: 40, w: 560 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "ME TUMBO…", icono: "bed", color: "#6B7280", t0: "tumbo", t1: ["gusto", -0.3], size: 38, w: 400 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "…QUÉ A GUSTO…", icono: "smiley", color: "#6B7280", t0: ["gusto", -0.3], t1: ["que", -0.05], size: 38, w: 480 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "…¡Y ME QUEDO DORMIDA!", icono: "moon-stars", color: "#6D28D9", t0: "que", t1: ["e3", -0.25], size: 36, w: 600 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "CON UNA PESA ENCIMA…", icono: "barbell", color: "#22C55E", t0: "con1", t1: ["como", -0.05], size: 40, w: 660 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…COMO EN EL GYM", icono: "medal", color: "#F59E0B", t0: "como", t1: ["r3", -0.25], size: 40, w: 540 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "CON LA PESA…", icono: "barbell", color: "#6B7280", t0: "con2", t1: ["no", -0.05], size: 38, w: 440 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "…¡NI UN CENTÍMETRO!", icono: "smiley-x-eyes", color: "#EF4444", t0: "no", t1: ["consejo", -0.25], size: 38, w: 620 },
  ],
  tarjeta: {
    x: CX - 500, y: 790, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "empieza", icono: "prohibit", color: "#EF4444", texto: "EMPIEZA SIN PESO", size: 54 },
      { t: "aprieta", icono: "timer", color: "#16A34A", texto: "APRIETA ARRIBA 1 s", size: 54 },
      { t: "sin2", icono: "warning", color: "#F59E0B", texto: "SIN ARQUEAR LA ESPALDA", size: 50 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 952, titulo: "¿SUBES O TE DUERMES?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡me duermo seguro!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e2", "r2", "e3", "r3"].map((k) => [k, "whoosh-3", -18, "corte"]),
    [["subo1", 0.1], "whoosh-1", -19, "sube la cadera"],
    ...["uno", "dos", "tres"].map((k) => [k, "pop-2", -18, "repetición"]),
    [["tres", 0.2], "campanilla", -16, "¡tres!"],
    ["dormida", "boing", -20, "se duerme"],
    [["pesa1", -0.05], "disco-metal", -17, "la pesa"],
    ["como", "campanilla", -17, "como en el gym"],
    [["no", 0.3], "pop-3", -16, "no sube"],
    [["centimetro", 0.9], "golpe-madera", -18, "se rinde"],
    ["consejo", "pop-1", -11, "consejo"],
    ...["empieza", "aprieta", "sin2"].map((k) => [k, "pop-2", -14, "fila"]),
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
