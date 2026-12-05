// Vídeo viral 118: «POV: eres la toalla olvidada en el banco». Habla la toalla (objeto nuevo del motor común:
// «toallaviva», una toalla doblada con cara). Su dueño terminó hace una hora y se fue sin ella. Viene Rubén, sudando, la
// mira: «¡Uy, una toalla! Justo lo que necesitaba». «¡No! ¡No! ¡Que no soy tuya!». Se seca la cara con ella y la deja
// otra vez en el banco, empapada. Consejo: entrena con tu propia toalla y llévatela al terminar. Sin promesas de salud.
// El banco también tiene cara (como en el 113), pero no habla: solo mira y pone cejas.
const BX = 3400; // el banco (acolchado de 3150 a 3650, arriba en y 1548)
const TX = BX + 120; // la toalla, encima del acolchado
const RX = 3800; // donde se para Rubén (de cara a la izquierda)
const MANOS = [RX - 95 - TX, 1490 - 1548]; // desplazamiento de la toalla hasta las manos de Rubén
const SUJETA = { aL: -70, eL: -30, aR: 70, eR: 30 }; // con las dos manos delante del pecho
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const A = [TX, 1480, 1.6]; // la toalla, de cerca
const R = [3600, 1450, 1.0]; // el banco: el dueño se va
const C = [3660, 1450, 1.1]; // llega Rubén
const S = [RX - 90, 1400, 1.35]; // la toalla en las manos de Rubén
const CX = 3500;
const CARA = { size: 30, w: 560 };

