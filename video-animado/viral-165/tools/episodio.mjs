// Vídeo viral 165: «La creatina responde: ¿Y con hielo?» (el ejemplo de la llamada del 160). ¡Claro que sí!: fría,
// con hielo o del tiempo, me da igual. Eso sí: remueve bien, que no queden grumos. Rubén, sudando de calor: «¿Y en
// verano?». «¡Pues con hielo… más fresquita!» (y se pone las gafas de sol). Lo que cuenta: tres gramos al día, como más
// te guste. Sin promesas de salud (solo la cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const V1 = 5960, V2 = 6080, V3 = 6200; // fría, con hielo y del tiempo
const RX = 6380; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [5970, 1300, 1.1]; // la creatina y los vasos
const W = [6050, 1250, 0.95]; // la creatina y Rubén
const CT = [BX, 1060, 0.95]; // la tarjeta

export default {
  numero: 165,
  palabras: {
    claro: ["Claro"], fria: ["Fría"], hielo2: ["hielo", 2], o: ["o"], tiempo: ["tiempo"], mi: ["mí"], eso: ["Eso"], remueve: ["remueve"],
    que2: ["que", 2], grumos: ["grumos"], y2: ["Y", 2], verano: ["verano"], pues: ["Pues"], mas1: ["más", 1], fresquita: ["fresquita"],
    lo: ["Lo"], tres: ["tres"], como: ["como"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["hielo", "claro", "fria", "tiempo", "igual", "remueve", "grumos", "verano", "fresquita", "cuenta", "tres", "gramos", "dia", "guste",
    "duda", "comenta"],

  cam: [
    ...plano(0, ["fria", -0.01], C1, true),
    ...plano("fria", ["y2", -0.01], Y2),
    ...plano("y2", ["lo", -0.01], W),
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
      oculto: [[-1, ["y2", -0.02]], [["lo", -0.02], null]],
      habla: [[["y2", -0.05], ["verano", 0.6]]],
      pose: [[0, "batido"]],
      gesto: [[0, "cansado"], ["pues", "wow"], ["fresquita", "sonrisa"]],
      mira: [[0, 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["claro", "pues", "tres"],
      gafas: [[0, 0], [["fresquita", 0], 0], [["fresquita", 0.35], 1, "io"]],
      emo: [[0, "alegre"], ["claro", "feliz"], ["fria", "alegre"], ["mi", "feliz"], ["eso", "seria"], ["remueve", "alegre"], ["que2", "seria"],
        ["y2", "alegre"], ["pues", "feliz"], ["lo", "seria"], ["tres", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["fria", "senala"], ["mi", "abiertos"], ["eso", "dedo"], ["remueve", "senala"], ["que2", "dedo"],
        ["y2", "jarras"], ["pues", "arriba"], ["fresquita", "posa"], ["lo", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["fria", 1, -0.1], ["mi", 0.3, -0.2], ["remueve", 1, -0.1], ["y2", 1, -0.1], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["claro", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y con hielo?"], size: 54, w: 640 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡CLARO QUE SÍ!", icono: "check-circle", color: "#16A34A", t0: "claro", t1: ["fria", -0.25], size: 58, w: 600 },
    // fría, con hielo o del tiempo
    { tipo: "prop", que: "vaso", x: V1, y: 1500, s: 1.0, t0: "fria", t1: ["y2", -0.02] },
    { tipo: "prop", que: "vasoHielo", x: V2, y: 1500, s: 1.0, t0: "hielo2", t1: ["y2", -0.02] },
    { tipo: "prop", que: "vaso", x: V3, y: 1500, s: 1.0, t0: "tiempo", t1: ["y2", -0.02] },
    { tipo: "icono", x: V1, y: 1265, icono: "thermometer-cold", color: "#38BDF8", size: 70, deco: true, t0: "fria", t1: ["eso", -0.05] },
    { tipo: "icono", x: V2, y: 1265, icono: "snowflake", color: "#38BDF8", size: 70, deco: true, t0: "hielo2", t1: ["y2", -0.05] },
    { tipo: "icono", x: V3, y: 1265, icono: "thermometer-simple", color: "#9CA3AF", size: 70, deco: true, t0: "tiempo", t1: ["eso", -0.05] },
    { tipo: "icono", x: V1, y: 1265, icono: "arrows-clockwise", color: "#1D6BFF", size: 80, tiembla: true, deco: true, t0: "remueve", t1: ["y2", -0.05] },
    { tipo: "icono", x: V3, y: 1265, icono: "check-circle", color: "#16A34A", size: 80, deco: true, t0: "grumos", t1: ["y2", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "FRÍA…", icono: "thermometer-cold", color: "#38BDF8", t0: "fria", t1: ["hielo2", -0.05], size: 50, w: 340 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…CON HIELO…", icono: "snowflake", color: "#38BDF8", t0: "hielo2", t1: ["o", -0.05], size: 50, w: 530 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…O DEL TIEMPO", icono: "thermometer-simple", color: "#6B7280", t0: "o", t1: ["mi", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "¡A MÍ ME DA IGUAL!", icono: "thumbs-up", color: "#16A34A", t0: "mi", t1: ["eso", -0.05], size: 50, w: 640 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "ESO SÍ: REMUEVE BIEN…", icono: "arrows-clockwise", color: "#1D6BFF", t0: "eso", t1: ["que2", -0.05], size: 46, w: 800 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…¡QUE NO QUEDEN GRUMOS!", icono: "check-circle", color: "#16A34A", t0: "que2", t1: ["y2", -0.25], size: 46, w: 825 },
    // Rubén, con calor
    { tipo: "prop", que: "vasoHielo", quien: "ruben", t0: ["y2", -0.02], t1: ["lo", -0.02] },
    { tipo: "gotas", quien: "ruben", t0: ["y2", -0.02], t1: ["pues", -0.05] },
    { tipo: "icono", x: RX - 20, y: 1080, icono: "sun", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "verano", t1: ["pues", -0.05] },
    { tipo: "icono", x: BX + 200, y: 1150, icono: "snowflake", color: "#38BDF8", size: 90, deco: true, t0: "pues", t1: ["lo", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "«¿Y EN VERANO?»", icono: "sun", color: "#F59E0B", t0: "y2", t1: ["pues", -0.05], size: 52, w: 680 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡PUES CON HIELO…", icono: "snowflake", color: "#38BDF8", t0: "pues", t1: ["mas1", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…MÁS FRESQUITA!", icono: "sunglasses", color: "#1D6BFF", t0: "mas1", t1: ["lo", -0.25], size: 52, w: 690 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres", icono: "scales", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "como", icono: "thumbs-up", color: "#1D6BFF", texto: "COMO MÁS TE GUSTE", size: 58 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y en la botella del gym?" },

  sfx: [
    ["claro", "pop-1", -15, "¡claro que sí!"],
    ...["fria", "y2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["fria", "pop-2", -15, "vaso frío"],
    ["hielo2", "pop-2", -15, "vaso con hielo"],
    ["tiempo", "pop-2", -15, "vaso del tiempo"],
    ["mi", "campanilla", -16, "me da igual"],
    ["eso", "pop-3", -16, "eso sí"],
    ["remueve", "whoosh-1", -19, "remueve"],
    ["grumos", "pop-2", -15, "sin grumos"],
    ["verano", "pop-3", -16, "¿y en verano?"],
    ["pues", "pop-1", -15, "¡pues con hielo!"],
    [["fresquita", 0.3], "campanilla", -16, "las gafas"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres", "pop-2", -14, "fila"],
    ["como", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
