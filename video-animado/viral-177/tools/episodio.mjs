// Vídeo viral 177: «El Armario · cap. 35: ¡limpieza de armario!» (lo pidió la llamada del cap. 34, con el ejemplo
// «¡limpieza de armario!»). Anteriormente: ¡llegó un bote nuevo! (los cinco en la balda, apretados). Hoy, limpieza: todos
// saltan a la encimera y pasa la esponja por la balda. El pre-entreno: «¡Eh! ¿Qué es eso del fondo?». Era el cacito de la
// creatina, escondido detrás de los botes: «¡Mi cacito! ¡Llevaba meses perdido!». La nueva: «¿Y para qué sirve?». «Para
// medir mis tres gramos… sin adivinar» (y el cacito salta a su lado). ¡Armario limpio!: todos vuelven arriba. Solo los
// botes. El cacito suelto («cacitoSuelto») y la esponja («esponja») son props nuevos del motor común. Sin promesas de salud
// (solo la cantidad de la declaración autorizada).
const ENCIMERA = 1500, BALDA = 1120;
const X = { cr: 5555, wh: 5770, pr: 5985, ca: 6200, nu: 6415 }; // en la balda, como al final del cap. 34
const CAX = 5990; // el cacito, al fondo de la balda (detrás del pre-entreno)
const A = [5925, 1060, 0.83]; // anteriormente: la balda (el plano final del cap. 34)
const H = [5985, 1150, 0.83]; // hoy: la balda y la encimera
const F = [5990, 1300, 1.0]; // el cacito en la balda y el pre-entreno abajo
const C = [5690, 1250, 1.12]; // la creatina, en la encimera
const N = [6200, 1330, 1.12]; // la nueva, en la encimera
const M = [5700, 1300, 1.1]; // el cacito baja junto a la creatina
const W = [5985, 1080, 0.85]; // ¡armario limpio!
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -6 : 0), z * 1.04, "s"],
];
const PRE = { cuerpo: "#D62828", borde: "#9E1B1B", tapa: "#111317", raya: "#2A2E35", texto: "PRE-ENTRENO", sub: "SANDÍA", subColor: "#FF8FA3" };
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const CACA = { cuerpo: "#E3B778", borde: "#B8864B", tapa: "#C0392B", raya: "#922B21", texto: "CACAHUETE", sub: "CREMA", subColor: "#F4C27A" };
// todos saltan a la encimera (uno tras otro) y, con «¡armario limpio!», vuelven a la balda
const salta = (d) => [[0, BALDA], [["abajo", d], BALDA], [["abajo", d + 0.18], BALDA - 80, "o"], [["abajo", d + 0.45], ENCIMERA, "i"],
  [["armario3", d], ENCIMERA], [["armario3", d + 0.22], BALDA - 160, "o"], [["armario3", d + 0.45], BALDA, "i"]];
const D = { cr: 0, wh: 0.08, pr: 0.16, ca: 0.24, nu: 0.32 };
// las caras de los que miran (sin hablar)
const EMO_RESTO = [[0, "feliz"], ["hoy", "seria"], ["abajo", "sorpresa"], [["abajo", 0.6], "alegre"], ["eh", "sorpresa"], ["mi", "feliz"], ["armario3", "feliz"]];
const BRAZOS_RESTO = [[0, "arriba"], ["hoy", "jarras"], ["abajo", "arriba"], [["abajo", 0.6], "jarras"], ["mi", "abiertos"], ["y1", "jarras"],
  ["armario3", "arriba"], ["que4", "jarras"]];

