// Vídeo viral 2: «Bicep heart». La tendencia de noviembre de 2026 (flexionar un brazo y hacer un corazón
// con la otra mano). El bote de creatina no llega con sus bracitos… hasta que entrena 30 días.
// Un momento se escribe "clave" (cuándo empieza esa palabra), ["clave", desfase en s] o un número.
const BOTE = 2; // índice del bote en la lista de objetos (para pegarle corazones)
const jacks = (desde, n, cada = 0.36) => Array.from({ length: n }, (_, k) => [["entrenar", desde + k * cada], k % 2 ? "abajo" : "arriba"]);
const saltos = (desde, n, cada = 0.72) => Array.from({ length: n }, (_, k) => ["entrenar", desde + k * cada]);
const reps = (clave, desde, n, cada = 0.5) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);

export default {
  numero: 2,
  palabras: {
    todo: ["Todo"], bicep: ["bicep"], heart: ["heart"], yo: ["yo"], con: ["con"], bracitos: ["bracitos"], vale: ["Vale"],
    toca: ["Toca"], entrenar: ["entrenar"], todos: ["todos"], dia1: ["Día", 1], dia10: ["Día", 2], dia30: ["Día", 3],
    ahora: ["Ahora"], si: ["sí"], etiqueta: ["Etiqueta"], companero: ["compañero"], de: ["de"], fin: ["gym", 1, "fin"],
  },
  clave: ["gimnasio", "bicep", "heart", "bracitos", "entrenar", "dias", "treinta", "ahora", "etiqueta", "companero", "gym"],

  cam: [
    [0, 6020, 1150, 1.3],
    [["yo", -0.1], 6022, 1150, 1.32, "s"],
    [["yo", 0.3], 5880, 1180, 1.45, "io3"],
    [["vale", -0.1], 5880, 1180, 1.46, "s"],
    [["vale", 0.3], 6005, 1183, 1.2, "io3"],
    [["ahora", -0.1], 6005, 1183, 1.24, "s"],
    [["ahora", 0.1], 5960, 1170, 1.38, "o4"],
    [["etiqueta", -0.3], 5960, 1170, 1.38, "s"],
    [["etiqueta", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["ahora", 0.05, 12], ["bracitos", 0.1, 5]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6190]],
      face: [[0, -1]],
      pose: [
        [0, "bicep"], [["yo", 0], "bicep"], [["yo", 0.3], "cruzados", "io"], [["vale", 0], "cruzados"], [["vale", 0.25], "reposo", "io"],
        [["entrenar", -0.1], "reposo"], ...reps("entrenar", 0.1, 3), [["dia30", 0.6], "pecho"], [["ahora", -0.2], "reposo", "io"], [["ahora", 0.05], "bicep", "back"],
      ],
      gesto: [[0, "orgullo"], ["yo", "sonrisa"], ["bracitos", "ceja"], ["entrenar", "esfuerzo"], ["ahora", "orgullo"], ["etiqueta", "sonrisa"]],
      mira: [[0, 0.3, 0.1], ["yo", 0.8, 0.3], ["vale", 0.8, 0.2], ["entrenar", 0.3, 0.1], ["ahora", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "calendario", x: 5740, y: 900, t0: "dia1", t1: ["ahora", -0.15], dia0: 1, dias: [["dia1", 1], ["dia10", 10], ["dia30", 30]] },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: [["yo", 0.05], ["con", 0], ...saltos(0, 5), "ahora"],
      emo: [[0, "sorpresa"], ["heart", "feliz"], ["yo", "alegre"], ["bracitos", "triste"], ["vale", "seria"], ["dia10", "alegre"], ["dia30", "feliz"], ["etiqueta", "alegre"]],
      brazos: [[0, "abajo"], ["yo", "arriba"], [["yo", 0.25], "abiertos"], ["con", "arriba"], [["con", 0.3], "abiertos"], ["bracitos", "triste"], ["vale", "abajo"], ["toca", "dedo"], ...jacks(0, 10), ["ahora", "arriba"], ["etiqueta", "saludo"]],
      saluda: [[["etiqueta", 0.2], "fin"]],
      mira: [[0, 1, -0.3], ["yo", 0, 0.2], ["bracitos", 0, 0.4], ["vale", 1, -0.2], ["toca", 0, 0.2], ["ahora", 0, 0.1], ["etiqueta", 0, 0.2]],
      grosor: [[0, 1], [["dia1", 0], 1], [["dia1", 0.3], 1.3, "back"], [["dia10", 0], 1.3], [["dia10", 0.3], 1.6, "back"], [["dia30", 0], 1.6], [["dia30", 0.3], 1.95, "back"]],
      temblor: [[0, 0], ["bracitos", 0], [["bracitos", 0.1], 0.5], [["vale", 0], 0.5], [["vale", 0.2], 0]],
    },
    { tipo: "icono", quien: "flaco", mano: "R", dx: 20, dy: 80, icono: "heart", color: "#FF4D8D", size: 110, t0: -1, t1: ["yo", 0.1], late: true },
    { tipo: "pildora", x: 6020, y: 820, texto: "#BICEPHEART", icono: "heart", color: "#FF4D8D", t0: -1, t1: ["yo", -0.1], size: 50 },
    { tipo: "pildora", x: 5880, y: 1030, texto: "BRAZOS DE T-REX", icono: "heart-break", color: "#EF4444", t0: "bracitos", t1: ["vale", -0.05], size: 46 },
    { tipo: "icono", bote: BOTE, dy: -420, icono: "heart", color: "#FF4D8D", size: 200, t0: "ahora", t1: ["etiqueta", -0.2], late: true },
    { tipo: "icono", quien: "flaco", mano: "R", dx: 20, dy: 80, icono: "heart", color: "#FF4D8D", size: 110, t0: "ahora", t1: ["etiqueta", -0.2], late: true },
    { tipo: "corazones", bote: BOTE, dy: -300, t0: "ahora" },
    { tipo: "corazones", quien: "flaco", dy: -60, t0: "ahora" },
  ],
  cta: { t: ["etiqueta", -0.05], siguenos: "de", x: 5990, y: 854, titulo: "ETIQUETA A TU COMPI", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@mi_compi_de_gym" },

  sfx: [
    ["heart", "pop-3", -14, "corazón"],
    ["yo", "boing", -14, "lo intenta"],
    ["con", "boing", -16, "lo intenta otra vez"],
    ["bracitos", "pop-2", -12, "brazos de T-rex"],
    ["vale", "whoosh-3", -15, "a entrenar"],
    ...[0, 1, 2, 3, 4].map((k) => [["entrenar", k * 0.72 + 0.44], "click-1", -19, "salto"]),
    ["dia1", "click-2", -12, "día 1"],
    ["dia10", "click-2", -12, "día 10"],
    ["dia30", "click-2", -11, "día 30"],
    ["ahora", "golpe-climax", -9, "¡ahora sí!", 1.4],
    [["ahora", 0.05], "choque-manos", -12, "corazón"],
    [["etiqueta", -0.3], "whoosh-3", -13, "llamada"],
    [["de", 0.1], "pop-1", -13, "la mano"],
    [["de", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
