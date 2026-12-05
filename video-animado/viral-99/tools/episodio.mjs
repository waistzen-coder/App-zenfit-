// Vídeo viral 99: «Expectativa vs realidad: aguantar un minuto de plancha». Narración en primera persona (el flaco).
// Expectativa: un minuto firme mientras mira el móvil / realidad: a los diez segundos empieza a temblar.
// Expectativa: el minuto pasa volando / realidad: mira el cronómetro y lleva veinte segundos (y se derrumba).
// Consejo: espalda recta, sin hundir la cadera, y empieza por series cortas. Sin promesas de salud.
// La plancha usa «gira» del motor: el cuerpo entero gira sobre los pies.
const X0 = 3400; // los pies del flaco en la plancha
const SUELO = 1800;
const PL = 78;
const PY = SUELO - 32; // en la plancha los pies se apoyan en las puntas // grados de giro en la plancha (la cabeza un poco más alta que los pies)
const PLANCHA = { aL: -90, eL: -90, aR: 90, eR: 90 }; // antebrazos en el suelo
const MOVIL = { aL: -90, eL: -90, aR: 150, eR: 30 }; // una mano con el móvil delante de la cara
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X0 + 300, 1400, 0.9];
const P = [X0 + 320, 1650, 1.25]; // la plancha de cerca
const CX = X0 + 320;
// temblor de la realidad 2: cada vez más fuerte hasta derrumbarse en «segundos»
export default {
  numero: 99,
  sinMarcador: true,
  palabras: {
    minuto: ["minuto"], e1: ["Expectativa", 2], un: ["un", 2], mientras: ["mientras"], miro: ["miro"], movil: ["móvil"], r1: ["Realidad", 2],
    diez: ["diez"], empiezo: ["empiezo"], temblar: ["temblar"], e2: ["Expectativa", 3], minuto3: ["minuto", 3], volando: ["volando"],
    r2: ["Realidad", 3], miro2: ["miro", 2], cronometro: ["cronómetro"], llevo: ["llevo"], segundos2: ["segundos", 2], consejo: ["Consejo"],
    espalda: ["espalda"], sin: ["sin"], empieza: ["empieza"], cuanto: ["Cuánto"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "minuto", "plancha", "firme", "movil", "tranquilo", "diez", "segundos", "temblar", "volando", "cronometro",
    "veinte", "consejo", "espalda", "recta", "cadera", "series", "cortas", "aguantas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], P),
    ...plano("r1", ["e2", -0.01], P),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["consejo", -0.25], P),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["cuanto", -0.45], CX, 1250, 0.95, "s"],
    [["cuanto", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["segundos2", 0.1, 3]],

  actores: {
    flaco: {
      x: [[0, X0 + 120], [["e1", -0.01], X0 + 120], ["e1", X0, "step"]],
      sinPasos: [[["e1", -0.02], ["e1", 0.02]]],
      face: [[0, 1]],
      gira: [[0, 0], [["e1", -0.01], 0], ["e1", PL, "step"], [["segundos2", 0], PL], [["segundos2", 0.25], 90, "i"], [["consejo", -0.01], 90], ["consejo", PL, "step"]],
      y: [[0, SUELO], [["e1", -0.01], SUELO], ["e1", PY, "step"], [["segundos2", 0], PY], [["segundos2", 0.25], SUELO - 50, "i"], [["consejo", -0.01], SUELO - 50], ["consejo", PY, "step"]],
      pose: [[0, "reposo"], [["e1", -0.01], "reposo"], ["e1", PLANCHA, "step"], [["mientras", 0], PLANCHA], [["mientras", 0.3], MOVIL, "io"], [["r1", -0.01], MOVIL],
        ["r1", PLANCHA, "step"], [["segundos2", 0], PLANCHA], [["segundos2", 0.25], "reposo", "i"], [["consejo", -0.01], "reposo"], ["consejo", PLANCHA, "step"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["mientras", "sonrisa"], ["r1", "neutro"], ["empiezo", "esfuerzo"], ["e2", "orgullo"], ["r2", "esfuerzo"],
        ["llevo", "miedo"], ["segundos2", "cansado"], ["consejo", "esfuerzo"], ["cuanto", "sonrisa"]],
      mira: [[0, 0.6, 0], ["e1", 0.6, 0], ["mientras", 0.6, -0.5], ["r1", 0.6, 0], ["miro2", 0.2, -0.7], ["llevo", 0.6, 0], ["consejo", 0.6, 0]],
      temblor: [[0, 0], [["empiezo", 0], 0], [["empiezo", 0.1], 0.6], [["e2", -0.01], 0.6], ["e2", 0, "step"], [["r2", 0], 0.4], [["llevo", 0], 0.8],
        [["segundos2", 0], 1], [["segundos2", 0.2], 0], [["consejo", 0], 0], [["consejo", 0.1], 0.15], [["cuanto", 0], 0.15], ["cuanto", 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X0 + 330, y: SUELO + 2, s: 1.5, color: "#1D6BFF", fondo: true, t0: -1 },
    { tipo: "prop", que: "movil", quien: "flaco", t0: "mientras", t1: "r1" },
    { tipo: "brillos", quien: "flaco", t0: "e1", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "empiezo", t1: ["e2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "r2", t1: ["consejo", -0.1] },
    { tipo: "icono", x: CX - 250, y: 1500, icono: "timer", color: "#F59E0B", size: 120, deco: true, t0: "minuto3", t1: ["r2", -0.05] },
    { tipo: "pildora", x: W[0], y: 1000, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["minuto", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1000, texto: "1 MINUTO DE PLANCHA", icono: "timer", color: "#F59E0B", t0: "minuto", t1: ["e1", -0.25], size: 54, w: 820 },
    { tipo: "pildora", x: CX, y: 1330, texto: "UN MINUTO FIRME", icono: "seal-check", color: "#22C55E", t0: "un", t1: ["mientras", -0.05], size: 40, w: 600 },
    { tipo: "pildora", x: CX, y: 1330, texto: "MIRANDO EL MÓVIL", icono: "device-mobile", color: "#1D6BFF", t0: "mientras", t1: ["r1", -0.25], size: 40, w: 620 },
    { tipo: "pildora", x: CX, y: 1300, texto: "10 SEGUNDOS…", icono: "timer", color: "#6B7280", t0: "diez", t1: ["e2", -0.25], size: 40, w: 500 },
    { tipo: "pildora", x: CX, y: 1440, texto: "¡EMPIEZO A TEMBLAR!", icono: "vibrate", color: "#EF4444", t0: "empiezo", t1: ["e2", -0.25], size: 40, w: 700 },
    { tipo: "pildora", x: CX, y: 1330, texto: "1 MINUTO… ¡VOLANDO!", icono: "wind", color: "#22C55E", t0: "minuto3", t1: ["r2", -0.25], size: 40, w: 680 },
    { tipo: "pildora", x: CX, y: 1300, texto: "MIRO EL CRONÓMETRO…", icono: "timer", color: "#6B7280", t0: "miro2", t1: ["consejo", -0.25], size: 40, w: 720 },
    { tipo: "pildora", x: CX, y: 1440, texto: "¡LLEVO 20 SEGUNDOS!", icono: "warning", color: "#EF4444", t0: "llevo", t1: ["consejo", -0.25], size: 40, w: 700 },
  ],
  tarjeta: {
    x: CX - 500, y: 710, w: 1000, t0: "consejo", hasta: "cuanto", cierra: ["cuanto", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "espalda", icono: "ruler", color: "#1D6BFF", texto: "ESPALDA RECTA", size: 52 },
      { t: "sin", icono: "warning", color: "#EF4444", texto: "SIN HUNDIR LA CADERA", size: 50 },
      { t: "empieza", icono: "timer", color: "#22C55E", texto: "SERIES CORTAS AL EMPEZAR", size: 50 },
    ],
  },
  cta: { t: ["cuanto", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿CUÁNTO AGUANTAS TÚ?", icono: "timer", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡30 segundos y gracias!" },

  sfx: [
    ["minuto", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["un", "campanilla", -16, "un minuto firme"],
    ["mientras", "pop-2", -15, "el móvil"],
    ["diez", "click-2", -14, "10 segundos"],
    ["empiezo", "boing", -15, "a temblar"],
    ["minuto3", "whoosh-1", -15, "pasa volando"],
    ["miro2", "click-2", -14, "el cronómetro"],
    ["llevo", "pop-3", -15, "20 segundos"],
    [["segundos2", 0.2], "golpe-madera", -13, "se derrumba"],
    ["consejo", "pop-1", -11, "consejo"],
    ["espalda", "pop-2", -14, "fila"],
    ["sin", "pop-2", -14, "fila"],
    ["empieza", "pop-2", -14, "fila"],
    [["cuanto", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
