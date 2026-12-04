// Vídeo viral 80: «Expectativa vs realidad: tu primera clase de spinning». Narración en primera persona (el flaco).
// Expectativa: primera fila y pedaleo al ritmo de la música / realidad: a los cinco minutos, buscando la toalla.
// Expectativa: de pie como la monitora, sin despeinarme / realidad: de pie diez segundos y vuelta al sillín.
// Consejo: ve a tu ritmo, ajusta bien el sillín y bebe agua. Sin declaraciones de salud.
// Bicis de spinning (objeto «bici»): eje de los pedales a 150 del suelo; las piernas siguen los pedales (actor.bici).
const BM = 2400, BF = 3000, BL = 3650; // bicis de Marta, del flaco y de la monitora (Laura)
const W = [3300, 1400, 0.9];
const E1 = [3000, 1420, 1.2];
const R1 = [2720, 1410, 1.0];
const E2 = [3320, 1410, 1.0];
const R2 = [3000, 1380, 1.1];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -4 : 0), z * 1.04, "s"],
];
// manos al manillar: sentado y de pie
const SENTADO = { aL: -50, eL: -10, aR: 50, eR: 10 };
const DE_PIE = { aL: -35, eL: -15, aR: 35, eR: 15 };
const ySentado = 1762, yDePie = 1700;