export default {
  numero: 118,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], mi: ["Mi"], dueno: ["dueño"], hora: ["hora"], y1: ["y", 1], fue: ["fue"], viene: ["Viene"], sudando: ["sudando"], y2: ["y", 2], uy: ["Uy"],
    justo: ["Justo"], no1: ["No", 1], no2: ["No", 2], que2: ["Que", 2], seca: ["seca"], y3: ["y", 3], deja: ["deja"], banco2: ["banco", 2],
    consejo: ["Consejo"], entrena: ["entrena"], llevatela: ["llévatela"], te: ["Te"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "toalla", "olvidada", "banco", "dueno", "hora", "fue", "sudando", "mira", "uy", "necesitaba", "no", "tuya", "seca", "cara",
    "deja", "consejo", "entrena", "propia", "llevatela", "terminar", "pasado", "comenta"],

  cam: [
    ...plano(0, ["mi", -0.01], A, true),
    ...plano("mi", ["viene", -0.01], R),
    ...plano("viene", ["no1", -0.01], C),
    ...plano("no1", ["seca", -0.01], S),
    ...plano("seca", ["consejo", -0.25], C),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["te", 0.3], CX, 1250, 0.96, "s"],
    [["te", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["no1", 0.03, 2]],

  actores: {
    flaco: {
      // el dueño (lo que pasó hace una hora): coge su bolsa y se va… sin la toalla
      x: [[0, 3820], [["y1", 0], 3820], [["viene", -0.05], 4700, "lin"]],
      face: [[0, -1], ["y1", 1]],
      oculto: [[0, ["mi", -0.02]], [["viene", -0.02], null]],
      pose: [[0, "bolsa"]],
      gesto: [[0, "sonrisa"]],
      mira: [[0, 0.6, 0.2], ["y1", 0.9, 0]],
    },
    ruben: {
      x: [[0, 4500], [["viene", 0], 4500], [["y2", 0], RX, "lin"], [["banco2", 0], RX], [["consejo", -0.3], 4700, "lin"]],
      face: [[0, -1], ["banco2", 1]],
      oculto: [[0, ["viene", -0.02]]],
      habla: [["uy", ["no1", -0.1]]],
      pose: [[0, "reposo"], [["uy", 0], "reposo"], [["uy", 0.2], "senala", "back"], [["no1", -0.02], "senala"], ["no1", SUJETA, "step"],
        [["seca", -0.02], SUJETA], ["seca", "toalla", "step"], [["deja", -0.02], "toalla"], [["deja", 0.25], "reposo", "io"]],
      gesto: [[0, "cansado"], ["uy", "wow"], ["justo", "sonrisa"], ["no1", "ceja"], ["seca", "orgullo"], ["deja", "sonrisa"]],
      mira: [[0, 0.6, 0.3], ["y2", 0.6, 0.6], ["no1", 0.6, 0.5], ["seca", 0.6, 0], ["deja", 0.6, 0.5], ["banco2", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      tipo: "banco", x: BX, y: 1548, t0: -1, habla: [[40, 41]],
      cejas: [[0, 0], ["sudando", -0.5], ["no1", 0.8], ["deja", -0.8], ["consejo", 0]],
      mira: [[0, 0], ["mi", 1], ["viene", 1], ["no1", 1], ["deja", 0.5], ["consejo", 0]],
    },
    {
      // la toalla: habla, ve irse a su dueño… y la coge otro
      tipo: "toallaviva", x: TX, y: 1548, s: 0.7, t0: -1, t1: ["seca", 0], habla: [[0, ["uy", -0.1]], [["no1", -0.05], "seca"]],
      cejas: [[0, 0], ["mi", -0.5], ["fue", -0.9], ["viene", 0.2], ["y2", 0.5], ["uy", -0.6], ["no1", 1]],
      mira: [[0, 0], ["mi", 1], ["fue", 1], ["viene", 1], ["no1", 0.6]],
      xk: [[0, 0], [["no1", -0.01], 0], ["no1", MANOS[0], "step"]],
      yk: [[0, 0], [["no1", -0.01], 0], ["no1", MANOS[1], "step"]],
      temblor: [[0, 0], [["no1", 0], 0], [["no1", 0.05], 0.6], [["seca", -0.05], 0.6], ["seca", 0]],
    },
    { tipo: "prop", que: "bolsa", quien: "flaco", t0: -1, t1: "viene" },
    { tipo: "icono", x: 3290, y: 1250, icono: "clock-countdown", color: "#F59E0B", size: 90, deco: true, t0: "hora", t1: ["viene", -0.05] },
    { tipo: "gotas", quien: "ruben", t0: "sudando", t1: "seca" },
    { tipo: "prop", que: "toalla", quien: "ruben", t0: "seca", t1: "deja" },
    {
      // la toalla, otra vez en el banco (empapada)
      tipo: "toallaviva", x: TX, y: 1548, s: 0.7, t0: "deja", habla: [["deja", "fin"]],
      cejas: [[0, -0.9], ["consejo", 0], ["te", 0.4]],
      mira: [[0, 1], ["banco2", 1], ["consejo", 0]],
      temblor: [[0, 0.25], [["consejo", -0.1], 0.25], ["consejo", 0]],
    },
    { tipo: "icono", x: TX - 95, y: 1420, icono: "drop", color: "#8FD3FF", size: 50, deco: true, t0: "deja", t1: ["te", 0.4] },
    { tipo: "icono", x: TX + 10, y: 1400, icono: "drop", color: "#8FD3FF", size: 56, deco: true, t0: "deja", t1: ["te", 0.4] },
    { tipo: "icono", x: TX + 110, y: 1425, icono: "drop", color: "#8FD3FF", size: 48, deco: true, t0: "deja", t1: ["te", 0.4] },
    { tipo: "pildora", x: A[0], y: 1330, texto: "POV: LA TOALLA OLVIDADA", icono: "towel", color: "#1D6BFF", t0: -1, t1: ["mi", -0.25], ...CARA },
    { tipo: "pildora", x: R[0], y: 1080, texto: "MI DUEÑO TERMINÓ…", icono: "user-circle", color: "#6B7280", t0: "mi", t1: ["y1", -0.05], size: 48, w: 740 },
    { tipo: "pildora", x: R[0], y: 1080, texto: "…Y SE FUE SIN MÍ", icono: "person-simple-walk", color: "#EF4444", t0: "y1", t1: ["viene", -0.25], size: 48, w: 680 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "VIENE UNO, SUDANDO…", icono: "drop", color: "#0EA5E9", t0: "viene", t1: ["y2", -0.05], size: 44, w: 740 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "…Y ME MIRA", icono: "eyes", color: "#6B7280", t0: "y2", t1: ["uy", -0.05], size: 44, w: 460 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "«¡UY, UNA TOALLA!»", icono: "towel", color: "#DB2777", t0: "uy", t1: ["justo", -0.05], size: 44, w: 660 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "«JUSTO LO QUE NECESITABA»", icono: "hand-grabbing", color: "#DB2777", t0: "justo", t1: ["no1", -0.25], size: 42, w: 800 },
    { tipo: "pildora", x: S[0], y: 1120, texto: "¡NO! ¡NO!", icono: "hand-palm", color: "#EF4444", t0: "no1", t1: ["que2", -0.05], size: 38, w: 400 },
    { tipo: "pildora", x: S[0], y: 1120, texto: "¡QUE NO SOY TUYA!", icono: "x-circle", color: "#EF4444", t0: "que2", t1: ["seca", -0.25], size: 38, w: 620 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "SE SECA LA CARA…", icono: "drop", color: "#0EA5E9", t0: "seca", t1: ["y3", -0.05], size: 44, w: 620 },
    { tipo: "pildora", x: C[0], y: 1110, texto: "…Y ME DEJA OTRA VEZ", icono: "smiley-x-eyes", color: "#6B7280", t0: "y3", t1: ["consejo", 0.1], size: 44, w: 720 },
  ],
  tarjeta: {
    x: CX - 500, y: 750, w: 1000, t0: "consejo", hasta: ["te", 0.6], cierra: ["te", 0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "entrena", icono: "towel", color: "#1D6BFF", texto: "ENTRENA CON TU TOALLA", size: 54 },
      { t: "llevatela", icono: "backpack", color: "#16A34A", texto: "LLÉVATELA AL TERMINAR", size: 54 },
    ],
  },
  cta: { t: ["te", 0.35], siguenos: "comenta", x: CX, y: 892, titulo: "¿TE HA PASADO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡me dejé tres!" },

  sfx: [
    ["pov", "pop-2", -14, "la toalla"],
    ...["mi", "viene", "no1", "seca"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["hora", "pop-3", -16, "hace una hora"],
    ["y1", "whoosh-2", -16, "se fue"],
    ["sudando", "pop-3", -15, "sudando"],
    ["y2", "pop-2", -16, "me mira"],
    ["uy", "pop-1", -15, "¡uy!"],
    ["no1", "boing", -14, "¡no!"],
    ["no2", "boing", -15, "¡no!"],
    [["seca", 0.1], "whoosh-1", -15, "se seca"],
    ["deja", "pop-3", -14, "me deja"],
    ["consejo", "pop-1", -11, "consejo"],
    ["entrena", "pop-2", -14, "fila"],
    ["llevatela", "pop-2", -14, "fila"],
    [["te", 0.25], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
