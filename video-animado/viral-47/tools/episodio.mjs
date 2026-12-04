// Vídeo viral 47: «La creatina responde: ¿puedo tomarla con el pre-entreno?» (lo preguntaron en el vídeo 46). Se
// puede, pero antes mira su etiqueta: el pre-entreno ya lleva creatina (sorpresa). Suma las dos cantidades y no
// pases de la dosis del bote. Y el pre-entreno, de noche no, que lleva cafeína. Sin promesas.
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const PRE_I = 2;

export default {
  numero: 47,
  palabras: {
    que1: ["Que", 1], se: ["Se"], pero: ["Pero"], mira: ["mira"], etiqueta: ["etiqueta"], sorpresa: ["Sorpresa"], llevo: ["llevo"],
    creatina: ["creatina"], pues: ["Pues"], suma: ["suma"], dosis: ["dosis"], bote: ["bote"], y5: ["Y", 2], noche: ["noche"],
    cafeina: ["cafeína"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pre", "entreno", "puede", "etiqueta", "sorpresa", "creatina", "suma", "cantidades", "dosis", "bote", "noche", "cafeina", "comenta"],

  cam: [
    [0, 5920, 1170, 1.25],
    [["pero", -0.02], 5920, 1168, 1.28, "s"],
    [["pero", 0], 5840, 1290, 1.5, "step"],
    [["sorpresa", -0.02], 5840, 1286, 1.54, "s"],
    [["sorpresa", 0], 5890, 1320, 1.75, "step"],
    [["pues", -0.15], 5890, 1316, 1.8, "s"],
    [["pues", 0.35], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["sorpresa", 0.05, 7]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6150]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["mira", 0], "cruzados"], [["mira", 0.2], "senala", "back"], [["sorpresa", 0], "senala"], [["sorpresa", 0.12], "miedo", "back"],
        [["pues", 0.2], "reposo", "io"]],
      gesto: [[0, "ceja"], ["se", "sonrisa"], ["mira", "neutro"], ["sorpresa", "wow"], ["pues", "sonrisa"], ["noche", "pena"], ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["mira", 0.9, 0.4], ["pues", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5640, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6],
      saltos: ["pues"],
      emo: [[0, "alegre"], ["pero", "seria"], ["sorpresa", "sorpresa"], ["pues", "alegre"], ["noche", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["se", "abiertos"], ["pero", "dedo"], ["sorpresa", "abiertos"], ["pues", "dedo"], ["noche", "jarras"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["pero", 1, 0], ["pues", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 5900, y: 1500, s: 0.75, alto: 100, t0: -1, lineas: [3], diseno: PRE,
      saltos: ["sorpresa"],
      emo: [[0, "alegre"], ["sorpresa", "feliz"], ["pues", "alegre"], ["noche", "triste"], ["cafeina", "aburrida"], ["otra", "alegre"]],
      brazos: [[0, "abajo"], ["sorpresa", "arriba"], ["pues", "abajo"], ["noche", "jarras"], ["otra", "saludo"]],
      mira: [[0, -1, 0], ["sorpresa", 0, 0.2], ["pues", -1, 0]],
    },
    { tipo: "comentario", x: 5920, y: 925, t0: -1, t1: ["pero", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Puedo tomarla", "con el pre-entreno?"], size: 56, w: 680 },
    { tipo: "icono", bote: PRE_I, dx: 30, dy: -60, icono: "lupa", color: "#1D6BFF", size: 170, t0: "mira", t1: ["sorpresa", -0.02] },
    { tipo: "brillos", bote: PRE_I, t0: "sorpresa", t1: ["pues", 0] },
    { tipo: "pildora", x: 5840, y: 1060, texto: "MIRA LA ETIQUETA", icono: "magnifying-glass", color: "#1D6BFF", t0: "mira", t1: ["sorpresa", -0.02], size: 46 },
    { tipo: "pildora", x: 5890, y: 1085, texto: "¡LLEVA CREATINA!", icono: "plus-circle", color: "#16A34A", t0: "creatina", t1: ["pues", -0.05], size: 34 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "pues", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿CON EL PRE-ENTRENO?", iconoTitulo: "lightning",
    filas: [
      { t: "suma", icono: "plus-circle", color: "#1D6BFF", texto: "SUMA LAS DOS CANTIDADES", size: 50 },
      { t: "dosis", icono: "jar", color: "#16A34A", texto: "NO PASES LA DOSIS DEL BOTE", size: 48 },
      { t: "noche", icono: "moon", color: "#8B5CF6", texto: "PRE-ENTRENO: DE NOCHE, NO", size: 48 },
      { t: "cafeina", icono: "coffee", color: "#F59E0B", texto: "LLEVA CAFEÍNA", size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si la mezclo con leche?" },

  sfx: [
    ["pero", "whoosh-3", -18, "corte"],
    ["mira", "pop-2", -14, "lupa"],
    ["sorpresa", "golpe-climax", -13, "sorpresa", 1.0],
    ["creatina", "campanilla", -15, "ya lleva creatina"],
    ["pues", "pop-1", -11, "tarjeta"],
    ["suma", "pop-2", -14, "fila suma"],
    ["dosis", "pop-2", -14, "fila dosis"],
    ["noche", "pop-2", -14, "fila noche"],
    ["cafeina", "pop-3", -14, "fila cafeína"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
