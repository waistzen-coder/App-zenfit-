// Vídeo viral 185: «La creatina responde: ¿Y si un día se me olvida?» (el ejemplo de la llamada del 180). ¡Tranquilo, no
// pasa nada!: al día siguiente (el calendario pasa de MAR, el día olvidado, a MIÉ), tus tres gramos, como siempre (un
// cacito en el vaso). Rubén, con dos cacitos: «¿Y me tomo el doble para compensar?». «¡Eh, eh, eh! Nada de doble.» Lo
// que cuenta: tres gramos al día, todos los días; y un truco: déjala a la vista. Sin promesas de salud (solo la
// cantidad de la declaración autorizada).
const BX = 5750; // la creatina, en la encimera
const VW = 6010; // el vaso de agua
const CAL = [5490, 1090]; // el calendario, en la pared, a la izquierda de la creatina
const RX = 6300; // Rubén, a la derecha de la encimera, mirando a la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const C1 = [BX + 170, 1170, 1.12]; // el comentario
const Y2 = [5760, 1260, 1.05]; // el calendario, la creatina y el vaso
const W = [5900, 1250, 0.9]; // el calendario, la creatina, el vaso y Rubén
const CX = BX + 35; // la tarjeta y la llamada
const CT = [CX, 1060, 0.95]; // la tarjeta

