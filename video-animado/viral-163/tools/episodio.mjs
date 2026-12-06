// Vídeo viral 163: «POV: eres la crema de cacahuete del armario (todos te comen a cucharadas)». Habla el bote de crema
// de cacahuete (el de El Armario). Viene uno (Rubén) con una cuchara: «¡Solo una cucharadita!». Una… otra… ¡y otra! (el
// nivel del bote baja como una batería) ¡Y ahora con la cuchara sopera! «¡Que soy para el desayuno, no para comerme a
// cucharadas!» (Rubén se queda helado con la cuchara en la boca). Consejo: pon tu ración en el plato y guarda el bote.
// Sin promesas de salud.
const BX = 5750; // el bote, en la encimera
const RX = 6060; // Rubén, a la derecha del bote, mirándolo
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX, 1250, 1.0]; // el bote, de cerca
const W = [BX + 130, 1320, 1.0]; // el bote y Rubén
const E = [BX + 150, 1270, 1.15]; // las cucharadas
const Q = [BX + 150, 1260, 1.2]; // ¡que soy para el desayuno!
const CT = [BX + 150, 1060, 0.95]; // la tarjeta
const ALTO = { aL: 10, eL: 8, aR: 165, eR: 20 }; // la cuchara en alto, por encima de la cabeza: «¡solo una!»
const COGE = { aL: 10, eL: 8, aR: 133, eR: 0 }; // el puño justo encima de la boca del bote (la cuchara, boca abajo, dentro)
const BOCA = { aL: 10, eL: 8, aR: 19, eR: 151 }; // el puño delante de la cara (la cuchara, inclinada hacia la boca)
const PALADAS = ["una3", "otra1", "otra2"];
const sig = { una3: "otra1", otra1: "otra2", otra2: "sopera" };
// la cuchara gira boca abajo para meterse en el bote (y se pinta detrás del bote: va antes en la lista)
const ROT = [[0, 0], [["una3", -0.25], 0], ...PALADAS.flatMap((w) => [[[w, 0], -165, "io"], [[w, 0.15], 35, "io"]]),
  [["sopera", 0], 35], [["sopera", 0.2], -165, "io"], [["sopera", 0.45], 35, "io"], [["consejo", 0], 35], [["consejo", 0.3], 0, "io"]];
const cuchara = (que, t0, t1, s = 1) => ({ tipo: "prop", que, quien: "ruben", s, t0, t1, rot: ROT });

