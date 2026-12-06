// Vídeo viral 170: «La creatina responde: ¿Y en la botella del gym?» (el ejemplo de la llamada del 165). ¡Claro que
// sí!: echas tu medida, agua, cierras… ¡y a agitar! (la botella se agita). Eso sí: cierra bien el tapón, que la última
// vez acabé por toda tu mochila (la mochila, llena de polvo). Rubén, con la botella: «¿Y si me la bebo entrenando?».
// «¡Perfecto! Entre serie y serie… trago a trago» (y bebe). Lo que cuenta: tres gramos al día, como más te guste.
// Sin promesas de salud (solo la cantidad de la declaración autorizada). La botella («botellaGym») es nueva en el motor.
const BX = 5750; // la creatina, en la encimera
const BOT = 6060; // la botella del gym, en la encimera
const MX = 6275; // la mochila (el recuerdo)
const RX = 6380; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [6010, 1300, 1.1]; // la creatina y la botella
const W = [6050, 1250, 0.95]; // la creatina y Rubén
const CT = [BX, 1060, 0.95]; // la tarjeta
// ¡y a agitar!: la botella se agita (giro de un lado a otro y un saltito)
const AGITA = Array.from({ length: 6 }, (_, k) => [["agitar", 0.05 + 0.1 * k], k % 2 ? -16 : 16, "io"]);
const BEBE = { aL: 10, eL: 8, aR: 75, eR: 140 }; // la botella a la boca

