// Vídeo viral 172: «El Armario · cap. 34: ¡llega un bote nuevo!» (lo pidió la llamada del cap. 33: «¿Y en el cap. 34?»,
// con el ejemplo «¡llega un bote nuevo!»). Anteriormente: ¡volvió la rutina! (los botes en la balda y el desayuno, el
// entreno y el vaso en la encimera). Hoy cae del cielo un bote nuevo en la encimera: ¡la creatina nueva! La de siempre se
// asusta: «¿Me vienen a sustituir?». La nueva: «¡Qué va! Yo espero mi turno: empiezo cuando tú te acabes». La de siempre:
// «Pues ponte cómoda: con tres gramos al día, aún me queda para rato». ¡Bienvenida al armario! Los botes se aprietan y la
// nueva salta a la balda, al final de la fila. Solo los botes. Sin promesas de salud (solo la cantidad de la declaración
// autorizada).
const ENCIMERA = 1500, BALDA = 1120;
const X = { cr: 5490, wh: 5770, pr: 6050, ca: 6330 }; // en la balda, como en el cap. 33
const APRIETA = { cr: 5555, wh: 5770, pr: 5985, ca: 6200, nu: 6415 }; // «¡bienvenida!»: se aprietan y la nueva sube al final
const NX = 6190; // la nueva, en la encimera
const A = [5925, 1060, 0.83]; // anteriormente: la balda y la encimera (el plano final del cap. 33)
const H = [6000, 1080, 0.85]; // hoy: cae el bote nuevo
const N = [NX, 1320, 1.12]; // la nueva, en la encimera
const C = [5690, 990, 1.12]; // la de siempre, en la balda
const W = [5985, 1080, 0.85]; // ¡bienvenida!
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// se aprietan para hacerle sitio (a la vez) y la nueva salta de la encimera a la balda
const aprieta = (id) => [[0, X[id]], [["bienvenida", 0], X[id]], [["bienvenida", 0.45], APRIETA[id], "io"]];
// las caras de los que miran (sin hablar): sorpresa con la caída, dudas con «¿quién será?» y fiesta al final
const EMO_RESTO = [[0, "feliz"], ["hoy", "seria"], ["llega", "sorpresa"], ["quien", "seria"], ["hola", "alegre"], ["otra", "sorpresa"], ["que1", "alegre"],
  ["bienvenida", "feliz"]];
const BRAZOS_RESTO = [[0, "arriba"], ["hoy", "jarras"], ["llega", "abiertos"], ["quien", "jarras"], ["bienvenida", "arriba"], ["que2", "jarras"]];

