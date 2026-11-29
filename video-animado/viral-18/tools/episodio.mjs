// Vídeo viral 18: «POV: eres el shaker del flaco» (el que nadie lava). Diario del shaker de Iron Fuel:
// día 1 lo estrena, día 2 a la mochila sin lavar, día 5 «vida propia», día 7 abre la mochila y se desmaya.
// Mensaje: lávalo después de cada batido. Humor reconocible; sin declaraciones de salud.
const SHAKER = { cuerpo: "#1D6BFF", borde: "#1550D8", tapa: "#111317", raya: "#2A2E35", banda: "#111317", texto: "SHAKER", sub: "IRON FUEL", subColor: "#8FD3FF" };

export default {
  numero: 18,
  palabras: {
    soy: ["Soy"], flaco: ["flaco"], dia1: ["Día", 1], estrena: ["estrena"], batido1: ["Batido", 1], dia2: ["Día", 2], mete: ["mete"],
    mochila1: ["mochila", 1], sin: ["sin"], dia3: ["Día", 3], sigo: ["sigo"], dia5: ["Día", 4], vida: ["vida"], dia7: ["Día", 5],
    abre: ["abre"], y: ["y"], desmaya: ["desmaya"], lavame: ["Lávame"], favor: ["favor"], etiqueta: ["Etiqueta"], lava: ["lava"],
    fin: ["shaker", 2, "fin"],
  },
  clave: ["shaker", "estrena", "chocolate", "mochila", "lavar", "vida", "desmaya", "lavame", "favor", "etiqueta"],

  cam: [
    [0, 5900, 1260, 1.45],
    [["dia1", -0.3], 5900, 1258, 1.47, "s"],
    [["dia1", 0.2], 5980, 1183, 1.2, "io3"],
    [["dia5", -0.2], 5980, 1183, 1.22, "s"],
    [["dia5", 0.2], 5810, 1180, 1.25, "io3"],
    [["dia7", -0.2], 5810, 1178, 1.27, "s"],
    [["dia7", 0.2], 6020, 1183, 1.2, "io3"],
    [["lavame", -0.2], 6020, 1183, 1.22, "s"],
    [["lavame", 0.2], 5880, 1280, 1.5, "io3"],
    [["etiqueta", -0.25], 5880, 1278, 1.52, "s"],
    [["etiqueta", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["abre", 0.2, 10], ["desmaya", 0.1, 8]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6250], [["sin", 0], 6250], [["dia3", 0.4], 6850, "io"], [["dia7", 0], 6850], [["dia7", 0.7], 6250, "o"]],
      face: [[0, -1], [["sin", 0], 1], [["dia7", 0], -1]],
      pose: [[0, "reposo"], [["estrena", -0.1], "reposo"], [["estrena", 0.15], "batido", "back"], [["dia2", 0], "batido"], [["dia2", 0.2], "cargar", "io"], [["sin", 0], "cargar"], [["sin", 0.2], "reposo", "io"],
        [["abre", -0.1], "reposo"], [["abre", 0.15], "alto", "back"], [["y", 0], "alto"], [["y", 0.2], "miedo", "io"]],
      gesto: [[0, "sonrisa"], ["estrena", "orgullo"], ["dia2", "neutro"], ["abre", "wow"], ["desmaya", "dormido"]],
      ojos: [[0, 1], [["desmaya", 0], 1], [["desmaya", 0.15], 0.06]],
      lean: [[0, 0], [["desmaya", 0], 0], [["desmaya", 0.4], -35, "i"]],
      mira: [[0, 0.8, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "calendario", x: 5720, y: 880, t0: "dia1", t1: ["lavame", -0.2], dia0: 1, dias: [["dia1", 1], ["dia2", 2], ["dia3", 3], ["dia5", 5], ["dia7", 7]] },
    {
      tipo: "botevivo", x: 5880, y: 1500, s: 0.7, alto: 90, t0: -1, diseno: SHAKER,
      yk: [[0, 1500], ["mochila1", 1500], [["mochila1", 0.3], 1370, "backS"], ["abre", 1370], [["abre", 0.3], 1500, "io"]],
      saltos: ["estrena", ["lavame", 0.1]],
      polvo: [[0, 0], ["dia3", 0], [["dia3", 0.6], 0.3], ["dia5", 0.3], [["dia5", 0.6], 0.6]],
      emo: [[0, "alegre"], ["estrena", "feliz"], ["dia2", "sorpresa"], ["sin", "triste"], ["dia3", "aburrida"], ["dia5", "enfadada"], ["dia7", "sorpresa"], ["abre", "feliz"], ["desmaya", "sorpresa"], ["lavame", "triste"], ["etiqueta", "alegre"]],
      brazos: [[0, "saludo"], ["estrena", "arriba"], ["dia2", "abiertos"], ["sin", "triste"], ["abre", "arriba"], ["desmaya", "abiertos"], ["lavame", "abiertos"], ["etiqueta", "saludo"]],
      saluda: [[0, ["dia1", 0]], [["etiqueta", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["estrena", 1, -0.2], ["dia3", 0, 0.3], ["dia7", 1, -0.2], ["lavame", 0, 0.2]],
    },
    { tipo: "mochila", x: 5880, y: 1500, t0: "mochila1", t1: ["abre", 0.15] },
    { tipo: "olor", bote: 2, dy: -40, t0: "dia3", t1: ["abre", 0.2], escala: 0.8 },
    { tipo: "olor", bote: 2, dy: -40, t0: "dia5", t1: ["abre", 0.2], escala: 1.3 },
    { tipo: "olor", bote: 2, dy: -60, t0: "abre", t1: ["lavame", 0], escala: 2.4 },
    { tipo: "oscuro", x: 5200, color: "#3E7A1E", t0: -1, nivel: [[0, 0], [["abre", 0.1], 0], [["abre", 0.4], 0.32, "o"], [["lavame", 0], 0.32], [["lavame", 0.4], 0, "io"]] },
    { tipo: "pildora", x: 5880, y: 1050, texto: "POV: ERES SU SHAKER", icono: "drop", color: "#1D6BFF", t0: -1, t1: ["dia1", -0.1], size: 38 },
    { tipo: "pildora", x: 5880, y: 1090, texto: "SIN LAVAR", icono: "x-circle", color: "#EF4444", t0: "sin", t1: ["dia3", -0.05], size: 46 },
    { tipo: "pildora", x: 5880, y: 1110, texto: "VIDA PROPIA", icono: "warning", color: "#7BC043", t0: "vida", t1: ["dia7", -0.05], size: 40 },
    { tipo: "pildora", x: 5880, y: 1110, texto: "LÁVAME", icono: "drop", color: "#1D6BFF", t0: "lavame", t1: ["etiqueta", -0.1], size: 50 },
  ],
  cta: { t: ["etiqueta", -0.05], siguenos: "lava", x: 5990, y: 854, titulo: "ETIQUETA AL DEL SHAKER", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_flaco" },

  sfx: [
    ["dia1", "click-2", -12, "día 1"],
    ["estrena", "pop-1", -14, "lo estrena"],
    ["batido1", "pop-2", -15, "batido"],
    ["dia2", "click-2", -12, "día 2"],
    ["mochila1", "whoosh-3", -14, "a la mochila"],
    ["sin", "pop-3", -14, "sin lavar"],
    ["dia3", "click-2", -12, "día 3"],
    ["dia5", "click-2", -12, "día 5"],
    ["vida", "boing", -16, "vida propia"],
    ["dia7", "click-2", -11, "día 7"],
    ["abre", "crujido", -12, "abre la mochila"],
    [["abre", 0.25], "golpe-climax", -13, "el olor", 1.4],
    ["desmaya", "golpe-madera", -11, "se desmaya"],
    ["lavame", "pop-1", -13, "lávame"],
    [["etiqueta", -0.3], "whoosh-3", -13, "llamada"],
    [["lava", 0.1], "pop-1", -13, "la mano"],
    [["lava", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
