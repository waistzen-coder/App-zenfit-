// Vídeo viral 150: «La creatina responde: ¿Y antes de entrenar?» (la pregunta que ponía de ejemplo la llamada del 145).
// ¡Pues claro!: antes, después o mientras te atas las zapatillas, como prefieras. Lo importante es no saltarte ningún
// día. Rubén: «¿Y los días que no entreno?». «¡También! Con el desayuno, con la comida… cuando mejor te acuerdes». Lo
// que cuenta: tres gramos al día, entrenes o no. Sin promesas de salud (solo la cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const TX = 5990, OX = 6180, NX = 6370; // antes, después y las zapatillas (los iconos)
const RX = 6400; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [6050, 1300, 1.1]; // la creatina y los tres momentos
const W = [6080, 1250, 0.95]; // la creatina y Rubén
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 150,
  palabras: {
    claro: ["claro"], antes2: ["Antes", 2], despues: ["después"], mientras: ["mientras"], zapatillas: ["zapatillas"], como: ["Como"],
    lo1: ["Lo", 1], no1: ["no", 1], ningun: ["ningún"], y2: ["Y", 2], entreno: ["entreno"], tambien: ["También"], desayuno: ["desayuno"],
    comida: ["comida"], cuando: ["cuando"], lo2: ["Lo", 2], tres: ["tres"], entrenes: ["entrenes"], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["antes", "entrenar", "claro", "despues", "mientras", "zapatillas", "prefieras", "importante", "saltarte", "ningun", "dia", "dias",
    "entreno", "tambien", "desayuno", "comida", "acuerdes", "cuenta", "tres", "gramos", "entrenes", "duda", "comenta"],

  cam: [
    ...plano(0, ["antes2", -0.01], C1, true),
    ...plano("antes2", ["y2", -0.01], Y2),
    ...plano("y2", ["lo2", -0.01], W),
    [["lo2", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo2", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["claro", 0.05, 2], ["tambien", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["y2", -0.02]], [["lo2", -0.02], null]],
      habla: [[["y2", -0.05], ["entreno", 0.6]]],
      pose: [[0, "explica"], [["tambien", 0], "explica"], [["tambien", 0.25], "alto", "io"], [["desayuno", 0], "alto"], [["desayuno", 0.3], "reposo", "io"]],
      gesto: [[0, "ceja"], ["tambien", "sonrisa"]],
      mira: [[0, 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["claro", "tambien", "tres"],
      emo: [[0, "alegre"], ["claro", "feliz"], ["antes2", "alegre"], ["como", "feliz"], ["lo1", "seria"], ["ningun", "feliz"], ["y2", "alegre"],
        ["tambien", "feliz"], ["lo2", "seria"], ["tres", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["antes2", "senala"], ["como", "abiertos"], ["lo1", "dedo"], ["ningun", "arriba"], ["y2", "jarras"],
        ["tambien", "arriba"], ["desayuno", "senala"], ["lo2", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["antes2", 1, -0.3], ["lo1", 0.3, -0.2], ["y2", 1, -0.1], ["desayuno", 1, 0.3], ["lo2", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["claro", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y antes de entrenar?"], size: 58, w: 760 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡PUES CLARO!", icono: "check-circle", color: "#16A34A", t0: "claro", t1: ["antes2", -0.25], size: 54, w: 560 },
    // antes, después y mientras te atas las zapatillas
    { tipo: "icono", x: TX, y: 1250, icono: "hourglass-high", color: "#F59E0B", size: 120, deco: true, t0: "antes2", t1: ["y2", -0.05] },
    { tipo: "icono", x: OX, y: 1250, icono: "flag-checkered", color: "#1D6BFF", size: 120, deco: true, t0: "despues", t1: ["y2", -0.05] },
    { tipo: "icono", x: NX, y: 1250, icono: "sneaker", color: "#EF4444", size: 120, deco: true, t0: "zapatillas", t1: ["y2", -0.05] },
    { tipo: "icono", x: OX, y: 1420, icono: "calendar-check", color: "#16A34A", size: 110, deco: true, t0: "ningun", t1: ["y2", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "ANTES…", icono: "hourglass-high", color: "#F59E0B", t0: "antes2", t1: ["despues", -0.05], size: 48, w: 420 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…DESPUÉS…", icono: "flag-checkered", color: "#1D6BFF", t0: "despues", t1: ["mientras", -0.05], size: 48, w: 520 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…O MIENTRAS TE ATAS…", icono: "sneaker", color: "#EF4444", t0: "mientras", t1: ["zapatillas", -0.05], size: 46, w: 780 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…¡LAS ZAPATILLAS!", icono: "sneaker", color: "#EF4444", t0: "zapatillas", t1: ["como", -0.05], size: 46, w: 700 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "COMO PREFIERAS", icono: "thumbs-up", color: "#16A34A", t0: "como", t1: ["lo1", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "LO IMPORTANTE…", icono: "warning", color: "#1D6BFF", t0: "lo1", t1: ["no1", -0.05], size: 48, w: 630 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…NO SALTARTE…", icono: "calendar-x", color: "#EF4444", t0: "no1", t1: ["ningun", -0.05], size: 48, w: 620 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…¡NINGÚN DÍA!", icono: "calendar-check", color: "#16A34A", t0: "ningun", t1: ["y2", -0.25], size: 48, w: 600 },
    // con el desayuno o con la comida
    { tipo: "prop", que: "taza", x: 5960, y: 1500, s: 1.0, t0: "desayuno", t1: ["lo2", 0] },
    { tipo: "prop", que: "bolCereales", x: 6070, y: 1500, s: 0.9, t0: "desayuno", t1: ["lo2", 0] },
    { tipo: "prop", que: "sarten", x: 6220, y: 1500, s: 0.8, t0: "comida", t1: ["lo2", 0] },
    { tipo: "icono", x: RX - 170, y: 1040, icono: "calendar-x", color: "#6B7280", size: 90, deco: true, t0: "entreno", t1: ["tambien", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "«¿Y SI NO ENTRENO?»", icono: "calendar-x", color: "#6B7280", t0: "y2", t1: ["tambien", -0.05], size: 52, w: 740 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡TAMBIÉN!", icono: "check-circle", color: "#16A34A", t0: "tambien", t1: ["desayuno", -0.05], size: 54, w: 440 },
    { tipo: "pildora", x: W[0], y: 900, texto: "CON EL DESAYUNO…", icono: "coffee", color: "#F97316", t0: "desayuno", t1: ["comida", -0.05], size: 52, w: 740 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…CON LA COMIDA…", icono: "fork-knife", color: "#F97316", t0: "comida", t1: ["cuando", -0.05], size: 52, w: 720 },
    { tipo: "pildora", x: W[0], y: 900, texto: "CUANDO MEJOR TE ACUERDES", icono: "lightbulb", color: "#1D6BFF", t0: "cuando", t1: ["lo2", -0.25], size: 50, w: 960 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo2", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres", icono: "calendar-check", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "entrenes", icono: "barbell", color: "#1D6BFF", texto: "ENTRENES O NO", size: 58 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con el batido?" },

  sfx: [
    ["claro", "pop-1", -15, "¡claro!"],
    ...["antes2", "y2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["antes2", "pop-2", -15, "antes"],
    ["despues", "pop-2", -15, "después"],
    ["zapatillas", "pop-2", -15, "las zapatillas"],
    ["como", "campanilla", -16, "como prefieras"],
    ["ningun", "pop-3", -15, "ningún día"],
    ["tambien", "pop-1", -15, "¡también!"],
    ["desayuno", "pop-3", -16, "el desayuno"],
    ["comida", "pop-3", -16, "la comida"],
    [["lo2", 0.05], "pop-1", -12, "tarjeta"],
    ["tres", "pop-2", -14, "fila"],
    ["entrenes", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