export default {
  numero: 177,
  palabras: {
    anteriormente: ["Anteriormente"], llego: ["llegó"], hoy: ["Hoy"], todos: ["Todos"], abajo: ["abajo"], que1: ["que", 1], pasa: ["pasa", 1],
    eh: ["Eh"], que2: ["Qué", 2], mi: ["Mi"], llevaba: ["Llevaba"], y1: ["Y", 1], para2: ["Para", 2], medir: ["medir"], mis: ["mis"], tres: ["tres"],
    sin: ["sin"], armario3: ["Armario", 3], limpio: ["limpio"], que4: ["Qué", 4], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["armario", "llego", "bote", "nuevo", "hoy", "limpieza", "todos", "abajo", "esponja", "eh", "fondo", "cacito", "meses", "perdido", "sirve",
    "medir", "tres", "gramos", "adivinar", "limpio", "treinta", "seis", "comenta"],

  cam: [
    ...plano(0, ["hoy", -0.01], A, true),
    ...plano("hoy", ["eh", -0.01], H),
    ...plano("eh", ["mi", -0.01], F),
    ...plano("mi", ["y1", -0.01], C),
    ...plano("y1", ["para2", -0.01], N),
    ...plano("para2", ["armario3", -0.01], M),
    ...plano("armario3", ["que4", -0.25], W),
    [["que4", 0.15], 5985, 810, 0.96, "io3"],
    [["fin", 0.5], 5985, 809, 0.97, "s"],
  ],
  sacudidas: [[["abajo", 0.5], 0.03, 2], [["armario3", 0.5], 0.03, 2]],

  actores: {},

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "prop", que: "balda", fondo: true, x: 5990, y: BALDA, s: 1.15, t0: -1 },
    // el cacito, al fondo de la balda (detrás de los botes hasta que bajan)
    { tipo: "prop", que: "cacitoSuelto", fondo: true, x: CAX, y: BALDA, s: 0.9, t0: -1, t1: ["medir", 0] },
    {
      // el whey
      tipo: "botevivo", fondo: true, x: X.wh, y: BALDA, s: 0.72, alto: 110, t0: -1, diseno: WHEY, habla: [], yk: salta(D.wh),
      emo: EMO_RESTO, brazos: BRAZOS_RESTO,
      mira: [[0, 0, 0.2], ["eh", 1, -1], ["mi", -1, 0], ["y1", 1, 0], ["armario3", 0, 0.2]],
    },
    {
      // la crema de cacahuete
      tipo: "botevivo", fondo: true, x: X.ca, y: BALDA, s: 0.7, alto: 100, t0: -1, diseno: CACA, habla: [], yk: salta(D.ca),
      emo: EMO_RESTO, brazos: BRAZOS_RESTO,
      mira: [[0, 0, 0.2], ["eh", -1, -1], ["mi", -1, 0], ["y1", 1, 0], ["armario3", 0, 0.2]],
    },
    {
      // el pre-entreno: ve el cacito
      tipo: "botevivo", fondo: true, x: X.pr, y: BALDA, s: 0.66, alto: 90, t0: -1, diseno: PRE, centroGiro: 206, lineas: [3], yk: salta(D.pr),
      emo: [[0, "feliz"], ["hoy", "seria"], ["abajo", "sorpresa"], [["abajo", 0.6], "alegre"], ["eh", "sorpresa"], ["mi", "alegre"], ["armario3", "feliz"]],
      brazos: [[0, "arriba"], ["hoy", "jarras"], ["abajo", "arriba"], [["abajo", 0.6], "jarras"], ["eh", "arriba"], ["que2", "senala"], ["mi", "jarras"],
        ["armario3", "arriba"], ["que4", "jarras"]],
      mira: [[0, 0, 0.2], ["eh", 0, -1], ["mi", -1, 0], ["y1", 1, 0], ["armario3", 0, 0.2]],
    },
    {
      // la creatina de siempre: narra y encuentra su cacito
      tipo: "botevivo", fondo: true, x: X.cr, y: BALDA, s: 0.72, alto: 100, t0: -1, lineas: [1, 2, 4, 6, 7], yk: salta(D.cr),
      saltos: [["mi", 0]],
      emo: [[0, "feliz"], ["hoy", "alegre"], ["abajo", "sorpresa"], [["abajo", 0.6], "alegre"], ["eh", "seria"], ["mi", "sorpresa"], ["llevaba", "feliz"],
        ["y1", "alegre"], ["para2", "feliz"], ["armario3", "feliz"], ["que4", "alegre"]],
      brazos: [[0, "posa"], ["llego", "arriba"], ["hoy", "jarras"], ["todos", "senala"], ["abajo", "arriba"], [["abajo", 0.6], "jarras"], ["mi", "arriba"],
        ["llevaba", "abiertos"], ["y1", "jarras"], ["para2", "dedo"], ["tres", "senala"], ["sin", "jarras"], ["armario3", "arriba"], ["que4", "saludo"]],
      saluda: [[["que4", 0.2], "fin"]],
      mira: [[0, 1, 0.2], ["hoy", 0, 0.1], ["abajo", 0, 0.2], ["eh", 1, -0.4], ["mi", 1, -1], ["y1", 1, 0], ["para2", 0, 0.1], [["medir", 0.3], 1, 0.6],
        ["tres", 0, 0.1], ["armario3", 0, 0.1], ["que4", 0, 0.2]],
    },
    {
      // la nueva: pregunta para qué sirve
      tipo: "botevivo", fondo: true, x: X.nu, y: BALDA, s: 0.72, alto: 100, t0: -1, lineas: [5], yk: salta(D.nu),
      emo: [[0, "feliz"], ["hoy", "seria"], ["abajo", "sorpresa"], [["abajo", 0.6], "alegre"], ["eh", "sorpresa"], ["mi", "feliz"], ["y1", "seria"],
        ["para2", "alegre"], ["armario3", "feliz"]],
      brazos: [[0, "arriba"], ["llego", "saludo"], ["hoy", "jarras"], ["abajo", "arriba"], [["abajo", 0.6], "jarras"], ["mi", "abiertos"], ["y1", "abiertos"],
        ["para2", "jarras"], ["armario3", "arriba"], ["que4", "jarras"]],
      mira: [[0, 0, 0.2], ["eh", -1, -1], ["mi", -1, 0], ["y1", -1, -1], ["para2", -1, 0], ["armario3", 0, 0.2]],
    },
    { tipo: "brillos", x: X.nu, y: 1000, t0: "llego", t1: ["hoy", -0.05] },
    // la esponja pasa por la balda vacía
    { tipo: "prop", que: "esponja", x: CAX, y: BALDA, s: 1.0, t0: ["pasa", -0.1], t1: ["mi", -0.02],
      xk: [[0, 760], [["pasa", -0.1], 760], [["eh", -0.05], 240, "io"]],
      rot: [[0, 0], [["pasa", 0.1], -6], [["pasa", 0.3], 6], [["pasa", 0.5], -6], [["pasa", 0.7], 6], [["pasa", 0.9], -6], [["eh", -0.05], 0]] },
    // el cacito salta de la balda a la encimera, junto a la creatina
    { tipo: "prop", que: "cacitoSuelto", x: CAX, y: BALDA, s: 0.9, t0: ["medir", 0], t1: 99,
      xk: [[0, 0], [["medir", 0], 0], [["medir", 0.5], X.cr - CAX, "io"]],
      yk: [[0, 0], [["medir", 0], 0], [["medir", 0.22], -120, "o"], [["medir", 0.5], ENCIMERA + 30 - BALDA, "i"]],
      rot: [[0, 0], [["medir", 0.25], -25, "io"], [["medir", 0.5], 0, "io"]] },
    { tipo: "icono", x: 6350, y: 1320, icono: "broom", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "hoy", t1: ["eh", -0.05] },
    { tipo: "icono", x: CAX - 170, y: 1050, icono: "magnifying-glass", color: "#1D6BFF", size: 80, tiembla: true, deco: true, t0: "que2", t1: ["mi", -0.05] },
    { tipo: "brillos", x: CAX + 40, y: 1040, t0: "mi", t1: ["y1", -0.05] },
    { tipo: "icono", x: X.nu, y: 1120, icono: "question", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "y1", t1: ["para2", -0.05] },
    { tipo: "brillos", x: 5985, y: 1000, t0: ["armario3", 0.45], t1: ["que4", -0.3] },
    { tipo: "pildora", x: A[0], y: 630, texto: "ANTERIORMENTE…", icono: "rewind", color: "#1D6BFF", t0: -1, t1: ["llego", -0.05], size: 56, w: 760 },
    { tipo: "pildora", x: A[0], y: 630, texto: "…¡LLEGÓ UN BOTE NUEVO!", icono: "package", color: "#16A34A", t0: "llego", t1: ["hoy", -0.25], size: 56, w: 920 },
    { tipo: "pildora", x: H[0], y: 730, texto: "HOY: ¡LIMPIEZA DE ARMARIO!", icono: "broom", color: "#1D6BFF", t0: "hoy", t1: ["todos", -0.05], size: 56, w: 1080 },
    { tipo: "pildora", x: H[0], y: 730, texto: "¡TODOS ABAJO!", icono: "arrow-fat-down", color: "#F59E0B", t0: "todos", t1: ["que1", -0.05], size: 56, w: 640 },
    { tipo: "pildora", x: H[0], y: 730, texto: "…QUE PASA LA ESPONJA", icono: "sparkle", color: "#16A34A", t0: "que1", t1: ["eh", -0.25], size: 56, w: 880 },
    { tipo: "pildora", x: F[0], y: 900, texto: "«¡EH!»", icono: "warning", color: "#EF4444", t0: "eh", t1: ["que2", -0.05], size: 50, w: 320 },
    { tipo: "pildora", x: F[0], y: 900, texto: "«¿QUÉ ES ESO DEL FONDO?»", icono: "magnifying-glass", color: "#EF4444", t0: "que2", t1: ["mi", -0.25], size: 48, w: 860 },
    { tipo: "pildora", x: C[0], y: 932, texto: "«¡MI CACITO!»", icono: "sparkle", color: "#16A34A", t0: "mi", t1: ["llevaba", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: C[0], y: 932, texto: "«¡LLEVABA MESES PERDIDO!»", icono: "hourglass-high", color: "#1D6BFF", t0: "llevaba", t1: ["y1", -0.25], size: 46, w: 800 },
    { tipo: "pildora", x: N[0], y: 1010, texto: "«¿Y PARA QUÉ SIRVE?»", icono: "question", color: "#F59E0B", t0: "y1", t1: ["para2", -0.25], size: 50, w: 740 },
    { tipo: "pildora", x: M[0], y: 980, texto: "PARA MEDIR…", icono: "ruler", color: "#1D6BFF", t0: "para2", t1: ["mis", -0.05], size: 52, w: 520 },
    { tipo: "pildora", x: M[0], y: 980, texto: "…MIS 3 GRAMOS…", icono: "scales", color: "#16A34A", t0: "mis", t1: ["sin", -0.05], size: 52, w: 600 },
    { tipo: "pildora", x: M[0], y: 980, texto: "…¡SIN ADIVINAR!", icono: "check-circle", color: "#16A34A", t0: "sin", t1: ["armario3", -0.25], size: 52, w: 620 },
    { tipo: "pildora", x: W[0], y: 630, texto: "¡ARMARIO LIMPIO!", icono: "sparkle", color: "#EC4899", t0: "armario3", t1: ["que4", -0.3], size: 56, w: 760 },
  ],
  cta: { t: ["que4", -0.05], siguenos: "comenta", x: 5985, y: 533, titulo: "¿Y EN EL CAP. 36?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡noche de pelis!" },

  sfx: [
    ["anteriormente", "rebobinado", -14, "anteriormente"],
    ["llego", "campanilla", -17, "¡llegó un bote nuevo!"],
    ...["hoy", "eh", "mi", "y1", "para2", "armario3"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["abajo", 0.1], "boing", -19, "saltan"],
    [["abajo", 0.45], "golpe-madera", -16, "aterrizan en la encimera"],
    [["abajo", 0.77], "golpe-madera", -18, "aterrizan en la encimera"],
    ["pasa", "whoosh-1", -17, "la esponja"],
    ["que2", "pop-3", -16, "¿qué es eso?"],
    [["mi", 0.05], "campanilla", -16, "¡mi cacito!"],
    [["medir", 0.5], "pop-1", -15, "el cacito baja"],
    ["tres", "pop-2", -15, "3 gramos"],
    [["armario3", 0.1], "boing", -18, "vuelven arriba"],
    [["armario3", 0.45], "golpe-madera", -17, "aterrizan en la balda"],
    [["limpio", 0.1], "campanilla", -17, "¡armario limpio!"],
    [["que4", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
