// Vídeo viral 130: «La creatina responde: ¿Y con zumo?» (la pregunta que ponía de ejemplo la llamada del 125).
// La creatina contesta en la encimera de la cocina: con zumo, ¡pues claro! (un vaso de zumo, su cacito de tres gramos,
// lo remueves y te lo bebes). Rubén pregunta si puede dejarlo preparado para mañana: eh… mejor no; prepáralo y
// bébetelo en el momento (y Rubén se lo bebe). Lo que cuenta: tres gramos cada día, con agua, leche o zumo.
// Sin promesas de salud. El vaso de zumo es un prop nuevo del motor común.
const BX = 5750; // la creatina, en la encimera
const FX = 6060; // el vaso de zumo
const RX = 6400; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y = [5900, 1300, 1.25]; // la creatina y el vaso
const W = [6080, 1250, 1.0]; // la creatina, el vaso y Rubén
const E = [5900, 1300, 1.25]; // «eh… mejor no»
const P = [6080, 1250, 1.0]; // prepáralo y bébetelo
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 130,
  palabras: {
    pues: ["Pues"], un: ["Un"], vaso: ["vaso"], mi: ["mi"], cacito: ["cacito"], lo1: ["lo", 1], remueves: ["remueves"], y2: ["y", 2], bebes: ["bebes"],
    y3: ["Y", 3], dejo: ["dejo"], manana: ["mañana"], eh: ["Eh"], mejor: ["mejor"], no1: ["no", 1], preparalo: ["Prepáralo"], y4: ["y", 4],
    bebetelo: ["bébetelo"], momento: ["momento"], lo4: ["Lo", 4], tres2: ["tres", 2], con2: ["con", 2], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["zumo", "claro", "vaso", "cacito", "tres", "gramos", "remueves", "bebes", "preparado", "manana", "mejor", "no", "preparalo", "bebetelo",
    "momento", "cuenta", "dia", "agua", "leche", "duda", "comenta"],

  cam: [
    ...plano(0, ["un", -0.01], C1, true),
    ...plano("un", ["y3", -0.01], Y),
    ...plano("y3", ["eh", -0.01], W),
    ...plano("eh", ["preparalo", -0.01], E),
    ...plano("preparalo", ["lo4", -0.01], P),
    [["lo4", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo4", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["pues", 0.05, 2], ["eh", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["y3", -0.02]], [["eh", -0.02], ["preparalo", -0.02]], [["lo4", -0.02], null]],
      habla: [[["y3", -0.05], ["manana", 0.6]]],
      pose: [[0, "senala"], [["preparalo", 0], "senala"], [["preparalo", 0.2], "reposo", "io"], [["bebetelo", -0.05], "reposo"], [["bebetelo", 0.15], "batido", "io"]],
      gesto: [[0, "ceja"], ["preparalo", "sonrisa"], ["bebetelo", "orgullo"]],
      mira: [[0, 0.6, 0.3], ["preparalo", 0.6, 0.3], ["bebetelo", 0.5, -0.4]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta las preguntas
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6, 7],
      saltos: ["pues", "bebes", "bebetelo"],
      emo: [[0, "alegre"], ["pues", "feliz"], ["un", "alegre"], ["bebes", "feliz"], ["y3", "alegre"], ["manana", "sorpresa"], ["mejor", "seria"],
        ["preparalo", "alegre"], ["bebetelo", "feliz"], ["lo4", "seria"], ["con2", "alegre"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["pues", "arriba"], ["un", "senala"], ["lo1", "jarras"], ["y2", "arriba"], ["y3", "jarras"], ["eh", "abiertos"], ["mejor", "dedo"],
        ["preparalo", "senala"], ["bebetelo", "arriba"], ["lo4", "dedo"], ["con2", "abiertos"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["un", 1, 0.3], ["y3", 1, -0.1], ["eh", 0.6, 0.3], ["mejor", 0, 0.2], ["preparalo", 1, 0], ["lo4", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["pues", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y con zumo?"], size: 60, w: 640 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡PUES CLARO!", icono: "check-circle", color: "#16A34A", t0: "pues", t1: ["un", -0.25], size: 56, w: 600 },
    // el vaso de zumo, el cacito, remover… y te lo bebes
    { tipo: "prop", que: "vasoZumo", x: FX, y: 1500, s: 1.1, t0: "vaso", t1: ["bebetelo", 0] },
    { tipo: "cacitos", x: FX, y: 1290, t0: "cacito", t1: ["lo1", 0], n: 1, color: "#FFFFFF" },
    { tipo: "icono", x: FX, y: 1220, icono: "arrows-clockwise", color: "#1D6BFF", size: 96, tiembla: true, deco: true, t0: "lo1", t1: ["y2", -0.05] },
    { tipo: "icono", x: FX, y: 1220, icono: "check-circle", color: "#16A34A", size: 104, deco: true, t0: "y2", t1: ["y3", -0.05] },
    { tipo: "icono", x: FX + 130, y: 1310, icono: "sparkle", color: "#F59E0B", size: 70, deco: true, t0: "bebes", t1: ["y3", -0.05] },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "UN VASO DE ZUMO…", icono: "orange-slice", color: "#F59E0B", t0: "un", t1: ["mi", -0.05], size: 42, w: 620 },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "+ MI CACITO DE 3 g", icono: "plus-circle", color: "#1D6BFF", t0: "mi", t1: ["lo1", -0.05], size: 42, w: 640 },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "LO REMUEVES…", icono: "arrows-clockwise", color: "#0EA5E9", t0: "lo1", t1: ["y2", -0.05], size: 42, w: 520 },
    { tipo: "pildora", x: Y[0], y: 1000, texto: "…¡Y TE LO BEBES!", icono: "check-circle", color: "#16A34A", t0: "y2", t1: ["y3", -0.25], size: 42, w: 600 },
    // ¿y si lo dejo preparado para mañana?
    { tipo: "icono", x: FX, y: 1220, icono: "calendar-plus", color: "#6B7280", size: 96, deco: true, t0: "dejo", t1: ["preparalo", -0.05] },
    { tipo: "icono", x: FX + 120, y: 1150, icono: "moon", color: "#8B5CF6", size: 64, deco: true, t0: "manana", t1: ["eh", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "¿Y SI LO DEJO PARA MAÑANA?", icono: "calendar-plus", color: "#6B7280", t0: "y3", t1: ["eh", -0.25], size: 48, w: 880 },
    // eh… mejor no
    { tipo: "icono", x: FX + 60, y: 1150, icono: "x-circle", color: "#EF4444", size: 90, deco: true, t0: "mejor", t1: ["preparalo", -0.05] },
    { tipo: "icono", x: BX + 120, y: 1160, icono: "drop", color: "#38BDF8", size: 56, deco: true, t0: "eh", t1: ["preparalo", -0.05] },
    { tipo: "pildora", x: E[0], y: 1050, texto: "EH…", icono: "smiley-meh", color: "#F59E0B", t0: "eh", t1: ["mejor", -0.05], size: 42, w: 260 },
    { tipo: "pildora", x: E[0], y: 1050, texto: "¡MEJOR NO!", icono: "x-circle", color: "#EF4444", t0: "mejor", t1: ["preparalo", -0.25], size: 42, w: 440 },
    // prepáralo… y bébetelo en el momento (Rubén se lo bebe)
    { tipo: "cacitos", x: FX, y: 1290, t0: "preparalo", t1: ["y4", 0], n: 1, color: "#FFFFFF" },
    { tipo: "prop", que: "vasoZumo", quien: "ruben", t0: "bebetelo", t1: ["lo4", 0] },
    { tipo: "icono", x: 6000, y: 1120, icono: "timer", color: "#16A34A", size: 90, deco: true, t0: "momento", t1: ["lo4", -0.05] },
    { tipo: "pildora", x: P[0], y: 900, texto: "PREPÁRALO…", icono: "arrows-clockwise", color: "#1D6BFF", t0: "preparalo", t1: ["y4", -0.05], size: 52, w: 520 },
    { tipo: "pildora", x: P[0], y: 900, texto: "…Y BÉBETELO EN EL MOMENTO", icono: "timer", color: "#16A34A", t0: "y4", t1: ["lo4", -0.25], size: 48, w: 880 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo4", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres2", icono: "calendar-check", color: "#16A34A", texto: "3 g CADA DÍA", size: 54 },
      { t: "con2", icono: "drop", color: "#0EA5E9", texto: "CON AGUA, LECHE O ZUMO", size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si se me olvida?" },

  sfx: [
    ["pues", "pop-1", -15, "¡pues claro!"],
    ...["un", "y3", "eh", "preparalo"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["vaso", "pop-2", -14, "el vaso"],
    ["cacito", "pop-3", -15, "el cacito"],
    ["remueves", "whoosh-1", -17, "remover"],
    ["bebes", "campanilla", -14, "¡te lo bebes!"],
    ["dejo", "pop-2", -15, "el calendario"],
    [["eh", 0.05], "boing", -14, "eh…"],
    ["mejor", "pop-3", -14, "¡mejor no!"],
    [["preparalo", 0.1], "pop-2", -15, "el cacito"],
    ["bebetelo", "pop-1", -14, "se lo bebe"],
    ["momento", "click-2", -13, "el reloj"],
    [["lo4", 0.05], "pop-1", -12, "tarjeta"],
    ["tres2", "pop-2", -14, "fila"],
    ["con2", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
