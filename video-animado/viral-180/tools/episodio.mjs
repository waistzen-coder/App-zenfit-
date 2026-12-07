// Vídeo viral 180: «La creatina responde: ¿Y en la avena?» (el ejemplo de la llamada del 175). ¡Pues claro!: un cacito
// por encima y a remover. Rubén, con el cacito en la mano: «¿Solo uno? ¡Mejor cuatro!» (y el bol se queda con una
// montaña de polvo: «bolAvenaMonte», nuevo en el motor común, como «bolAvena»). «¡Eh, eh, eh! Con uno basta» (y la
// montaña desaparece). Lo que cuenta: tres gramos al día, en la avena, en el batido o en el agua. Sin promesas de
// salud (solo la cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const BW = 6010; // el bol de avena
const RX = 6380; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [5930, 1300, 1.1]; // la creatina y el bol
const W = [6050, 1250, 0.95]; // la creatina, el bol y Rubén
const CX = BX + 35; // la tarjeta y la llamada, algo a la derecha para no enseñar el borde de la pared
const CT = [CX, 1060, 0.95]; // la tarjeta

export default {
  numero: 180,
  palabras: {
    avena1: ["avena", 1], pues: ["Pues"], un: ["Un"], cacito: ["cacito"], encima: ["encima"], y1: ["y", 2], remover: ["remover"],
    solo: ["Solo"], uno1: ["uno", 1], mejor: ["Mejor"], cuatro: ["cuatro"], eh1: ["Eh", 1], con: ["Con"], basta: ["basta"], lo: ["Lo"],
    tres: ["tres"], en2: ["en", 2], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["avena", "claro", "cacito", "encima", "remover", "solo", "uno", "cuatro", "eh", "basta", "cuenta", "tres", "gramos", "dia",
    "batido", "agua", "duda", "comenta"],

  cam: [
    ...plano(0, ["un", -0.01], C1, true),
    ...plano("un", ["solo", -0.01], Y2),
    ...plano("solo", ["lo", -0.01], W),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], CX, 1107, 0.97, "io3"],
    [["fin", 0.5], CX, 1106, 0.99, "s"],
  ],
  sacudidas: [["pues", 0.05, 2], [["cuatro", 0], 0.05, 2], ["eh1", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["solo", -0.02]], [["lo", -0.02], null]],
      habla: [[["solo", -0.05], ["cuatro", 0.5]]],
      pose: [[0, "batido"], [["mejor", 0], "batido"], [["cuatro", 0], "alto", "io"], [["cuatro", 0.4], "batido", "io"], [["eh1", 0], "batido"],
        [["eh1", 0.2], "miedo", "io"], [["basta", 0.2], "miedo"], [["basta", 0.45], "reposo", "io"]],
      gesto: [[0, "ceja"], ["mejor", "orgullo"], ["eh1", "miedo"], ["basta", "sonrisa"]],
      mira: [[0, 0.6, 0.5], ["solo", 0.6, 0.6], ["eh1", 0.6, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6],
      saltos: ["pues", "eh1", "tres"],
      emo: [[0, "alegre"], ["pues", "feliz"], ["un", "alegre"], ["remover", "feliz"], ["solo", "alegre"], ["cuatro", "sorpresa"], ["eh1", "seria"],
        ["basta", "feliz"], ["lo", "seria"], ["tres", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["pues", "arriba"], ["un", "senala"], ["remover", "dedo"], ["solo", "jarras"], ["cuatro", "abiertos"], ["eh1", "arriba"],
        ["con", "dedo"], ["lo", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["un", 1, -0.1], ["solo", 1, 0], ["con", 1, -0.1], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["pues", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y en la avena?"], size: 54, w: 700 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡PUES CLARO!", icono: "check-circle", color: "#16A34A", t0: "pues", t1: ["un", -0.25], size: 58, w: 560 },
    // el bol: normal, con la montaña de polvo («¡mejor cuatro!») y otra vez normal («con uno basta»)
    { tipo: "prop", que: "bolAvena", x: BW, y: 1500, s: 1.0, t0: ["un", -0.02], t1: ["cuatro", 0] },
    { tipo: "prop", que: "bolAvenaMonte", x: BW, y: 1500, s: 1.0, t0: ["cuatro", 0], t1: ["basta", 0] },
    { tipo: "prop", que: "bolAvena", x: BW, y: 1500, s: 1.0, t0: ["basta", 0], t1: ["lo", -0.02] },
    // el cacito: echa el polvo por encima del bol; luego lo tiene Rubén en la mano
    { tipo: "prop", que: "cacitoSuelto", x: BW - 60, y: 1350, s: 0.8, t0: "cacito", t1: ["y1", 0], rot: [[0, 0], [["encima", 0], 0], [["encima", 0.3], 80, "io"]] },
    { tipo: "prop", que: "cacitoSuelto", quien: "ruben", s: 0.6, t0: ["solo", -0.02], t1: ["lo", -0.02],
      rot: [[0, 0], [["cuatro", 0], 0], [["cuatro", 0], 40, "o"], [["cuatro", 0.2], 0, "io"], [["cuatro", 0.3], 40, "o"], [["cuatro", 0.4], 0, "io"]] },
    { tipo: "icono", x: BW, y: 1235, icono: "sparkle", color: "#F4F5F7", size: 70, tiembla: true, deco: true, t0: ["encima", 0.3], t1: ["remover", -0.05] },
    { tipo: "icono", x: BW, y: 1235, icono: "arrows-clockwise", color: "#1D6BFF", size: 80, tiembla: true, deco: true, t0: "remover", t1: ["solo", -0.05] },
    { tipo: "icono", x: BW, y: 1220, icono: "warning", color: "#EF4444", size: 80, tiembla: true, deco: true, t0: ["cuatro", 0], t1: ["basta", -0.05] },
    { tipo: "icono", x: BW, y: 1300, icono: "check-circle", color: "#16A34A", size: 80, deco: true, t0: ["basta", 0], t1: ["lo", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "UN CACITO POR ENCIMA…", icono: "bowl-food", color: "#1D6BFF", t0: "un", t1: ["y1", -0.05], size: 48, w: 830 },
    { tipo: "pildora", x: Y2[0], y: 1000, texto: "…Y A REMOVER", icono: "arrows-clockwise", color: "#16A34A", t0: "y1", t1: ["solo", -0.25], size: 48, w: 560 },
    { tipo: "pildora", x: W[0], y: 900, texto: "«¿SOLO UNO? ¡MEJOR CUATRO!»", icono: "warning", color: "#F59E0B", t0: "solo", t1: ["eh1", -0.05], size: 50, w: 920 },
    { tipo: "pildora", x: W[0], y: 900, texto: "¡EH, EH, EH!", icono: "hand-palm", color: "#EF4444", t0: "eh1", t1: ["con", -0.05], size: 52, w: 520 },
    { tipo: "pildora", x: W[0], y: 900, texto: "CON UNO BASTA", icono: "check-circle", color: "#16A34A", t0: "con", t1: ["lo", -0.25], size: 52, w: 600 },
  ],
  tarjeta: {
    x: CX - 500, y: 560, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres", icono: "scales", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "en2", icono: "bowl-food", color: "#1D6BFF", texto: "AVENA, BATIDO O AGUA", size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: CX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si un día se me olvida?" },

  sfx: [
    ["pues", "pop-1", -15, "¡pues claro!"],
    ...["un", "solo"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["cacito", "pop-2", -15, "el cacito"],
    [["encima", 0.3], "whoosh-1", -19, "echa el polvo"],
    ["remover", "pop-3", -16, "a remover"],
    [["cuatro", 0], "boing", -16, "¡la montaña!"],
    ["eh1", "pop-3", -15, "¡eh!"],
    [["basta", 0], "campanilla", -16, "con uno basta"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres", "pop-2", -14, "fila"],
    ["en2", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
