// Vídeo viral 66: «Expectativa vs realidad: el día después de pierna». Narración. Expectativa: te levantas como nuevo y
// entras en la cocina dando saltitos / realidad: entras como un pingüino, temblando. Expectativa: se te cae el batido y
// lo recoges al momento / realidad: lo miras y lo dejas en el suelo hasta mañana. Consejo: sube la carga poco a poco y
// respeta los descansos. Sin declaraciones de salud.
const W = [6005, 1183, 1.2];
const E1 = [5990, 1200, 1.1];
const R1 = [6100, 1200, 1.15];
const F = [6110, 1400, 1.35];
const F2 = [6110, 1420, 1.4];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
// andar de pingüino: balanceo a un lado y a otro
const pinguino = Array.from({ length: 7 }, (_, k) => [["entras2", k * 0.25], k % 2 ? 7 : -7, "io"]);

export default {
  numero: 66,
  sinMarcador: true,
  palabras: {
    dia: ["día"], e1: ["Expectativa", 2], levantas: ["levantas"], nuevo: ["nuevo"], entras1: ["entras", 1], saltitos: ["saltitos"], r1: ["Realidad", 2],
    entras2: ["entras", 2], pinguino: ["pingüino"], temblando: ["temblando"], e2: ["Expectativa", 3], cae: ["cae"], recoges: ["recoges"],
    r2: ["Realidad", 3], miras: ["miras"], dejas: ["dejas"], manana: ["mañana"], consejo: ["Consejo"], sube: ["sube"], respeta: ["respeta"],
    cuantos: ["Cuántos"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "pierna", "nuevo", "saltitos", "pinguino", "temblando", "batido", "recoges", "momento", "miras", "suelo", "manana", "consejo", "carga", "descansos", "dura", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], F),
    ...plano("r2", ["consejo", -0.25], F2),
    [["consejo", 0.2], 5990, 1040, 0.9, "io3"],
    [["cuantos", -0.3], 5990, 1036, 0.93, "s"],
    [["cuantos", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["cae", 0.3, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6150], [["entras1", 0], 6150], [["saltitos", 0.3], 5850, "io"], [["r1", -0.02], 5850], [["r1", 0], 6300, "step"], [["entras2", 0], 6300],
        [["temblando", 0.6], 5950], [["e2", -0.02], 5950], [["e2", 0], 6150, "step"]],
      face: [[0, -1]],
      trota: [[["entras1", 0], ["saltitos", 0.3]]],
      lean: [[0, 0], [["entras2", -0.05], 0], ...pinguino, [["temblando", 0.8], 0]],
      temblor: [[0, 0], [["temblando", 0], 0], [["temblando", 0.1], 1], [["e2", -0.02], 1], ["e2", 0], [["dejas", 0], 0], [["dejas", 0.1], 0.6], [["consejo", -0.05], 0.6],
        ["consejo", 0]],
      pose: [[0, "reposo"], [["levantas", -0.05], "reposo"], [["levantas", 0.15], "arriba", "back"], [["entras1", -0.05], "arriba"], [["entras1", 0.15], "reposo", "io"],
        [["saltitos", 0.1], "reposo"], [["saltitos", 0.3], "arriba", "back"], [["r1", -0.02], "arriba"], [["r1", 0], "reposo"], [["e2", -0.02], "reposo"],
        [["e2", 0], "batido"], [["cae", -0.05], "batido"], [["cae", 0.1], "miedo", "back"], [["recoges", -0.05], "miedo"], [["recoges", 0.1], "batido", "back"],
        [["r2", -0.02], "batido"], [["r2", 0], "reposo"], [["dejas", -0.05], "reposo"], [["dejas", 0.15], "cruzados", "back"], [["consejo", 0], "cruzados"],
        [["consejo", 0.3], "reposo", "io"], [["cuantos", 0], "reposo"], [["cuantos", 0.2], "senala", "back"]],
      gesto: [[0, "cansado"], ["e1", "sonrisa"], ["nuevo", "orgullo"], ["r1", "esfuerzo"], ["temblando", "cansado"], ["e2", "sonrisa"], ["cae", "wow"], ["recoges", "orgullo"],
        ["r2", "cansado"], ["miras", "pena"], ["dejas", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["e1", 0.4, -0.3], ["r1", 0.6, 0.6], ["e2", 0.4, 0.1], ["cae", 0.6, 0.9], ["recoges", 0.4, -0.2], ["r2", 0.4, 0.2], ["miras", 0.6, 0.9],
        ["dejas", 0.3, 0.2], ["consejo", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", x: 5200, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 5200, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.4], [["e2", -0.01], 0.4], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.4], [["consejo", -0.3], 0.4], ["consejo", 0]] },
    { tipo: "brillos", quien: "flaco", t0: "nuevo", t1: "r1" },
    { tipo: "gotas", quien: "flaco", t0: "pinguino", t1: "e2" },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "e2", t1: "cae" },
    { tipo: "prop", que: "batido", x: 6040, y: 1800, t0: "cae", t1: "recoges" },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "recoges", t1: "r2" },
    { tipo: "brillos", quien: "flaco", t0: "recoges", t1: "r2" },
    { tipo: "prop", que: "batido", x: 6040, y: 1800, t0: "r2", t1: "consejo" },
    { tipo: "pildora", x: 6005, y: 860, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["dia", -0.05], size: 40 },
    { tipo: "pildora", x: 6005, y: 860, texto: "EL DÍA DESPUÉS DE PIERNA", icono: "barbell", color: "#1D6BFF", t0: "dia", t1: ["e1", -0.02], size: 38 },
    { tipo: "pildora", x: 5990, y: 880, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e1", t1: ["nuevo", -0.05], size: 52, w: 570 },
    { tipo: "pildora", x: 5990, y: 880, texto: "COMO NUEVO", icono: "sparkle", color: "#D946EF", t0: "nuevo", t1: ["r1", -0.02], size: 50, w: 530 },
    { tipo: "pildora", x: 6100, y: 880, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r1", t1: ["pinguino", -0.05], size: 52 },
    { tipo: "pildora", x: 6100, y: 880, texto: "MODO PINGÜINO", icono: "bird", color: "#EF4444", t0: "pinguino", t1: ["e2", -0.02], size: 46 },
    { tipo: "pildora", x: 6110, y: 1100, texto: "EXPECTATIVA", icono: "sparkle", color: "#D946EF", t0: "e2", t1: ["recoges", -0.05], size: 50, w: 550 },
    { tipo: "pildora", x: 6110, y: 1100, texto: "¡AL MOMENTO!", icono: "lightning", color: "#D946EF", t0: "recoges", t1: ["r2", -0.02], size: 48 },
    { tipo: "pildora", x: 6110, y: 1088, texto: "REALIDAD", icono: "warning", color: "#EF4444", t0: "r2", t1: ["manana", -0.05], size: 50 },
    { tipo: "pildora", x: 6110, y: 1088, texto: "HASTA MAÑANA", icono: "moon-stars", color: "#EF4444", t0: "manana", t1: ["consejo", -0.05], size: 46, w: 580 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "consejo", hasta: "cuantos", cierra: ["cuantos", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "sube", icono: "trend-up", color: "#1D6BFF", texto: "SUBE LA CARGA POCO A POCO", size: 48 },
      { t: "respeta", icono: "bed", color: "#6366F1", texto: "RESPETA LOS DESCANSOS", size: 52 },
    ],
  },
  cta: { t: ["cuantos", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿CUÁNTOS DÍAS TE DURA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡tres días sin escaleras!" },

  sfx: [
    ["e1", "campanilla", -15, "expectativa"],
    ["nuevo", "pop-2", -14, "como nuevo"],
    ["saltitos", "boing", -15, "saltitos"],
    ["r1", "rebobinado", -15, "realidad"],
    ["pinguino", "boing", -14, "pingüino"],
    ["e2", "campanilla", -15, "expectativa"],
    [["cae", 0.3], "pop-3", -12, "el batido al suelo"],
    ["recoges", "pop-2", -14, "lo recoges"],
    ["r2", "rebobinado", -15, "realidad"],
    ["manana", "click-2", -12, "hasta mañana"],
    ["consejo", "pop-1", -11, "consejo"],
    ["sube", "pop-2", -14, "fila carga"],
    ["respeta", "pop-2", -14, "fila descansos"],
    [["cuantos", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
