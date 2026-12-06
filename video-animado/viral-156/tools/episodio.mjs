// Vídeo viral 156: «Tipos de gente del gym · Nº 32: el que pierde la cuenta de las series». Narración de documental.
// El ejemplar (Rubén) hace curl con la mancuerna, termina una serie, la deja en el suelo, descansa… y se queda pensando
// (la mano en la barbilla, interrogaciones): ¿era la tercera? ¿la cuarta? Por si acaso, empieza otra vez desde la
// primera. Laura, que espera la mancuerna: «¿Cuántas llevas ya?». «¡Ni idea, pero voy por la primera!». Consejo: apunta
// cada serie en el móvil o en una libreta (y saca el móvil). Sin promesas de salud.
const SUELO = 1800;
const EX = 3450; // el ejemplar
const LX = 3900; // Laura, esperando
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [3640, 1420, 0.95]; // presentación
const W = [EX, 1430, 1.05]; // la serie y el descanso
const Q = [EX, 1430, 1.08]; // ¿la tercera? ¿la cuarta?
const D = [3660, 1440, 1.0]; // otra vez desde la primera y la conversación
const CX = 3660; // el consejo
const RASCA = { aL: 10, eL: 8, aR: 170, eR: 74 }; // se rasca la cabeza (pensando)
const CURL = { aL: 10, eL: 8, aR: 62, eR: 96 }; // curl con la derecha (la de delante)
// las repeticiones: [palabra, segundos] → sube en 0,35 y baja en 0,4
const CURLS1 = Array.from({ length: 8 }, (_, k) => 0.5 + 0.9 * k); // desde el principio hasta «Termina una serie»
const CURLS2 = [["empieza", 0.55], ["empieza", 1.45]];