export default {
  numero: 172,
  palabras: {
    anteriormente: ["Anteriormente"], volvio: ["volvió"], hoy: ["Hoy"], llega: ["llega"], bote: ["bote"], quien: ["Quién"], hola: ["Hola"], soy: ["Soy"],
    otra: ["Otra"], me1: ["Me", 1], que1: ["Qué", 1], yo: ["Yo"], empiezo: ["empiezo"], cuando: ["cuando"], pues: ["Pues"], ponte: ["ponte"], con: ["con"],
    tres: ["tres"], aun: ["aún"], bienvenida: ["Bienvenida"], que2: ["Qué", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "volvio", "rutina", "hoy", "llega", "bote", "nuevo", "quien", "hola", "creatina", "nueva", "otra", "sustituir", "turno", "empiezo",
    "acabes", "comoda", "tres", "gramos", "dia", "rato", "bienvenida", "treinta", "cinco", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], A, true),
    ...plano("hoy", ["hola", -0.01], H),
    ...plano("hola", ["otra", -0.01], N),
    ...plano("otra", ["que1", -0.01], C),
    ...plano("que1", ["pues", -0.01], N),
    ...plano("pues", ["bienvenida", -0.01], C),
    ...plano("bienvenida", ["que2", -0.25], W),
    [["que2", 0.15], 5985, 810, 0.96, "io3"],
    [["fin", 0.5], 5985, 809, 0.97, "s"],
  ],
  sacudidas: [[["bote", 0.3], 0.04, 2], [["bienvenida", 0.65], 0.03, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1.15, t0: -1 },
    // anteriormente: la rutina del cap. 33 en la encimera (el desayuno, el entreno y el vaso)
    { tipo: "prop", que: "taza", x: 5620, y: ENCIMERA, s: 1.1, t0: -1, t1: ["hoy", -0.02] },
    { tipo: "prop", que: "bolCereales", x: 5770, y: ENCIMERA, s: 1.0, t0: -1, t1: ["hoy", -0.02] },
    { tipo: "prop", que: "mancuerna", x: 6020, y: ENCIMERA - 24, s: 1.0, t0: -1, t1: ["hoy", -0.02] },
    { tipo: "prop", que: "vaso", x: 6230, y: ENCIMERA, s: 1.0, t0: -1, t1: ["hoy", -0.02] },
    {
      // el whey (no se mueve: los demás se aprietan hacia él)
      tipo: "botevivo", fondo: true, x: X.wh, y: BALDA, s: 0.72, alto: 110, t0: -1, diseno: WHEY, habla: [],
      emo: EMO_RESTO, brazos: BRAZOS_RESTO,
      mira: [[0, 0, 0.2], ["llega", 1, 1], ["quien", 1, 0.6], ["hola", 1, 1], ["otra", -1, 0], ["que1", 1, 1], ["bienvenida", 0, 0.2]],
    },
    {
      // la crema de cacahuete
      tipo: "botevivo", fondo: true, x: X.ca, y: BALDA, s: 0.7, alto: 100, t0: -1, diseno: CACA, habla: [], xk: aprieta("ca"),
      emo: EMO_RESTO, brazos: BRAZOS_RESTO,
      mira: [[0, 0, 0.2], ["llega", -0.5, 1], ["quien", -1, 0], ["hola", -0.5, 1], ["bienvenida", 0.6, 0.4], [["bienvenida", 0.7], 0, 0.2]],
    },
    {
      // el pre-entreno
      tipo: "botevivo", fondo: true, x: X.pr, y: BALDA, s: 0.66, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, habla: [], xk: aprieta("pr"),
      emo: EMO_RESTO, brazos: BRAZOS_RESTO,
      mira: [[0, 0, 0.2], ["llega", 0.6, 1], ["quien", 1, 0], ["hola", 0.6, 1], ["bienvenida", 1, 0.4], [["bienvenida", 0.7], 0, 0.2]],
    },
    {
      // la creatina de siempre: narra, se asusta y le da la bienvenida
      tipo: "botevivo", fondo: true, x: X.cr, y: BALDA, s: 0.72, alto: 100, t0: -1, lineas: [1, 2, 4, 6, 7], xk: aprieta("cr"),
      saltos: [["volvio", 0]],
      emo: [[0, "feliz"], ["hoy", "seria"], ["llega", "sorpresa"], ["quien", "seria"], ["hola", "sorpresa"], ["me1", "triste"], ["que1", "sorpresa"],
        ["empiezo", "alegre"], ["pues", "feliz"], ["bienvenida", "feliz"], ["que2", "alegre"]],
      brazos: [[0, "posa"], ["volvio", "arriba"], ["hoy", "jarras"], ["llega", "abiertos"], ["quien", "jarras"], ["otra", "abiertos"], ["me1", "triste"],
        ["que1", "abajo"], ["empiezo", "jarras"], ["ponte", "senala"], ["tres", "dedo"], ["aun", "jarras"], ["bienvenida", "arriba"], ["que2", "saludo"]],
      saluda: [[["que2", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["hoy", 0, 0.1], ["llega", 1, 1], ["quien", 1, 0.6], ["otra", 1, 0.9], ["me1", 0, 0.2], ["que1", 1, 0.9], ["pues", 1, 0.9],
        ["tres", 0, 0.1], ["bienvenida", 0, 0.1], ["que2", 0, 0.2]],
    },
    {
      // la creatina nueva: cae del cielo en la encimera y, al final, salta a la balda (al final de la fila)
      tipo: "botevivo", fondo: true, x: NX, y: ENCIMERA, s: 0.72, alto: 100, t0: "llega", lineas: [3, 5],
      xk: [[0, NX], [["bienvenida", 0.1], NX], [["bienvenida", 0.65], APRIETA.nu, "io"]],
      yk: [[0, -200], [["llega", 0], -200], [["bote", 0.3], ENCIMERA, "i"], [["bote", 0.42], ENCIMERA - 40, "o"], [["bote", 0.54], ENCIMERA, "i"],
        [["bienvenida", 0.1], ENCIMERA], [["bienvenida", 0.42], BALDA - 160, "o"], [["bienvenida", 0.65], BALDA, "i"]],
      emo: [[0, "sorpresa"], [["bote", 0.3], "feliz"], ["hola", "feliz"], ["que1", "alegre"], ["empiezo", "feliz"], ["pues", "alegre"], ["bienvenida", "feliz"],
        ["que2", "alegre"]],
      brazos: [[0, "arriba"], [["bote", 0.3], "posa"], ["soy", "posa"], ["que1", "abiertos"], ["yo", "abajo"], ["empiezo", "izq"], ["pues", "posa"],
        ["bienvenida", "arriba"], ["que2", "jarras"]],
      saluda: [[["hola", 0], ["soy", -0.05]]],
      mira: [[0, 0, 0.2], [["bote", 0.3], -0.4, 0.2], ["hola", 0, 0.1], ["que1", -1, 0], ["empiezo", -1, 0], ["pues", -1, 0], ["bienvenida", 0, 0.2]],
    },
    { tipo: "brillos", x: NX, y: 1330, t0: ["bote", 0.3], t1: ["otra", -0.05] },
    { tipo: "icono", x: X.wh, y: 760, icono: "question", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "quien", t1: ["hola", -0.05] },
    { tipo: "icono", x: X.ca, y: 760, icono: "question", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "quien", t1: ["hola", -0.05] },
    { tipo: "icono", x: 5330, y: 860, icono: "smiley-nervous", color: "#F59E0B", size: 80, tiembla: true, deco: true, t0: "me1", t1: ["que1", -0.05] },
    { tipo: "icono", x: NX + 240, y: 1250, icono: "hourglass-medium", color: "#1D6BFF", size: 80, deco: true, t0: "yo", t1: ["pues", -0.05] },
    { tipo: "icono", x: 5330, y: 860, icono: "couch", color: "#16A34A", size: 80, deco: true, t0: "ponte", t1: ["aun", -0.05] },
    { tipo: "icono", x: 5330, y: 860, icono: "hourglass-high", color: "#1D6BFF", size: 80, deco: true, t0: "aun", t1: ["bienvenida", -0.05] },
    { tipo: "brillos", x: 5985, y: 1000, t0: "bienvenida", t1: ["que2", -0.3] },
    { tipo: "pildora", x: A[0], y: 630, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["volvio", -0.05], size: 56, w: 760 },
    { tipo: "pildora", x: A[0], y: 630, texto: "…¡VOLVIÓ LA RUTINA!", icono: "repeat", color: "#16A34A", t0: "volvio", t1: ["hoy", -0.25], size: 56, w: 900 },
    { tipo: "pildora", x: H[0], y: 630, texto: "HOY: ¡LLEGA UN BOTE NUEVO!", icono: "package", color: "#1D6BFF", t0: "hoy", t1: ["quien", -0.05], size: 56, w: 1040 },
    { tipo: "pildora", x: H[0], y: 630, texto: "¿QUIÉN SERÁ?", icono: "question", color: "#F59E0B", t0: "quien", t1: ["hola", -0.25], size: 56, w: 620 },
    { tipo: "pildora", x: N[0], y: 1640, texto: "«¡HOLA!»", icono: "hand-waving", color: "#1D6BFF", t0: "hola", t1: ["soy", -0.05], size: 50, w: 420 },
    { tipo: "pildora", x: N[0], y: 1640, texto: "«SOY LA CREATINA NUEVA»", icono: "sparkle", color: "#1D6BFF", t0: "soy", t1: ["otra", -0.25], size: 44, w: 820 },
    { tipo: "pildora", x: C[0], y: 695, texto: "«¿OTRA CREATINA?»", icono: "copy", color: "#F59E0B", t0: "otra", t1: ["me1", -0.05], size: 50, w: 720 },
    { tipo: "pildora", x: C[0], y: 695, texto: "«¿ME VIENEN A SUSTITUIR?»", icono: "smiley-sad", color: "#DB2777", t0: "me1", t1: ["que1", -0.25], size: 44, w: 820 },
    { tipo: "pildora", x: N[0], y: 1640, texto: "«¡QUÉ VA!»", icono: "smiley", color: "#16A34A", t0: "que1", t1: ["yo", -0.05], size: 50, w: 460 },
    { tipo: "pildora", x: N[0], y: 1640, texto: "YO ESPERO MI TURNO:", icono: "hourglass-medium", color: "#1D6BFF", t0: "yo", t1: ["empiezo", -0.05], size: 48, w: 720 },
    { tipo: "pildora", x: N[0], y: 1640, texto: "EMPIEZO…", icono: "play-circle", color: "#16A34A", t0: "empiezo", t1: ["cuando", -0.05], size: 50, w: 440 },
    { tipo: "pildora", x: N[0], y: 1640, texto: "…CUANDO TÚ TE ACABES", icono: "arrow-bend-down-right", color: "#16A34A", t0: "cuando", t1: ["pues", -0.25], size: 48, w: 780 },
    { tipo: "pildora", x: C[0], y: 695, texto: "«PONTE CÓMODA…»", icono: "couch", color: "#16A34A", t0: "pues", t1: ["con", -0.05], size: 50, w: 740 },
    { tipo: "pildora", x: C[0], y: 695, texto: "3 GRAMOS AL DÍA…", icono: "scales", color: "#1D6BFF", t0: "con", t1: ["aun", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: C[0], y: 695, texto: "…¡ME QUEDA PARA RATO!", icono: "hourglass-high", color: "#1D6BFF", t0: "aun", t1: ["bienvenida", -0.25], size: 48, w: 780 },
    { tipo: "pildora", x: W[0], y: 630, texto: "¡BIENVENIDA AL ARMARIO!", icono: "confetti", color: "#EC4899", t0: "bienvenida", t1: ["que2", -0.3], size: 56, w: 980 },
  ],
  cta: { t: ["que2", -0.05], siguenos: "comenta", x: 5985, y: 533, titulo: "¿Y EN EL CAP. 35?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡limpieza de armario!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ["volvio", "campanilla", -17, "¡volvió la rutina!"],
    ...["hoy", "hola", "bienvenida"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["llega", 0.2], "whoosh-1", -17, "cae el bote nuevo"],
    [["bote", 0.3], "golpe-madera", -14, "aterriza en la encimera"],
    ["quien", "pop-3", -16, "¿quién será?"],
    [["hola", 0.05], "pop-1", -16, "¡hola!"],
    ["me1", "pop-3", -17, "¿me vienen a sustituir?"],
    ["yo", "pop-2", -16, "espero mi turno"],
    ["ponte", "pop-2", -16, "ponte cómoda"],
    ["tres", "pop-2", -15, "3 gramos"],
    [["bienvenida", 0.1], "boing", -18, "salta a la balda"],
    [["bienvenida", 0.65], "golpe-madera", -17, "aterriza en la balda"],
    [["bienvenida", 0.2], "campanilla", -16, "¡bienvenida!"],
    [["que2", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
