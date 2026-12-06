// Vídeo viral 158: «POV: eres el banco de abdominales (todos se tumban… y se quedan mirando el móvil)». Narra el banco
// (el «banco» del motor común, con cara en el acolchado, como en el 113 y el 118). Se tumba Rubén («¡venga, a por
// ello!»), saca el móvil y se queda mirando: un minuto, cinco, ¡diez! «¡Que no soy una cama!». Luego viene Laura: hace su
// serie, se levanta y deja el banco libre. «¡Así da gusto!». Consejo: entre series, levántate y deja el banco a otro.
// Sin promesas de salud.
// Tumbados: la pelvis en el acolchado, el tronco con «lean» (gira sobre la cadera; mirando a la izquierda, hacia atrás
// es hacia la derecha) y las piernas dobladas a mano («patas»), como en el 154.
const BX = 3400; // el banco (acolchado de 3150 a 3650, arriba en y 1548)
const HX = BX - 60; // la cadera de quien se tumba (la cabeza queda a la derecha y los pies a la izquierda)
const YT = 1548 - 36 + 252; // tumbado: la pelvis apoyada en el acolchado
const PIE0 = { L: 0, R: 0, kL: 0, kR: 0 };
const RODILLAS = { L: 126, R: 132, kL: 86, kR: 92 }; // los muslos hacia arriba y los pies en el banco
const PECHO = { aL: -55, eL: -8, aR: 55, eR: 8 }; // los brazos hacia las rodillas
const MOVIL = { aL: -40, eL: -50, aR: 36, eR: 118 }; // tumbado con el móvil: el brazo de atrás también hacia arriba (no por el banco)
const TUMB = -86, ARR = 6; // tumbado y arriba del todo
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const A = [BX, 1500, 1.25]; // el banco, de cerca
const B = [BX + 20, 1420, 1.0]; // se tumba uno / Laura
const C = [BX + 20, 1440, 1.18]; // el móvil
const H = [BX + 20, 1440, 1.08]; // ¡así da gusto!
const CX = BX + 20;
// Laura: dos abdominales en «hace su serie»
const REPS = [0, 0.4];

