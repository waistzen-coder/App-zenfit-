// Vídeo viral 182: «El Armario · cap. 36: ¡noche de pelis!» (lo pidió la llamada del cap. 35, con el ejemplo «¡noche de
// pelis!»). Anteriormente: ¡limpieza de armario! (los cinco en la balda). Hoy, noche de pelis: todos bajan a la encimera,
// aparece una tableta en la balda («tabletPeli», prop nuevo del motor común) y se apagan las luces (la cocina se oscurece y
// la pantalla los ilumina). El pre-entreno: «¿Qué ponemos? ¡Una de miedo!». La nueva: «¡Esta! La noche del bote vacío».
// ¡Susto!: «¡Aaah! ¡No queda ni un cacito!». La creatina, tranquila: «a tres gramos al día, yo tengo para rato». Solo los
// botes. Sin promesas de salud (solo la cantidad de la declaración autorizada).
const ENCIMERA = 1500, BALDA = 1120;
const X = { cr: 5555, wh: 5770, pr: 5985, ca: 6200, nu: 6415 }; // en la balda (como al final del cap. 35) y luego en la encimera
const TB = 5985; // la tableta, en el centro de la balda
const A = [5925, 1060, 0.83]; // anteriormente: la balda
const H = [5985, 1180, 0.83]; // hoy: la balda y la encimera
const P = [5985, 1290, 1.12]; // el pre-entreno
const T = [6110, 1130, 1.0]; // la tableta y la nueva
const W = [5985, 1180, 0.95]; // ¡el susto!: todos
const C = [5690, 1225, 1.12]; // la creatina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// todos saltan a la encimera, uno tras otro
const salta = (d) => [[0, BALDA], [["abajo", d], BALDA], [["abajo", d + 0.18], BALDA - 80, "o"], [["abajo", d + 0.45], ENCIMERA, "i"]];
const D = { cr: 0, wh: 0.08, pr: 0.16, ca: 0.24, nu: 0.32 };
// las caras de los que miran (sin hablar)
const EMO_RESTO = [[0, "feliz"], ["hoy", "alegre"], ["abajo", "sorpresa"], [["abajo", 0.6], "alegre"], ["miedo", "seria"], ["aaah", "sorpresa"],
  ["tranquilos", "seria"], ["tengo", "feliz"]];
const BRAZOS_RESTO = [[0, "arriba"], ["hoy", "jarras"], ["abajo", "arriba"], [["abajo", 0.6], "jarras"], ["la", "abajo"], ["aaah", "arriba"],
  ["tranquilos", "abiertos"], ["tengo", "jarras"]];
// todos miran a la pantalla (arriba, hacia el centro) mientras dura la peli
const mirada = (dx) => [[0, 0, 0.2], ["hoy", 0, 0.1], [["luces", 0.2], dx, -1], ["tranquilos", -1, 0], ["que2", 0, 0.2]];

