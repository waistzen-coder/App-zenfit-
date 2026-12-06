// Vídeo viral 149: «Expectativa vs realidad: hacer sentadillas». Narración en primera persona (el flaco).
// Expectativa: bajo hasta abajo y subo de un salto / realidad: bajo… me atasco… y me caigo (se vuelca de lado).
// Expectativa: con la barra cargada y ni me despeino / realidad: con la barra vacía… y me tiemblan hasta las orejas.
// Consejo: espalda recta y baja solo hasta donde controles (y lo hace, despacio). Sin promesas de salud.
const X0 = 3400; // los pies del flaco
const SUELO = 1800;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X0, 1400, 0.9];
const P1 = [X0, 1400, 1.0]; // la sentadilla y el salto (deja sitio arriba)
const P = [X0, 1480, 1.1]; // la sentadilla con barra
const R1 = [X0 - 190, 1500, 1.05]; // la caída: cabe tumbado
const R2 = [X0, 1460, 1.15]; // las orejas que tiemblan
const CX = X0;
const PY = 1150; // las píldoras, por encima de la cabeza
// dos sentadillas perfectas con la barra cargada
const REPS = [["con1", 0], ["y3", 0]];
const MANOS = "suplica"; // las manos juntas delante del pecho (sentadilla sin peso)

