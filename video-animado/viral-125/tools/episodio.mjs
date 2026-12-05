// Vídeo viral 125: «La creatina responde: ¿Y con yogur?» (la pregunta que ponía de ejemplo la llamada del 120).
// La creatina contesta en la encimera de la cocina: con yogur, ¡pues claro! (un yogur, su cacito de tres gramos, lo
// remueves bien y listo). Rubén aprovecha para preguntar más: ¿y con cereales? También. ¿Y en la tortilla? Eh… mejor
// no. Lo que cuenta: tres gramos cada día y que no se te olvide. Sin promesas de salud.
// El yogur, el bol de cereales y la sartén con tortilla son props nuevos del motor común.
const BX = 5750; // la creatina, en la encimera
const FX = 6060; // donde van apareciendo el yogur, los cereales y la sartén
const RX = 6400; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y = [5900, 1300, 1.25]; // la creatina y el yogur
const W = [6080, 1250, 1.0]; // la creatina, la comida y Rubén
const E = [5900, 1300, 1.25]; // «eh… mejor no»
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 125,
  palabras: {
    pues: ["Pues"], un: ["Un"], yogur2: ["yogur", 2], mi: ["mi"], cacito: ["cacito"], lo1: ["lo", 1], remueves: ["remueves"], y2: ["y", 2], listo: ["listo"],
    y3: ["Y", 3], cereales: ["cereales"], tambien: ["También"], y4: ["Y", 4], tortilla: ["tortilla"], eh: ["Eh"], mejor: ["mejor"], no1: ["no", 1],
    lo2: ["Lo", 2], tres2: ["tres", 2], que2: ["que", 2], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["yogur", "claro", "cacito", "tres", "gramos", "remueves", "bien", "listo", "cereales", "tambien", "tortilla", "mejor", "no", "cuenta", "dia",
    "olvide", "duda", "comenta"],

  cam: [
    ...plano(0, ["un", -0.01], C1, true),
    ...plano("un", ["y3", -0.01], Y),
    ...plano("y3", ["eh", -0.01], W),
    ...plano("eh", ["lo2", -0.01], E),
    [["lo2", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo2", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["pues", 0.05, 2], ["eh", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["y3", -0.02]], [["eh", -0.02], null]],
      habla: [[["y3", -0.05], ["cereales", 0.6]], [["y4", -0.05], ["tortilla", 0.6]]],
      pose: [[0, "senala"], [["tambien", 0], "senala"], [["tambien", 0.2], "reposo", "io"], [["y4", 0], "reposo"], [["y4", 0.2], "explica", "back"]],
      gesto: [[0, "sonrisa"], ["tambien", "wow"], ["y4", "ceja"]],
      mira: [[0, 0.6, 0.3], ["tambien", 0.8, 0.1], ["y4", 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta las preguntas
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 6, 7, 8],
      saltos: ["pues", "listo", "tambien"],
      emo: [[0, "alegre"], ["pues", "feliz"], ["un", "alegre"], ["listo", "feliz"], ["y3", "alegre"], ["tambien", "feliz"], ["y4", "alegre"], ["tortilla", "sorpresa"],
        ["mejor", "seria"], ["lo2", "seria"], ["que2", "alegre"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["pues", "arriba"], ["un", "senala"], ["lo1", "jarras"], ["y2", "arriba"], ["y3", "jarras"], ["tambien", "arriba"], ["y4", "jarras"],
        ["eh", "abiertos"], ["mejor", "dedo"], ["lo2", "dedo"], ["que2", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["un", 1, 0.3], ["y3", 1, -0.1], ["eh", 0.6, 0.3], ["mejor", 0, 0.2], ["lo2", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["pues", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y con yogur?"], size: 60, w: 640 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡PUES CLARO!", icono: "check-circle", color: "#16A34A", t0: "pues", t1: ["un", -0.25], size: 56, w: 600 },
    // el yogur, el cacito, remover… y listo
    { tipo: "prop", que: "yogur", x: FX, y: 1500, s: 1.3, t0: "yogur2", t1: ["y3", 0] },
    { tipo: "cacitos", x: FX, y: 1420, t0: "cacito", t1: ["lo1", 0], n: 1, color: "#FFFFFF" },
    { tipo: "icono", x: FX, y: 1240, icono: "arrows-clockwise", color: "#1D6BFF", size: 96, tiembla: true, deco: true, t0: "lo1", t1: ["y2", -0.05] },
    { tipo: "icono", x: FX, y: 1230, icono: "check-circle", color: "#16A34A", size: 104, deco: true, t0: "y2", t1: ["y3", -0.05] },
    { tipo: "icono", x: FX + 130, y: 1320, icono: "sparkle", color: "#F59E0B", size: 70, deco: true, t0: "listo", t1: ["y3", -0.05] },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "UN YOGUR…", icono: "bowl-food", color: "#E85D75", t0: "yogur2", t1: ["mi", -0.05], size: 42, w: 420 },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "+ MI CACITO DE 3 g", icono: "plus-circle", color: "#1D6BFF", t0: "mi", t1: ["lo1", -0.05], size: 42, w: 640 },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "LO REMUEVES BIEN…", icono: "arrows-clockwise", color: "#0EA5E9", t0: "lo1", t1: ["y2", -0.05], size: 42, w: 660 },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "…¡Y LISTO!", icono: "check-circle", color: "#16A34A", t0: "y2", t1: ["y3", -0.25], size: 42, w: 420 },
    // ¿y con cereales? ¿y en la tortilla?
    { tipo: "prop", que: "bolCereales", x: FX, y: 1500, s: 1.2, t0: "y3", t1: ["y4", 0] },
    { tipo: "prop", que: "sarten", x: FX - 30, y: 1500, s: 1.1, t0: "y4", t1: ["lo2", 0] },
    { tipo: "icono", x: FX, y: 1270, icono: "check-circle", color: "#16A34A", size: 96, deco: true, t0: "tambien", t1: ["y4", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "¿Y CON CEREALES?", icono: "bowl-food", color: "#6B7280", t0: "y3", t1: ["tambien", -0.05], size: 52, w: 760 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡TAMBIÉN!", icono: "thumbs-up", color: "#16A34A", t0: "tambien", t1: ["y4", -0.05], size: 56, w: 520 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¿Y EN LA TORTILLA?", icono: "egg", color: "#6B7280", t0: "y4", t1: ["eh", -0.25], size: 52, w: 820 },
    // eh… mejor no
    { tipo: "icono", x: FX - 30, y: 1290, icono: "x-circle", color: "#EF4444", size: 110, deco: true, t0: "mejor", t1: ["lo2", -0.05] },
    { tipo: "icono", x: BX + 120, y: 1160, icono: "drop", color: "#38BDF8", size: 56, deco: true, t0: "eh", t1: ["lo2", -0.05] },
    { tipo: "pildora", x: E[0], y: 1050, texto: "EH…", icono: "smiley-meh", color: "#F59E0B", t0: "eh", t1: ["mejor", -0.05], size: 42, w: 260 },
    { tipo: "pildora", x: E[0], y: 1050, texto: "¡MEJOR NO!", icono: "x-circle", color: "#EF4444", t0: "mejor", t1: ["lo2", -0.25], size: 42, w: 440 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo2", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres2", icono: "calendar-check", color: "#16A34A", texto: "3 g CADA DÍA", size: 54 },
      { t: "que2", icono: "bell-ringing", color: "#F59E0B", texto: "QUE NO SE TE OLVIDE", size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con zumo?" },

  sfx: [
    ["pues", "pop-1", -15, "¡pues claro!"],
    ...["un", "y3", "eh"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["yogur2", "pop-2", -14, "el yogur"],
    ["cacito", "pop-3", -15, "el cacito"],
    ["remueves", "whoosh-1", -17, "remover"],
    ["listo", "campanilla", -14, "¡listo!"],
    [["y3", 0.05], "pop-2", -14, "los cereales"],
    ["tambien", "pop-1", -14, "¡también!"],
    [["y4", 0.05], "pop-2", -14, "la sartén"],
    [["eh", 0.05], "boing", -14, "eh…"],
    ["mejor", "pop-3", -14, "¡mejor no!"],
    [["lo2", 0.05], "pop-1", -12, "tarjeta"],
    ["tres2", "pop-2", -14, "fila"],
    ["que2", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
