// Vídeo viral 160: «La creatina responde: ¿Y los días de descanso?». (La cola traía «¿Y si se me olvida un día?», pero
// ya salió dos veces: «¿Y si me salto un día?» y el 135.) ¡También!: hoy no entrenas, pero yo no descanso: tres gramos,
// como siempre. Con el desayuno o con la comida, cuando te venga bien. Rubén, con cara de domingo: «¿Ni el domingo?».
// «¡Ni el domingo! Tú descansas… yo no». Lo que cuenta: tres gramos al día, todos los días. Sin promesas de salud (solo
// la cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const VX = 5920, TX = 6040, KX = 6160, SX = 6280; // el vaso de agua, la taza, el bol de cereales y la sartén
const RX = 6380; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [6000, 1300, 1.1]; // la creatina y el desayuno
const W = [6100, 1250, 0.95]; // la creatina y Rubén
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 160,
  palabras: {
    tambien: ["También"], hoy: ["Hoy"], pero: ["pero"], yo1: ["yo", 1], tres1: ["tres", 1], como: ["como"], con1: ["Con", 1], desayuno: ["desayuno"],
    o: ["o"], comida: ["comida"], cuando: ["cuando"], ni1: ["Ni", 1], domingo1: ["domingo", 1], ni2: ["Ni", 2], tu: ["Tú"], yo2: ["yo", 2],
    lo: ["Lo"], tres2: ["tres", 2], todos: ["todos"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["dias", "descanso", "tambien", "hoy", "entrenas", "descanso", "tres", "gramos", "siempre", "desayuno", "comida", "venga", "domingo",
    "descansas", "cuenta", "dia", "todos", "duda", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], C1, true),
    ...plano("hoy", ["ni1", -0.01], Y2),
    ...plano("ni1", ["lo", -0.01], W),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["tambien", 0.05, 2], ["ni2", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["ni1", -0.02]], [["lo", -0.02], null]],
      habla: [[["ni1", -0.05], ["domingo1", 0.6]]],
      pose: [[0, "batido"]],
      gesto: [[0, "cansado"], ["ni2", "wow"], ["tu", "dormido"]],
      mira: [[0, 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["tambien", "ni2", "tres2"],
      emo: [[0, "alegre"], ["tambien", "feliz"], ["hoy", "alegre"], ["pero", "seria"], ["tres1", "feliz"], ["con1", "alegre"], ["cuando", "feliz"],
        ["ni1", "alegre"], ["ni2", "feliz"], ["tu", "alegre"], ["yo2", "seria"], ["lo", "seria"], ["tres2", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["tambien", "arriba"], ["hoy", "abiertos"], ["pero", "dedo"], ["tres1", "senala"], ["con1", "senala"], ["cuando", "abiertos"],
        ["ni1", "jarras"], ["ni2", "arriba"], ["tu", "senala"], ["yo2", "dedo"], ["lo", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["hoy", 0.3, -0.2], ["tres1", 1, -0.1], ["con1", 1, -0.3], ["ni1", 1, -0.1], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["tambien", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y los días de descanso?"], size: 54, w: 800 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡TAMBIÉN!", icono: "check-circle", color: "#16A34A", t0: "tambien", t1: ["hoy", -0.25], size: 58, w: 480 },
    // tres gramos, como siempre; con el desayuno o con la comida
    { tipo: "prop", que: "vaso", x: VX, y: 1500, s: 1.0, t0: "tres1", t1: ["lo", 0] },
    { tipo: "prop", que: "taza", x: TX, y: 1500, s: 1.1, t0: "desayuno", t1: ["ni1", -0.02] },
    { tipo: "prop", que: "bolCereales", x: KX, y: 1500, s: 1.0, t0: "desayuno", t1: ["ni1", -0.02] },
    { tipo: "prop", que: "sarten", x: SX, y: 1500, s: 0.9, t0: "comida", t1: ["ni1", -0.02] },
    // Rubén, con su café de domingo
    { tipo: "prop", que: "taza", quien: "ruben", t0: ["ni1", -0.02], t1: ["lo", -0.02] },
    { tipo: "zzz", quien: "ruben", dx: 60, dy: 150, t0: "tu", t1: ["lo", -0.05] },
    { tipo: "icono", x: RX - 20, y: 1080, icono: "calendar-blank", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: "domingo1", t1: ["ni2", -0.05] },
    { tipo: "icono", x: BX + 200, y: 1150, icono: "calendar-check", color: "#16A34A", size: 90, deco: true, t0: "ni2", t1: ["tu", -0.05] },
    { tipo: "icono", x: BX + 200, y: 1150, icono: "lightning", color: "#F59E0B", size: 90, deco: true, t0: "yo2", t1: ["lo", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "HOY NO ENTRENAS…", icono: "couch", color: "#6B7280", t0: "hoy", t1: ["pero", -0.05], size: 48, w: 660 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…PERO YO NO DESCANSO", icono: "lightning", color: "#F59E0B", t0: "pero", t1: ["tres1", -0.05], size: 46, w: 800 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "3 g, COMO SIEMPRE", icono: "scales", color: "#16A34A", t0: "tres1", t1: ["con1", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "CON EL DESAYUNO…", icono: "coffee", color: "#B8864B", t0: "con1", t1: ["o", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…O CON LA COMIDA…", icono: "fork-knife", color: "#F97316", t0: "o", t1: ["cuando", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…CUANDO TE VENGA BIEN", icono: "thumbs-up", color: "#16A34A", t0: "cuando", t1: ["ni1", -0.25], size: 46, w: 820 },
    { tipo: "pildora", x: W[0], y: 900, texto: "«¿NI EL DOMINGO?»", icono: "calendar-blank", color: "#6B7280", t0: "ni1", t1: ["ni2", -0.05], size: 52, w: 700 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡NI EL DOMINGO!", icono: "calendar-check", color: "#16A34A", t0: "ni2", t1: ["tu", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: W[0], y: 900, texto: "TÚ DESCANSAS…", icono: "couch", color: "#6B7280", t0: "tu", t1: ["yo2", -0.05], size: 52, w: 600 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…¡YO NO!", icono: "lightning", color: "#F59E0B", t0: "yo2", t1: ["lo", -0.25], size: 52, w: 400 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres2", icono: "scales", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "todos", icono: "calendar-check", color: "#1D6BFF", texto: "TODOS LOS DÍAS", size: 58 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con hielo?" },

  sfx: [
    ["tambien", "pop-1", -15, "¡también!"],
    ...["hoy", "ni1"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["pero", "pop-3", -16, "yo no descanso"],
    ["tres1", "pop-2", -15, "el vaso"],
    ["desayuno", "pop-2", -15, "el desayuno"],
    ["comida", "pop-2", -15, "la comida"],
    ["cuando", "campanilla", -16, "cuando te venga bien"],
    ["domingo1", "pop-3", -16, "¿ni el domingo?"],
    ["ni2", "pop-1", -15, "¡ni el domingo!"],
    [["tu", 0.1], "whoosh-1", -19, "a dormir"],
    ["yo2", "campanilla", -16, "¡yo no!"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres2", "pop-2", -14, "fila"],
    ["todos", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
