// Vídeo viral 155: «La creatina responde: ¿Y con el batido?» (la pregunta que ponía de ejemplo la llamada del 150).
// ¡Claro que sí!: en el batido, en un vaso de agua o con leche, como más te guste. Yo no cambio: tres gramos y a
// remover bien. Rubén: «¿Y si se queda en el fondo?». «¡Pues remueve otra vez… y bébetelo todo!». Lo que cuenta: tres
// gramos al día, todos los días. Sin promesas de salud (solo la cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const TX = 5940, OX = 6090, NX = 6240; // el batido, el vaso de agua y el vaso de leche
const RX = 6440; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [6050, 1300, 1.1]; // la creatina y las tres bebidas
const W = [6080, 1250, 0.95]; // la creatina y Rubén
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 155,
  palabras: {
    claro: ["Claro"], en1: ["En", 1], batido2: ["batido", 2], en2: ["en", 2], vaso: ["vaso"], o: ["o"], leche: ["leche"], como: ["Como"],
    yo: ["Yo"], tres1: ["tres", 1], y2: ["y", 2], remover: ["remover"], y3: ["Y", 3], fondo: ["fondo"], pues: ["Pues"], remueve: ["remueve"],
    y4: ["y", 4], bebetelo: ["bébetelo"], lo: ["Lo"], tres2: ["tres", 2], todos: ["todos"], otra: ["Otra", 2], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["batido", "claro", "vaso", "agua", "leche", "guste", "cambio", "tres", "gramos", "remover", "bien", "queda", "fondo", "remueve",
    "bebetelo", "todo", "cuenta", "dia", "todos", "dias", "duda", "comenta"],

  cam: [
    ...plano(0, ["en1", -0.01], C1, true),
    ...plano("en1", ["y3", -0.01], Y2),
    ...plano("y3", ["lo", -0.01], W),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["claro", 0.05, 2], ["pues", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["y3", -0.02]], [["lo", -0.02], null]],
      habla: [[["y3", -0.05], ["fondo", 0.6]]],
      pose: [[0, "explica"], [["pues", 0], "explica"], [["pues", 0.25], "alto", "io"], [["bebetelo", 0], "alto"], [["bebetelo", 0.3], "reposo", "io"]],
      gesto: [[0, "ceja"], ["pues", "sonrisa"]],
      mira: [[0, 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["claro", "pues", "tres2"],
      emo: [[0, "alegre"], ["claro", "feliz"], ["en1", "alegre"], ["como", "feliz"], ["yo", "seria"], ["remover", "feliz"], ["y3", "alegre"],
        ["pues", "feliz"], ["lo", "seria"], ["tres2", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["en1", "senala"], ["como", "abiertos"], ["yo", "dedo"], ["remover", "arriba"], ["y3", "jarras"],
        ["pues", "arriba"], ["remueve", "senala"], ["lo", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["en1", 1, -0.3], ["yo", 0.3, -0.2], ["y3", 1, -0.1], ["remueve", 1, 0.3], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["claro", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y con el batido?"], size: 58, w: 760 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡CLARO QUE SÍ!", icono: "check-circle", color: "#16A34A", t0: "claro", t1: ["en1", -0.25], size: 54, w: 600 },
    // en el batido, en un vaso de agua o con leche
    { tipo: "prop", que: "batido", x: TX, y: 1500, s: 1.0, t0: "batido2", t1: ["lo", 0] },
    { tipo: "prop", que: "vaso", x: OX, y: 1500, s: 1.0, t0: "vaso", t1: ["fondo", -0.01] },
    { tipo: "prop", que: "vasoArena", x: OX, y: 1500, s: 1.0, t0: "fondo", t1: ["remueve", 0.3] },
    { tipo: "prop", que: "vaso", x: OX, y: 1500, s: 1.0, t0: ["remueve", 0.3], t1: ["lo", 0] },
    { tipo: "prop", que: "vasoLeche", x: NX, y: 1500, s: 1.0, t0: "leche", t1: ["lo", 0] },
    { tipo: "icono", x: OX, y: 1230, icono: "arrows-clockwise", color: "#1D6BFF", size: 100, deco: true, t0: "remover", t1: ["y3", -0.05] },
    { tipo: "icono", x: OX, y: 1230, icono: "arrows-clockwise", color: "#1D6BFF", size: 100, deco: true, t0: "remueve", t1: ["lo", -0.05] },
    { tipo: "icono", x: OX - 110, y: 1430, icono: "warning", color: "#F59E0B", size: 80, deco: true, t0: "fondo", t1: ["remueve", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "EN EL BATIDO…", icono: "barbell", color: "#1D6BFF", t0: "en1", t1: ["en2", -0.05], size: 48, w: 580 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…EN UN VASO DE AGUA…", icono: "drop", color: "#38BDF8", t0: "en2", t1: ["o", -0.05], size: 46, w: 760 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…O CON LECHE", icono: "coffee", color: "#F97316", t0: "o", t1: ["como", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "COMO MÁS TE GUSTE", icono: "thumbs-up", color: "#16A34A", t0: "como", t1: ["yo", -0.05], size: 48, w: 700 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "YO NO CAMBIO:", icono: "lock-simple", color: "#1D6BFF", t0: "yo", t1: ["tres1", -0.05], size: 48, w: 580 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "TRES GRAMOS…", icono: "scales", color: "#16A34A", t0: "tres1", t1: ["y2", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…¡Y A REMOVER BIEN!", icono: "arrows-clockwise", color: "#1D6BFF", t0: "y2", t1: ["y3", -0.25], size: 46, w: 720 },
    { tipo: "pildora", x: W[0], y: 900, texto: "«¿Y SI SE QUEDA…»", icono: "warning", color: "#6B7280", t0: "y3", t1: ["fondo", -0.05], size: 52, w: 720 },
    { tipo: "pildora", x: W[0], y: 900, texto: "«…EN EL FONDO?»", icono: "warning", color: "#F59E0B", t0: "fondo", t1: ["pues", -0.05], size: 52, w: 620 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡PUES REMUEVE OTRA VEZ…", icono: "arrows-clockwise", color: "#1D6BFF", t0: "pues", t1: ["y4", -0.05], size: 50, w: 880 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…¡Y BÉBETELO TODO!", icono: "check-circle", color: "#16A34A", t0: "y4", t1: ["lo", -0.25], size: 52, w: 740 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres2", icono: "scales", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "todos", icono: "calendar-check", color: "#1D6BFF", texto: "TODOS LOS DÍAS", size: 58 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si se me olvida un día?" },

  sfx: [
    ["claro", "pop-1", -15, "¡claro!"],
    ...["en1", "y3"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["batido2", "pop-2", -15, "el batido"],
    ["vaso", "pop-2", -15, "el vaso"],
    ["leche", "pop-2", -15, "la leche"],
    ["como", "campanilla", -16, "como más te guste"],
    ["remover", "whoosh-1", -17, "remover"],
    ["fondo", "pop-3", -15, "el fondo"],
    ["pues", "pop-1", -15, "¡pues!"],
    ["remueve", "whoosh-1", -16, "remueve"],
    ["bebetelo", "campanilla", -16, "todo"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres2", "pop-2", -14, "fila"],
    ["todos", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
