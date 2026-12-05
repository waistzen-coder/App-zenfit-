// Vídeo viral 114: «Expectativa vs realidad: volver al gym después de las vacaciones». Narra Rubén.
// Expectativa: vuelve como si nada, con el mismo peso que antes / realidad: con la mitad ya le cuesta.
// Expectativa: va los cinco días de la semana / realidad: el lunes sí, y el martes «ya si eso, mañana».
// Consejo: vuelve poco a poco y apunta tus días en el calendario. Sin promesas de salud.
// Las dos primeras partes pasan en el gimnasio (con la barra); las dos últimas, en la cocina de casa (con el calendario).
const RG = 3500; // Rubén en el gimnasio
const RC = 6150; // Rubén en la cocina
const CAL = [5780, 1110]; // el calendario, en la pared de la cocina
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.05 ? -4 : 0), z * 1.04, "s"],
];
const T = [RG, 1290, 0.95]; // vuelve de vacaciones
const E1 = [RG, 1250, 1.0]; // como si nada
const R1 = [RG, 1270, 1.05]; // con la mitad ya le cuesta
const E2 = [5950, 1250, 1.0]; // cinco días a la semana
const R2 = [6020, 1250, 1.0]; // el lunes sí, el martes no
const CX = 5950;
// tinte dorado en las expectativas y azul oscuro en las realidades (en el gimnasio y en casa)
const dorado = [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]];
const azul = [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]];

