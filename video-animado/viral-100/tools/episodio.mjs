// Vídeo viral 100: «La creatina responde: ¿Cuánto me dura un bote?» (lo pidió la llamada del vídeo 95).
// La cuenta: con tres gramos al día, un bote de trescientos gramos dura cien días (más de tres meses). Truco: mide con el
// cacito y apunta en la tapa el día que lo abres; y ciérralo bien después de cada uso. Sin promesas de salud.
const BX = 5820; // el bote, en la encimera
const C1 = [6050, 1170, 1.15];
const CT = [6050, 1060, 0.95];
const CB = [5860, 1290, 1.3];
const CG = [6050, 1250, 1.0];

export default {
  numero: 100,
  palabras: {
    cuanto: ["cuánto"], haz: ["Haz"], si: ["Si"], tres: ["tres"], trescientos: ["trescientos"], cien: ["cien"], mas: ["Más"], truco: ["Truco"],
    mide: ["mide"], cacito: ["cacito"], apunta: ["apunta"], y2: ["Y", 2], cierrame: ["ciérrame"], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["cuanto", "duro", "cuenta", "tres", "gramos", "dia", "trescientos", "cien", "dias", "meses", "truco", "mide", "cacito", "apunta", "tapa",
    "abres", "cierrame", "uso", "duda", "comenta"],

  cam: [
    [0, C1[0], C1[1], C1[2]],
    [["si", -0.02], C1[0] + 2, C1[1] - 4, C1[2] * 1.035, "s"],
    [["si", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["si", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["truco", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["truco", 0], CB[0], CB[1], CB[2], "step"],
    [["y2", -0.02], CB[0], CB[1] - 6, CB[2] * 1.04, "s"],
    [["y2", 0], CG[0], CG[1], CG[2], "step"],
    [["otra", -0.3], CG[0], CG[1] - 4, CG[2] * 1.03, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6360]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["mas", 0], "reposo"], [["mas", 0.2], "arriba", "back"], [["truco", -0.02], "arriba"], [["truco", 0.2], "reposo", "io"],
        [["cierrame", 0], "reposo"], [["cierrame", 0.2], "dedo", "back"], [["otra", 0], "dedo"], [["otra", 0.2], "reposo", "io"]],
      gesto: [[0, "ceja"], ["haz", "neutro"], ["cien", "wow"], ["mas", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["si", 0.4, -0.3], ["truco", 0.4, 0.1], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["cien", "mas"],
      emo: [[0, "sorpresa"], ["haz", "alegre"], ["tres", "seria"], ["cien", "feliz"], ["truco", "alegre"], ["cierrame", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["haz", "dedo"], ["tres", "posa"], ["trescientos", "senala"], ["cien", "arriba"], ["truco", "dedo"], ["apunta", "senala"],
        ["cierrame", "posa"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["si", 0.2, -0.8], ["truco", 0, 0.2], ["apunta", 0.3, -0.5], ["cierrame", 0, 0.2]],
    },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["si", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Cuánto me dura", "un bote?"], size: 56, w: 680 },
    { tipo: "icono", x: 6000, y: 1200, icono: "calculator", color: "#1D6BFF", size: 110, deco: true, t0: "haz", t1: ["si", -0.05] },
    { tipo: "brillos", bote: 1, t0: "mas", t1: ["truco", -0.05] },
    { tipo: "pildora", x: 5900, y: 1130, texto: "¡MÁS DE 3 MESES!", icono: "calendar-check", color: "#16A34A", t0: "mas", t1: ["truco", -0.05], size: 52, w: 660 },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "TRUCO: MIDE CON EL CACITO", icono: "lightbulb", color: "#F59E0B", t0: "truco", t1: ["apunta", -0.05], size: 38, w: 700 },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "APÚNTALO EN LA TAPA", icono: "pencil-simple", color: "#1D6BFF", t0: "apunta", t1: ["y2", -0.05], size: 38, w: 600 },
    { tipo: "icono", x: BX + 150, y: 1180, icono: "calendar-plus", color: "#1D6BFF", size: 80, deco: true, t0: "apunta", t1: ["y2", -0.05] },
    { tipo: "pildora", x: CG[0], y: 1030, texto: "CIÉRRAME BIEN", icono: "lock-simple", color: "#1D6BFF", t0: "cierrame", t1: ["otra", -0.05], size: 52, w: 580 },
  ],
  tarjeta: {
    x: 5550, y: 560, w: 1000, t0: "si", hasta: "truco", cierra: ["truco", -0.3], titulo: "LA CUENTA", iconoTitulo: "calculator",
    filas: [
      { t: "tres", icono: "flask", color: "#3D7BD9", texto: "3 g AL DÍA", size: 52 },
      { t: "trescientos", icono: "jar", color: "#6B7280", texto: "BOTE DE 300 g", size: 52 },
      { t: "cien", icono: "calendar-check", color: "#16A34A", texto: "= 100 DÍAS", size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿puedo llevarte de viaje?" },

  sfx: [
    ["haz", "click-2", -14, "calculadora"],
    ...["si", "truco", "y2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["tres", "pop-2", -14, "fila"],
    ["trescientos", "pop-2", -14, "fila"],
    ["cien", "campanilla", -14, "100 días"],
    ["mas", "pop-1", -13, "más de 3 meses"],
    ["mide", "pop-2", -15, "el cacito"],
    ["apunta", "pop-3", -15, "apunta"],
    ["cierrame", "click-1", -12, "cierra la tapa"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
