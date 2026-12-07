// Vídeo viral 175: «La creatina responde: ¿Y con agua con gas?» (el ejemplo de la llamada del 170). ¡Pues claro!: con gas
// o sin gas, me da igual. Eso sí: échame despacio, que con el gas hago espuma. Rubén, que la ha echado de golpe con la
// cuchara: «¡Uy! ¡Cuánta espuma!» (el vaso rebosa: «vasoEspuma», nuevo en el motor común, como «vasoGas»). «¿Ves?
// Despacito… y remueve suave» (y la espuma baja). Lo que cuenta: tres gramos al día, con el agua que más te guste. Sin
// promesas de salud (solo la cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const VS = 5990, VG = 6170; // sin gas y con gas
const RX = 6380; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [5970, 1300, 1.1]; // la creatina y los vasos
const W = [6050, 1250, 0.95]; // la creatina, el vaso y Rubén
const CX = BX + 35; // la tarjeta y la llamada, algo a la derecha para no enseñar el borde de la pared
const CT = [CX, 1060, 0.95]; // la tarjeta

export default {
  numero: 175,
  palabras: {
    pues: ["Pues"], con3: ["Con", 3], gas2: ["gas", 2], o: ["o"], sin: ["sin"], a: ["a"], eso: ["Eso"], despacio: ["despacio"], que1: ["que", 1],
    espuma1: ["espuma", 1], uy: ["Uy"], espuma2: ["espuma", 2], ves: ["Ves"], y2: ["y", 2], remueve: ["remueve"], lo: ["Lo"], tres: ["tres"],
    con5: ["con", 5], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["agua", "gas", "claro", "sin", "igual", "despacio", "espuma", "uy", "cuanta", "despacito", "remueve", "suave", "cuenta", "tres",
    "gramos", "dia", "guste", "duda", "comenta"],

  cam: [
    ...plano(0, ["con3", -0.01], C1, true),
    ...plano("con3", ["uy", -0.01], Y2),
    ...plano("uy", ["lo", -0.01], W),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], CX, 1107, 0.97, "io3"],
    [["fin", 0.5], CX, 1106, 0.99, "s"],
  ],
  sacudidas: [["pues", 0.05, 2], ["uy", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["uy", -0.02]], [["lo", -0.02], null]],
      habla: [[["uy", -0.05], ["espuma2", 0.6]]],
      pose: [[0, "batido"], [["uy", 0.3], "batido"], [["uy", 0.5], "miedo", "io"], [["ves", 0], "miedo"], [["ves", 0.25], "batido", "io"]],
      gesto: [[0, "wow"], ["ves", "ceja"], ["remueve", "sonrisa"]],
      mira: [[0, 0.6, 0.5], ["ves", 0.6, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["pues", "ves", "tres"],
      emo: [[0, "alegre"], ["pues", "feliz"], ["con3", "alegre"], ["a", "feliz"], ["eso", "seria"], ["despacio", "alegre"], ["que1", "seria"], ["uy", "sorpresa"],
        ["ves", "alegre"], ["remueve", "feliz"], ["lo", "seria"], ["tres", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["pues", "arriba"], ["con3", "senala"], ["a", "abiertos"], ["eso", "dedo"], ["despacio", "abajo"], ["que1", "dedo"],
        ["uy", "abiertos"], ["ves", "senala"], ["remueve", "dedo"], ["lo", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["con3", 1, -0.1], ["a", 0.3, -0.2], ["eso", 1, -0.1], ["uy", 1, 0], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["pues", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y con agua con gas?"], size: 54, w: 700 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡PUES CLARO!", icono: "check-circle", color: "#16A34A", t0: "pues", t1: ["con3", -0.25], size: 58, w: 560 },
    // con gas y sin gas; el de gas rebosa con «¡uy!» y baja con «remueve»
    { tipo: "prop", que: "vasoGas", x: VG, y: 1500, s: 1.0, t0: "gas2", t1: ["uy", -0.02] },
    { tipo: "prop", que: "vasoEspuma", x: VG, y: 1500, s: 1.0, t0: ["uy", -0.02], t1: ["remueve", 0.5] },
    { tipo: "prop", que: "vasoGas", x: VG, y: 1500, s: 1.0, t0: ["remueve", 0.5], t1: ["lo", -0.02] },
    { tipo: "prop", que: "vaso", x: VS, y: 1500, s: 1.0, t0: "sin", t1: ["lo", -0.02] },
    { tipo: "icono", x: VG, y: 1235, icono: "circles-three", color: "#38BDF8", size: 70, deco: true, t0: "gas2", t1: ["eso", -0.05] },
    { tipo: "icono", x: VS, y: 1235, icono: "drop", color: "#38BDF8", size: 70, deco: true, t0: "sin", t1: ["eso", -0.05] },
    { tipo: "icono", x: VG, y: 1235, icono: "hourglass", color: "#1D6BFF", size: 70, deco: true, t0: "despacio", t1: ["que1", -0.05] },
    { tipo: "icono", x: VG, y: 1235, icono: "warning", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "espuma1", t1: ["uy", -0.05] },
    { tipo: "icono", x: VG, y: 1200, icono: "warning", color: "#EF4444", size: 80, tiembla: true, deco: true, t0: "uy", t1: ["ves", -0.05] },
    { tipo: "icono", x: VG, y: 1200, icono: "arrows-clockwise", color: "#1D6BFF", size: 80, tiembla: true, deco: true, t0: "remueve", t1: ["lo", -0.05] },
    { tipo: "prop", que: "cuchara", quien: "ruben", t0: ["uy", -0.02], t1: ["lo", -0.02] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "CON GAS…", icono: "circles-three", color: "#38BDF8", t0: "con3", t1: ["o", -0.05], size: 50, w: 420 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…O SIN GAS", icono: "drop", color: "#38BDF8", t0: "o", t1: ["a", -0.05], size: 50, w: 460 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "¡A MÍ ME DA IGUAL!", icono: "thumbs-up", color: "#16A34A", t0: "a", t1: ["eso", -0.05], size: 50, w: 640 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "ESO SÍ: ÉCHAME DESPACIO…", icono: "hourglass", color: "#1D6BFF", t0: "eso", t1: ["que1", -0.05], size: 46, w: 820 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…QUE CON GAS HAGO ESPUMA", icono: "warning", color: "#F59E0B", t0: "que1", t1: ["uy", -0.25], size: 46, w: 825 },
    { tipo: "pildora", x: W[0], y: 900, texto: "«¡UY! ¡CUÁNTA ESPUMA!»", icono: "warning", color: "#EF4444", t0: "uy", t1: ["ves", -0.05], size: 52, w: 820 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¿VES? DESPACITO…", icono: "hourglass", color: "#1D6BFF", t0: "ves", t1: ["y2", -0.05], size: 52, w: 680 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…Y REMUEVE SUAVE", icono: "arrows-clockwise", color: "#16A34A", t0: "y2", t1: ["lo", -0.25], size: 52, w: 700 },
  ],
  tarjeta: {
    x: CX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres", icono: "scales", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "con5", icono: "drop", color: "#1D6BFF", texto: "CON EL AGUA QUE TE GUSTE", size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: CX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y en la avena?" },

  sfx: [
    ["pues", "pop-1", -15, "¡pues claro!"],
    ...["con3", "uy"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["gas2", "pop-2", -15, "vaso con gas"],
    ["sin", "pop-2", -15, "vaso sin gas"],
    ["a", "campanilla", -16, "me da igual"],
    ["eso", "pop-3", -16, "eso sí"],
    ["espuma1", "pop-3", -17, "espuma"],
    [["uy", 0.05], "boing", -16, "¡rebosa!"],
    ["ves", "pop-2", -15, "¿ves?"],
    ["remueve", "whoosh-1", -19, "remueve"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres", "pop-2", -14, "fila"],
    ["con5", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
