// Vídeo viral 105: «La creatina responde: ¿Puedo compartir el bote con mi pareja?». ¡Claro que sí! Eso sí: cada uno,
// sus tres gramos al día; así que un bote de trescientos gramos os dura la mitad: cincuenta días. Truco: dejadla a la
// vista y así no se le olvida a nadie. Sin promesas de salud: solo la cuenta (300 g ÷ 6 g al día = 50 días).
const BX = 5820; // el bote, en la encimera
const C1 = [6120, 1170, 1.12];
const CT = [6050, 1060, 0.95];
const CB = [5860, 1290, 1.3];

export default {
  numero: 105,
  palabras: {
    claro: ["Claro"], eso: ["Eso"], cada: ["cada"], tres: ["tres"], trescientos: ["trescientos"], cincuenta: ["cincuenta"], truco: ["Truco"], dejadme: ["dejadme"],
    vista: ["vista"], no: ["no"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["compartir", "pareja", "claro", "cada", "tres", "gramos", "dia", "trescientos", "mitad", "cincuenta", "dias", "truco", "vista", "olvida",
    "nadie", "duda", "comenta"],

  cam: [
    [0, C1[0], C1[1], C1[2]],
    [["eso", -0.02], C1[0] + 2, C1[1] - 4, C1[2] * 1.035, "s"],
    [["eso", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["eso", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["dejadme", -0.02], CT[0], CT[1] - 2, CT[2] * 1.01, "s"],
    [["dejadme", 0], CB[0], CB[1], CB[2], "step"],
    [["otra", -0.3], CB[0], CB[1] - 6, CB[2] * 1.04, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, 6200]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["claro", 0], "reposo"], [["claro", 0.2], "arriba", "back"], [["eso", -0.02], "arriba"], [["eso", 0.2], "reposo", "io"],
        [["cada", 0], "reposo"], [["cada", 0.2], "batido", "back"], [["truco", -0.02], "batido"], [["truco", 0.2], "reposo", "io"]],
      gesto: [[0, "ceja"], ["claro", "sonrisa"], ["cincuenta", "wow"], ["truco", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["eso", 0.4, -0.3], ["truco", 0.4, 0.1]],
    },
    flaco: {
      m: 0,
      x: [[0, 6480]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["claro", 0.1], "reposo"], [["claro", 0.3], "arriba", "back"], [["eso", -0.02], "arriba"], [["eso", 0.2], "reposo", "io"],
        [["cada", 0.1], "reposo"], [["cada", 0.3], "batido", "back"], [["truco", -0.02], "batido"], [["truco", 0.2], "reposo", "io"]],
      gesto: [[0, "neutro"], ["claro", "sonrisa"], ["cincuenta", "wow"], ["truco", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["eso", 0.4, -0.3], ["truco", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["claro", "cincuenta"],
      emo: [[0, "sorpresa"], ["claro", "feliz"], ["eso", "seria"], ["cada", "alegre"], ["cincuenta", "feliz"], ["truco", "alegre"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["eso", "dedo"], ["cada", "posa"], ["trescientos", "senala"], ["cincuenta", "arriba"], ["truco", "dedo"],
        ["vista", "abiertos"], ["no", "posa"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["claro", 0.4, 0], ["eso", 0.2, -0.8], ["truco", 0, 0.2]],
    },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["claro", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Puedo compartir el bote", "con mi pareja?"], size: 54, w: 760 },
    { tipo: "corazones", icono: "heart", color: "#EC4899", bote: 1, dy: -300, t0: "claro", t1: ["cada", -0.05] },
    { tipo: "pildora", x: 6060, y: 1060, texto: "¡CLARO QUE SÍ!", icono: "heart", color: "#EC4899", t0: "claro", t1: ["cada", -0.05], size: 52, w: 580 },
    { tipo: "prop", que: "batido", quien: "laura", t0: ["cada", 0.2], t1: ["truco", 0.2] },
    { tipo: "prop", que: "batido", quien: "flaco", t0: ["cada", 0.3], t1: ["truco", 0.2] },
    { tipo: "icono", x: 5700, y: 1180, icono: "lightbulb", color: "#F59E0B", size: 110, deco: true, t0: "truco", t1: ["dejadme", -0.05] },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "DÉJAME A LA VISTA", icono: "eye", color: "#F59E0B", t0: "dejadme", t1: ["no", -0.05], size: 40, w: 600 },
    { tipo: "icono", x: BX + 150, y: 1180, icono: "eye", color: "#1D6BFF", size: 80, deco: true, t0: "vista", t1: ["otra", -0.05] },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "¡QUE NO SE OLVIDE NADIE!", icono: "check-circle", color: "#16A34A", t0: "no", t1: ["otra", -0.05], size: 38, w: 680 },
  ],
  tarjeta: {
    x: 5550, y: 560, w: 1000, t0: "cada", hasta: "dejadme", cierra: ["dejadme", -0.15], titulo: "LA CUENTA", iconoTitulo: "calculator",
    filas: [
      { t: "cada", icono: "users", color: "#3D7BD9", texto: "2 × 3 g AL DÍA", size: 52 },
      { t: "trescientos", icono: "jar", color: "#6B7280", texto: "BOTE DE 300 g", size: 52 },
      { t: "cincuenta", icono: "calendar-check", color: "#16A34A", texto: "= 50 DÍAS", size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿qué es el monohidrato?" },

  sfx: [
    ["claro", "campanilla", -14, "¡claro que sí!"],
    ...["eso", "dejadme"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["truco", "pop-1", -14, "truco"],
    ["cada", "pop-2", -14, "fila"],
    ["trescientos", "pop-2", -14, "fila"],
    ["cincuenta", "campanilla", -14, "50 días"],
    ["vista", "pop-3", -15, "a la vista"],
    ["no", "pop-1", -14, "que no se olvide"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
