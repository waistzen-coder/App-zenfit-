// Vídeo viral 140: «La creatina responde: ¿Y en dos tomas?» (la pregunta que ponía de ejemplo la llamada del 135).
// ¡Claro que puedes!: medio cacito por la mañana (con la taza del desayuno) y otro medio por la tarde (con el batido).
// Pero ojo: entre los dos, tres gramos. Rubén: «¿y si me tomo seis, por si acaso?». «¡Eh, eh! Tres gramos al día… y
// si tienes dudas, pregunta a tu médico». Lo que cuenta: tres gramos cada día, en una toma o en dos. Sin promesas de
// salud (solo la cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const TX = 5990; // la taza del desayuno
const OX = 6180; // el batido de la tarde
const RX = 6400; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [5950, 1300, 1.1]; // la creatina, la taza y el batido
const W = [6080, 1250, 0.95]; // la creatina y Rubén
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 140,
  palabras: {
    claro: ["Claro"], medio1: ["Medio", 1], manana: ["mañana"], yotro: ["y", 2], medio2: ["medio", 2], tarde: ["tarde"], pero: ["Pero"],
    tres1: ["tres", 1], ysi: ["Y", 3], seis: ["seis"], acaso: ["acaso"], eh1: ["Eh", 1], tres2: ["Tres", 2], ydudas: ["y", 4], medico: ["médico"],
    lo: ["Lo"], tres3: ["tres", 3], en2: ["en", 2], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["dos", "tomas", "claro", "puedes", "medio", "manana", "tarde", "ojo", "tres", "gramos", "seis", "acaso", "eh", "dia", "dudas", "pregunta",
    "medico", "cuenta", "toma", "duda", "comenta"],

  cam: [
    ...plano(0, ["medio1", -0.01], C1, true),
    ...plano("medio1", ["ysi", -0.01], Y2),
    ...plano("ysi", ["lo", -0.01], W),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["claro", 0.05, 2], ["eh1", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["ysi", -0.02]], [["lo", -0.02], null]],
      habla: [[["ysi", -0.05], ["acaso", 0.6]]],
      pose: [[0, "explica"], [["eh1", 0], "explica"], [["eh1", 0.25], "miedo", "io"], [["tres2", 0.1], "miedo"], [["tres2", 0.4], "reposo", "io"]],
      gesto: [[0, "ceja"], ["eh1", "wow"], ["ydudas", "sonrisa"]],
      mira: [[0, 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["claro", "tres1", "tres3"],
      emo: [[0, "alegre"], ["claro", "feliz"], ["medio1", "alegre"], ["pero", "seria"], ["tres1", "feliz"], ["ysi", "alegre"], ["seis", "sorpresa"],
        ["eh1", "enfadada"], ["tres2", "seria"], ["ydudas", "alegre"], ["lo", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["medio1", "senala"], ["pero", "dedo"], ["tres1", "arriba"], ["ysi", "jarras"], ["eh1", "dedo"],
        ["ydudas", "abiertos"], ["lo", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["medio1", 1, 0.3], ["pero", 0.3, -0.2], ["ysi", 1, -0.1], ["eh1", 1, -0.1], ["ydudas", 0.3, -0.2], ["lo", 0.3, -0.6],
        ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["claro", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y en dos tomas?"], size: 60, w: 700 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡CLARO QUE PUEDES!", icono: "check-circle", color: "#16A34A", t0: "claro", t1: ["medio1", -0.25], size: 54, w: 720 },
    // medio cacito por la mañana (con la taza) y otro medio por la tarde (con el batido)
    { tipo: "prop", que: "taza", x: TX, y: 1500, s: 1.3, t0: "manana", t1: ["lo", 0] },
    { tipo: "cacitos", x: TX, y: 1360, t0: "medio1", t1: ["lo", 0], n: 1, color: "#FFFFFF" },
    { tipo: "icono", x: TX, y: 1170, icono: "sun-horizon", color: "#F59E0B", size: 80, deco: true, t0: "manana", t1: ["pero", -0.05] },
    { tipo: "prop", que: "batido", x: OX, y: 1500, t0: "tarde", t1: ["lo", 0] },
    { tipo: "cacitos", x: OX, y: 1360, t0: "medio2", t1: ["lo", 0], n: 1, color: "#FFFFFF" },
    { tipo: "icono", x: OX, y: 1170, icono: "sun-dim", color: "#F97316", size: 80, deco: true, t0: "tarde", t1: ["pero", -0.05] },
    { tipo: "icono", x: (TX + OX) / 2, y: 1115, icono: "scales", color: "#1D6BFF", size: 90, deco: true, t0: "tres1", t1: ["ysi", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "MEDIO CACITO POR LA MAÑANA", icono: "sun-horizon", color: "#F59E0B", t0: "medio1", t1: ["yotro", -0.05], size: 42, w: 830 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…Y OTRO MEDIO POR LA TARDE", icono: "sun-dim", color: "#F97316", t0: "yotro", t1: ["pero", -0.05], size: 42, w: 830 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "OJO: ENTRE LOS DOS, 3 g", icono: "warning", color: "#1D6BFF", t0: "pero", t1: ["ysi", -0.25], size: 46, w: 760 },
    // ¿y si me tomo seis?
    { tipo: "icono", x: RX - 170, y: 1040, icono: "question", color: "#6B7280", size: 90, deco: true, t0: "seis", t1: ["eh1", -0.05] },
    { tipo: "icono", x: BX, y: 1080, icono: "prohibit", color: "#EF4444", size: 96, deco: true, t0: "eh1", t1: ["tres2", -0.05] },
    { tipo: "icono", x: BX, y: 1080, icono: "check-circle", color: "#16A34A", size: 96, deco: true, t0: "tres2", t1: ["ydudas", -0.05] },
    { tipo: "icono", x: BX, y: 1080, icono: "stethoscope", color: "#1D6BFF", size: 96, deco: true, t0: "medico", t1: ["lo", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "¿Y SI ME TOMO 6 g?", icono: "question", color: "#6B7280", t0: "ysi", t1: ["eh1", -0.05], size: 50, w: 680 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡EH, EH!", icono: "prohibit", color: "#EF4444", t0: "eh1", t1: ["tres2", -0.05], size: 54, w: 420 },
    { tipo: "pildora", x: W[0], y: 900, texto: "3 g AL DÍA", icono: "check-circle", color: "#16A34A", t0: "tres2", t1: ["ydudas", -0.05], size: 54, w: 480 },
    { tipo: "pildora", x: W[0], y: 900, texto: "PREGUNTA A TU MÉDICO", icono: "stethoscope", color: "#1D6BFF", t0: "ydudas", t1: ["lo", -0.25], size: 50, w: 780 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres3", icono: "calendar-check", color: "#16A34A", texto: "3 g CADA DÍA", size: 58 },
      { t: "en2", icono: "repeat", color: "#1D6BFF", texto: "EN 1 TOMA O EN 2", size: 56 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y por la noche?" },

  sfx: [
    ["claro", "pop-1", -15, "¡claro!"],
    ...["medio1", "ysi"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["medio1", "pop-2", -15, "medio cacito"],
    ["manana", "pop-3", -16, "la taza"],
    ["medio2", "pop-2", -15, "otro medio"],
    ["tarde", "pop-3", -16, "el batido"],
    ["tres1", "campanilla", -15, "tres gramos"],
    ["seis", "pop-3", -15, "¿seis?"],
    ["eh1", "boing", -15, "¡eh, eh!"],
    ["tres2", "pop-2", -14, "tres al día"],
    ["medico", "pop-3", -15, "el médico"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres3", "pop-2", -14, "fila"],
    ["en2", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