export default {
  numero: 114,
  sinMarcador: true,
  ropa: { ruben: { gafasSol: true } },
  palabras: {
    volver: ["volver"], vacaciones: ["vacaciones"], e1: ["Expectativa", 2], vuelvo: ["vuelvo"], como: ["como"], nada: ["nada"], mismo: ["mismo"],
    r1: ["Realidad", 2], con2: ["con", 2], mitad: ["mitad"], ya: ["ya", 1], cuesta: ["cuesta"], e2: ["Expectativa", 3], voy: ["voy"],
    cinco: ["cinco"], dias: ["días", 1], semana: ["semana"], r2: ["Realidad", 3], lunes: ["lunes"], si2: ["sí", 2], martes: ["martes"], ya2: ["ya", 2],
    consejo: ["Consejo"], vuelve: ["vuelve"], apunta: ["apunta"], calendario: ["calendario"], cuanto: ["Cuánto"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "volver", "gym", "vacaciones", "vuelvo", "nada", "mismo", "peso", "mitad", "cuesta", "cinco", "dias", "semana",
    "lunes", "martes", "manana", "consejo", "poco", "apunta", "calendario", "ritmo", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], T, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["cuanto", 0.3], CX, 1250, 0.96, "s"],
    [["cuanto", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["ya2", 0.02, 2]],

  actores: {
    ruben: {
      x: [[0, RG], [["e2", -0.01], RG], ["e2", RC, "step"]],
      sinPasos: [[["e2", -0.02], ["e2", 0.02]]],
      face: [[0, 1], ["e1", 1], ["e2", -1], ["consejo", -1]],
      sinGafas: [[["e1", 0], null]],
      temblor: [[0, 0], [["con2", 0], 0], [["con2", 0.1], 0.7], [["e2", -0.05], 0.7], ["e2", 0]],
      pose: [[0, "reposo"], [["vacaciones", 0], "reposo"], [["vacaciones", 0.2], "flex", "back"], [["e1", -0.01], "flex"], ["e1", "cargar", "step"],
        [["nada", 0], "cargar"], [["nada", 0.3], "arriba", "back"], [["r1", -0.01], "arriba"], ["r1", "cargar", "step"], [["e2", -0.01], "cargar"],
        ["e2", "bolsa", "step"], [["r2", -0.01], "bolsa"], ["r2", "reposo", "step"], [["si2", 0], "reposo"], [["si2", 0.2], "arriba", "back"],
        [["martes", 0], "arriba"], [["martes", 0.25], "reposo", "io"], [["ya2", 0], "reposo"], [["ya2", 0.2], "manos", "back"], [["consejo", 0], "manos"],
        [["consejo", 0.3], "explica", "io"], [["cuanto", 0], "explica"], [["cuanto", 0.3], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["vacaciones", "orgullo"], ["e1", "orgullo"], ["nada", "sonrisa"], ["r1", "esfuerzo"], ["e2", "orgullo"], ["r2", "sonrisa"],
        ["martes", "cansado"], ["ya2", "dormido"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, -0.2], ["e1", 0.6, -0.4], ["r1", 0.6, -0.5], ["e2", 0.6, -0.2], ["r2", 0.6, -0.2], ["ya2", 0.4, 0.3], ["consejo", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "oscuro", x: 5200, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: 5200, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "icono", x: RG - 300, y: 1060, icono: "airplane-tilt", color: "#1D6BFF", size: 110, deco: true, t0: "vacaciones", t1: ["e1", -0.02] },
    { tipo: "icono", x: RG + 310, y: 1040, icono: "sun-horizon", color: "#F59E0B", size: 120, deco: true, t0: "vacaciones", t1: ["e1", -0.02] },
    { tipo: "barra", quien: "ruben", t0: "e1", t1: ["r1", -0.01], discos: 6 },
    { tipo: "barra", quien: "ruben", t0: "r1", t1: ["e2", -0.01], discos: 3, flex: 0.2 },
    { tipo: "brillos", quien: "ruben", t0: ["nada", 0.3], t1: ["r1", -0.05] },
    { tipo: "gotas", quien: "ruben", t0: "ya", t1: ["e2", -0.05] },
    { tipo: "prop", que: "bolsa", quien: "ruben", t0: "e2", t1: ["r2", -0.01] },
    { tipo: "calendario", x: CAL[0], y: CAL[1], t0: "e2", t1: ["r2", -0.01], dia0: "LUN", dias: [["voy", "MAR"], [["voy", 0.4], "MIÉ"], [["voy", 0.8], "JUE"], ["semana", "VIE"]] },
    { tipo: "calendario", x: CAL[0], y: CAL[1], t0: "r2", t1: ["consejo", -0.01], dia0: "LUN", dias: [["martes", "MAR"]] },
    { tipo: "icono", x: CAL[0] + 150, y: CAL[1] - 120, icono: "check-fat", color: "#16A34A", size: 90, deco: true, t0: "si2", t1: ["martes", -0.02] },
    { tipo: "icono", x: RC + 220, y: 1660, icono: "couch", color: "#8B5CF6", size: 190, deco: true, t0: "ya2", t1: ["consejo", -0.02] },
    { tipo: "pildora", x: T[0], y: 880, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["volver", -0.05], size: 50, w: 900 },
    { tipo: "pildora", x: T[0], y: 880, texto: "VOLVER DE VACACIONES", icono: "airplane-tilt", color: "#1D6BFF", t0: "volver", t1: ["e1", -0.25], size: 50, w: 840 },
    { tipo: "pildora", x: E1[0], y: 860, texto: "COMO SI NADA", icono: "smiley", color: "#16A34A", t0: "como", t1: ["mismo", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: E1[0], y: 860, texto: "MISMO PESO QUE ANTES", icono: "barbell", color: "#1D6BFF", t0: "mismo", t1: ["r1", -0.25], size: 50, w: 820 },
    { tipo: "pildora", x: R1[0], y: 900, texto: "CON LA MITAD…", icono: "barbell", color: "#6B7280", t0: "con2", t1: ["ya", -0.05], size: 46, w: 560 },
    { tipo: "pildora", x: R1[0], y: 900, texto: "…YA ME CUESTA", icono: "smiley-meh", color: "#EF4444", t0: "ya", t1: ["e2", -0.25], size: 46, w: 560 },
    { tipo: "pildora", x: E2[0], y: 870, texto: "5 DÍAS A LA SEMANA", icono: "calendar-check", color: "#16A34A", t0: "cinco", t1: ["r2", -0.25], size: 50, w: 780 },
    { tipo: "pildora", x: R2[0], y: 870, texto: "EL LUNES, SÍ", icono: "check-fat", color: "#16A34A", t0: "lunes", t1: ["martes", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: R2[0], y: 870, texto: "Y EL MARTES…", icono: "calendar-check", color: "#6B7280", t0: "martes", t1: ["ya2", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: R2[0], y: 870, texto: "«YA SI ESO, MAÑANA»", icono: "couch", color: "#8B5CF6", t0: "ya2", t1: ["consejo", 0.1], size: 50, w: 800 },
  ],
  tarjeta: {
    x: CX - 500, y: 790, w: 1000, t0: "consejo", hasta: ["cuanto", 0.6], cierra: ["cuanto", 0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "vuelve", icono: "chart-line-up", color: "#16A34A", texto: "VUELVE POCO A POCO", size: 54 },
      { t: "apunta", icono: "calendar-check", color: "#1D6BFF", texto: "APUNTA TUS DÍAS", size: 54 },
    ],
  },
  cta: { t: ["cuanto", 0.35], siguenos: "comenta", x: CX, y: 892, titulo: "¿CUÁNTO TARDAS TÚ?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡dos semanas!" },

  sfx: [
    ["volver", "pop-1", -15, "volver"],
    ["vacaciones", "pop-2", -14, "vacaciones"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["nada", "campanilla", -15, "como si nada"],
    ["mismo", "pop-2", -15, "mismo peso"],
    ["con2", "pop-3", -15, "con la mitad"],
    ["ya", "crujido", -15, "ya le cuesta"],
    ["cinco", "pop-2", -15, "cinco días"],
    ...["voy", ["voy", 0.4], ["voy", 0.8], "semana"].map((k) => [k, "click-2", -17, "hoja del calendario"]),
    ["si2", "campanilla", -15, "el lunes sí"],
    ["martes", "click-2", -16, "martes"],
    ["ya2", "boing", -15, "ya si eso"],
    ["consejo", "pop-1", -11, "consejo"],
    ["vuelve", "pop-2", -14, "fila"],
    ["apunta", "pop-2", -14, "fila"],
    [["cuanto", 0.25], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