export default {
  numero: 80,
  sinMarcador: true,
  palabras: {
    tu: ["tu", 1], e1: ["Expectativa", 2], primera2: ["primera", 2], fila: ["fila"], pedaleo: ["pedaleo"], ritmo1: ["ritmo", 1], musica: ["música"],
    r1: ["Realidad", 2], cinco: ["cinco"], buscando: ["buscando"], toalla: ["toalla"], e2: ["Expectativa", 3], pie1: ["pie", 1], monitora: ["monitora"],
    sin: ["sin"], r2: ["Realidad", 3], diez: ["diez"], vuelta: ["vuelta"], sillin1: ["sillín", 1], consejo: ["Consejo"], ritmo2: ["ritmo", 2],
    ajusta: ["ajusta"], bebe: ["bebe"], cual: ["Cuál"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "spinning", "primera", "fila", "pedaleo", "ritmo", "musica", "cinco", "minutos", "toalla", "pie", "monitora", "despeinarme", "diez", "segundos", "sillin", "consejo", "ajusta", "agua", "favorita", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], 3040, 1290, 0.95, "io3"],
    [["cual", -0.3], 3040, 1286, 0.98, "s"],
    [["cual", 0.15], 3040, 1260, 0.97, "io3"],
    [["fin", 0.5], 3040, 1259, 0.99, "s"],
  ],
  sacudidas: [["sillin1", 0.05, 4]],

  actores: {
    flaco: {
      m: 0,
      bici: [BF, 1650, 55],
      pedal: [[0, 99]],
      cadencia: [[0, 8], [["pedaleo", 0], 8], [["pedaleo", 0.4], 15], [["r1", -0.01], 15], [["r1", 0.3], 3.5], [["e2", -0.01], 3.5], [["e2", 0.3], 10],
        [["vuelta", 0], 11], [["vuelta", 0.5], 2.5], [["consejo", 0], 2.5], [["consejo", 0.6], 6]],
      x: [[0, BF - 60], [["pie1", -0.05], BF - 60], [["pie1", 0.3], BF - 10, "io"], [["vuelta", 0], BF - 10], [["vuelta", 0.25], BF - 60, "io"]],
      y: [[0, ySentado], [["pie1", -0.05], ySentado], [["pie1", 0.3], yDePie, "io"], [["vuelta", 0], yDePie], [["vuelta", 0.25], ySentado, "io"]],
      lean: [[0, 22], [["pie1", -0.05], 22], [["pie1", 0.3], 26, "io"], [["vuelta", 0], 26], [["vuelta", 0.25], 22, "io"]],
      temblor: [[0, 0], [["diez", 0], 0], [["diez", 0.2], 0.6], [["vuelta", 0], 0.6], ["vuelta", 0]],
      face: [[0, 1]],
      pose: [[0, SENTADO], [["pie1", -0.05], SENTADO], [["pie1", 0.3], DE_PIE, "io"], [["vuelta", 0], DE_PIE], [["vuelta", 0.25], SENTADO, "io"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "cansado"], ["buscando", "pena"], ["toalla", "cansado"], ["e2", "orgullo"], ["r2", "esfuerzo"],
        ["vuelta", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["r1", 0.6, 0.3], ["buscando", -0.7, 0.4], ["toalla", 0.5, 0.3], ["e2", 0.9, 0], ["r2", 0.7, -0.3], ["consejo", 0.9, 0]],
    },
    laura: {
      m: 0.1,
      bici: [BL, 1650, 55],
      pedal: [[0, 99]],
      cadencia: [[0, 11]],
      x: [[0, BL + 10]], y: [[0, yDePie]], lean: [[0, 26]], face: [[0, -1]],
      pose: [[0, DE_PIE]],
      gesto: [[0, "sonrisa"], ["r1", "orgullo"], ["e2", "sonrisa"], ["r2", "ceja"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
    marta: {
      m: 0.1,
      bici: [BM, 1650, 55],
      pedal: [[0, 99]],
      cadencia: [[0, 9]],
      x: [[0, BM - 60]], y: [[0, ySentado]], lean: [[0, 22]], face: [[0, 1]],
      pose: [[0, SENTADO]],
      gesto: [[0, "sonrisa"], ["r1", "orgullo"], ["e2", "sonrisa"]],
      mira: [[0, 0.9, 0], ["r1", 0.9, 0.1], ["buscando", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "bici", x: BM, y: 1800, quien: "marta", color: "#1D6BFF", fondo: true, t0: -1 },
    { tipo: "bici", x: BF, y: 1800, quien: "flaco", fondo: true, t0: -1 },
    { tipo: "bici", x: BL, y: 1800, face: -1, quien: "laura", color: "#D946EF", fondo: true, t0: -1 },
    { tipo: "oscuro", x: 2000, w: 5000, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 2000, w: 5000, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.35], [["e2", -0.01], 0.35], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "icono", quien: "flaco", dx: 230, dy: -120, icono: "music-notes", color: "#D946EF", size: 90, tiembla: true, t0: "ritmo1", t1: ["r1", -0.25] },
    { tipo: "gotas", quien: "flaco", t0: "cinco", t1: ["e2", -0.25] },
    { tipo: "prop", que: "toalla", quien: "flaco", t0: "toalla", t1: ["e2", -0.25] },
    { tipo: "brillos", quien: "flaco", t0: "sin", t1: ["r2", -0.25] },
    { tipo: "gotas", quien: "flaco", t0: "diez", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: 3300, y: 1010, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["tu", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: 3300, y: 1010, texto: "1ª CLASE DE SPINNING", icono: "bicycle", color: "#D946EF", t0: "tu", t1: ["e1", -0.25], size: 58, w: 960 },
    { tipo: "pildora", x: 3000, y: 1080, texto: "PRIMERA FILA", icono: "star", color: "#D946EF", t0: "primera2", t1: ["ritmo1", -0.05], size: 52, w: 560 },
    { tipo: "pildora", x: 3000, y: 1080, texto: "AL RITMO", icono: "music-notes", color: "#D946EF", t0: "ritmo1", t1: ["r1", -0.25], size: 52, w: 460 },
    { tipo: "pildora", x: 2720, y: 1060, texto: "MINUTO 5", icono: "timer", color: "#EF4444", t0: "cinco", t1: ["buscando", -0.05], size: 52, w: 460 },
    { tipo: "pildora", x: 2720, y: 1060, texto: "¿Y MI TOALLA?", icono: "drop", color: "#0EA5E9", t0: "buscando", t1: ["e2", -0.25], size: 50, w: 580 },
    { tipo: "pildora", x: 3320, y: 1050, texto: "DE PIE", icono: "arrow-fat-up", color: "#D946EF", t0: "pie1", t1: ["sin", -0.05], size: 52, w: 400 },
    { tipo: "pildora", x: 3320, y: 1050, texto: "SIN DESPEINARME", icono: "sparkle", color: "#D946EF", t0: "sin", t1: ["r2", -0.25], size: 52, w: 680 },
    { tipo: "pildora", x: 3000, y: 1000, texto: "10 SEGUNDOS", icono: "timer", color: "#EF4444", t0: "diez", t1: ["vuelta", -0.05], size: 52, w: 560 },
    { tipo: "pildora", x: 3000, y: 1000, texto: "VUELTA AL SILLÍN", icono: "arrow-fat-down", color: "#EF4444", t0: "vuelta", t1: ["consejo", -0.05], size: 48, w: 680 },
  ],
  tarjeta: {
    x: 2540, y: 770, w: 1000, t0: "consejo", hasta: "cual", cierra: ["cual", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "ritmo2", icono: "gauge", color: "#1D6BFF", texto: "VE A TU RITMO", size: 54 },
      { t: "ajusta", icono: "wrench", color: "#F59E0B", texto: "AJUSTA EL SILLÍN", size: 54 },
      { t: "bebe", icono: "drop", color: "#0EA5E9", texto: "BEBE AGUA", size: 54 },
    ],
  },
  cta: { t: ["cual", -0.25], siguenos: "comenta", x: 3040, y: 872, titulo: "¿TU CLASE FAVORITA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yoga los domingos!" },

  sfx: [
    ["tu", "campanilla", -15, "spinning"],
    ["e1", "campanilla", -15, "expectativa"],
    ["primera2", "pop-2", -14, "primera fila"],
    ["ritmo1", "pop-1", -13, "al ritmo"],
    ["r1", "rebobinado", -15, "realidad"],
    ["cinco", "pop-3", -14, "minuto 5"],
    ["buscando", "boing", -14, "¿y mi toalla?"],
    ["e2", "campanilla", -15, "expectativa"],
    ["pie1", "pop-2", -14, "de pie"],
    ["sin", "pop-1", -13, "sin despeinarme"],
    ["r2", "rebobinado", -15, "realidad"],
    ["diez", "pop-3", -14, "10 segundos"],
    ["sillin1", "boing", -13, "vuelta al sillín"],
    ["consejo", "pop-1", -11, "consejo"],
    ["ritmo2", "pop-2", -14, "fila ritmo"],
    ["ajusta", "pop-2", -14, "fila sillín"],
    ["bebe", "pop-2", -14, "fila agua"],
    [["cual", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