export default {
  numero: 163,
  palabras: {
    cacahuete: ["cacahuete"], armario: ["armario"], viene: ["Viene"], cuchara1: ["cuchara", 1], solo: ["Solo"], cucharadita: ["cucharadita"],
    una3: ["Una", 3], otra1: ["otra", 1], otra2: ["otra", 2], ahora: ["ahora"], sopera: ["sopera"], que: ["Que"], desayuno: ["desayuno"],
    no: ["no"], consejo: ["Consejo"], pon: ["pon"], guarda: ["guarda"], tu: ["Tú", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "crema", "cacahuete", "armario", "cuchara", "solo", "cucharadita", "otra", "sopera", "desayuno", "cucharadas", "consejo",
    "racion", "plato", "guarda", "bote", "comes", "comenta"],

  cam: [
    ...plano(0, ["viene", -0.01], C1, true),
    ...plano("viene", ["una3", -0.01], W),
    ...plano("una3", ["que", -0.01], E),
    ...plano("que", ["consejo", -0.01], Q),
    [["consejo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["consejo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["tu", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["tu", 0.15], CT[0], 1107, 0.97, "io3"],
    [["fin", 0.5], CT[0], 1106, 0.99, "s"],
  ],
  sacudidas: [["sopera", 0.03, 2], ["que", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, 6560], [["viene", 0], 6560], [["cuchara1", 0.2], RX, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["viene", 0]]],
      habla: [[["solo", -0.05], ["cucharadita", 0.7]]],
      pose: [[0, "reposo"], [["solo", -0.1], "reposo"], [["solo", 0.15], ALTO, "io"], [["una3", -0.25], ALTO],
        ...PALADAS.flatMap((w) => [[[w, 0], COGE, "io"], [[w, 0.15], BOCA, "io"]]),
        [["sopera", 0], BOCA], [["sopera", 0.2], COGE, "io"], [["sopera", 0.45], BOCA, "io"], [["consejo", 0], BOCA], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["solo", "orgullo"], ["una3", "sonrisa"], ["sopera", "orgullo"], ["que", "miedo"], ["consejo", "pena"], ["tu", "sonrisa"]],
      mira: [[0, 0.6, 0.3], ["solo", 0.6, 0], ["una3", 0.6, 0.4], ["que", 0.6, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    // la cuchara: vacía, llena (cada cucharada) y la sopera
    cuchara("cuchara", "viene", ["una3", 0.03]),
    ...PALADAS.flatMap((w) => [cuchara("cucharaLlena", [w, 0.03], [w, 0.2]), cuchara("cuchara", [w, 0.2], w === "otra2" ? "sopera" : [sig[w], 0.03])]),
    cuchara("cuchara", "sopera", ["sopera", 0.23], 1.4),
    cuchara("cucharaLlena", ["sopera", 0.23], "consejo", 1.4),
    cuchara("cuchara", "consejo", 99, 1.4),
    {
      // la crema de cacahuete: habla todo el vídeo
      tipo: "botevivo", x: BX, y: 1500, s: 0.85, alto: 100, t0: -1, diseno: CACA,
      saltos: [["que", 0]],
      temblor: [[0, 0], [["sopera", 0], 0], ["sopera", 0.5], [["que", 0.6], 0.5], [["que", 0.8], 0]],
      emo: [[0, "alegre"], ["viene", "sorpresa"], ["cuchara1", "seria"], ["solo", "aburrida"], ["una3", "triste"], ["ahora", "sorpresa"], ["que", "enfadada"],
        ["consejo", "alegre"], ["tu", "feliz"]],
      brazos: [[0, "abiertos"], ["viene", "jarras"], ["solo", "jarras"], ["una3", "triste"], ["ahora", "arriba"], ["que", "jarras"], ["consejo", "dedo"], ["tu", "saludo"]],
      saluda: [[["tu", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["viene", 1, 0], ["solo", 1, -0.2], ["una3", 1, -0.4], ["que", 1, 0], ["consejo", 0, 0.2]],
    },
    // el nivel del bote, como una batería
    ...[["battery-full", -1, "una3", "#16A34A"], ["battery-high", "una3", "otra1", "#16A34A"], ["battery-medium", "otra1", "otra2", "#F59E0B"],
      ["battery-low", "otra2", ["sopera", 0.45], "#EF4444"], ["battery-empty", ["sopera", 0.45], ["consejo", -0.05], "#EF4444"]].map(([icono, t0, t1, color]) =>
      ({ tipo: "icono", x: BX - 190, y: 1110, icono, color, size: 90, deco: true, tiembla: icono === "battery-empty", t0, t1 })),
    { tipo: "pildora", x: C1[0], y: 880, texto: "POV: ERES LA CREMA…", icono: "eye", color: "#1D6BFF", t0: -1, t1: ["cacahuete", -0.05], size: 50, w: 780 },
    { tipo: "pildora", x: C1[0], y: 880, texto: "…¡DE CACAHUETE!", icono: "bowl-food", color: "#B8864B", t0: "cacahuete", t1: ["viene", -0.25], size: 50, w: 640 },
    { tipo: "pildora", x: W[0], y: 950, texto: "VIENE UNO…", icono: "binoculars", color: "#6B7280", t0: "viene", t1: ["cuchara1", -0.05], size: 50, w: 480 },
    { tipo: "pildora", x: W[0], y: 950, texto: "…CON UNA CUCHARA", icono: "bowl-food", color: "#B8864B", t0: "cuchara1", t1: ["solo", -0.05], size: 50, w: 680 },
    { tipo: "pildora", x: W[0], y: 950, texto: "«¡SOLO UNA CUCHARADITA!»", icono: "hand-palm", color: "#DB2777", t0: "solo", t1: ["una3", -0.05], size: 48, w: 860 },
    { tipo: "pildora", x: E[0], y: 960, texto: "UNA…", icono: "battery-high", color: "#16A34A", t0: "una3", t1: ["otra1", -0.03], size: 44, w: 300 },
    { tipo: "pildora", x: E[0], y: 960, texto: "…OTRA…", icono: "battery-medium", color: "#F59E0B", t0: "otra1", t1: ["otra2", -0.03], size: 44, w: 340 },
    { tipo: "pildora", x: E[0], y: 960, texto: "…¡Y OTRA!", icono: "battery-low", color: "#EF4444", t0: "otra2", t1: ["ahora", -0.05], size: 44, w: 380 },
    { tipo: "pildora", x: E[0], y: 960, texto: "¡CON LA CUCHARA SOPERA!", icono: "warning", color: "#EF4444", t0: "ahora", t1: ["que", -0.05], size: 44, w: 760 },
    { tipo: "pildora", x: Q[0], y: 960, texto: "¡SOY PARA EL DESAYUNO…", icono: "bowl-food", color: "#16A34A", t0: "que", t1: ["no", -0.05], size: 44, w: 760 },
    { tipo: "pildora", x: Q[0], y: 960, texto: "…NO A CUCHARADAS!", icono: "hand-palm", color: "#EF4444", t0: "no", t1: ["consejo", -0.25], size: 44, w: 620 },
  ],
  tarjeta: {
    x: CT[0] - 500, y: 560, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "pon", icono: "bowl-food", color: "#16A34A", texto: "TU RACIÓN, EN EL PLATO", size: 54 },
      { t: "guarda", icono: "archive", color: "#1D6BFF", texto: "Y GUARDA EL BOTE", size: 54 },
    ],
  },
  cta: { t: ["tu", -0.05], siguenos: "comenta", x: CT[0], y: 854, titulo: "¿COMES A CUCHARADAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡solo los domingos!" },

  sfx: [
    ["cacahuete", "pop-1", -15, "¡de cacahuete!"],
    ...["viene", "una3"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["cuchara1", "pop-2", -15, "la cuchara"],
    ["solo", "pop-3", -16, "¡solo una!"],
    [["una3", 0.05], "pop-1", -15, "cucharada"],
    [["otra1", 0.05], "pop-1", -15, "cucharada"],
    [["otra2", 0.05], "pop-1", -14, "cucharada"],
    ["sopera", "boing", -15, "¡la sopera!"],
    ["que", "punch", -15, "¡que soy para el desayuno!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["pon", "pop-2", -14, "fila"],
    ["guarda", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
