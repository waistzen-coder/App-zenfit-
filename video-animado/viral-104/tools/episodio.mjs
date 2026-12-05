// Vídeo viral 104: «Expectativa vs realidad: ir al gym en hora punta» (a las siete de la tarde). Narra el flaco.
// Expectativa: el gym vacío, todas las máquinas para él / realidad: hay cola y alguien en cada máquina.
// Expectativa: entreno en cuarenta minutos / realidad: hora y media, y la mitad esperando.
// Consejo: si puedes, ve en horas tranquilas, y lleva un plan con alternativas. Sin promesas de salud.
// La gente solo aparece en las realidades (clave «oculto»).
const X0 = 3300; // el flaco en el gym vacío
const COLA = 3940; // el flaco, al final de la cola
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const curl = (base, n, cada = 0.6) => Array.from({ length: n }, (_, k) => [[base, k * cada], k % 2 ? ABAJO_C : ARRIBA_C, "io"]);
const tira = (base, n, cada = 0.7) => Array.from({ length: n }, (_, k) => [[base, k * cada], k % 2 ? "arriba" : "reposo", "io"]);
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.05 ? -4 : 0), z * 1.04, "s"],
];
const W = [3380, 1400, 0.75]; // el gym entero
const WE = [3300, 1420, 0.9]; // el gym vacío
const EC = [X0, 1450, 1.1]; // entrenando tan a gusto
const W2 = [3400, 1420, 0.76]; // la cola, otra vez
const gente = [[0, "r1"], ["e2", "r2"], ["consejo", null]];
const salto = (k) => [[[k, -0.02], [k, 0.02]]];