export default {
  numero: 170,
  palabras: {
    claro: ["Claro"], echas: ["Echas"], agua: ["agua"], cierras: ["cierras"], y2: ["y", 2], agitar: ["agitar"], eso: ["Eso"], tapon: ["tapón"],
    que2: ["que", 2], mochila: ["mochila"], y3: ["Y", 3], entrenando: ["entrenando"], perfecto: ["Perfecto"], entre: ["Entre"], trago: ["trago", 1],
    lo: ["Lo"], tres: ["tres"], como: ["como"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["botella", "gym", "claro", "echas", "medida", "agua", "cierras", "agitar", "tapon", "mochila", "bebo", "entrenando", "perfecto",
    "serie", "trago", "cuenta", "tres", "gramos", "dia", "guste", "duda", "comenta"],

  cam: [
    ...plano(0, ["echas", -0.01], C1, true),
    ...plano("echas", ["y3", -0.01], Y2),
    ...plano("y3", ["lo", -0.01], W),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], BX, 1107, 0.97, "io3"],
    [["fin", 0.5], BX, 1106, 0.99, "s"],
  ],
  sacudidas: [["claro", 0.05, 2], ["perfecto", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["y3", -0.02]], [["lo", -0.02], null]],
      habla: [[["y3", -0.05], ["entrenando", 0.6]]],
      pose: [[0, "batido"], [["trago", -0.15], "batido"], [["trago", 0.15], BEBE, "io"], [["trago", 0.55], BEBE], [["trago", 0.75], "batido", "io"]],
      gesto: [[0, "ceja"], ["perfecto", "wow"], ["entre", "sonrisa"]],
      mira: [[0, 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 3, 5, 6, 7],
      saltos: ["claro", "perfecto", "tres"],
      emo: [[0, "alegre"], ["claro", "feliz"], ["echas", "alegre"], ["agitar", "feliz"], ["eso", "seria"], ["que2", "triste"], ["y3", "alegre"],
        ["perfecto", "feliz"], ["lo", "seria"], ["tres", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["echas", "senala"], ["agitar", "arriba"], ["eso", "dedo"], ["que2", "triste"], ["y3", "jarras"],
        ["perfecto", "arriba"], ["entre", "senala"], ["lo", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["echas", 1, -0.1], ["eso", 0.3, -0.2], ["que2", 1, -0.1], ["y3", 1, -0.1], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["claro", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y en la botella", "del gym?"], size: 54, w: 640 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡CLARO QUE SÍ!", icono: "check-circle", color: "#16A34A", t0: "claro", t1: ["echas", -0.25], size: 58, w: 600 },
    // echas, agua, cierras… ¡y a agitar!
    { tipo: "prop", que: "botellaGym", x: BOT, y: 1500, s: 1.2, color: "#16A34A", t0: -1, t1: ["y3", -0.02],
      rot: [[0, 0], [["agitar", 0], 0], ...AGITA, [["agitar", 0.7], 0, "io"]],
      yk: [[0, 0], [["agitar", 0], 0], [["agitar", 0.1], -24, "o"], [["agitar", 0.6], -24], [["agitar", 0.7], 0, "i"]] },
    { tipo: "icono", x: BOT, y: 1150, icono: "arrow-fat-down", color: "#1D6BFF", size: 70, deco: true, t0: "echas", t1: ["agua", -0.05] },
    { tipo: "icono", x: BOT, y: 1150, icono: "drop", color: "#38BDF8", size: 70, deco: true, t0: "agua", t1: ["cierras", -0.05] },
    { tipo: "icono", x: BOT, y: 1150, icono: "lock-simple", color: "#16A34A", size: 70, deco: true, t0: "cierras", t1: ["y2", -0.05] },
    { tipo: "icono", x: BOT + 150, y: 1190, icono: "arrows-clockwise", color: "#1D6BFF", size: 80, tiembla: true, deco: true, t0: "y2", t1: ["eso", -0.05] },
    { tipo: "icono", x: BOT, y: 1150, icono: "lock-simple", color: "#EF4444", size: 80, tiembla: true, deco: true, t0: "tapon", t1: ["que2", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "ECHAS TU MEDIDA…", icono: "arrow-fat-down", color: "#1D6BFF", t0: "echas", t1: ["agua", -0.05], size: 50, w: 640 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…AGUA…", icono: "drop", color: "#38BDF8", t0: "agua", t1: ["cierras", -0.05], size: 50, w: 360 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…CIERRAS…", icono: "lock-simple", color: "#16A34A", t0: "cierras", t1: ["y2", -0.05], size: 50, w: 440 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "¡Y A AGITAR!", icono: "arrows-clockwise", color: "#1D6BFF", t0: "y2", t1: ["eso", -0.05], size: 50, w: 520 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "ESO SÍ: CIERRA BIEN EL TAPÓN…", icono: "lock-simple", color: "#EF4444", t0: "eso", t1: ["que2", -0.05], size: 46, w: 825 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…¡ACABÉ POR TODA TU MOCHILA!", icono: "backpack", color: "#F97316", t0: "que2", t1: ["y3", -0.25], size: 42, w: 825 },
    // el recuerdo: la mochila, llena de polvo
    { tipo: "prop", que: "mochilaColgada", x: MX, y: 1332, s: 0.8, t0: "que2", t1: ["y3", -0.02] },
    { tipo: "icono", x: MX - 70, y: 1290, icono: "cloud-fog", color: "#E5E7EB", size: 80, tiembla: true, deco: true, t0: ["que2", 0.3], t1: ["y3", -0.05] },
    { tipo: "icono", x: MX + 75, y: 1250, icono: "cloud-fog", color: "#F3F4F6", size: 70, tiembla: true, deco: true, t0: ["que2", 0.5], t1: ["y3", -0.05] },
    // Rubén, con la botella
    { tipo: "prop", que: "botellaGym", quien: "ruben", color: "#16A34A", s: 0.62, t0: ["y3", -0.02], t1: ["lo", -0.02],
      rot: [[0, 0], [["trago", -0.15], 0], [["trago", 0.15], 88, "io"], [["trago", 0.55], 88], [["trago", 0.75], 0, "io"]] },
    { tipo: "icono", x: RX - 40, y: 1060, icono: "barbell", color: "#6B7280", size: 90, deco: true, t0: "entre", t1: ["lo", -0.05] },
    { tipo: "pildora", x: W[0], y: 900, texto: "«¿Y SI ME LA BEBO…", icono: "question", color: "#F59E0B", t0: "y3", t1: ["entrenando", -0.05], size: 52, w: 680 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…ENTRENANDO?»", icono: "barbell", color: "#F59E0B", t0: "entrenando", t1: ["perfecto", -0.05], size: 52, w: 600 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡PERFECTO!", icono: "check-circle", color: "#16A34A", t0: "perfecto", t1: ["entre", -0.05], size: 52, w: 480 },
    { tipo: "pildora", x: W[0], y: 900, texto: "ENTRE SERIE Y SERIE…", icono: "barbell", color: "#1D6BFF", t0: "entre", t1: ["trago", -0.05], size: 52, w: 780 },
    { tipo: "pildora", x: W[0], y: 900, texto: "…TRAGO A TRAGO", icono: "drop", color: "#38BDF8", t0: "trago", t1: ["lo", -0.25], size: 52, w: 620 },
  ],
  tarjeta: {
    x: BX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres", icono: "scales", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "como", icono: "thumbs-up", color: "#1D6BFF", texto: "COMO MÁS TE GUSTE", size: 58 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: BX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con agua con gas?" },

  sfx: [
    ["claro", "pop-1", -15, "¡claro que sí!"],
    ...["echas", "y3"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["echas", "pop-2", -15, "la medida"],
    ["agua", "pop-2", -15, "agua"],
    ["cierras", "click-1", -12, "cierra"],
    [["agitar", 0.05], "whoosh-1", -18, "agita"],
    [["agitar", 0.35], "whoosh-1", -18, "agita"],
    ["eso", "pop-3", -16, "eso sí"],
    [["que2", 0.3], "whoosh-2", -17, "la mochila"],
    ["y3", "pop-3", -16, "¿y entrenando?"],
    ["perfecto", "pop-1", -15, "¡perfecto!"],
    [["trago", 0.15], "pop-2", -16, "trago"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres", "pop-2", -14, "fila"],
    ["como", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
