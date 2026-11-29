// Vídeo viral 42: «El Armario · capítulo 9: duelo de shakers» (sigue al cap. 8). Shaker nuevo («soy nuevo y
// brillo») contra shaker viejo («tengo experiencia… y olor»), hasta que el flaco hace lo que nadie esperaba: ¡lava
// el shaker viejo! Ahora tiene dos. Mensaje: lavar el shaker. Pregunta final: ¿cuál es tu shaker favorito?
const G = [5930, 1180, 0.85];
const N = [6250, 1320, 1.7];
const V = [5900, 1320, 1.7];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -6 : 0), z * 1.04, "s"],
];
const SHAKER = { cuerpo: "#1D6BFF", borde: "#1550D8", tapa: "#111317", raya: "#2A2E35", banda: "#111317", texto: "SHAKER", sub: "IRON FUEL", subColor: "#8FD3FF" };
const NUEVO = { cuerpo: "#22C55E", borde: "#15803D", tapa: "#111317", raya: "#2A2E35", banda: "#111317", texto: "SHAKER", sub: "NUEVO", subColor: "#DCFCE7" };
const VIEJO_I = 2, NUEVO_I = 3;

export default {
  numero: 42,
  palabras: {
    anteriormente: ["Anteriormente"], hoy: ["Hoy"], duelo: ["duelo"], contra: ["contra"], yo3: ["Yo", 1], brillo: ["brillo"],
    y4: ["Y", 2], experiencia: ["experiencia"], olor: ["olor"], pero: ["Pero"], nadie: ["nadie"], lavo: ["Lavó"], vuelvo: ["Vuelvo"],
    limpio: ["limpio"], ahora: ["Ahora"], dos: ["dos"], casa: ["casa"], mochila: ["mochila"], cual: ["Cuál"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "duelo", "nuevo", "viejo", "brillo", "olor", "esperaba", "lavo", "limpio", "dos", "mochila", "favorito", "comenta"],

  cam: [
    ...plano(0, ["yo3", -0.01], G, true),
    ...plano("yo3", ["y4", -0.01], N),
    ...plano("y4", ["pero", -0.01], V),
    ...plano("pero", ["vuelvo", -0.01], G),
    ...plano("vuelvo", ["ahora", -0.01], V),
    [["ahora", 0], 5930, 1180, 0.85, "step"],
    [["cual", -0.3], 5930, 1176, 0.87, "s"],
    [["cual", 0.1], 6000, 1139, 0.88, "io3"],
    [["fin", 0.5], 6000, 1138, 0.9, "s"],
  ],
  sacudidas: [["duelo", 0.05, 8], ["lavo", 0.05, 8]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5600, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 5, 6, 8],
      emo: [[0, "alegre"], ["duelo", "seria"], ["nadie", "sorpresa"], ["lavo", "feliz"], ["cual", "alegre"]],
      brazos: [[0, "abajo"], ["duelo", "abiertos"], ["contra", "abajo"], ["lavo", "arriba"], ["ahora", "abajo"], ["cual", "saludo"]],
      saluda: [[["cual", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["duelo", 1, 0], ["cual", 0, 0.2]],
    },
    {
      tipo: "botevivo", x: 5930, y: 1500, s: 0.7, alto: 90, t0: -1, lineas: [4, 7], diseno: SHAKER,
      saltos: ["vuelvo", ["vuelvo", 0.45]],
      emo: [[0, "seria"], ["duelo", "enfadada"], ["experiencia", "alegre"], ["olor", "feliz"], ["nadie", "sorpresa"], ["lavo", "feliz"]],
      brazos: [[0, "jarras"], ["duelo", "jarras"], ["experiencia", "posa"], ["lavo", "arriba"], ["ahora", "abajo"], ["cual", "saludo"]],
      mira: [[0, 1, 0], ["lavo", 0, 0.2], ["ahora", 1, 0]],
    },
    {
      tipo: "botevivo", x: 6260, y: 1500, s: 0.7, alto: 90, t0: -1, lineas: [3], diseno: NUEVO,
      saltos: ["brillo"],
      emo: [[0, "alegre"], ["duelo", "enfadada"], ["yo3", "feliz"], ["olor", "aburrida"], ["nadie", "sorpresa"], ["ahora", "alegre"]],
      brazos: [[0, "abajo"], ["duelo", "jarras"], ["yo3", "posa"], ["olor", "abajo"], ["lavo", "abiertos"], ["ahora", "abajo"], ["cual", "saludo"]],
      mira: [[0, -1, 0], ["lavo", -1, 0]],
    },
    { tipo: "olor", bote: VIEJO_I, dy: -40, t0: -1, t1: "lavo", escala: 1.0 },
    { tipo: "brillos", bote: NUEVO_I, t0: "brillo", t1: ["y4", 0] },
    { tipo: "brillos", bote: VIEJO_I, t0: "lavo", t1: ["ahora", 0.5] },
    { tipo: "flash", x: 5930, y: 1350, t0: "lavo" },
    { tipo: "pildora", x: 5930, y: 820, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["hoy", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: 6095, y: 1080, texto: "DUELO", icono: "sword", color: "#EF4444", t0: "duelo", t1: ["yo3", -0.05], size: 60 },
    { tipo: "pildora", x: 5930, y: 1000, texto: "¡LAVADO!", icono: "drop", color: "#1D6BFF", t0: "lavo", t1: ["vuelvo", -0.05], size: 60 },
    { tipo: "pildora", x: 5930, y: 820, texto: "1 EN CASA · 1 EN LA MOCHILA", icono: "check-circle", color: "#16A34A", t0: "dos", t1: ["cual", -0.05], size: 38 },
  ],
  cta: { t: ["cual", -0.05], siguenos: "comenta", x: 6000, y: 800, titulo: "¿CUÁL ES TU FAVORITO?", icono: "chat-circle-dots", boton: ["VOTAR", "VOTADO"], ejemplo: "¡el viejo, ya limpio!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ...["yo3", "y4", "pero", "vuelvo", "ahora"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["duelo", "golpe-climax", -12, "duelo", 1.2],
    ["brillo", "campanilla", -14, "brillo"],
    ["olor", "boing", -16, "olor"],
    ["nadie", "pop-2", -15, "nadie esperaba"],
    ["lavo", "golpe-climax", -12, "¡lavado!", 1.0],
    ["lavo", "campanilla", -13, "brillo"],
    ["dos", "pop-1", -13, "dos shakers"],
    [["cual", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "VOTAR"],
  ],
};