export default {
  numero: 104,
  sinMarcador: true,
  palabras: {
    ir: ["ir"], a1: ["a"], e1: ["Expectativa", 2], el: ["el"], todas: ["todas"], r1: ["Realidad", 2], hay: ["hay"], alguien: ["alguien"],
    e2: ["Expectativa", 3], entreno: ["entreno"], cuarenta: ["cuarenta"], r2: ["Realidad", 3], hora: ["hora"], la2: ["la", 2], consejo: ["Consejo"],
    ve: ["ve"], lleva: ["lleva"], que: ["qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "gym", "siete", "tarde", "vacio", "maquinas", "cola", "maquina", "cuarenta", "minutos", "hora", "media",
    "mitad", "esperando", "consejo", "tranquilas", "plan", "alternativas", "entrenas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], WE),
    ...plano("r1", ["e2", -0.01], W),
    ...plano("e2", ["r2", -0.01], EC),
    ...plano("r2", ["consejo", -0.25], W2),
    [["consejo", 0.2], X0, 1250, 0.95, "io3"],
    [["que", -0.45], X0, 1250, 0.95, "s"],
    [["que", -0.05], X0, 1150, 0.97, "io3"],
    [["fin", 0.5], X0, 1149, 0.99, "s"],
  ],
  sacudidas: [["hay", 0.05, 2]],

  actores: {
    flaco: {
      x: [[0, 2900], [0.5, 2900], [2.6, X0, "io"], [["r1", -0.01], X0], ["r1", COLA, "step"], [["e2", -0.01], COLA], ["e2", X0, "step"],
        [["r2", -0.01], X0], ["r2", COLA, "step"], [["consejo", -0.01], COLA], ["consejo", X0, "step"]],
      sinPasos: [...salto("r1"), ...salto("e2"), ...salto("r2"), ...salto("consejo")],
      face: [[0, 1], ["r1", -1], ["e2", 1], ["r2", -1], ["consejo", 1]],
      pose: [[0, "reposo"], [["e1", 0], "reposo"], [["e1", 0.25], "brazos", "back"], [["r1", -0.01], "brazos"], ["r1", "cruzados", "step"],
        [["e2", -0.01], "cruzados"], ["e2", ABAJO_C, "step"], ...curl("entreno", 3, 0.55), [["r2", -0.01], ABAJO_C], ["r2", "telefono", "step"],
        [["consejo", -0.01], "telefono"], ["consejo", "reposo", "step"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "pena"], ["e2", "esfuerzo"], ["cuarenta", "orgullo"], ["r2", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["e1", 0.6, -0.2], ["r1", 0.6, 0], ["e2", 0.6, -0.2], ["r2", 0.3, 0.5], ["consejo", 0.6, 0]],
    },
    gym: {
      x: [[0, 3110]], face: [[0, 1]], oculto: gente,
      pose: [[0, ABAJO_C], ...curl("r1", 5), ...curl("r2", 5)],
      gesto: [[0, "esfuerzo"]], mira: [[0, 0.6, -0.3]],
    },
    ruben: {
      m: 0.45, x: [[0, 2840]], face: [[0, 1]], oculto: gente,
      pose: [[0, "reposo"], ...tira("r1", 4), ...tira("r2", 4)],
      gesto: [[0, "esfuerzo"]], mira: [[0, 0.6, -0.4]],
    },
    vec: { x: [[0, 3370]], face: [[0, -1]], oculto: gente, pose: [[0, "cruzados"]], gesto: [[0, "serio"]], mira: [[0, 0.9, 0]] },
    comp: { x: [[0, 3560]], face: [[0, -1]], oculto: gente, pose: [[0, "telefono"]], gesto: [[0, "ceja"]], mira: [[0, 0.4, 0.6]] },
    marta: { m: 0.1, x: [[0, 3750]], face: [[0, -1]], oculto: gente, pose: [[0, "cruzados"]], gesto: [[0, "pena"]], mira: [[0, 0.9, 0]] },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "polea", x: 2840, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "mancuerna", quien: "gym", t0: -1 },
    { tipo: "prop", que: "movil", quien: "comp", t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "flaco", t0: "e2", t1: "r2" },
    { tipo: "prop", que: "movil", quien: "flaco", t0: "r2", t1: "consejo" },
    { tipo: "brillos", quien: "flaco", t0: "e1", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "icono", x: X0 + 260, y: 1330, icono: "timer", color: "#F59E0B", size: 110, deco: true, t0: "cuarenta", t1: ["r2", -0.05] },
    { tipo: "pildora", x: W[0], y: 960, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["ir", -0.05], size: 63, w: 1110 },
    { tipo: "pildora", x: W[0], y: 960, texto: "A LAS 7 DE LA TARDE", icono: "clock-afternoon", color: "#F59E0B", t0: "a1", t1: ["e1", -0.25], size: 62, w: 920 },
    { tipo: "pildora", x: WE[0], y: 1000, texto: "EL GYM VACÍO", icono: "sparkle", color: "#22C55E", t0: "el", t1: ["r1", -0.25], size: 54, w: 600 },
    { tipo: "pildora", x: WE[0], y: 1120, texto: "TODAS PARA MÍ", icono: "seal-check", color: "#22C55E", t0: "todas", t1: ["r1", -0.25], size: 54, w: 620 },
    { tipo: "pildora", x: W[0], y: 960, texto: "HAY COLA…", icono: "queue", color: "#EF4444", t0: "hay", t1: ["e2", -0.25], size: 63, w: 540 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "ALGUIEN EN CADA MÁQUINA", icono: "users-three", color: "#EF4444", t0: "alguien", t1: ["e2", -0.25], size: 62, w: 1100 },
    { tipo: "pildora", x: EC[0], y: 1150, texto: "ENTRENO EN 40 MIN", icono: "timer", color: "#22C55E", t0: "entreno", t1: ["r2", -0.25], size: 46, w: 700 },
    { tipo: "pildora", x: W2[0], y: 970, texto: "HORA Y MEDIA…", icono: "hourglass-medium", color: "#6B7280", t0: "hora", t1: ["consejo", -0.25], size: 62, w: 660 },
    { tipo: "pildora", x: W2[0], y: 1090, texto: "LA MITAD, ESPERANDO", icono: "queue", color: "#EF4444", t0: "la2", t1: ["consejo", -0.25], size: 62, w: 940 },
  ],
  tarjeta: {
    x: X0 - 500, y: 790, w: 1000, t0: "consejo", hasta: "que", cierra: ["que", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "ve", icono: "clock", color: "#1D6BFF", texto: "VE EN HORAS TRANQUILAS", size: 52 },
      { t: "lleva", icono: "list-checks", color: "#22C55E", texto: "UN PLAN CON ALTERNATIVAS", size: 50 },
    ],
  },
  cta: { t: ["que", -0.25], siguenos: "comenta", x: X0, y: 872, titulo: "¿A QUÉ HORA ENTRENAS?", icono: "clock", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡a las 6 de la mañana!" },

  sfx: [
    ["a1", "pop-1", -13, "a las 7"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["el", "campanilla", -16, "el gym vacío"],
    ["todas", "pop-2", -15, "todas para mí"],
    ["hay", "boing", -15, "hay cola"],
    ["alguien", "pop-3", -15, "alguien en cada máquina"],
    ["cuarenta", "campanilla", -16, "40 minutos"],
    ["hora", "click-2", -14, "hora y media"],
    ["la2", "pop-3", -15, "la mitad esperando"],
    ["consejo", "pop-1", -11, "consejo"],
    ["ve", "pop-2", -14, "fila"],
    ["lleva", "pop-2", -14, "fila"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
