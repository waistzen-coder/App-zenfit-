// Vídeo viral 72: «POV: eres el regalo de Navidad del flaco» (temporada). Habla el regalo: lleva tres días debajo del
// árbol y el flaco lo agita cada mañana; pensó que eran calcetines, luego unas zapatillas… hoy lo abre y es su bote
// de creatina. «¿Y esto cuándo me lo tomo?» — Cuando quieras: lo que cuenta es tomar tres gramos, cada día.
// Consejo de uso, sin promesas de salud.
const A = [5880, 1520, 1.3];
const B = [5980, 1400, 1.0];
const C = [6040, 1400, 1.2];
const D = [5920, 1480, 1.2];
const E = [6010, 1420, 1.1];
const F = [6000, 1430, 1.05];
// agita el regalo: los dos brazos hacia delante y abajo, hasta la tapa
const AGITA = { aL: -40, eL: -10, aR: 40, eR: 10 };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const REGALO = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#F7C948", raya: "#C99A1A", texto: "PARA:", sub: "EL FLACO", subColor: "#F7C948" };
const RG_I = 5;
const CR_I = 6;

export default {
  numero: 72,
  sinMarcador: true,
  palabras: {
    regalo: ["regalo"], llevo: ["Llevo"], tres1: ["tres", 1], arbol: ["árbol"], cada1: ["cada", 1], agita: ["agita"], primero: ["Primero"],
    calcetines: ["calcetines"], luego: ["luego"], zapatillas: ["zapatillas"], hoy: ["Hoy"], abre: ["abre"], y2: ["Y", 2], soy: ["soy"],
    creatina: ["creatina"], y3: ["Y", 3], cuando1: ["cuándo", 1], tomo: ["tomo"], cuando2: ["Cuando", 2], quieras: ["quieras"], tres2: ["tres", 2],
    cada2: ["cada", 2], yti: ["Y", 4], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "regalo", "navidad", "tres", "dias", "arbol", "agita", "calcetines", "zapatillas", "abre", "creatina", "cuando", "tomo", "quieras", "gramos", "dia", "encontrar", "comenta"],

  cam: [
    ...plano(0, ["llevo", -0.01], A, true),
    ...plano("llevo", ["primero", -0.01], B),
    ...plano("primero", ["hoy", -0.01], C),
    ...plano("hoy", ["y3", -0.01], D),
    ...plano("y3", ["cuando2", -0.01], E),
    ...plano("cuando2", ["yti", -0.3], F),
    [["yti", 0.1], 6000, 1107, 0.97, "io3"],
    [["fin", 0.5], 6000, 1106, 0.99, "s"],
  ],
  sacudidas: [["abre", 0.05, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6800], [["arbol", 0], 6800], [["agita", -0.1], 6120, "io"]],
      face: [[0, -1]],
      trota: [["arbol", ["agita", -0.1]]],
      habla: [["y3", ["tomo", 0.6]]],
      pose: [[0, "reposo"], [["agita", -0.1], "reposo"], [["agita", 0.1], AGITA, "back"], [["primero", -0.05], AGITA], [["primero", 0.15], "reposo", "io"],
        [["abre", -0.05], "reposo"], [["abre", 0.15], "arriba", "back"], [["y3", -0.05], "arriba"], [["y3", 0.15], "senala", "back"], [["cuando2", 0], "senala"],
        [["cuando2", 0.3], "reposo", "io"], [["yti", 0], "reposo"], [["yti", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["agita", "ceja"], ["calcetines", "ceja"], ["zapatillas", "wow"], ["hoy", "sonrisa"], ["abre", "wow"], ["creatina", "orgullo"],
        ["y3", "ceja"], ["cuando2", "sonrisa"]],
      mira: [[0, 0.5, 0.4], ["calcetines", 0.4, -0.5], ["zapatillas", 0.4, -0.5], ["hoy", 0.5, 0.4], ["y3", 0.5, 0.4], ["cuando2", 0.5, 0.4]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "icono", x: 5620, y: 1640, icono: "tree-evergreen", color: "#1F8A4C", size: 330, t0: -1, deco: true },
    { tipo: "icono", x: 5620, y: 1450, icono: "star", color: "#F7C948", size: 80, t0: -1, deco: true },
    { tipo: "icono", x: 5545, y: 1760, icono: "gift", color: "#1D6BFF", size: 100, t0: -1, deco: true },
    { tipo: "icono", x: 5700, y: 1765, icono: "gift", color: "#16A34A", size: 90, t0: -1, deco: true },
    {
      tipo: "botevivo", x: 5900, y: 1800, s: 0.75, alto: 100, t0: -1, t1: "abre", diseno: REGALO, habla: [[0, ["abre", 0.3]]],
      emo: [[0, "alegre"], ["agita", "sorpresa"], ["calcetines", "aburrida"], ["zapatillas", "seria"], ["hoy", "feliz"]],
      brazos: [[0, "abajo"], ["agita", "abiertos"], ["calcetines", "jarras"], ["hoy", "arriba"]],
      mira: [[0, 0, 0.2], ["agita", 1, 0], ["primero", 1, 0], ["hoy", 0, 0.2]],
      temblor: [[0, 0], [["agita", 0], 0], [["agita", 0.1], 0.7], [["primero", -0.05], 0.7], ["primero", 0]],
    },
    {
      tipo: "botevivo", x: 5900, y: 1800, s: 0.75, alto: 100, t0: "abre", habla: [["y2", ["creatina", 0.7]], ["cuando2", "fin"]],
      saltos: ["soy", "tres2"],
      emo: [[0, "feliz"], ["y3", "alegre"], ["tres2", "feliz"]],
      brazos: [[0, "arriba"], ["y3", "abajo"], ["cuando2", "abiertos"], ["tres2", "dedo"], ["yti", "saludo"]],
      saluda: [[["yti", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["y3", 1, 0], ["cuando2", 0, 0.2]],
    },
    { tipo: "icono", x: 5900, y: 1430, icono: "hourglass-medium", color: "#F59E0B", size: 90, tiembla: true, t0: "tres1", t1: ["cada1", -0.05] },
    { tipo: "icono", quien: "flaco", dx: -60, dy: -180, icono: "sock", color: "#D946EF", size: 120, t0: "calcetines", t1: ["luego", -0.05] },
    { tipo: "icono", quien: "flaco", dx: -60, dy: -180, icono: "sneaker", color: "#1D6BFF", size: 120, t0: "zapatillas", t1: ["hoy", -0.05] },
    { tipo: "icono", bote: CR_I, dx: -90, dy: -410, icono: "confetti", color: "#D946EF", size: 120, t0: "abre", t1: ["y3", -0.05] },
    { tipo: "brillos", bote: CR_I, t0: "abre", t1: "y3" },
    { tipo: "pildora", x: 5880, y: 1250, texto: "POV: ERES EL REGALO", icono: "gift", color: "#D62828", t0: -1, t1: ["llevo", -0.05], size: 46, w: 700 },
    { tipo: "pildora", x: 5900, y: 1180, texto: "3 DÍAS ESPERANDO", icono: "tree-evergreen", color: "#16A34A", t0: "tres1", t1: ["cada1", -0.05], size: 44, w: 660 },
    { tipo: "pildora", x: 5820, y: 1130, texto: "¡SORPRESA!", icono: "gift", color: "#D946EF", t0: "abre", t1: ["y3", -0.05], size: 56, w: 540 },
    { tipo: "pildora", x: 6010, y: 1060, texto: "¿CUÁNDO?", icono: "clock", color: "#F59E0B", t0: "cuando1", t1: ["cuando2", -0.05], size: 54, w: 460 },
    { tipo: "pildora", x: 5880, y: 1060, texto: "CUANDO QUIERAS", icono: "clock", color: "#1D6BFF", t0: "quieras", t1: ["tres2", -0.05], size: 48, w: 620 },
    { tipo: "pildora", x: 5880, y: 1060, texto: "3 G, CADA DÍA", icono: "calendar-check", color: "#16A34A", t0: "tres2", t1: ["yti", -0.05], size: 50, w: 560 },
  ],
  cta: { t: ["yti", -0.05], siguenos: "comenta", x: 6000, y: 854, titulo: "¿QUÉ QUIERES ENCONTRAR?", icono: "gift", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡un shaker nuevo!" },

  sfx: [
    ["regalo", "campanilla", -15, "el regalo"],
    ["llevo", "whoosh-3", -18, "corte"],
    ["tres1", "click-2", -13, "3 días"],
    ["agita", "boing", -14, "lo agita"],
    ["primero", "whoosh-3", -18, "corte"],
    ["calcetines", "pop-2", -14, "¿calcetines?"],
    ["zapatillas", "pop-2", -14, "¿zapatillas?"],
    ["hoy", "whoosh-3", -18, "corte"],
    ["abre", "pop-3", -11, "¡lo abre!"],
    [["abre", 0.05], "campanilla", -13, "sorpresa"],
    ["y3", "whoosh-3", -18, "corte"],
    ["cuando1", "pop-2", -14, "¿cuándo?"],
    ["cuando2", "whoosh-3", -18, "corte"],
    ["quieras", "pop-2", -14, "cuando quieras"],
    ["tres2", "campanilla", -15, "tres gramos"],
    [["yti", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