export default {
  numero: 158,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], de: ["de"], se1: ["Se", 1], tumba: ["tumba"], venga: ["venga"], saca: ["Saca"], movil1: ["móvil", 1], y1: ["y", 1],
    mirando: ["mirando"], un: ["Un"], cinco: ["cinco"], diez: ["diez"], que: ["Que"], cama: ["cama"], luego: ["Luego"], hace: ["hace"],
    se3: ["se", 3], levanta: ["levanta"], y2: ["y", 2], me: ["me"], libre: ["libre"], asi: ["Así"], gusto: ["gusto"], consejo: ["Consejo"],
    entre: ["entre", 1], deja2: ["deja", 2], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "banco", "abdominales", "tumba", "venga", "saca", "movil", "mirando", "minuto", "cinco", "diez", "cama", "luego", "otra",
    "serie", "levanta", "libre", "gusto", "consejo", "series", "levantate", "deja", "otro", "miras", "comenta"],

  cam: [
    ...plano(0, ["se1", -0.01], A, true),
    ...plano("se1", ["saca", -0.01], B),
    ...plano("saca", ["luego", -0.01], C),
    ...plano("luego", ["asi", -0.01], B),
    ...plano("asi", ["consejo", -0.01], H),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["tu", -0.45], CX, 1250, 0.95, "s"],
    [["tu", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["cama", 0.06, 3], [["diez", 0.05], 0.03, 2]],

  actores: {
    ruben: {
      x: [[0, BX + 750], [["se1", 0], BX + 750], [["tumba", 0.1], HX, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["se1", -0.02]], [["luego", -0.02], 99]],
      y: [[0, 1800], [["tumba", 0.1], 1800], [["tumba", 0.4], YT, "io"]],
      lean: [[0, 0], [["tumba", 0.1], 0], [["tumba", 0.4], TUMB, "io"]],
      patas: [[0, PIE0], [["tumba", 0.1], PIE0], [["tumba", 0.4], RODILLAS, "io"]],
      sinPasos: [[["tumba", 0.1], 99]],
      pose: [[0, "reposo"], [["tumba", 0.1], "reposo"], [["tumba", 0.4], PECHO, "io"], [["saca", -0.2], PECHO], [["saca", 0.08], MOVIL, "io"]],
      gesto: [[0, "sonrisa"], ["venga", "orgullo"], ["saca", "sonrisa"], ["mirando", "neutro"], ["diez", "wow"], ["que", "neutro"]],
      mira: [[0, 0.6, 0], ["saca", 0.8, 0.6]],
    },
    laura: {
      m: 0.1,
      x: [[0, HX], [["y2", 0], HX], [["libre", 0.4], BX - 900, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["luego", -0.02]], [["asi", -0.02], 99]],
      y: [[0, YT], [["levanta", -0.05], YT], [["levanta", 0.25], 1800, "io"]],
      lean: [[0, TUMB], ...REPS.flatMap((d) => [[["hace", d], TUMB], [["hace", d + 0.2], ARR, "io"], [["hace", d + 0.4], TUMB, "io"]]),
        [["levanta", -0.05], TUMB], [["levanta", 0.25], 0, "io"]],
      patas: [[0, RODILLAS], [["levanta", -0.05], RODILLAS], [["levanta", 0.25], PIE0, "io"]],
      sinPasos: [[-1, ["y2", 0]]],
      pose: [[0, PECHO], [["levanta", 0.1], PECHO], [["levanta", 0.35], "reposo", "io"], [["me", 0.1], "reposo"], [["me", 0.3], "alto", "io"]],
      gesto: [[0, "sonrisa"], ["hace", "esfuerzo"], ["levanta", "sonrisa"]],
      mira: [[0, 0.6, 0], ["hace", 0.6, -0.3], ["levanta", 0.6, 0], ["me", -0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // el banco: narra todo el rato
      tipo: "banco", x: BX, y: 1548, t0: -1, habla: [[0, 99]],
      cejas: [[0, 0], ["se1", 0], ["venga", 0.6], ["saca", 0], ["mirando", -0.4], ["un", -0.6], ["diez", -1], ["que", -1], ["luego", 0.2], ["hace", 0.6],
        ["libre", 1], ["asi", 0.8], ["consejo", 0]],
      mira: [[0, 0], ["se1", 1], ["tumba", 0.5], ["saca", 0.6], ["que", 0], ["luego", 0.3], ["libre", -1], ["asi", 0]],
    },
    { tipo: "prop", que: "movil", quien: "ruben", t0: "saca", t1: ["luego", -0.02] },
    // un minuto… cinco… ¡diez!: el reloj de arena; «¡que no soy una cama!»: la cama tachada
    { tipo: "icono", x: BX + 330, y: 1300, icono: "hourglass-high", color: "#F59E0B", size: 84, tiembla: true, deco: true, t0: "un", t1: ["que", -0.05] },
    { tipo: "icono", x: BX + 330, y: 1300, icono: "bed", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: "que", t1: ["luego", -0.05] },
    { tipo: "icono", x: BX - 330, y: 1300, icono: "smiley-angry", color: "#EF4444", size: 84, deco: true, t0: "cama", t1: ["luego", -0.05] },
    // ¡así da gusto!
    { tipo: "icono", x: BX + 300, y: 1330, icono: "thumbs-up", color: "#16A34A", size: 90, deco: true, t0: "asi", t1: ["consejo", -0.05] },
    { tipo: "icono", x: BX - 300, y: 1330, icono: "sparkle", color: "#F59E0B", size: 80, deco: true, t0: "asi", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: A[0], y: 1228, texto: "POV: ERES EL BANCO…", icono: "eye", color: "#1D6BFF", t0: -1, t1: ["de", -0.05], size: 40, w: 640 },
    { tipo: "pildora", x: A[0], y: 1228, texto: "…DE ABDOMINALES", icono: "arrows-down-up", color: "#1D6BFF", t0: "de", t1: ["se1", -0.25], size: 40, w: 600 },
    { tipo: "pildora", x: B[0], y: 1100, texto: "SE TUMBA UNO…", icono: "user", color: "#6B7280", t0: "se1", t1: ["venga", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: B[0], y: 1100, texto: "«¡VENGA, A POR ELLO!»", icono: "lightning", color: "#F59E0B", t0: "venga", t1: ["saca", -0.25], size: 50, w: 800 },
    { tipo: "pildora", x: C[0], y: 1150, texto: "SACA EL MÓVIL…", icono: "device-mobile", color: "#6B7280", t0: "saca", t1: ["y1", -0.05], size: 42, w: 560 },
    { tipo: "pildora", x: C[0], y: 1150, texto: "…Y SE QUEDA MIRANDO", icono: "device-mobile", color: "#6B7280", t0: "y1", t1: ["un", -0.05], size: 42, w: 700 },
    { tipo: "pildora", x: C[0], y: 1150, texto: "UN MINUTO…", icono: "clock", color: "#F59E0B", t0: "un", t1: ["cinco", -0.05], size: 42, w: 440 },
    { tipo: "pildora", x: C[0], y: 1150, texto: "…CINCO…", icono: "clock", color: "#F97316", t0: "cinco", t1: ["diez", -0.05], size: 42, w: 360 },
    { tipo: "pildora", x: C[0], y: 1150, texto: "…¡DIEZ!", icono: "clock", color: "#EF4444", t0: "diez", t1: ["que", -0.05], size: 42, w: 340 },
    { tipo: "pildora", x: C[0], y: 1150, texto: "¡QUE NO SOY UNA CAMA!", icono: "bed", color: "#EF4444", t0: "que", t1: ["luego", -0.25], size: 42, w: 740 },
    { tipo: "pildora", x: B[0], y: 1100, texto: "LUEGO VIENE OTRA…", icono: "user", color: "#DB2777", t0: "luego", t1: ["hace", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: B[0], y: 1100, texto: "HACE SU SERIE…", icono: "arrows-down-up", color: "#16A34A", t0: "hace", t1: ["se3", -0.05], size: 50, w: 600 },
    { tipo: "pildora", x: B[0], y: 1100, texto: "SE LEVANTA…", icono: "arrow-fat-up", color: "#16A34A", t0: "se3", t1: ["y2", -0.05], size: 50, w: 500 },
    { tipo: "pildora", x: B[0], y: 1100, texto: "…¡Y ME DEJA LIBRE!", icono: "check-circle", color: "#16A34A", t0: "y2", t1: ["asi", -0.25], size: 50, w: 720 },
    { tipo: "pildora", x: H[0], y: 1160, texto: "¡ASÍ DA GUSTO!", icono: "thumbs-up", color: "#16A34A", t0: "asi", t1: ["consejo", -0.25], size: 46, w: 600 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "entre", icono: "arrow-fat-up", color: "#16A34A", texto: "ENTRE SERIES, LEVÁNTATE", size: 50 },
      { t: "deja2", icono: "users-three", color: "#1D6BFF", texto: "DEJA EL BANCO A OTRO", size: 52 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿Y TÚ MIRAS EL MÓVIL?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡solo un minutito!" },

  sfx: [
    ["pov", "pop-1", -14, "el banco"],
    ...["se1", "saca", "luego", "asi"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["tumba", 0.4], "golpe-madera", -18, "se tumba"],
    ["venga", "campanilla", -16, "¡venga!"],
    ["saca", "pop-2", -16, "el móvil"],
    ["un", "click-2", -17, "un minuto"],
    ["cinco", "click-2", -16, "cinco"],
    ["diez", "click-2", -14, "¡diez!"],
    ["cama", "golpe-climax", -14, "¡que no soy una cama!"],
    ...REPS.map((d) => [["hace", d + 0.2], "pop-2", -19, "abdominal"]),
    [["levanta", 0.1], "whoosh-1", -18, "se levanta"],
    ["libre", "pop-3", -16, "libre"],
    ["gusto", "campanilla", -15, "¡así da gusto!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["entre", "pop-2", -14, "fila"],
    ["deja2", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
