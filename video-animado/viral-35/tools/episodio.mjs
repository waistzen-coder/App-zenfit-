// Vídeo viral 35: «El Armario · capítulo 8: en la bolsa venía… un shaker nuevo» (resuelve el gancho del cap. 7).
// Sale de la bolsa un shaker nuevo, recién lavado; todos se giran hacia el shaker viejo (el del vídeo 18):
// «¿me vais a cambiar por ese?»; el Whey: «tío… hueles a día siete». Consejo: lávalo después de cada batido.
const G = [5940, 1170, 0.78];
const BOLSA = [6540, 1300, 1.7];
const VIEJO = [5500, 1320, 1.8];
const W = [6195, 1240, 1.45];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const OMEGA = { cuerpo: "#F2B33D", borde: "#C98A1A", tapa: "#2F3540", raya: "#1E232B", texto: "OMEGA 3", sub: "CÁPSULAS", subColor: "#F7C948" };
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const MULTI = { cuerpo: "#F4F5F7", borde: "#D5D9DE", tapa: "#22C55E", raya: "#15803D", texto: "MULTI", sub: "VITAMINAS", subColor: "#F7C948" };
const SHAKER = { cuerpo: "#1D6BFF", borde: "#1550D8", tapa: "#111317", raya: "#2A2E35", banda: "#111317", texto: "SHAKER", sub: "IRON FUEL", subColor: "#8FD3FF" };
const NUEVO = { cuerpo: "#22C55E", borde: "#15803D", tapa: "#111317", raya: "#2A2E35", banda: "#111317", texto: "SHAKER", sub: "NUEVO", subColor: "#DCFCE7" };
const CALLA = [[40, 41]];
const VIEJO_I = 7, NUEVO_I = 8;
const giran = (base) => [[0, 0, 0.2], ["hola", 1, -0.1], ["giran", -1, 0], ["consejo", 0, 0.2]];

