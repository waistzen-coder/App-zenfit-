// Vídeo viral 146: «Tipos de gente del gym · Nº 30: el que estira en medio del paso». Narración de documental.
// El ejemplar busca el sitio perfecto, justo entre dos máquinas (la cinta y la bici), extiende la esterilla y se tumba
// a estirar: por ahí ya no pasa nadie. Llega Laura, que va a la cinta: «¿Me dejas pasar, por favor?». «¡Es que aquí hay
// buena luz!» (y se enciende un foco sobre él). Consejo: estira en la zona de estiramientos y deja libre el paso (él
// estira en su rincón y Laura pasa). Sin promesas de salud.
// Tumbado boca arriba con «gira» del motor (como la plancha del 99 y las flexiones del 144, pero hacia atrás).
const SUELO = 1800;
const PIES = 3600; // los pies del ejemplar cuando se tumba (la cabeza queda hacia la izquierda, junto a la cinta)
const MAT = 3320; // el centro de la esterilla (el «sitio perfecto»)
const CINTA = 2700, BICI = 4250;
const LX = 3760; // donde se para Laura, a los pies del ejemplar
const ZONA = 4080; // la zona de estiramientos, delante del espejo (al consejo)
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [MAT + 20, 1420, 1.05]; // el ejemplar, presentado
const W = [3420, 1400, 0.95]; // busca el sitio
const W2 = [3500, 1350, 0.72]; // entre dos máquinas
const J = [3400, 1480, 0.85]; // se tumba; llega Laura
const D = [3390, 1460, 0.95]; // la conversación
const CX = 3700; // el consejo
const ESTIRADO = { aL: 172, eL: 0, aR: -172, eR: 0 }; // boca arriba, los brazos por encima de la cabeza (casi en el suelo)
const ESTIRADO2 = { aL: 182, eL: 0, aR: -182, eR: 0 };
const TOCA = { aL: 4, eL: 0, aR: 4, eR: 0 }; // de pie, los brazos hacia los pies (con «lean»)
const TIRONES = [0, 0.5, 1.0].map((d) => ["estirar", d]);

