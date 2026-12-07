// Vídeo viral 190: «La creatina responde: ¿Y de noche, también?» (el ejemplo de la llamada del 185). ¡Claro que sí!:
// por la mañana (sol), por la tarde (atardecer) o por la noche (luna; la cocina se oscurece): la hora la eliges tú.
// Rubén, en pijama a las tres de la mañana: «¿Y a las tres de la mañana?». «¡Eh! A esa hora… se duerme» (y se queda
// dormido de pie). Lo que cuenta: tres gramos al día, todos los días; y un truco: siempre a la misma hora. Sin
// promesas de salud (solo la cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const RX = 6300; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [BX, 1250, 1.05]; // la creatina y las horas del día
const W = [5960, 1250, 0.9]; // la creatina y Rubén
const CX = BX + 35; // la tarjeta y la llamada
const CT = [CX, 1060, 0.95]; // la tarjeta
const HY = 1080; // la fila de iconos (sol, atardecer, luna)
const pw = (t, s) => Math.round(t.length * s * 0.62 + s * 2.6 + 40);

export default {
  numero: 190,
  ropa: { ruben: { ropa: "#7C9CD6", mangaLarga: true, sinMangas: false } }, // en pijama
  palabras: {
    claro: ["Claro"], por1: ["Por", 1], manana1: ["mañana", 1], tarde: ["tarde"], noche2: ["noche", 2], hora1: ["hora", 1],
    eliges: ["eliges"], y2: ["y", 2], tres1: ["tres", 1], manana2: ["mañana", 2], eh: ["Eh"], esa: ["esa"], se: ["se"],
    duerme: ["duerme"], lo: ["Lo"], tres2: ["tres", 2], todos: ["todos"], truco: ["truco"], siempre: ["siempre"], misma: ["misma"],
    otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["noche", "claro", "manana", "tarde", "hora", "eliges", "tres", "eh", "duerme", "cuenta", "gramos", "dia", "todos", "dias",
    "truco", "siempre", "misma", "duda", "comenta"],

  cam: [
    ...plano(0, ["por1", -0.01], C1, true),
    ...plano("por1", ["y2", -0.01], Y2),
    ...plano("y2", ["lo", -0.01], W),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], CX, 1107, 0.97, "io3"],
    [["fin", 0.5], CX, 1106, 0.99, "s"],
  ],
  sacudidas: [["claro", 0.05, 2], ["eh", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["y2", -0.02]], [["lo", -0.02], null]],
      habla: [[["y2", -0.05], ["manana2", 0.6]]],
      pose: [[0, "explica"], [["eh", 0], "explica"], [["eh", 0.2], "miedo", "io"], [["se", 0], "miedo"], [["duerme", 0.3], "reposo", "io"]],
      gesto: [[0, "cansado"], ["eh", "miedo"], [["duerme", 0.2], "dormido"]],
      mira: [[0, 0.6, 0.5], ["eh", 0.6, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    // la hora del día: la tarde, un poco naranja; la noche, azul oscuro (y de día otra vez en la tarjeta)
    { tipo: "oscuro", x: 5200, w: 1800, color: "#F97316", t0: -1, nivel: [[0, 0], [["tarde", 0], 0], [["tarde", 0.25], 0.12, "io"], [["noche2", 0], 0.12], [["noche2", 0.25], 0, "io"]] },
    { tipo: "oscuro", x: 5200, w: 1800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["noche2", 0], 0], [["noche2", 0.3], 0.38, "io"], [["y2", -0.01], 0.38], ["y2", 0.48], [["lo", -0.01], 0.48], ["lo", 0]] },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6],
      saltos: ["claro", "eh", "tres2"],
      emo: [[0, "alegre"], ["claro", "feliz"], ["por1", "alegre"], ["eliges", "feliz"], ["y2", "alegre"], ["tres1", "sorpresa"], ["eh", "seria"],
        [["duerme", 0.3], "dormida"], ["lo", "seria"], ["tres2", "feliz"], ["truco", "alegre"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro", "abiertos"], ["manana1", "senala"], ["eliges", "dedo"], ["y2", "jarras"], ["eh", "arriba"],
        ["esa", "dedo"], [["duerme", 0.3], "abajo"], ["lo", "dedo"], ["truco", "senala"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["manana1", -0.7, -1], ["tarde", 0, -1], ["noche2", 0.7, -1], ["hora1", 0, 0.2], ["y2", 1, 0], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["claro", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y de noche,", "también?"], size: 54, w: 700 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡CLARO QUE SÍ!", icono: "smiley-wink", color: "#16A34A", t0: "claro", t1: ["por1", -0.25], size: 58, w: pw("¡CLARO QUE SÍ!", 58) },
    // las horas del día, encima de la creatina, cada una en su palabra
    { tipo: "icono", x: BX - 230, y: HY, icono: "sun", color: "#FACC15", size: 110, deco: true, t0: "manana1", t1: ["y2", -0.05] },
    { tipo: "icono", x: BX, y: HY, icono: "sun-horizon", color: "#F97316", size: 110, deco: true, t0: "tarde", t1: ["y2", -0.05] },
    { tipo: "icono", x: BX + 230, y: HY, icono: "moon-stars", color: "#C7D2FE", size: 110, deco: true, t0: "noche2", t1: ["y2", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 880, texto: "LA HORA LA ELIGES TÚ", icono: "clock", color: "#1D6BFF", t0: "hora1", t1: ["y2", -0.25], size: 52, w: pw("LA HORA LA ELIGES TÚ", 52) },
    // Rubén, en pijama a las tres de la mañana
    { tipo: "icono", x: RX + 40, y: 1080, icono: "alarm", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: "tres1", t1: ["eh", -0.05] },
    { tipo: "zzz", quien: "ruben", dx: 40, dy: -60, t0: ["duerme", 0.2], t1: ["lo", -0.05] },
    { tipo: "pildora", x: W[0], y: 820, texto: "«¿A LAS 3 DE LA MAÑANA?»", icono: "alarm", color: "#F59E0B", t0: "y2", t1: ["eh", -0.05], size: 54, w: pw("«¿A LAS 3 DE LA MAÑANA?»", 54) },
    { tipo: "pildora", x: W[0], y: 820, texto: "¡EH! A ESA HORA…", icono: "hand-palm", color: "#EF4444", t0: "eh", t1: ["se", -0.05], size: 56, w: pw("¡EH! A ESA HORA…", 56) },
    { tipo: "pildora", x: W[0], y: 820, texto: "…¡SE DUERME!", icono: "bed", color: "#6D28D9", t0: "se", t1: ["lo", -0.25], size: 56, w: pw("…¡SE DUERME!", 56) },
  ],
  tarjeta: {
    x: CX - 500, y: 575, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres2", icono: "scales", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "todos", icono: "calendar-check", color: "#1D6BFF", texto: "TODOS LOS DÍAS", size: 56 },
      { t: "siempre", icono: "clock", color: "#F59E0B", texto: "SIEMPRE A LA MISMA HORA", size: 50 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: CX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si me voy de viaje?" },

  sfx: [
    ["claro", "pop-1", -15, "¡claro!"],
    ...["por1", "y2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ...["manana1", "tarde", "noche2"].map((k) => [k, "pop-2", -16, "hora del día"]),
    ["eliges", "campanilla", -17, "tú eliges"],
    ["tres1", "click-2", -15, "el despertador"],
    ["eh", "pop-3", -15, "¡eh!"],
    [["duerme", 0.2], "boing", -20, "se duerme"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ...["tres2", "todos", "siempre"].map((k) => [k, "pop-2", -14, "fila"]),
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