export default {
  numero: 35,
  palabras: {
    anteriormente: ["Anteriormente"], bolsa: ["bolsa"], y2: ["Y", 1], dentro: ["dentro"], venia: ["venía"], hola: ["Hola"], nuevo1: ["nuevo", 1],
    lavado: ["lavado"], todos: ["Todos"], giran: ["giran"], viejo1: ["viejo", 1], me5: ["Me", 1], cambiar: ["cambiar"], ese: ["ese"],
    tio: ["Tío"], hueles: ["hueles"], siete: ["siete"], consejo: ["Consejo"], limpio: ["limpio"], feliz: ["feliz"], lavalo: ["Lávalo"],
    batido: ["batido"], equipo: ["Equipo"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "bolsa", "dentro", "nuevo", "lavado", "viejo", "cambiar", "siete", "consejo", "limpio", "feliz", "batido", "comenta"],

  cam: [
    ...plano(0, ["y2", -0.01], G, true),
    ...plano("y2", ["todos", -0.01], BOLSA),
    ...plano("todos", ["me5", -0.01], G),
    ...plano("me5", ["tio", -0.01], VIEJO),
    ...plano("tio", ["consejo", -0.25], W),
    [["consejo", 0.2], 5990, 1040, 0.9, "io3"],
    [["equipo", -0.3], 5990, 1036, 0.93, "s"],
    [["equipo", 0.1], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["hola", 0.05, 6]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "ventana", x: 5560, y: 990, w: 240, h: 220, t0: -1 },
    { tipo: "botevivo", x: 5500, y: 1500, s: 0.55, alto: 70, t0: -1, habla: CALLA, diseno: OMEGA, emo: [[0, "alegre"], ["hola", "sorpresa"], ["hueles", "aburrida"]], mira: giran() },
    {
      tipo: "botevivo", x: 5700, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 7, 8],
      emo: [[0, "alegre"], ["hola", "sorpresa"], ["giran", "seria"], ["consejo", "alegre"]],
      brazos: [[0, "abajo"], ["hola", "abiertos"], ["giran", "abajo"], ["consejo", "dedo"], ["equipo", "saludo"]],
      saluda: [[["equipo", 0.2], "fin"]],
      mira: giran(),
    },
    { tipo: "botevivo", x: 5945, y: 1500, s: 0.62, alto: 90, t0: -1, habla: CALLA, diseno: PRE, emo: [[0, "feliz"], ["hola", "sorpresa"], ["hueles", "feliz"]], brazos: [[0, "abajo"], ["hueles", "arriba"]], mira: giran(), temblor: [[0, 0.35]] },
    {
      tipo: "botevivo", x: 6195, y: 1500, s: 1, alto: 110, t0: -1, lineas: [6], gafas: true, diseno: WHEY,
      emo: [[0, "alegre"], ["hola", "sorpresa"], ["tio", "aburrida"]], brazos: [[0, "abajo"], ["tio", "jarras"]], mira: [[0, 0, 0.2], ["hola", 1, -0.1], ["giran", -1, 0]],
    },
    { tipo: "botevivo", x: 6400, y: 1500, s: 0.7, alto: 90, t0: -1, habla: CALLA, diseno: MULTI, emo: [[0, "alegre"], ["hola", "sorpresa"], ["hueles", "seria"]], brazos: [[0, "abajo"], ["hola", "abiertos"]], mira: giran() },
    {
      tipo: "botevivo", x: 5365, y: 1500, s: 0.7, alto: 90, t0: -1, lineas: [5], diseno: SHAKER,
      emo: [[0, "alegre"], ["hola", "sorpresa"], ["me5", "triste"], ["hueles", "enfadada"], ["consejo", "triste"]],
      brazos: [[0, "abajo"], ["me5", "abiertos"], ["hueles", "jarras"]],
      mira: [[0, 0, 0.2], ["hola", 1, -0.1], ["me5", 1, 0]],
    },
    {
      tipo: "botevivo", x: 6560, y: 1360, s: 0.55, alto: 70, t0: "hola", lineas: [3], diseno: NUEVO,
      yk: [[0, 1700], [["hola", 0], 1700], [["hola", 0.35], 1360, "back"]],
      emo: [[0, "feliz"], ["giran", "alegre"], ["hueles", "feliz"]],
      brazos: [[0, "saludo"], ["lavado", "posa"], ["giran", "abajo"]],
      saluda: [["hola", ["nuevo1", 0.3]]],
      mira: [[0, 0, 0.2], ["giran", -1, 0]],
    },
    { tipo: "prop", que: "bolsa", x: 6560, y: 1335, s: 1.1, t0: -1 },
    { tipo: "olor", bote: VIEJO_I, dy: -40, t0: "giran", t1: ["consejo", 0], escala: 1.0 },
    { tipo: "brillos", bote: NUEVO_I, t0: "lavado", t1: ["giran", 0] },
    { tipo: "pildora", x: 5940, y: 800, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["y2", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 6540, y: 1040, texto: "RECIÉN LAVADO", icono: "sparkle", color: "#22C55E", t0: "lavado", t1: ["todos", -0.05], size: 40 },
    { tipo: "pildora", x: 5420, y: 1060, texto: "DÍA 7", icono: "warning", color: "#EF4444", t0: "cambiar", t1: ["tio", -0.05], size: 46 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "consejo", hasta: "equipo", cierra: ["equipo", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "limpio", icono: "drop", color: "#1D6BFF", texto: "SHAKER LIMPIO…", size: 56 },
      { t: "feliz", icono: "check-circle", color: "#16A34A", texto: "…SHAKER FELIZ", size: 56 },
      { t: "batido", icono: "arrows-clockwise", color: "#F59E0B", texto: "LÁVALO TRAS CADA BATIDO", size: 50 },
    ],
  },
  cta: { t: ["equipo", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿NUEVO O VIEJO?", icono: "chat-circle-dots", boton: ["VOTAR", "VOTADO"], ejemplo: "¡equipo shaker viejo!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["y2", "todos", "me5", "tio"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["hola", "golpe-climax", -13, "sale el shaker nuevo", 1.2],
    ["hola", "pop-1", -12, "¡hola!"],
    ["lavado", "campanilla", -14, "recién lavado"],
    ["giran", "whoosh-2", -15, "se giran"],
    ["cambiar", "pop-3", -14, "día 7"],
    ["hueles", "boing", -15, "hueles"],
    ["consejo", "pop-1", -11, "consejo"],
    ["limpio", "pop-2", -14, "fila limpio"],
    ["feliz", "pop-2", -14, "fila feliz"],
    ["batido", "pop-3", -14, "fila lávalo"],
    [["equipo", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "VOTAR"],
  ],
};
