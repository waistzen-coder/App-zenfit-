// Vídeo viral 71: «Expectativa vs realidad: la cena de Navidad» (temporada). Narración en primera persona.
// Expectativa: ceno ligero y mañana, al gym a primera hora / realidad: tres platos, turrón y mañana, sofá.
// Expectativa: me llevo mi batido a casa del abuelo / realidad: el abuelo: «¿Y eso qué es? ¡Anda, come croquetas!».
// Consejo: disfruta la cena y, al día siguiente, vuelve a tu rutina. Sin declaraciones de salud.
const W = [6005, 1183, 1.2];
const E1 = [5990, 1200, 1.1];
const R1 = [6100, 1200, 1.15];
const F = [6110, 1400, 1.35];
const R2 = [6230, 1330, 1.1];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];

export default {
  numero: 71,
  sinMarcador: true,
  palabras: {
    navidad: ["Navidad"], e1: ["Expectativa", 2], ligero: ["ligero"], manana1: ["mañana", 1], gym: ["gym"], primera: ["primera"], r1: ["Realidad", 2],
    tres: ["tres"], platos: ["platos"], turron: ["turrón"], sofa: ["sofá"], e2: ["Expectativa", 3], batido: ["batido"], abuelo: ["abuelo"],
    r2: ["Realidad", 3], y3: ["Y", 3], eso: ["eso"], anda: ["Anda"], come: ["come"], croquetas: ["croquetas"], consejo: ["Consejo"],
    disfruta: ["disfruta"], vuelve: ["vuelve"], cual: ["Cuál"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "navidad", "ligero", "gym", "primera", "tres", "platos", "turron", "sofa", "batido", "abuelo", "croquetas", "consejo", "disfruta", "rutina", "pasado", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], F),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], 6000, 1040, 0.9, "io3"],
    [["cual", -0.3], 6000, 1036, 0.93, "s"],
    [["cual", 0.15], 6000, 1107, 0.97, "io3"],
    [["fin", 0.5], 6000, 1106, 0.99, "s"],
  ],
  sacudidas: [["croquetas", 0.05, 4]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6150], [["manana1", 0], 6150], [["gym", 0.4], 5950, "io"], [["r1", -0.02], 5950], [["r1", 0], 6100, "step"], [["e2", -0.02], 6100], [["e2", 0], 6110, "step"]],
      face: [[0, -1], [["r2", 0], 1]],
      trota: [[["manana1", 0], ["primera", 0.4]]],
      pose: [[0, "reposo"], [["manana1", -0.05], "reposo"], [["manana1", 0.15], "arriba", "back"], [["r1", -0.02], "arriba"], [["r1", 0], "reposo"],
        [["e2", -0.02], "reposo"], [["e2", 0], "batido"], [["consejo", 0], "batido"], [["consejo", 0.3], "reposo", "io"], [["cual", 0], "reposo"], [["cual", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "cansado"], ["sofa", "dormido"], ["e2", "orgullo"], ["r2", "sonrisa"], ["eso", "ceja"], ["croquetas", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["r1", 0.4, -0.4], ["e2", 0.4, 0.1], ["r2", 0.4, 0], ["croquetas", 0.5, 0.3], ["consejo", 0.3, 0.1]],
    },
    antonio: {
      m: 0.2,
      x: [[0, 6900], [["r2", 0], 6900], [["y3", -0.1], 6420, "io"]],
      face: [[0, -1]],
      oculto: [[0, "r2"]],
      habla: [["y3", ["croquetas", 0.75]]],
      pose: [[0, "reposo"], [["eso", -0.05], "reposo"], [["eso", 0.15], "senala", "back"], [["anda", -0.05], "senala"], [["anda", 0.15], "explica", "back"]],
      gesto: [[0, "sonrisa"], ["eso", "ceja"], ["anda", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["eso", 0.5, 0.4], ["anda", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", x: 5200, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 5200, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.4], [["e2", -0.01], 0.4], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    // el árbol de Navidad, con su estrella y dos regalos
    { tipo: "icono", x: 5690, y: 1640, icono: "tree-evergreen", color: "#1F8A4C", size: 330, t0: -1, deco: true },
    { tipo: "icono", x: 5690, y: 1450, icono: "star", color: "#F7C948", size: 80, t0: -1, deco: true },
    { tipo: "icono", x: 5610, y: 1760, icono: "gift", color: "#E4572E", size: 100, t0: -1, deco: true },
    { tipo: "icono", x: 5770, y: 1765, icono: "gift", color: "#1D6BFF", size: 90, t0: -1, deco: true },
    { tipo: "icono", quien: "flaco", mano: "R", dy: -60, icono: "leaf", color: "#22C55E", size: 90, t0: "ligero", t1: ["manana1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "gym", t1: "r1" },
    { tipo: "icono", x: 5960, y: 1050, icono: "bowl-food", color: "#F59E0B", size: 110, t0: "tres", t1: "e2" },
    { tipo: "icono", x: 6100, y: 1030, icono: "bowl-food", color: "#EF4444", size: 110, t0: "platos", t1: "e2" },
    { tipo: "icono", x: 6240, y: 1050, icono: "bowl-food", color: "#D946EF", size: 110, t0: "platos", t1: "e2" },
    { tipo: "zzz", quien: "flaco", dx: 120, dy: 170, t0: "sofa", t1: ["e2", -0.01] },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "e2", t1: "consejo" },
    { tipo: "brillos", quien: "flaco", t0: "batido", t1: "r2" },
    { tipo: "icono", quien: "antonio", mano: "R", dy: -70, icono: "bowl-food", color: "#D97706", size: 100, t0: "come", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: 6005, y: 860, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["navidad", -0.05], size: 40 },
    { tipo: "pildora", x: 6005, y: 860, texto: "LA CENA DE NAVIDAD", icono: "tree-evergreen", color: "#16A34A", t0: "navidad", t1: ["e1", -0.02], size: 44, w: 720 },
    { tipo: "pildora", x: 5990, y: 880, texto: "CENA LIGERA", icono: "leaf", color: "#D946EF", t0: "ligero", t1: ["manana1", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: 5990, y: 880, texto: "GYM A PRIMERA HORA", icono: "alarm", color: "#D946EF", t0: "primera", t1: ["r1", -0.02], size: 42, w: 720 },
    { tipo: "pildora", x: 6100, y: 880, texto: "3 PLATOS", icono: "bowl-food", color: "#EF4444", t0: "tres", t1: ["turron", -0.05], size: 52, w: 460 },
    { tipo: "pildora", x: 6100, y: 880, texto: "+ TURRÓN", icono: "cookie", color: "#EF4444", t0: "turron", t1: ["sofa", -0.05], size: 52, w: 470 },
    { tipo: "pildora", x: 6100, y: 880, texto: "MAÑANA: SOFÁ", icono: "couch", color: "#EF4444", t0: "sofa", t1: ["e2", -0.02], size: 48, w: 580 },
    { tipo: "pildora", x: 6110, y: 1090, texto: "MI BATIDO", icono: "sparkle", color: "#D946EF", t0: "batido", t1: ["r2", -0.02], size: 50, w: 480 },
    { tipo: "pildora", x: 6280, y: 1000, texto: "¿Y ESO QUÉ ES?", icono: "question", color: "#EF4444", t0: "eso", t1: ["croquetas", -0.05], size: 46, w: 600 },
    { tipo: "pildora", x: 6280, y: 1000, texto: "¡COME CROQUETAS!", icono: "bowl-food", color: "#EF4444", t0: "croquetas", t1: ["consejo", -0.05], size: 46, w: 680 },
  ],
  tarjeta: {
    x: 5500, y: 496, w: 1000, t0: "consejo", hasta: "cual", cierra: ["cual", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "disfruta", icono: "fork-knife", color: "#F59E0B", texto: "DISFRUTA LA CENA", size: 54 },
      { t: "vuelve", icono: "barbell", color: "#1D6BFF", texto: "VUELVE A TU RUTINA", size: 52 },
    ],
  },
  cta: { t: ["cual", -0.05], siguenos: "comenta", x: 6000, y: 854, titulo: "¿CUÁL TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡lo de las croquetas!" },

  sfx: [
    ["navidad", "campanilla", -15, "navidad"],
    ["e1", "campanilla", -15, "expectativa"],
    ["ligero", "pop-2", -14, "cena ligera"],
    ["primera", "pop-2", -14, "a primera hora"],
    ["r1", "rebobinado", -15, "realidad"],
    ["tres", "pop-1", -13, "plato 1"],
    ["platos", "pop-3", -13, "platos"],
    ["turron", "pop-2", -14, "turrón"],
    ["sofa", "boing", -14, "sofá"],
    ["e2", "campanilla", -15, "expectativa"],
    ["batido", "pop-2", -14, "mi batido"],
    ["r2", "rebobinado", -15, "realidad"],
    ["eso", "pop-3", -14, "¿y eso?"],
    ["croquetas", "boing", -13, "¡croquetas!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["disfruta", "pop-2", -14, "fila cena"],
    ["vuelve", "pop-2", -14, "fila rutina"],
    [["cual", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