export default {
  numero: 182,
  palabras: {
    anteriormente: ["Anteriormente"], limpieza: ["limpieza"], hoy: ["Hoy"], todos: ["Todos"], abajo: ["abajo"], y1: ["y", 1], luces: ["luces"],
    que1: ["Qué", 1], una: ["Una"], miedo: ["miedo"], esta: ["Esta"], la: ["La"], aaah: ["Aaah"], no: ["No"], tranquilos: ["Tranquilos"],
    tres: ["tres"], yo: ["yo"], tengo: ["tengo"], que2: ["Qué", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "limpieza", "hoy", "noche", "pelis", "todos", "abajo", "luces", "fuera", "ponemos", "miedo", "esta", "bote", "vacio",
    "aaah", "queda", "cacito", "tranquilos", "tres", "gramos", "dia", "rato", "treinta", "siete", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], A, true),
    ...plano("hoy", ["que1", -0.01], H),
    ...plano("que1", ["esta", -0.01], P),
    ...plano("esta", ["aaah", -0.01], T),
    ...plano("aaah", ["tranquilos", -0.01], W),
    ...plano("tranquilos", ["que2", -0.01], C),
    [["que2", 0], 5985, 1100 + 160, 0.97, "step"],
    [["que2", 0.35], 5985, 1100, 0.97, "io3"],
    [["fin", 0.5], 5985, 1099, 0.99, "s"],
  ],
  sacudidas: [[["abajo", 0.5], 0.03, 2], [["aaah", 0], 0.07, 3]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1.15, t0: -1 },
    // ¡luces fuera!: la cocina se queda a oscuras (por detrás de la tableta y de los botes)
    { tipo: "oscuro", fondo: true, x: 4700, w: 2600, color: "#050A18", t0: -1, nivel: [[0, 0], [["luces", 0.1], 0], [["luces", 0.35], 0.72, "o"]] },
    // la tableta, en la balda; su luz cae sobre los botes
    { tipo: "foco", fondo: true, x: TB, y: ENCIMERA, alto: ENCIMERA - BALDA + 20, ancho: 560, t0: "luces", t1: 99 },
    { tipo: "prop", que: "tabletPeli", fondo: true, x: TB, y: BALDA, s: 1.3, t0: ["luces", -0.1], t1: 99 },
    {
      // el whey
      tipo: "botevivo", fondo: true, x: X.wh, y: BALDA, s: 0.72, alto: 110, t0: -1, diseno: WHEY, habla: [], yk: salta(D.wh),
      emo: EMO_RESTO, brazos: BRAZOS_RESTO, mira: mirada(0.6), saltos: [["aaah", 0.04]],
    },
    {
      // la crema de cacahuete
      tipo: "botevivo", fondo: true, x: X.ca, y: BALDA, s: 0.7, alto: 100, t0: -1, diseno: CACA, habla: [], yk: salta(D.ca),
      emo: EMO_RESTO, brazos: BRAZOS_RESTO, mira: mirada(-0.6), saltos: [["aaah", 0.08]],
    },
    {
      // el pre-entreno: elige peli de miedo… y se asusta
      tipo: "botevivo", fondo: true, x: X.pr, y: BALDA, s: 0.66, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, lineas: [3, 5], yk: salta(D.pr),
      saltos: [["aaah", 0]],
      emo: [[0, "feliz"], ["hoy", "alegre"], ["abajo", "sorpresa"], [["abajo", 0.6], "alegre"], ["que1", "alegre"], ["una", "feliz"], ["esta", "alegre"],
        ["la", "seria"], ["aaah", "sorpresa"], ["tranquilos", "seria"], ["tengo", "alegre"]],
      brazos: [[0, "arriba"], ["hoy", "jarras"], ["abajo", "arriba"], [["abajo", 0.6], "jarras"], ["que1", "abiertos"], ["una", "arriba"], ["esta", "jarras"],
        ["la", "abajo"], ["aaah", "arriba"], ["no", "abiertos"], ["tranquilos", "abajo"], ["tengo", "jarras"]],
      mira: [[0, 0, 0.2], ["hoy", 0, 0.1], [["luces", 0.2], 0, -1], ["que1", 0, 0.2], ["esta", 1, 0], ["la", 0, -1], ["no", 0, 0.2], ["tranquilos", -1, 0],
        ["que2", 0, 0.2]],
    },
    {
      // la creatina de siempre: narra y no se asusta
      tipo: "botevivo", fondo: true, x: X.cr, y: BALDA, s: 0.72, alto: 100, t0: -1, lineas: [1, 2, 6, 7], yk: salta(D.cr),
      emo: [[0, "feliz"], ["hoy", "alegre"], ["abajo", "sorpresa"], [["abajo", 0.6], "alegre"], ["miedo", "seria"], ["aaah", "seria"], ["tranquilos", "alegre"],
        ["tengo", "feliz"], ["que2", "alegre"]],
      brazos: [[0, "posa"], ["limpieza", "arriba"], ["hoy", "jarras"], ["todos", "senala"], ["abajo", "arriba"], [["abajo", 0.6], "jarras"], ["luces", "dedo"],
        [["luces", 0.5], "abajo"], ["tranquilos", "abiertos"], ["tres", "dedo"], ["yo", "jarras"], ["tengo", "posa"], ["que2", "saludo"]],
      saluda: [[["que2", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["hoy", 0, 0.1], ["abajo", 0, 0.2], [["luces", 0.2], 1, -1], ["tranquilos", 0, 0.1], ["que2", 0, 0.2]],
    },
    {
      // la nueva: elige la peli
      tipo: "botevivo", fondo: true, x: X.nu, y: BALDA, s: 0.72, alto: 100, t0: -1, lineas: [4], yk: salta(D.nu), saltos: [["aaah", 0.12]],
      emo: [[0, "feliz"], ["hoy", "alegre"], ["abajo", "sorpresa"], [["abajo", 0.6], "alegre"], ["esta", "feliz"], ["la", "seria"], ["aaah", "sorpresa"],
        ["tranquilos", "seria"], ["tengo", "feliz"]],
      brazos: [[0, "arriba"], ["hoy", "jarras"], ["abajo", "arriba"], [["abajo", 0.6], "jarras"], ["esta", "senala"], ["la", "abajo"], ["aaah", "arriba"],
        ["tranquilos", "abiertos"], ["tengo", "jarras"]],
      mira: [[0, 0, 0.2], ["hoy", 0, 0.1], [["luces", 0.2], -1, -1], ["esta", 0, 0.2], [["esta", 0.2], -1, -1], ["tranquilos", -1, 0], ["que2", 0, 0.2]],
    },
    { tipo: "icono", x: X.pr + 120, y: 1330, icono: "ghost", color: "#E9EDF5", size: 80, tiembla: true, deco: true, t0: "miedo", t1: ["esta", -0.05] },
    // ¡el susto!: un fantasma en la pantalla
    { tipo: "icono", x: TB, y: BALDA - 190, icono: "ghost", color: "#FFFFFF", size: 130, tiembla: true, deco: true, t0: "aaah", t1: ["tranquilos", -0.05] },
    { tipo: "pildora", x: A[0], y: 630, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["limpieza", -0.05], size: 56, w: 760 },
    { tipo: "pildora", x: A[0], y: 630, texto: "…¡LIMPIEZA DE ARMARIO!", icono: "broom", color: "#16A34A", t0: "limpieza", t1: ["hoy", -0.25], size: 56, w: 920 },
    { tipo: "pildora", x: H[0], y: 730, texto: "HOY: ¡NOCHE DE PELIS!", icono: "film-slate", color: "#1D6BFF", t0: "hoy", t1: ["todos", -0.05], size: 56, w: 940 },
    { tipo: "pildora", x: H[0], y: 730, texto: "¡TODOS ABAJO!", icono: "arrow-fat-down", color: "#F59E0B", t0: "todos", t1: ["y1", -0.05], size: 56, w: 640 },
    { tipo: "pildora", x: H[0], y: 730, texto: "…¡Y LUCES FUERA!", icono: "lightbulb-filament", color: "#6D28D9", t0: "y1", t1: ["que1", -0.25], size: 56, w: 760 },
    { tipo: "pildora", x: P[0], y: 1183, texto: "«¿QUÉ PONEMOS?»", icono: "question", color: "#F59E0B", t0: "que1", t1: ["una", -0.05], size: 46, w: 640 },
    { tipo: "pildora", x: P[0], y: 1183, texto: "«¡UNA DE MIEDO!»", icono: "ghost", color: "#6D28D9", t0: "una", t1: ["esta", -0.25], size: 46, w: 640 },
    { tipo: "pildora", x: T[0], y: 690, texto: "«¡ESTA!»", icono: "film-slate", color: "#16A34A", t0: "esta", t1: ["la", -0.05], size: 50, w: 380 },
    { tipo: "pildora", x: T[0], y: 690, texto: "«LA NOCHE DEL BOTE VACÍO»", icono: "moon", color: "#6D28D9", t0: "la", t1: ["aaah", -0.25], size: 48, w: 880 },
    { tipo: "pildora", x: W[0], y: 690, texto: "¡AAAH!", icono: "ghost", color: "#EF4444", t0: "aaah", t1: ["no", -0.05], size: 58, w: 420 },
    { tipo: "pildora", x: W[0], y: 690, texto: "«¡NO QUEDA NI UN CACITO!»", icono: "warning", color: "#EF4444", t0: "no", t1: ["tranquilos", -0.25], size: 50, w: 900 },
    { tipo: "pildora", x: C[0], y: 1140, texto: "«TRANQUILOS…»", icono: "hand-palm", color: "#16A34A", t0: "tranquilos", t1: ["tres", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: C[0], y: 1140, texto: "3 g AL DÍA…", icono: "scales", color: "#1D6BFF", t0: "tres", t1: ["yo", -0.05], size: 52, w: 480 },
    { tipo: "pildora", x: C[0], y: 1140, texto: "…¡TENGO PARA RATO!", icono: "check-circle", color: "#16A34A", t0: "yo", t1: ["que2", -0.25], size: 48, w: 700 },
  ],
  cta: { t: ["que2", -0.05], siguenos: "comenta", x: 5985, y: 800, titulo: "¿Y EN EL CAP. 37?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡concurso de talentos!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ["limpieza", "pop-2", -16, "¡limpieza de armario!"],
    ...["hoy", "que1", "esta", "tranquilos"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["abajo", 0.1], "boing", -19, "saltan"],
    [["abajo", 0.45], "golpe-madera", -16, "aterrizan en la encimera"],
    [["abajo", 0.77], "golpe-madera", -18, "aterrizan en la encimera"],
    [["luces", 0.1], "click-2", -10, "el interruptor"],
    ["miedo", "crujido", -16, "una de miedo"],
    ["la", "whoosh-2", -18, "el título"],
    ["aaah", "golpe-climax", -12, "¡el susto!"],
    ["tres", "pop-2", -15, "3 gramos"],
    ["tengo", "campanilla", -17, "¡tengo para rato!"],
    [["que2", -0.05], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
