// Vídeo viral 136: «Tipos de gente del gym · Nº 28: el que cambia de rutina cada semana». Narración de documental.
// El ejemplar, cada lunes, una rutina nueva: la primera, leída en el móvil («sacada de internet»); la siguiente,
// sentadillas; la otra, saltos de tijera. Llega Laura: «¿Qué tal la de la semana pasada?». «¡Esa ya no! ¡Esta es la
// buena!» (y enseña el móvil). Consejo: elige una rutina y dale unas semanas antes de cambiarla. Sin promesas de salud.
const BX = 3300; // el ejemplar
const LX = BX + 430; // donde se para Laura, de cara a la izquierda
const CX = BX + 170;
const SUELO = 1800, ALTO = 1740;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [BX + 40, 1420, 1.05]; // el ejemplar, presentado
const W = [BX + 60, 1400, 1.0]; // lunes: rutina nueva (en el móvil)
const J = [BX + 20, 1420, 1.1]; // lunes siguiente… otra; y otra más
const D = [BX + 215, 1400, 1.0]; // llega Laura
const TIJERA_ABRE = { aL: 150, eL: 10, aR: 150, eR: 10 };
const TIJERA_CIERRA = { aL: 16, eL: 6, aR: 16, eR: 6 };
// semana 3: saltos de tijera (cuatro saltos entre «y» y la pregunta de Laura)
const SALTOS = [0.15, 0.6, 1.05, 1.5].map((d) => ["y1", d]);
const SALTA_Y = SALTOS.flatMap(([w, d]) => [[[w, d], SUELO], [[w, d + 0.16], ALTO, "o"], [[w, d + 0.32], SUELO, "i"]]);
const TIJERA = SALTOS.flatMap(([w, d]) => [[[w, d + 0.16], TIJERA_ABRE, "o"], [[w, d + 0.32], TIJERA_CIERRA, "i"]]);

