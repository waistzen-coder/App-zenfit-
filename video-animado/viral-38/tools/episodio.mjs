// Vídeo viral 38: «POV: eres la mochila del gym del flaco». La mochila hace inventario: una toalla sin estrenar,
// el shaker del día siete (callback al vídeo 18), tres calcetines desparejados, unos cascos hechos un nudo… ¿y la
// creatina? En casa, otra vez: «¡que me lleves!». Cierra preguntando qué llevas tú en la mochila.
const SHAKER = { cuerpo: "#1D6BFF", borde: "#1550D8", tapa: "#111317", raya: "#2A2E35", banda: "#111317", texto: "SHAKER", sub: "IRON FUEL", subColor: "#8FD3FF" };
const SHAKER_I = 4;
const calcetin = (x, y, color, rot) => ({ tipo: "icono", x, y, icono: "sock", color, size: 110, rot, t0: "tres", t1: ["y6", 0] });

export default {
  numero: 38,
  sinMarcador: true,
  palabras: {
    soy: ["Soy"], mochila1: ["mochila", 1], dentro: ["dentro"], toalla: ["toalla"], nunca: ["nunca"], usado: ["usado"], shaker: ["shaker"],
    siete: ["siete"], tres: ["Tres"], calcetines: ["calcetines"], ninguno: ["Ninguno"], pareja: ["pareja"], cascos: ["cascos"], nudo: ["nudo"],
    y6: ["Y", 2], creatina: ["creatina"], casa: ["casa"], otra: ["Otra"], vez: ["vez"], que7: ["Que", 3], lleves: ["lleves"],
    llevas: ["llevas"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["mochila", "dentro", "toalla", "usado", "shaker", "siete", "calcetines", "pareja", "cascos", "nudo", "creatina", "casa", "lleves", "comenta"],

  cam: [
    [0, 3440, 1400, 1.2],
    [["toalla", -0.02], 3440, 1396, 1.24, "s"],
    [["y6", -0.02], 3440, 1380, 1.32, "s"],
    [["casa", 0], 5720, 1260, 1.6, "step"],
    [["llevas", -0.2], 5720, 1254, 1.66, "s"],
    [["llevas", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["lleves", 0.05, 10]],

  actores: {},

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [7],
      saltos: ["lleves", ["lleves", 0.45]],
      emo: [[0, "triste"], ["que7", "enfadada"], ["llevas", "alegre"]],
      brazos: [[0, "triste"], ["que7", "arriba"], ["llevas", "saludo"]],
      saluda: [[["llevas", 0.2], "fin"]],
      mira: [[0, 0, 0.3], ["que7", 0, 0.2]],
      temblor: [[0, 0], ["que7", 0.6], ["llevas", 0]],
    },
    {
      tipo: "botevivo", x: 3440, y: 1470, s: 0.5, alto: 60, t0: "shaker", t1: ["y6", 0], habla: [[40, 41]], diseno: SHAKER,
      yk: [[0, 1600], [["shaker", 0], 1600], [["shaker", 0.3], 1470, "back"]],
      emo: [[0, "alegre"], ["siete", "triste"]], brazos: [[0, "saludo"], ["siete", "abajo"]], mira: [[0, 0, 0.2]],
    },
    { tipo: "mochila", x: 3440, y: 1800, t0: -1, t1: ["casa", 0] },
    { tipo: "prop", que: "toalla", x: 3200, y: 1290, s: 1.3, t0: "toalla", t1: ["y6", 0] },
    { tipo: "olor", bote: SHAKER_I, dy: -40, t0: "siete", t1: ["y6", 0], escala: 0.9 },
    calcetin(3640, 1330, "#EF4444", -12),
    calcetin(3730, 1300, "#1D6BFF", 8),
    calcetin(3680, 1420, "#22C55E", 18),
    { tipo: "icono", x: 3230, y: 1160, icono: "headphones", color: "#111317", size: 150, tiembla: true, t0: "cascos", t1: ["y6", 0] },
    { tipo: "pildora", x: 3440, y: 990, texto: "POV: ERES SU MOCHILA", icono: "backpack", color: "#1D6BFF", t0: -1, t1: ["toalla", -0.05], size: 44 },
    { tipo: "pildora", x: 3330, y: 1130, texto: "SIN ESTRENAR", icono: "sparkle", color: "#16A34A", t0: "usado", t1: ["shaker", -0.05], size: 40 },
    { tipo: "pildora", x: 3440, y: 1010, texto: "DÍA 7", icono: "warning", color: "#EF4444", t0: "siete", t1: ["tres", -0.05], size: 46 },
    { tipo: "pildora", x: 3440, y: 1010, texto: "0 PAREJAS", icono: "x-circle", color: "#F59E0B", t0: "pareja", t1: ["cascos", -0.05], size: 46 },
    { tipo: "pildora", x: 3440, y: 1010, texto: "¿Y LA CREATINA?", icono: "question", color: "#EF4444", t0: "creatina", t1: ["casa", -0.05], size: 44 },
    { tipo: "pildora", x: 5720, y: 980, texto: "EN CASA", icono: "house", color: "#1D6BFF", t0: "casa", t1: ["que7", -0.05], size: 48 },
  ],
  cta: { t: ["llevas", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿QUÉ LLEVAS TÚ?", icono: "backpack", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡un plátano de 2024!" },

  sfx: [
    ["dentro", "click-2", -13, "abre la mochila"],
    ["toalla", "pop-1", -13, "toalla"],
    ["shaker", "pop-2", -13, "shaker"],
    ["siete", "boing", -15, "día siete"],
    ["tres", "pop-3", -13, "calcetines"],
    ["pareja", "pop-2", -14, "0 parejas"],
    ["cascos", "pop-1", -13, "cascos"],
    ["creatina", "whoosh-2", -15, "¿y la creatina?"],
    ["casa", "whoosh-3", -17, "corte a casa"],
    ["que7", "punch", -14, "¡que me lleves!"],
    [["llevas", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
