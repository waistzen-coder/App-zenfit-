// Vídeo viral 145: «La creatina responde: ¿Y por la noche?» (la pregunta que ponía de ejemplo la llamada del 140).
// ¡Claro que puedes!: por la mañana, por la tarde o por la noche, elige la hora que mejor te venga. Lo importante es
// tomarla todos los días. Rubén: «¿Y me la puedo tomar con la cena?». «¡Claro! Con la cena, con un yogur o con un vaso
// de agua». Lo que cuenta: tres gramos cada día, a la hora que tú elijas. Sin promesas de salud (solo la cantidad de la
// declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const TX = 5990, OX = 6180, NX = 6370; // mañana, tarde y noche (los iconos)
const RX = 6400; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [6050, 1300, 1.1]; // la creatina y las tres horas
const W = [6080, 1250, 0.95]; // la creatina y Rubén
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 145,
  palabras: {
    claro1: ["Claro", 1], por2: ["Por", 2], manana: ["mañana"], por3: ["por", 3], tarde: ["tarde"], por4: ["por", 4], noche2: ["noche", 2], elige: ["elige"],
    lo1: ["Lo", 1], todos: ["todos"], y2: ["Y", 2], cena1: ["cena", 1], claro2: ["Claro", 2], cena2: ["cena", 2], yogur: ["yogur"], vaso: ["vaso"],
    lo2: ["Lo", 2], tres: ["tres"], a: ["a"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["noche", "claro", "puedes", "manana", "tarde", "elige", "hora", "importante", "todos", "dias", "cena", "yogur", "vaso", "agua", "cuenta",
    "tres", "gramos", "dia", "elijas", "duda", "comenta"],

  cam: [
    ...plano(0, ["por2", -0.01], C1, true),
    ...plano("por2", ["y2", -0.01], Y2),
    ...plano("y2", ["lo2", -0.01], W),
    [["lo2", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo2", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["claro1", 0.05, 2], ["claro2", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["y2", -0.02]], [["lo2", -0.02], null]],
      habla: [[["y2", -0.05], ["cena1", 0.6]]],
      pose: [[0, "explica"], [["claro2", 0], "explica"], [["claro2", 0.25], "alto", "io"], [["cena2", 0], "alto"], [["cena2", 0.3], "reposo", "io"]],
      gesto: [[0, "ceja"], ["claro2", "sonrisa"]],
      mira: [[0, 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["claro1", "claro2", "tres"],
      emo: [[0, "alegre"], ["claro1", "feliz"], ["por2", "alegre"], ["elige", "feliz"], ["lo1", "seria"], ["todos", "feliz"], ["y2", "alegre"],
        ["claro2", "feliz"], ["lo2", "seria"], ["tres", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro1", "arriba"], ["por2", "senala"], ["elige", "abiertos"], ["lo1", "dedo"], ["todos", "arriba"], ["y2", "jarras"],
        ["claro2", "arriba"], ["cena2", "senala"], ["lo2", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["por2", 1, -0.3], ["lo1", 0.3, -0.2], ["y2", 1, -0.1], ["cena2", 1, 0.3], ["lo2", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["claro1", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y por la noche?"], size: 60, w: 700 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡CLARO QUE PUEDES!", icono: "check-circle", color: "#16A34A", t0: "claro1", t1: ["por2", -0.25], size: 54, w: 720 },
    // la mañana, la tarde y la noche
    { tipo: "icono", x: TX, y: 1250, icono: "sun-horizon", color: "#F59E0B", size: 120, deco: true, t0: "manana", t1: ["y2", -0.05] },
    { tipo: "icono", x: OX, y: 1250, icono: "sun-dim", color: "#F97316", size: 120, deco: true, t0: "tarde", t1: ["y2", -0.05] },
    { tipo: "icono", x: NX, y: 1250, icono: "moon-stars", color: "#818CF8", size: 120, deco: true, t0: "noche2", t1: ["y2", -0.05] },
    { tipo: "icono", x: OX, y: 1420, icono: "calendar-check", color: "#16A34A", size: 110, deco: true, t0: "todos", t1: ["y2", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "POR LA MAÑANA…", icono: "sun-horizon", color: "#F59E0B", t0: "por2", t1: ["por3", -0.05], size: 46, w: 600 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…POR LA TARDE…", icono: "sun-dim", color: "#F97316", t0: "por3", t1: ["por4", -0.05], size: 46, w: 560 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…O POR LA NOCHE", icono: "moon-stars", color: "#6366F1", t0: "por4", t1: ["elige", -0.05], size: 46, w: 600 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "ELIGE TU HORA", icono: "clock", color: "#1D6BFF", t0: "elige", t1: ["lo1", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "LO IMPORTANTE…", icono: "warning", color: "#1D6BFF", t0: "lo1", t1: ["todos", -0.05], size: 48, w: 630 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…¡TODOS LOS DÍAS!", icono: "calendar-check", color: "#16A34A", t0: "todos", t1: ["y2", -0.25], size: 48, w: 680 },
    // con la cena, con un yogur o con un vaso de agua
    { tipo: "prop", que: "sarten", x: 5960, y: 1500, s: 0.8, t0: "cena2", t1: ["lo2", 0] },
    { tipo: "prop", que: "yogur", x: 6140, y: 1500, s: 0.9, t0: "yogur", t1: ["lo2", 0] },
    { tipo: "prop", que: "vaso", x: 6250, y: 1500, s: 1.0, t0: "vaso", t1: ["lo2", 0] },
    { tipo: "icono", x: RX - 170, y: 1040, icono: "fork-knife", color: "#6B7280", size: 90, deco: true, t0: "cena1", t1: ["claro2", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "«¿CON LA CENA?»", icono: "fork-knife", color: "#6B7280", t0: "y2", t1: ["claro2", -0.05], size: 52, w: 660 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡CLARO!", icono: "check-circle", color: "#16A34A", t0: "claro2", t1: ["cena2", -0.05], size: 54, w: 400 },
    { tipo: "pildora", x: W[0], y: 900, texto: "CON LA CENA…", icono: "fork-knife", color: "#F97316", t0: "cena2", t1: ["yogur", -0.05], size: 52, w: 540 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…CON UN YOGUR…", icono: "check-circle", color: "#16A34A", t0: "yogur", t1: ["vaso", -0.05], size: 52, w: 700 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…O CON UN VASO DE AGUA", icono: "drop", color: "#1D6BFF", t0: "vaso", t1: ["lo2", -0.25], size: 48, w: 820 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo2", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres", icono: "calendar-check", color: "#16A34A", texto: "3 g CADA DÍA", size: 58 },
      { t: "a", icono: "clock", color: "#1D6BFF", texto: "A LA HORA QUE TÚ ELIJAS", size: 50 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y antes de entrenar?" },

  sfx: [
    ["claro1", "pop-1", -15, "¡claro!"],
    ...["por2", "y2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["manana", "pop-2", -15, "la mañana"],
    ["tarde", "pop-2", -15, "la tarde"],
    ["noche2", "pop-2", -15, "la noche"],
    ["elige", "campanilla", -16, "elige"],
    ["todos", "pop-3", -15, "todos los días"],
    ["claro2", "pop-1", -15, "¡claro!"],
    ["cena2", "pop-3", -16, "la cena"],
    ["yogur", "pop-3", -16, "el yogur"],
    ["vaso", "pop-3", -16, "el vaso"],
    [["lo2", 0.05], "pop-1", -12, "tarjeta"],
    ["tres", "pop-2", -14, "fila"],
    ["a", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