export default {
  numero: 156,
  sinMarcador: true,
  palabras: {
    treinta: ["treinta"], pierde: ["pierde"], series1: ["series"], observen: ["Observen"], termina: ["Termina"], descansa: ["descansa"],
    y2: ["y", 2], pensando: ["pensando"], era: ["Era"], tercera: ["tercera"], la3: ["La", 3], cuarta: ["cuarta"], por1: ["Por", 1],
    empieza: ["empieza"], desde: ["desde"], cuantas: ["Cuántas"], llevas: ["llevas"], ni: ["Ni"], pero: ["pero"], primera2: ["primera", 2],
    consejo: ["Consejo"], apunta: ["apunta"], movil: ["móvil"], libreta: ["libreta"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"],
    fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "pierde", "cuenta", "series", "ejemplar", "termina", "serie", "descansa", "pensando", "tercera", "cuarta",
    "acaso", "empieza", "primera", "cuantas", "llevas", "idea", "consejo", "apunta", "movil", "libreta", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["era", -0.01], W),
    ...plano("era", ["empieza", -0.01], Q),
    ...plano("empieza", ["consejo", -0.01], D),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["ni", 0.03, 2]],

  actores: {
    ruben: {
      x: [[0, EX]],
      face: [[0, 1]],
      // se agacha a dejar la mancuerna (al descansar) y a cogerla otra vez (al empezar)
      lean: [[0, 0], [["descansa", 0], 0], [["descansa", 0.2], 40, "io"], [["descansa", 0.55], 0, "io"],
        [["empieza", 0], 0], [["empieza", 0.15], 40, "io"], [["empieza", 0.5], 0, "io"]],
      habla: [[["ni", -0.05], ["primera2", 0.6]]],
      pose: [[0, "reposo"],
        ...CURLS1.flatMap((d) => [[d, "reposo"], [d + 0.35, CURL, "io"], [d + 0.75, "reposo", "io"]]),
        [["y2", 0], "reposo"], [["y2", 0.3], RASCA, "io"], [["empieza", -0.01], RASCA], ["empieza", "reposo", "step"],
        ...CURLS2.flatMap(([w, d]) => [[[w, d], "reposo"], [[w, d + 0.35], CURL, "io"], [[w, d + 0.75], "reposo", "io"]]),
        [["ni", 0], "reposo"], [["ni", 0.25], "flex", "io"], [["consejo", -0.01], "flex"], ["consejo", "reposo", "step"],
        [["apunta", 0], "reposo"], [["apunta", 0.3], "telefono", "io"]],
      gesto: [[0, "orgullo"], ["observen", "neutro"], [0.85, "esfuerzo"], ["descansa", "cansado"], ["pensando", "ceja"], ["tercera", "ceja"],
        ["cuarta", "miedo"], ["empieza", "esfuerzo"], ["cuantas", "neutro"], ["ni", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["pensando", 0.4, -0.6], ["empieza", 0.6, 0.2], ["cuantas", 0.6, 0.3], ["apunta", 0.6, 0.5]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4700], [["por1", 0], 4700], [["empieza", 0.3], LX, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["por1", 0]]],
      habla: [[["cuantas", -0.05], ["llevas", 0.7]]],
      pose: [[0, "reposo"], [["empieza", 0.3], "reposo"], [["empieza", 0.6], "cruzados", "io"], [["cuantas", 0], "cruzados"],
        [["cuantas", 0.2], "explica", "io"], [["ni", 0], "explica"], [["ni", 0.3], "cruzados", "io"], [["consejo", -0.01], "cruzados"],
        ["consejo", "reposo", "step"]],
      gesto: [[0, "neutro"], ["desde", "serio"], ["cuantas", "ceja"], ["primera2", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["empieza", 0.6, 0.3]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "mancuernero", x: 2700, t0: -1 },
    // la mancuerna: en la mano; en el suelo mientras descansa y piensa; en el suelo otra vez al consejo
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: -1, t1: ["descansa", 0.2] },
    { tipo: "prop", que: "mancuerna", x: EX + 110, y: SUELO - 24, t0: ["descansa", 0.2], t1: ["empieza", 0.08] },
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: ["empieza", 0.08], t1: ["consejo", 0] },
    { tipo: "prop", que: "mancuerna", x: EX + 110, y: SUELO - 24, t0: ["consejo", 0], t1: 99 },
    { tipo: "prop", que: "movil", quien: "ruben", t0: "apunta", t1: 99 },
    { tipo: "gotas", quien: "ruben", t0: "termina", t1: ["pensando", -0.05] },
    { tipo: "icono", x: EX - 230, y: 1330, icono: "clock-countdown", color: "#6B7280", size: 90, deco: true, t0: "descansa", t1: ["y2", -0.05] },
    { tipo: "icono", x: EX - 210, y: 1250, icono: "question", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "pensando", t1: ["empieza", -0.05] },
    { tipo: "icono", x: EX + 215, y: 1215, icono: "question", color: "#FDE68A", size: 70, tiembla: true, deco: true, t0: ["pensando", 0.08], t1: ["empieza", -0.05] },
    { tipo: "icono", x: EX + 240, y: 1420, icono: "number-circle-three", color: "#1D6BFF", size: 110, deco: true, t0: "tercera", t1: ["cuarta", -0.05] },
    { tipo: "icono", x: EX + 240, y: 1420, icono: "number-circle-four", color: "#8B5CF6", size: 110, deco: true, t0: "cuarta", t1: ["por1", -0.05] },
    { tipo: "icono", x: EX + 230, y: 1250, icono: "number-circle-one", color: "#16A34A", size: 110, deco: true, t0: "desde", t1: ["cuantas", -0.05] },
    { tipo: "icono", quien: "laura", dx: 170, dy: -40, icono: "hourglass-medium", color: "#F59E0B", size: 90, deco: true, t0: "cuantas", t1: ["ni", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 50, w: 880 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 32", icono: "list-numbers", color: "#1D6BFF", t0: "treinta", t1: ["pierde", -0.05], size: 50, w: 340 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "PIERDE LA CUENTA…", icono: "question", color: "#F59E0B", t0: "pierde", t1: ["series1", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…¡DE LAS SERIES!", icono: "list-numbers", color: "#EF4444", t0: "series1", t1: ["observen", -0.25], size: 50, w: 660 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["termina", -0.05], size: 48, w: 820 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "TERMINA UNA SERIE…", icono: "barbell", color: "#6B7280", t0: "termina", t1: ["descansa", -0.05], size: 48, w: 760 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "…DESCANSA…", icono: "clock-countdown", color: "#6B7280", t0: "descansa", t1: ["y2", -0.05], size: 48, w: 480 },
    { tipo: "pildora", x: W[0], y: 1080, texto: "…Y SE QUEDA PENSANDO", icono: "question", color: "#F59E0B", t0: "y2", t1: ["era", -0.25], size: 48, w: 820 },
    { tipo: "pildora", x: Q[0], y: 1090, texto: "¿ERA LA TERCERA?", icono: "number-circle-three", color: "#1D6BFF", t0: "era", t1: ["la3", -0.05], size: 46, w: 640 },
    { tipo: "pildora", x: Q[0], y: 1090, texto: "¿LA CUARTA?", icono: "number-circle-four", color: "#8B5CF6", t0: "la3", t1: ["por1", -0.05], size: 46, w: 480 },
    { tipo: "pildora", x: Q[0], y: 1090, texto: "POR SI ACASO…", icono: "warning", color: "#F59E0B", t0: "por1", t1: ["empieza", -0.05], size: 46, w: 560 },
    { tipo: "pildora", x: D[0], y: 1075, texto: "…EMPIEZA OTRA VEZ…", icono: "arrows-counter-clockwise", color: "#EF4444", t0: "empieza", t1: ["desde", -0.05], size: 50, w: 760 },
    { tipo: "pildora", x: D[0], y: 1075, texto: "…¡DESDE LA PRIMERA!", icono: "number-circle-one", color: "#16A34A", t0: "desde", t1: ["cuantas", -0.25], size: 50, w: 780 },
    { tipo: "pildora", x: D[0], y: 1075, texto: "«¿CUÁNTAS LLEVAS YA?»", icono: "hourglass-medium", color: "#DB2777", t0: "cuantas", t1: ["ni", -0.05], size: 50, w: 820 },
    { tipo: "pildora", x: D[0], y: 1075, texto: "«¡NI IDEA…»", icono: "question", color: "#F59E0B", t0: "ni", t1: ["pero", -0.05], size: 50, w: 480 },
    { tipo: "pildora", x: D[0], y: 1075, texto: "«…VOY POR LA PRIMERA!»", icono: "number-circle-one", color: "#16A34A", t0: "pero", t1: ["consejo", 0.1], size: 50, w: 840 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "apunta", icono: "note-pencil", color: "#1D6BFF", texto: "APUNTA CADA SERIE", size: 54 },
      { t: "movil", icono: "notebook", color: "#16A34A", texto: "MÓVIL O LIBRETA", size: 54 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_las_series" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 32"],
    ["series1", "campanilla", -17, "las series"],
    ...["observen", "era", "empieza"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["termina", "pop-2", -17, "termina la serie"],
    [["descansa", 0.2], "disco-metal", -18, "deja la mancuerna"],
    ["pensando", "pop-3", -16, "¿?"],
    ["tercera", "pop-2", -16, "¿la tercera?"],
    ["cuarta", "pop-2", -16, "¿la cuarta?"],
    [["empieza", 0.05], "rebobinado", -16, "desde el principio"],
    [["empieza", 0.2], "disco-metal", -18, "coge la mancuerna"],
    ["desde", "pop-1", -16, "la primera"],
    ["ni", "boing", -16, "¡ni idea!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["apunta", "pop-2", -14, "fila"],
    ["movil", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