export default {
  numero: 136,
  sinMarcador: true,
  ropa: { gym: { ropa: "#8B5CF6", cinta: "#22C55E" } },
  palabras: {
    veintiocho: ["veintiocho"], cada: ["cada"], observen: ["Observen"], lunes1: ["Lunes", 1], sacada: ["sacada"], internet: ["internet"],
    lunes2: ["Lunes", 2], otra1: ["otra", 1], y1: ["Y", 1], mas: ["más"], que: ["Qué", 2], pasada: ["pasada"], esa: ["Esa"], esta: ["Esta"],
    buena: ["buena"], consejo: ["Consejo"], elige: ["elige"], dale: ["dale"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"],
    fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veintiocho", "cambia", "rutina", "semana", "ejemplar", "lunes", "nueva", "internet", "siguiente", "otra", "mas", "pasada", "buena",
    "consejo", "elige", "semanas", "cambiarla", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["lunes2", -0.01], W),
    ...plano("lunes2", ["que", -0.01], J),
    ...plano("que", ["consejo", -0.25], D),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["esa", 0.03, 2]],

  actores: {
    gym: {
      x: [[0, BX]],
      y: [[0, SUELO], ...SALTA_Y],
      face: [[0, 1]],
      habla: [[["esa", -0.05], ["buena", 0.6]]],
      agacha: [[0, 0], [["lunes2", 0.1], 0], [["lunes2", 0.4], 0.6, "io"], [["lunes2", 0.7], 0, "io"], [["lunes2", 1.0], 0.6, "io"], [["y1", -0.02], 0, "io"]],
      pose: [[0, "reposo"], [["lunes1", 0], "reposo"], [["lunes1", 0.2], "telefono", "io"], [["lunes2", -0.01], "telefono"], ["lunes2", "pecho", "step"],
        [["y1", 0.1], "pecho"], [["y1", 0.15], TIJERA_CIERRA, "io"], ...TIJERA, [["que", 0], TIJERA_CIERRA], [["que", 0.25], "reposo", "io"],
        [["esa", -0.1], "reposo"], [["esa", 0.15], "telefono", "io"], [["consejo", -0.01], "telefono"], ["consejo", "reposo", "step"]],
      gesto: [[0, "orgullo"], ["observen", "sonrisa"], ["lunes1", "wow"], ["lunes2", "esfuerzo"], ["y1", "esfuerzo"], ["que", "neutro"], ["esa", "orgullo"],
        ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["lunes1", 0.6, 0.7], ["lunes2", 0.6, 0], ["que", 0.9, 0], ["esa", 0.6, 0.6], ["esta", 0.9, 0.1], ["consejo", 0.6, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4600], [["otra1", 0.3], 4600], [["que", -0.1], LX, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["otra1", 0.3]]],
      habla: [[["que", -0.05], ["pasada", 0.6]]],
      pose: [[0, "reposo"], [["que", 0], "reposo"], [["que", 0.2], "explica", "io"], [["esa", 0], "explica"], [["esa", 0.3], "cruzados", "io"]],
      gesto: [[0, "neutro"], ["que", "ceja"], ["esta", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["que", 0.6, 0.1], ["esta", 0.6, 0.5]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    // el móvil: la rutina de internet… y luego «la buena»
    { tipo: "prop", que: "movil", quien: "gym", t0: "lunes1", t1: ["lunes2", 0] },
    { tipo: "prop", que: "movil", quien: "gym", t0: "esa", t1: ["consejo", -0.01] },
    // una rutina por semana (cada una de un color)
    { tipo: "icono", x: BX - 210, y: 1250, icono: "clipboard-text", color: "#1D6BFF", size: 96, deco: true, t0: "lunes1", t1: ["lunes2", -0.05] },
    { tipo: "icono", x: BX + 200, y: 1250, icono: "clipboard-text", color: "#16A34A", size: 96, deco: true, t0: "lunes2", t1: ["y1", -0.05] },
    { tipo: "icono", x: BX + 200, y: 1250, icono: "clipboard-text", color: "#F59E0B", size: 96, deco: true, t0: "y1", t1: ["que", -0.05] },
    { tipo: "icono", x: BX - 210, y: 1300, icono: "x-circle", color: "#EF4444", size: 90, deco: true, t0: "esa", t1: ["esta", -0.05] },
    { tipo: "icono", x: BX - 210, y: 1300, icono: "star", color: "#F59E0B", size: 90, deco: true, t0: "buena", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veintiocho", -0.05], size: 48, w: 860 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 28: CAMBIA DE RUTINA…", icono: "repeat", color: "#8B5CF6", t0: "veintiocho", t1: ["cada", -0.05], size: 46, w: 860 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…¡CADA SEMANA!", icono: "calendar-blank", color: "#8B5CF6", t0: "cada", t1: ["observen", -0.25], size: 50, w: 600 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["lunes1", -0.05], size: 48, w: 800 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "LUNES: RUTINA NUEVA", icono: "calendar-plus", color: "#1D6BFF", t0: "lunes1", t1: ["sacada", -0.05], size: 48, w: 760 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "…SACADA DE INTERNET", icono: "device-mobile", color: "#1D6BFF", t0: "sacada", t1: ["lunes2", -0.25], size: 48, w: 760 },
    { tipo: "pildora", x: J[0], y: 1080, texto: "LUNES SIGUIENTE… ¡OTRA!", icono: "calendar-plus", color: "#16A34A", t0: "lunes2", t1: ["y1", -0.05], size: 44, w: 800 },
    { tipo: "pildora", x: J[0], y: 1080, texto: "…¡Y OTRA MÁS!", icono: "calendar-plus", color: "#F59E0B", t0: "y1", t1: ["que", -0.25], size: 46, w: 560 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "¿LA DE LA SEMANA PASADA?", icono: "question", color: "#DB2777", t0: "que", t1: ["esa", -0.05], size: 46, w: 880 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "¡ESA YA NO!", icono: "x-circle", color: "#EF4444", t0: "esa", t1: ["esta", -0.05], size: 50, w: 520 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "¡ESTA ES LA BUENA!", icono: "star", color: "#F59E0B", t0: "esta", t1: ["consejo", 0.1], size: 50, w: 700 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "elige", icono: "clipboard-text", color: "#1D6BFF", texto: "ELIGE UNA RUTINA", size: 54 },
      { t: "dale", icono: "calendar-check", color: "#16A34A", texto: "DALE UNAS SEMANAS", size: 54 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_las_rutinas" },

  sfx: [
    ["veintiocho", "pop-1", -13, "Nº 28"],
    ...["observen", "lunes2", "que"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["lunes1", "pop-2", -15, "rutina nueva"],
    ["sacada", "teclado-1", -16, "internet"],
    [["lunes2", 0.05], "pop-2", -15, "otra"],
    [["lunes2", 0.4], "whoosh-1", -19, "sentadilla"],
    ["y1", "pop-2", -15, "otra más"],
    ...SALTOS.map(([w, d]) => [[w, d + 0.32], "golpe-madera", -20, "salto"]),
    ["que", "pop-3", -16, "¿qué tal?"],
    ["esa", "boing", -15, "¡esa ya no!"],
    ["buena", "campanilla", -15, "la buena"],
    ["consejo", "pop-1", -11, "consejo"],
    ["elige", "pop-2", -14, "fila"],
    ["dale", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