export default {
  numero: 146,
  sinMarcador: true,
  palabras: {
    treinta: ["treinta"], estira1: ["estira", 1], medio: ["medio"], paso1: ["paso", 1], observen: ["Observen"], busca: ["Busca"], perfecto: ["perfecto"],
    entre: ["entre"], extiende: ["Extiende"], esterilla: ["esterilla"], tumba: ["tumba"], estirar: ["estirar"], por1: ["Por", 1], nadie: ["nadie"],
    me: ["Me"], favor: ["favor"], es: ["Es"], luz: ["luz"], consejo: ["Consejo"], estira2: ["estira", 2], y2: ["y", 2], deja: ["deja"],
    conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "estira", "medio", "paso", "ejemplar", "sitio", "perfecto", "maquinas", "esterilla", "tumba", "estirar", "nadie",
    "pasar", "favor", "buena", "luz", "consejo", "zona", "estiramientos", "libre", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["entre", -0.01], W),
    ...plano("entre", ["extiende", -0.01], W2),
    ...plano("extiende", ["me", -0.01], J),
    ...plano("me", ["consejo", -0.01], D),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["tumba", 0.25], 0.05, 2], ["nadie", 0.03, 2]],

  actores: {
    flaco: {
      x: [[0, MAT], [["busca", 0.2], MAT], [["busca", 1.0], PIES, "lin"], [["consejo", -0.01], PIES], ["consejo", ZONA, "step"]],
      sinPasos: [[["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, 1], [["observen", 0.5], -1], [["busca", 0], 1], ["consejo", -1]],
      gira: [[0, 0], [["tumba", 0], 0], [["tumba", 0.3], -90, "i"], [["consejo", -0.01], -90], ["consejo", 0, "step"]],
      y: [[0, SUELO], [["tumba", 0], SUELO], [["tumba", 0.3], SUELO - 50, "i"], [["consejo", -0.01], SUELO - 50], ["consejo", SUELO, "step"]],
      lean: [[0, 0], [["estira2", 0], 0], [["estira2", 0.6], 34, "io"], [["y2", 0], 34], [["y2", 0.5], 0, "io"]],
      temblor: [[0, 0], [["estirar", 0], 0], [["estirar", 0.1], 0.4], [["por1", 0], 0.4], [["por1", 0.2], 0]],
      habla: [[["es", -0.05], ["luz", 0.6]]],
      pose: [[0, "reposo"], [["estira1", 0], "reposo"], [["estira1", 0.3], "arriba", "io"], [["paso1", 0.1], "arriba"], [["paso1", 0.4], "reposo", "io"],
        [["extiende", 0], "reposo"], [["extiende", 0.25], "explica", "io"], [["tumba", 0], "explica"], [["tumba", 0.3], ESTIRADO, "i"],
        ...TIRONES.flatMap(([w, d]) => [[[w, d], ESTIRADO], [[w, d + 0.25], ESTIRADO2, "io"], [[w, d + 0.5], ESTIRADO, "io"]]),
        [["consejo", -0.01], ESTIRADO], ["consejo", "reposo", "step"], [["estira2", 0], "reposo"], [["estira2", 0.5], TOCA, "io"], [["y2", 0], TOCA],
        [["y2", 0.5], "reposo", "io"]],
      gesto: [[0, "orgullo"], ["estira1", "sonrisa"], ["observen", "neutro"], ["perfecto", "sonrisa"], ["tumba", "esfuerzo"], ["estirar", "dormido"],
        ["me", "neutro"], ["es", "sonrisa"], ["luz", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["observen", 0.6, 0], ["busca", 0.6, 0.2], ["perfecto", 0.6, 0.5], ["tumba", 0.6, 0], ["me", 0.3, 0.6], ["es", 0.6, 0],
        ["consejo", 0.6, 0.4]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4700], [["por1", 0], 4700], [["nadie", 0], LX, "lin"], [["consejo", -0.01], LX], ["consejo", 3640, "step"], [["estira2", 0], 3640],
        [["deja", 0.6], 3330, "lin"]],
      sinPasos: [[["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, -1]],
      oculto: [[-1, ["por1", 0]]],
      habla: [[["me", -0.05], ["favor", 0.6]]],
      pose: [[0, "reposo"], [["me", 0], "reposo"], [["me", 0.2], "suplica", "io"], [["es", 0], "suplica"], [["es", 0.3], "cruzados", "io"],
        [["consejo", -0.01], "cruzados"], ["consejo", "reposo", "step"]],
      gesto: [[0, "neutro"], ["nadie", "serio"], ["me", "ceja"], ["es", "serio"], ["luz", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["nadie", 0.6, 0.5], ["consejo", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "cinta", x: CINTA, t0: -1 },
    { tipo: "bici", x: BICI, y: SUELO, face: -1, color: "#1D6BFF", fondo: true, t0: -1, t1: ["consejo", 0] },
    // la esterilla en medio del paso y, al consejo, en la zona de estiramientos
    { tipo: "prop", que: "esterillaYoga", x: MAT, y: SUELO, s: 1.1, fondo: true, t0: "esterilla", t1: ["consejo", 0] },
    { tipo: "prop", que: "esterillaYoga", x: ZONA, y: SUELO, s: 0.9, fondo: true, t0: "consejo", t1: 99 },
    // «¡aquí hay buena luz!»: un foco sobre él
    { tipo: "foco", x: MAT, y: SUELO, alto: 1300, ancho: 360, t0: "luz", t1: ["consejo", 0] },
    { tipo: "icono", x: MAT - 120, y: 1400, icono: "sun", color: "#F59E0B", size: 100, deco: true, t0: "luz", t1: ["consejo", -0.05] },
    { tipo: "icono", x: MAT, y: 1180, icono: "map-pin", color: "#EF4444", size: 100, deco: true, t0: "perfecto", t1: ["entre", -0.05] },
    { tipo: "icono", x: CINTA + 260, y: 1150, icono: "arrow-fat-down", color: "#1D6BFF", size: 100, deco: true, t0: "entre", t1: ["extiende", -0.05] },
    { tipo: "icono", x: BICI - 150, y: 1150, icono: "arrow-fat-down", color: "#1D6BFF", size: 100, deco: true, t0: "entre", t1: ["extiende", -0.05] },
    { tipo: "icono", x: 3610, y: 1560, icono: "prohibit", color: "#EF4444", size: 110, deco: true, t0: "nadie", t1: ["me", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 48, w: 860 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 30: EL QUE ESTIRA…", icono: "person-simple-tai-chi", color: "#8B5CF6", t0: "treinta", t1: ["medio", -0.05], size: 48, w: 800 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…¡EN MEDIO DEL PASO!", icono: "prohibit", color: "#EF4444", t0: "medio", t1: ["observen", -0.25], size: 48, w: 800 },
    { tipo: "pildora", x: W[0], y: 1010, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["busca", -0.05], size: 50, w: 820 },
    { tipo: "pildora", x: W[0], y: 1010, texto: "BUSCA EL SITIO PERFECTO…", icono: "map-pin", color: "#EF4444", t0: "busca", t1: ["entre", -0.05], size: 48, w: 900 },
    { tipo: "pildora", x: W2[0], y: 840, texto: "…¡ENTRE DOS MÁQUINAS!", icono: "barbell", color: "#6B7280", t0: "entre", t1: ["extiende", -0.25], size: 66, w: 1100 },
    { tipo: "pildora", x: J[0], y: 1040, texto: "EXTIENDE LA ESTERILLA…", icono: "arrows-left-right", color: "#8B5CF6", t0: "extiende", t1: ["tumba", -0.05], size: 56, w: 960 },
    { tipo: "pildora", x: J[0], y: 1040, texto: "…¡Y SE TUMBA A ESTIRAR!", icono: "person-simple-tai-chi", color: "#8B5CF6", t0: "tumba", t1: ["por1", -0.05], size: 56, w: 980 },
    { tipo: "pildora", x: J[0], y: 1040, texto: "POR AQUÍ YA NO PASA NADIE", icono: "prohibit", color: "#EF4444", t0: "por1", t1: ["me", -0.25], size: 56, w: 1020 },
    { tipo: "pildora", x: D[0], y: 1070, texto: "«¿ME DEJAS PASAR?»", icono: "hand-palm", color: "#DB2777", t0: "me", t1: ["es", -0.05], size: 50, w: 740 },
    { tipo: "pildora", x: D[0], y: 1070, texto: "«¡AQUÍ HAY BUENA LUZ!»", icono: "sun", color: "#F59E0B", t0: "es", t1: ["consejo", 0.1], size: 48, w: 820 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "estira2", icono: "person-simple-tai-chi", color: "#8B5CF6", texto: "ESTIRA EN SU ZONA", size: 54 },
      { t: "deja", icono: "arrows-left-right", color: "#16A34A", texto: "DEJA LIBRE EL PASO", size: 54 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_esterilla" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 30"],
    ...["observen", "entre", "extiende", "me"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["perfecto", "campanilla", -16, "el sitio perfecto"],
    ["esterilla", "whoosh-2", -16, "la esterilla"],
    [["tumba", 0.25], "golpe-madera", -14, "se tumba"],
    ["nadie", "pop-3", -15, "nadie pasa"],
    ["luz", "campanilla", -15, "la luz"],
    ["consejo", "pop-1", -11, "consejo"],
    ["estira2", "pop-2", -14, "fila"],
    ["deja", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
