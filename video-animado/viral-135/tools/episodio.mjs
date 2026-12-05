// Vídeo viral 135: «La creatina responde: ¿Y si se me olvida?» (la pregunta que ponía de ejemplo la llamada del 130).
// Como el 29 ya contó qué pasa si te saltas un día, aquí la creatina da tres trucos para que no se te olvide: a la
// vista, junto a la taza del desayuno; siempre con la misma comida; una alarma en el móvil (Rubén se la pone). Rubén
// pregunta «¿y si aun así se me olvida?»: al día siguiente, tus tres gramos, como siempre. Lo que cuenta: tres gramos
// cada día. Sin promesas de salud.
const BX = 5750; // la creatina, en la encimera
const TX = 5990; // la taza del desayuno
const OX = 6180; // el bol de la comida
const RX = 6400; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [5950, 1300, 1.1]; // la creatina, la taza y el bol
const W = [6080, 1250, 1.0]; // la creatina y Rubén
const Y = [5900, 1300, 1.25]; // al día siguiente
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 135,
  palabras: {
    tengo: ["Tengo"], uno: ["Uno"], vista: ["vista"], al1: ["al", 1], taza: ["taza"], dos: ["Dos"], siempre1: ["siempre", 1], con: ["con"],
    comida: ["comida"], tres2: ["Tres", 2], alarma: ["alarma"], movil: ["móvil"], y2: ["Y", 2], olvida2: ["olvida", 2], al2: ["Al", 2],
    tus: ["tus"], como: ["como"], lo: ["Lo"], tres4: ["tres", 4], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["olvida", "tres", "trucos", "uno", "vista", "taza", "desayuno", "dos", "siempre", "misma", "comida", "alarma", "movil", "aun", "siguiente",
    "gramos", "cuenta", "dia", "duda", "comenta"],

  cam: [
    ...plano(0, ["uno", -0.01], C1, true),
    ...plano("uno", ["tres2", -0.01], Y2),
    ...plano("tres2", ["al2", -0.01], W),
    ...plano("al2", ["lo", -0.01], Y),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["tengo", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["tres2", -0.02]], [["al2", -0.02], null]],
      habla: [[["y2", -0.05], ["olvida2", 0.6]]],
      pose: [[0, "telefono"], [["y2", 0], "telefono"], [["y2", 0.2], "explica", "io"]],
      gesto: [[0, "sonrisa"], ["y2", "ceja"]],
      mira: [[0, 0.6, 0.6], ["y2", 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta y da los tres trucos
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 4, 6, 7, 8],
      saltos: ["tengo", "taza", "como"],
      emo: [[0, "alegre"], ["tengo", "feliz"], ["uno", "alegre"], ["taza", "feliz"], ["dos", "alegre"], ["tres2", "alegre"], ["olvida2", "sorpresa"],
        ["al2", "alegre"], ["como", "feliz"], ["lo", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["tengo", "arriba"], ["uno", "dedo"], ["al1", "senala"], ["dos", "dedo"], ["con", "senala"], ["tres2", "dedo"], ["alarma", "senala"],
        ["y2", "jarras"], ["al2", "abiertos"], ["tus", "senala"], ["como", "arriba"], ["lo", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["uno", 0.3, -0.2], ["al1", 1, 0.3], ["dos", 0.3, -0.2], ["con", 1, 0.3], ["tres2", 1, -0.1], ["y2", 1, -0.1], ["al2", 0.4, -0.3],
        ["tus", 1, 0.3], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["tengo", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y si se me olvida?"], size: 60, w: 700 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡TENGO 3 TRUCOS!", icono: "lightbulb", color: "#F59E0B", t0: "tengo", t1: ["uno", -0.25], size: 54, w: 700 },
    // truco 1: a la vista, junto a la taza del desayuno
    { tipo: "icono", x: TX, y: 1300, icono: "eye", color: "#1D6BFF", size: 90, deco: true, t0: "vista", t1: ["taza", -0.05] },
    { tipo: "prop", que: "taza", x: TX, y: 1500, s: 1.3, t0: "taza", t1: ["lo", 0] },
    { tipo: "icono", x: TX, y: 1300, icono: "sun-horizon", color: "#F59E0B", size: 80, deco: true, t0: "taza", t1: ["dos", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "1: DÉJAME A LA VISTA…", icono: "eye", color: "#1D6BFF", t0: "uno", t1: ["al1", -0.05], size: 44, w: 760 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…JUNTO A TU TAZA", icono: "coffee", color: "#8B5A2B", t0: "al1", t1: ["dos", -0.05], size: 44, w: 640 },
    // truco 2: siempre con la misma comida
    { tipo: "prop", que: "bolCereales", x: OX, y: 1500, s: 0.9, t0: "comida", t1: ["lo", 0] },
    { tipo: "icono", x: OX, y: 1290, icono: "repeat", color: "#16A34A", size: 86, deco: true, t0: "siempre1", t1: ["tres2", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "2: SIEMPRE…", icono: "repeat", color: "#16A34A", t0: "dos", t1: ["con", -0.05], size: 44, w: 460 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…CON LA MISMA COMIDA", icono: "fork-knife", color: "#16A34A", t0: "con", t1: ["tres2", -0.25], size: 44, w: 760 },
    // truco 3: una alarma en el móvil (Rubén se la pone)
    { tipo: "prop", que: "movil", quien: "ruben", t0: "tres2", t1: ["y2", 0] },
    { tipo: "icono", x: RX - 190, y: 1090, icono: "alarm", color: "#EF4444", size: 96, tiembla: true, deco: true, t0: "alarma", t1: ["y2", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "3: ALARMA EN EL MÓVIL", icono: "alarm", color: "#EF4444", t0: "tres2", t1: ["y2", -0.25], size: 50, w: 780 },
    // ¿y si aun así se me olvida?
    { tipo: "icono", x: RX - 190, y: 1100, icono: "question", color: "#6B7280", size: 90, deco: true, t0: "olvida2", t1: ["al2", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "¿Y SI AUN ASÍ SE ME OLVIDA?", icono: "smiley-nervous", color: "#6B7280", t0: "y2", t1: ["al2", -0.25], size: 48, w: 900 },
    // al día siguiente, tus tres gramos, como siempre
    { tipo: "icono", x: OX, y: 1280, icono: "calendar-check", color: "#16A34A", size: 90, deco: true, t0: "al2", t1: ["lo", -0.05] },
    { tipo: "cacitos", x: TX, y: 1290, t0: "tus", t1: ["lo", 0], n: 1, color: "#FFFFFF" },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "AL DÍA SIGUIENTE…", icono: "calendar-check", color: "#16A34A", t0: "al2", t1: ["tus", -0.05], size: 42, w: 620 },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "…TUS 3 g, COMO SIEMPRE", icono: "check-circle", color: "#1D6BFF", t0: "tus", t1: ["lo", -0.25], size: 42, w: 720 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres4", icono: "calendar-check", color: "#16A34A", texto: "3 g CADA DÍA", size: 58 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y en dos tomas?" },

  sfx: [
    ["tengo", "pop-1", -15, "¡tres trucos!"],
    ...["uno", "tres2", "al2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["vista", "pop-3", -15, "a la vista"],
    ["taza", "pop-2", -14, "la taza"],
    ["dos", "click-2", -14, "truco 2"],
    ["comida", "pop-2", -14, "el bol"],
    ["alarma", "teclado-1", -15, "pone la alarma"],
    [["movil", 0.1], "campanilla", -15, "la alarma"],
    ["olvida2", "pop-3", -15, "¿y si…?"],
    ["tus", "pop-3", -15, "el cacito"],
    ["como", "campanilla", -14, "como siempre"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres4", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
