// Vídeo viral 120: «La creatina responde: ¿Con agua o con leche?» (la pregunta que ponía de ejemplo la llamada del 115).
// Se plantea como un combate de boxeo en la encimera, con la creatina de árbitra: en una esquina, el vaso de agua
// (ligera, rápida y siempre a mano); en la otra, el vaso de leche (más cremosa, sabe a batido). ¿Quién gana? Las dos:
// con la creatina, las dos valen. Lo que cuenta: tres gramos cada día y tomarla al momento. Sin promesas de salud.
// El vaso de leche es un prop nuevo del motor común («vasoLeche»: el vaso de agua, con leche).
const BX = 5950; // la creatina, en el centro de la encimera
const AG = 5600; // el vaso de agua (esquina izquierda)
const LE = 6300; // el vaso de leche (esquina derecha)
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const G = [BX, 1300, 0.95]; // la encimera entera: el ring
const A = [AG + 40, 1350, 1.25]; // el agua
const L = [LE - 40, 1350, 1.25]; // la leche
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 120,
  palabras: {
    que1: ["Que", 1], combate: ["combate"], en1: ["En", 1], agua2: ["agua", 2], ligera: ["ligera"], rapida: ["rápida"], y1: ["y", 1],
    y2: ["Y", 2], leche2: ["leche", 2], mas: ["más"], cremosa: ["cremosa"], y3: ["y", 3], sabe: ["sabe"], y4: ["Y", 4], las1: ["Las", 1],
    conmigo: ["Conmigo"], lo: ["Lo"], tres: ["tres"], tomarme: ["tomarme"], otra2: ["Otra", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["agua", "leche", "combate", "esquina", "ligera", "rapida", "mano", "otra", "cremosa", "batido", "gana", "dos", "conmigo", "valen",
    "cuenta", "tres", "gramos", "dia", "tomarme", "momento", "duda", "comenta"],

  cam: [
    ...plano(0, ["en1", -0.01], G, true),
    ...plano("en1", ["y2", -0.01], A),
    ...plano("y2", ["y4", -0.01], L),
    ...plano("y4", ["lo", -0.01], G),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra2", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra2", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["combate", 0.05, 2], ["las1", 0.05, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: hace de árbitra
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["combate", "las1"],
      emo: [[0, "alegre"], ["combate", "feliz"], ["en1", "alegre"], ["y2", "alegre"], ["y4", "seria"], ["las1", "feliz"], ["lo", "seria"], ["tomarme", "alegre"],
        ["otra2", "alegre"]],
      brazos: [[0, "jarras"], ["combate", "arriba"], ["en1", "izq"], ["y2", "senala"], ["y4", "dedo"], ["las1", "abiertos"], ["conmigo", "posa"], ["lo", "dedo"],
        ["tomarme", "arriba"], ["otra2", "saludo"]],
      saluda: [[["otra2", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["en1", -1, 0], ["y2", 1, 0], ["y4", 0, 0.2], ["las1", 0, 0.2], ["lo", 0.3, -0.6], ["otra2", 0, 0.2]],
    },
    { tipo: "prop", que: "vaso", x: AG, y: 1500, s: 1.3, t0: -1 },
    { tipo: "prop", que: "vasoLeche", x: LE, y: 1500, s: 1.3, t0: -1 },
    { tipo: "icono", x: AG, y: 1170, icono: "boxing-glove", color: "#1D6BFF", size: 100, rot: -20, deco: true, t0: "combate", t1: ["en1", -0.05] },
    { tipo: "icono", x: LE, y: 1170, icono: "boxing-glove", color: "#EF4444", size: 100, rot: 20, deco: true, t0: "combate", t1: ["en1", -0.05] },
    { tipo: "icono", x: AG - 165, y: 1330, icono: "feather", color: "#38BDF8", size: 80, deco: true, t0: "ligera", t1: ["y2", -0.05] },
    { tipo: "icono", x: AG + 165, y: 1330, icono: "lightning", color: "#F59E0B", size: 80, deco: true, t0: "rapida", t1: ["y2", -0.05] },
    { tipo: "icono", x: LE + 165, y: 1330, icono: "cloud", color: "#F4F4F0", size: 84, deco: true, t0: "cremosa", t1: ["y4", -0.05] },
    { tipo: "prop", que: "batido", x: LE - 165, y: 1500, s: 1.1, t0: "sabe", t1: ["y4", -0.05] },
    { tipo: "icono", x: AG, y: 1180, icono: "trophy", color: "#F59E0B", size: 100, deco: true, t0: "las1", t1: ["lo", -0.05] },
    { tipo: "icono", x: LE, y: 1180, icono: "trophy", color: "#F59E0B", size: 100, deco: true, t0: "las1", t1: ["lo", -0.05] },
    { tipo: "pildora", x: G[0], y: 900, texto: "¿CON AGUA O CON LECHE?", icono: "question", color: "#6B7280", t0: -1, t1: ["que1", -0.05], size: 54, w: 940 },
    { tipo: "pildora", x: G[0], y: 900, texto: "¡QUE EMPIECE EL COMBATE!", icono: "boxing-glove", color: "#EF4444", t0: "que1", t1: ["en1", -0.25], size: 52, w: 960 },
    { tipo: "pildora", x: A[0], y: 1100, texto: "EN ESTA ESQUINA…", icono: "arrow-fat-left", color: "#1D6BFF", t0: "en1", t1: ["agua2", -0.05], size: 40, w: 600 },
    { tipo: "pildora", x: A[0], y: 1100, texto: "…¡EL AGUA!", icono: "drop", color: "#1D6BFF", t0: "agua2", t1: ["ligera", -0.05], size: 40, w: 420 },
    { tipo: "pildora", x: A[0], y: 1100, texto: "LIGERA, RÁPIDA…", icono: "feather", color: "#0EA5E9", t0: "ligera", t1: ["y1", -0.05], size: 40, w: 560 },
    { tipo: "pildora", x: A[0], y: 1100, texto: "…Y SIEMPRE A MANO", icono: "hand-grabbing", color: "#0EA5E9", t0: "y1", t1: ["y2", -0.25], size: 40, w: 640 },
    { tipo: "pildora", x: L[0], y: 1100, texto: "Y EN ESTA OTRA…", icono: "arrow-fat-right", color: "#EF4444", t0: "y2", t1: ["leche2", -0.05], size: 40, w: 560 },
    { tipo: "pildora", x: L[0], y: 1100, texto: "…¡LA LECHE!", icono: "pint-glass", color: "#EF4444", t0: "leche2", t1: ["mas", -0.05], size: 40, w: 440 },
    { tipo: "pildora", x: L[0], y: 1100, texto: "MÁS CREMOSA…", icono: "cloud", color: "#8B5CF6", t0: "mas", t1: ["y3", -0.05], size: 40, w: 500 },
    { tipo: "pildora", x: L[0], y: 1100, texto: "…Y SABE A BATIDO", icono: "pint-glass", color: "#8B5CF6", t0: "y3", t1: ["y4", -0.25], size: 40, w: 620 },
    { tipo: "pildora", x: G[0], y: 900, texto: "¿Y QUIÉN GANA?", icono: "ranking", color: "#6B7280", t0: "y4", t1: ["las1", -0.05], size: 56, w: 660 },
    { tipo: "pildora", x: G[0], y: 900, texto: "¡LAS DOS!", icono: "trophy", color: "#F59E0B", t0: "las1", t1: ["conmigo", -0.05], size: 58, w: 480 },
    { tipo: "pildora", x: G[0], y: 900, texto: "CONMIGO, LAS DOS VALEN", icono: "check-circle", color: "#16A34A", t0: "conmigo", t1: ["lo", -0.05], size: 52, w: 940 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra2", cierra: ["otra2", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres", icono: "calendar-check", color: "#16A34A", texto: "3 g CADA DÍA", size: 54 },
      { t: "tomarme", icono: "timer", color: "#F59E0B", texto: "TÓMAME AL MOMENTO", size: 54 },
    ],
  },
  cta: { t: ["otra2", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con yogur?" },

  sfx: [
    ["que1", "pop-1", -15, "que empiece"],
    [["combate", 0.05], "campanilla", -12, "la campana"],
    [["combate", 0.1], "punch", -16, "guantes"],
    ...["en1", "y2", "y4"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["agua2", "pop-2", -14, "el agua"],
    ["ligera", "pop-3", -16, "ligera"],
    ["rapida", "whoosh-1", -16, "rápida"],
    ["leche2", "pop-2", -14, "la leche"],
    ["cremosa", "pop-3", -16, "cremosa"],
    ["sabe", "pop-1", -15, "sabe a batido"],
    ["y4", "pop-3", -15, "¿quién gana?"],
    [["las1", 0.05], "golpe-climax", -14, "¡las dos!", 1.0],
    ["conmigo", "campanilla", -15, "las dos valen"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres", "pop-2", -14, "fila"],
    ["tomarme", "pop-2", -14, "fila"],
    [["otra2", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