export default {
  numero: 149,
  sinMarcador: true,
  palabras: {
    hacer: ["hacer"], e1: ["Expectativa", 2], bajo1: ["bajo", 1], abajo: ["abajo"], y1: ["y", 1], subo: ["subo"], salto: ["salto"],
    r1: ["Realidad", 2], bajo2: ["bajo", 2], atasco: ["atasco"], y2: ["y", 2], caigo: ["caigo"],
    e2: ["Expectativa", 3], con1: ["con", 1], y3: ["y", 3], despeino: ["despeino"],
    r2: ["Realidad", 3], con2: ["con", 2], vacia: ["vacía"], y4: ["y", 4], tiemblan: ["tiemblan"], hasta2: ["hasta", 2], orejas: ["orejas"],
    consejo: ["Consejo"], espalda: ["espalda"], baja: ["baja"], controles: ["controles"], con3: ["Con", 3], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "sentadillas", "bajo", "abajo", "subo", "salto", "atasco", "caigo", "barra", "cargada", "despeino",
    "vacia", "tiemblan", "orejas", "consejo", "espalda", "recta", "baja", "controles", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], P1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["con3", -0.45], CX, 1250, 0.95, "s"],
    [["con3", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["salto", 0.1], 0.04, 2], [["caigo", 0.35], 0.1, 3]],

  actores: {
    flaco: {
      x: [[0, X0]],
      face: [[0, 1]],
      gira: [[0, 0], [["caigo", 0], 0], [["caigo", 0.35], -90, "i"], [["e2", -0.01], -90], ["e2", 0, "step"]],
      y: [[0, SUELO], [["subo", 0], SUELO], [["subo", 0.28], SUELO - 80, "o"], [["salto", 0.15], SUELO, "i"],
        [["caigo", 0], SUELO], [["caigo", 0.35], SUELO - 50, "i"], [["e2", -0.01], SUELO - 50], ["e2", SUELO, "step"]],
      agacha: [[0, 0], [["bajo1", 0], 0], [["bajo1", 0.5], 1, "io"], [["subo", 0], 1], [["subo", 0.15], 0, "o"],
        [["r1", -0.01], 0], [["bajo2", 0], 0], [["bajo2", 0.3], 1, "io"], [["caigo", 0], 1], [["caigo", 0.3], 0, "io"],
        ...REPS.flatMap(([w, d]) => [[[w, d], 0], [[w, d + 0.4], 0.8, "io"], [[w, d + 0.8], 0, "io"]]),
        [["con2", 0], 0], [["con2", 1.0], 0.25, "io"], [["consejo", -0.01], 0.25], ["consejo", 0, "step"],
        [["baja", 0], 0], [["baja", 0.9], 0.6, "io"], [["controles", 0.1], 0.6], [["controles", 0.9], 0, "io"]],
      pose: [[0, "reposo"], [["e1", -0.01], "reposo"], ["e1", MANOS, "step"], [["subo", 0], MANOS], [["subo", 0.15], "flex", "o"],
        [["salto", 0.2], "flex", "io"], [["r1", -0.01], "flex"], ["r1", MANOS, "step"], [["caigo", 0], MANOS], [["caigo", 0.2], "miedo", "o"],
        [["e2", -0.01], "miedo"], ["e2", "cargar", "step"], [["consejo", -0.01], "cargar"], ["consejo", MANOS, "step"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["salto", "sonrisa"], ["r1", "neutro"], ["bajo2", "esfuerzo"], ["atasco", "miedo"],
        [["caigo", 0.4], "cansado"], ["e2", "orgullo"], ["r2", "neutro"], ["con2", "esfuerzo"], ["tiemblan", "miedo"], ["consejo", "serio"],
        ["controles", "sonrisa"]],
      mira: [[0, 0.6, 0], ["e1", 0.6, 0], ["caigo", 0.6, -0.3], ["e2", 0.6, 0], ["consejo", 0.6, 0]],
      temblor: [[0, 0], [["atasco", 0], 0], [["atasco", 0.1], 0.8], [["caigo", 0], 0.8], [["caigo", 0.05], 0],
        [["con2", 0.3], 0], [["y4", 0], 0.9, "io"], [["consejo", -0.01], 0.9], ["consejo", 0, "step"]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    // la barra: cargada a tope en la expectativa, vacía en la realidad
    { tipo: "barra", quien: "flaco", t0: "e2", t1: ["r2", -0.01], discos: 6, flex: 0.22 },
    { tipo: "barra", quien: "flaco", t0: "r2", t1: ["consejo", -0.01], discos: 0, flex: 0.03 },
    { tipo: "brillos", quien: "flaco", t0: "e1", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "atasco", t1: ["e2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "vacia", t1: ["consejo", -0.1] },
    { tipo: "icono", x: X0 - 560, y: 1690, icono: "star-four", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: ["caigo", 0.35], t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 - 470, y: 1620, icono: "star-four", color: "#FDE68A", size: 50, tiembla: true, deco: true, t0: ["caigo", 0.35], t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 + 180, y: 1300, icono: "sparkle", color: "#F59E0B", size: 70, deco: true, t0: "despeino", t1: ["r2", -0.05] },
    { tipo: "icono", x: X0 - 75, y: 1245, icono: "vibrate", color: "#EF4444", size: 56, tiembla: true, deco: true, t0: "orejas", t1: ["consejo", -0.05] },
    { tipo: "icono", x: X0 + 135, y: 1245, icono: "vibrate", color: "#EF4444", size: 56, tiembla: true, deco: true, t0: "orejas", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: W[0], y: 1000, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1000, texto: "HACER SENTADILLAS", icono: "arrows-down-up", color: "#F59E0B", t0: "hacer", t1: ["e1", -0.25], size: 56, w: 820 },
    { tipo: "pildora", x: P1[0], y: 1030, texto: "BAJO HASTA ABAJO…", icono: "arrow-fat-down", color: "#22C55E", t0: "bajo1", t1: ["y1", -0.05], size: 46, w: 660 },
    { tipo: "pildora", x: P1[0], y: 1030, texto: "…¡Y SUBO DE UN SALTO!", icono: "rocket-launch", color: "#F59E0B", t0: "y1", t1: ["r1", -0.25], size: 46, w: 760 },
    { tipo: "pildora", x: R1[0], y: PY, texto: "BAJO…", icono: "arrow-fat-down", color: "#6B7280", t0: "bajo2", t1: ["atasco", -0.05], size: 44, w: 340 },
    { tipo: "pildora", x: R1[0], y: PY, texto: "ME ATASCO…", icono: "lock-simple", color: "#6B7280", t0: "atasco", t1: ["y2", -0.05], size: 44, w: 460 },
    { tipo: "pildora", x: R1[0], y: PY, texto: "…¡Y ME CAIGO!", icono: "smiley-x-eyes", color: "#EF4444", t0: "y2", t1: ["e2", -0.25], size: 44, w: 520 },
    { tipo: "pildora", x: P[0], y: PY, texto: "CON LA BARRA CARGADA…", icono: "barbell", color: "#22C55E", t0: "con1", t1: ["y3", -0.05], size: 42, w: 740 },
    { tipo: "pildora", x: P[0], y: PY, texto: "…Y NI ME DESPEINO", icono: "sparkle", color: "#F59E0B", t0: "y3", t1: ["r2", -0.25], size: 42, w: 640 },
    { tipo: "pildora", x: R2[0], y: PY, texto: "CON LA BARRA VACÍA…", icono: "barbell", color: "#6B7280", t0: "con2", t1: ["y4", -0.05], size: 42, w: 660 },
    { tipo: "pildora", x: R2[0], y: PY, texto: "…Y ME TIEMBLAN…", icono: "vibrate", color: "#EF4444", t0: "y4", t1: ["hasta2", -0.05], size: 42, w: 560 },
    { tipo: "pildora", x: R2[0], y: PY, texto: "¡HASTA LAS OREJAS!", icono: "ear", color: "#EF4444", t0: "hasta2", t1: ["consejo", -0.25], size: 42, w: 640 },
  ],
  tarjeta: {
    x: CX - 500, y: 710, w: 1000, t0: "consejo", hasta: "con3", cierra: ["con3", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "espalda", icono: "ruler", color: "#1D6BFF", texto: "ESPALDA RECTA", size: 54 },
      { t: "baja", icono: "arrow-fat-down", color: "#16A34A", texto: "BAJA CON CONTROL", size: 54 },
    ],
  },
  cta: { t: ["con3", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿CON BARRA O SIN BARRA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡sin barra, de momento!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["bajo1", "whoosh-1", -19, "baja"],
    ["subo", "boing", -15, "salto"],
    [["salto", 0.15], "golpe-madera", -17, "aterriza"],
    [["salto", 0.2], "campanilla", -16, "¡perfecto!"],
    ["bajo2", "whoosh-1", -19, "baja"],
    ["atasco", "pop-3", -16, "se atasca"],
    [["caigo", 0.35], "golpe-climax", -13, "se cae"],
    [["caigo", 0.45], "boing", -18, "estrellitas"],
    ["e2", "disco-metal", -15, "la barra cargada"],
    ...REPS.map(([w, d]) => [[w, d + 0.8], "pop-2", -19, "repetición"]),
    ["despeino", "campanilla", -15, "ni se despeina"],
    ["vacia", "pop-3", -16, "barra vacía"],
    ["orejas", "boing", -16, "las orejas"],
    ["consejo", "pop-1", -11, "consejo"],
    ["espalda", "pop-2", -14, "fila"],
    ["baja", "pop-2", -14, "fila"],
    [["con3", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