export default {
  numero: 185,
  palabras: {
    tranquilo: ["Tranquilo"], no: ["no"], al: ["Al"], siguiente: ["siguiente"], tus: ["tus"], tres1: ["tres", 1], como: ["como"],
    y2: ["y", 2], doble1: ["doble", 1], compensar: ["compensar"], eh1: ["Eh", 1], nada2: ["Nada", 2], doble2: ["doble", 2], lo: ["Lo"],
    tres2: ["tres", 2], todos: ["todos"], truco: ["truco"], dejame: ["déjame"], vista: ["vista"], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["olvida", "tranquilo", "nada", "siguiente", "tres", "gramos", "siempre", "doble", "compensar", "eh", "cuenta", "dia", "todos",
    "dias", "truco", "vista", "duda", "comenta"],

  cam: [
    ...plano(0, ["al", -0.01], C1, true),
    ...plano("al", ["y2", -0.01], Y2),
    ...plano("y2", ["lo", -0.01], W),
    [["lo", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["lo", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["otra", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["otra", 0.15], CX, 1107, 0.97, "io3"],
    [["fin", 0.5], CX, 1106, 0.99, "s"],
  ],
  sacudidas: [["tranquilo", 0.05, 2], ["eh1", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, RX]],
      face: [[0, -1]],
      oculto: [[-1, ["y2", -0.02]], [["lo", -0.02], null]],
      habla: [[["y2", -0.05], ["compensar", 0.6]]],
      pose: [[0, "batido"], [["doble1", 0], "alto", "io"], [["doble1", 0.4], "batido", "io"], [["eh1", 0], "batido"],
        [["eh1", 0.2], "miedo", "io"], [["nada2", 0.3], "miedo"], [["doble2", 0.3], "reposo", "io"]],
      gesto: [[0, "ceja"], ["doble1", "orgullo"], ["eh1", "miedo"], ["doble2", "sonrisa"]],
      mira: [[0, 0.6, 0.5], ["doble1", 0.6, 0.6], ["eh1", 0.6, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    // el calendario: MAR (el día que se olvidó) y, «al día siguiente», MIÉ
    { tipo: "calendario", x: CAL[0], y: CAL[1], t0: ["al", -0.02], t1: ["lo", -0.01], dia0: "MAR", dias: [[["siguiente", 0.25], "MIÉ"]] },
    {
      // la creatina: contesta
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1, lineas: [1, 2, 4, 5, 6],
      saltos: ["tranquilo", "eh1", "tres2"],
      emo: [[0, "alegre"], ["tranquilo", "feliz"], ["al", "alegre"], ["tus", "feliz"], ["y2", "alegre"], ["doble1", "sorpresa"], ["eh1", "seria"],
        ["doble2", "feliz"], ["lo", "seria"], ["tres2", "feliz"], ["truco", "alegre"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["tranquilo", "abiertos"], ["al", "senala"], ["tus", "dedo"], ["y2", "jarras"], ["doble1", "abiertos"], ["eh1", "arriba"],
        ["nada2", "dedo"], ["lo", "dedo"], ["truco", "senala"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0.3, -0.3], ["al", -1, -0.6], ["tus", 1, -0.1], ["y2", 1, 0], ["nada2", 1, -0.1], ["lo", 0.3, -0.6], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: C1[0], y: 925, t0: -1, t1: ["tranquilo", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Y si un día", "se me olvida?"], size: 54, w: 700 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "¡TRANQUILO!", icono: "smiley-wink", color: "#16A34A", t0: "tranquilo", t1: ["no", -0.05], size: 58, w: 540 },
    { tipo: "pildora", x: C1[0], y: 925, texto: "NO PASA NADA", icono: "check-circle", color: "#16A34A", t0: "no", t1: ["al", -0.25], size: 58, w: 600 },
    // el vaso y el cacito: los tres gramos de siempre
    { tipo: "prop", que: "vaso", x: VW, y: 1500, s: 1.0, t0: -1, t1: ["lo", -0.02] },
    { tipo: "prop", que: "cacitoSuelto", x: VW - 60, y: 1250, s: 0.8, t0: "tus", t1: ["y2", 0], rot: [[0, 0], [["tres1", 0], 0], [["tres1", 0.3], 80, "io"]] },
    // Rubén, con dos cacitos («¿el doble?»), que desaparecen con «nada de doble»
    { tipo: "cacitos", quien: "ruben", n: 2, dt: 0.15, t0: "doble1", t1: ["eh1", -0.1], color: "#1D6BFF" },
    { tipo: "icono", x: CAL[0] + 118, y: CAL[1] + 135, icono: "x-circle", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: ["al", 0.05], t1: ["siguiente", 0.15] },
    { tipo: "icono", x: CAL[0] + 95, y: CAL[1] - 120, icono: "check-circle", color: "#16A34A", size: 80, deco: true, t0: ["siguiente", 0.45], t1: ["y2", -0.05] },
    { tipo: "icono", x: VW, y: 1235, icono: "sparkle", color: "#F4F5F7", size: 70, tiembla: true, deco: true, t0: ["tres1", 0.3], t1: ["y2", -0.05] },
    { tipo: "icono", x: VW, y: 1240, icono: "warning", color: "#EF4444", size: 80, tiembla: true, deco: true, t0: "doble1", t1: ["doble2", -0.05] },
    { tipo: "icono", x: VW, y: 1240, icono: "prohibit", color: "#EF4444", size: 80, deco: true, t0: "doble2", t1: ["lo", -0.05] },
    { tipo: "pildora", x: Y2[0], y: 860, texto: "AL DÍA SIGUIENTE…", icono: "calendar-check", color: "#1D6BFF", t0: "al", t1: ["tus", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: Y2[0], y: 860, texto: "…TUS 3 g, COMO SIEMPRE", icono: "check-circle", color: "#16A34A", t0: "tus", t1: ["y2", -0.25], size: 50, w: 860 },
    { tipo: "pildora", x: W[0], y: 820, texto: "«¿ME TOMO EL DOBLE?»", icono: "copy", color: "#F59E0B", t0: "y2", t1: ["eh1", -0.05], size: 54, w: 820 },
    { tipo: "pildora", x: W[0], y: 820, texto: "¡EH, EH, EH!", icono: "hand-palm", color: "#EF4444", t0: "eh1", t1: ["nada2", -0.05], size: 56, w: 540 },
    { tipo: "pildora", x: W[0], y: 820, texto: "NADA DE DOBLE", icono: "prohibit", color: "#EF4444", t0: "nada2", t1: ["lo", -0.25], size: 56, w: 640 },
  ],
  tarjeta: {
    x: CX - 500, y: 575, w: 1000, t0: "lo", hasta: "otra", cierra: ["otra", -0.3], titulo: "LO QUE CUENTA", iconoTitulo: "lightbulb",
    filas: [
      { t: "tres2", icono: "scales", color: "#16A34A", texto: "3 g AL DÍA", size: 58 },
      { t: "todos", icono: "calendar-check", color: "#1D6BFF", texto: "TODOS LOS DÍAS", size: 56 },
      { t: "truco", icono: "eye", color: "#F59E0B", texto: "DÉJALA A LA VISTA", size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: CX, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y de noche, también?" },

  sfx: [
    ["tranquilo", "pop-1", -15, "¡tranquilo!"],
    ...["al", "y2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    [["siguiente", 0.25], "click-2", -16, "hoja del calendario"],
    ["tus", "pop-2", -15, "el cacito"],
    [["tres1", 0.3], "whoosh-1", -19, "echa el polvo"],
    ["doble1", "boing", -16, "¡el doble!"],
    ["eh1", "pop-3", -15, "¡eh!"],
    [["doble2", 0], "campanilla", -16, "nada de doble"],
    [["lo", 0.05], "pop-1", -12, "tarjeta"],
    ["tres2", "pop-2", -14, "fila"],
    ["todos", "pop-2", -14, "fila"],
    ["truco", "pop-2", -14, "fila"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
