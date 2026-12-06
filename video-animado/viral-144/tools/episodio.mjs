// Vídeo viral 144: «Expectativa vs realidad: hacer flexiones». Narración en primera persona (el flaco).
// Expectativa: bajo y subo como un muelle, veinte seguidas / realidad: bajo… y ya no subo (se queda en el suelo).
// Expectativa: aplaudo entre flexión y flexión / realidad: lo intento… y me como el suelo.
// Consejo: empieza con las rodillas apoyadas y baja despacio. Sin promesas de salud.
// Las flexiones usan «gira» del motor (como la plancha del 99): el cuerpo entero gira sobre los pies.
const X0 = 3400; // los pies del flaco
const SUELO = 1800;
const PY = SUELO - 32; // los pies en las puntas
const G_ARRIBA = 58, G_ABAJO = 80; // grados de giro arriba y abajo de la flexión
const ARRIBA = { aL: -58, eL: 0, aR: 58, eR: 0 }; // brazos estirados y verticales, las manos en el suelo
const ABAJO = { aL: 30, eL: -110, aR: -30, eR: 110 }; // codos hacia atrás y arriba, antebrazos verticales
const TUMBADO = { aL: -8, eL: 0, aR: 8, eR: 0 }; // en el suelo, los brazos pegados al cuerpo
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X0 + 300, 1400, 0.9];
const P = [X0 + 320, 1600, 1.1]; // las flexiones de cerca
const CX = X0 + 320;
// veinte seguidas, como un muelle (bajar y subir en 0,3 s)
const MUELLE = Array.from({ length: 8 }, (_, k) => 0.3 * k);
// tres saltos con palmada
const PALMADAS = [["aplaudo", 0], ["flexion1", 0], ["flexion2", 0]];

export default {
  numero: 144,
  sinMarcador: true,
  palabras: {
    hacer: ["hacer"], e1: ["Expectativa", 2], bajo1: ["bajo", 1], como1: ["como", 1], veinte: ["veinte"], r1: ["Realidad", 2], bajo2: ["bajo", 2],
    y2: ["y", 2], ya: ["ya"], subo2: ["subo", 2], e2: ["Expectativa", 3], aplaudo: ["aplaudo"], entre: ["entre"], flexion1: ["flexión", 1],
    flexion2: ["flexión", 2], r2: ["Realidad", 3], lo: ["lo"], intento: ["intento"], y4: ["y", 4], me: ["me"], suelo: ["suelo"],
    consejo: ["Consejo"], empieza: ["empieza"], baja: ["baja"], cuantas: ["Cuántas"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "flexiones", "bajo", "subo", "muelle", "veinte", "seguidas", "aplaudo", "flexion", "intento", "suelo",
    "consejo", "rodillas", "apoyadas", "despacio", "cuantas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], P),
    ...plano("r1", ["e2", -0.01], P),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["consejo", -0.25], P),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["cuantas", -0.45], CX, 1250, 0.95, "s"],
    [["cuantas", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["subo2", 0.25], 0.05, 2], [["me", 0.3], 0.1, 3]],

  actores: {
    flaco: {
      x: [[0, X0 + 120], [["e1", -0.01], X0 + 120], ["e1", X0, "step"]],
      sinPasos: [[["e1", -0.02], ["e1", 0.02]]],
      face: [[0, 1]],
      gira: [[0, 0], [["e1", -0.01], 0], ["e1", G_ARRIBA, "step"],
        ...MUELLE.flatMap((d) => [[["bajo1", d], G_ARRIBA], [["bajo1", d + 0.15], G_ABAJO, "io"], [["bajo1", d + 0.3], G_ARRIBA, "io"]]),
        [["r1", -0.01], G_ARRIBA], ["r1", G_ARRIBA, "step"], [["bajo2", 0], G_ARRIBA], [["bajo2", 0.45], G_ABAJO, "io"], [["subo2", 0.05], G_ABAJO],
        [["subo2", 0.25], 90, "i"], [["e2", -0.01], 90], ["e2", G_ARRIBA, "step"],
        ...PALMADAS.flatMap(([w, d]) => [[[w, d], G_ARRIBA], [[w, d + 0.15], G_ABAJO, "io"], [[w, d + 0.3], G_ARRIBA - 6, "o"], [[w, d + 0.5], G_ARRIBA, "i"]]),
        [["r2", -0.01], G_ARRIBA], ["r2", G_ARRIBA, "step"], [["lo", 0], G_ARRIBA], [["lo", 0.2], G_ABAJO, "io"], [["intento", 0.25], G_ABAJO],
        [["intento", 0.4], G_ARRIBA - 3, "o"], [["me", 0], G_ARRIBA], [["me", 0.3], 90, "i"], [["consejo", -0.01], 90], ["consejo", G_ARRIBA, "step"],
        [["baja", 0], G_ARRIBA], [["baja", 0.8], G_ABAJO, "io"], [["baja", 1.6], G_ARRIBA, "io"]],
      y: [[0, SUELO], [["e1", -0.01], SUELO], ["e1", PY, "step"], [["subo2", 0.05], PY], [["subo2", 0.25], SUELO - 50, "i"], [["e2", -0.01], SUELO - 50],
        ["e2", PY, "step"],
        ...PALMADAS.flatMap(([w, d]) => [[[w, d + 0.15], PY], [[w, d + 0.3], PY - 35, "o"], [[w, d + 0.5], PY, "i"]]),
        [["intento", 0.25], PY], [["intento", 0.4], PY - 20, "o"], [["me", 0], PY], [["me", 0.3], SUELO - 50, "i"], [["consejo", -0.01], SUELO - 50],
        ["consejo", PY, "step"]],
      pose: [[0, "reposo"], [["e1", -0.01], "reposo"], ["e1", ARRIBA, "step"],
        ...MUELLE.flatMap((d) => [[["bajo1", d], ARRIBA], [["bajo1", d + 0.15], ABAJO, "io"], [["bajo1", d + 0.3], ARRIBA, "io"]]),
        [["r1", -0.01], ARRIBA], ["r1", ARRIBA, "step"], [["bajo2", 0], ARRIBA], [["bajo2", 0.45], ABAJO, "io"], [["subo2", 0.05], ABAJO],
        [["subo2", 0.25], TUMBADO, "i"], [["e2", -0.01], TUMBADO], ["e2", ARRIBA, "step"],
        ...PALMADAS.flatMap(([w, d]) => [[[w, d], ARRIBA], [[w, d + 0.15], ABAJO, "io"], [[w, d + 0.3], ARRIBA, "o"]]),
        [["r2", -0.01], ARRIBA], ["r2", ARRIBA, "step"], [["lo", 0], ARRIBA], [["lo", 0.2], ABAJO, "io"], [["intento", 0.25], ABAJO],
        [["intento", 0.4], ARRIBA, "o"], [["me", 0], ARRIBA], [["me", 0.3], TUMBADO, "i"], [["consejo", -0.01], TUMBADO], ["consejo", ARRIBA, "step"],
        [["baja", 0], ARRIBA], [["baja", 0.8], ABAJO, "io"], [["baja", 1.6], ARRIBA, "io"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "neutro"], ["bajo2", "esfuerzo"], ["subo2", "cansado"], ["e2", "orgullo"], ["r2", "esfuerzo"],
        ["me", "miedo"], [["me", 0.35], "cansado"], ["consejo", "esfuerzo"], ["cuantas", "sonrisa"]],
      mira: [[0, 0.6, 0], ["e1", 0.6, 0], ["subo2", 0.6, 0.3], ["e2", 0.6, 0], ["consejo", 0.6, 0]],
      temblor: [[0, 0], [["bajo2", 0.4], 0], [["bajo2", 0.5], 0.8], [["subo2", 0.2], 0.8], [["subo2", 0.3], 0], [["intento", 0.2], 0], [["intento", 0.25], 0.6],
        [["me", 0], 0.6], [["me", 0.1], 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X0 + 330, y: SUELO + 2, s: 1.5, color: "#1D6BFF", fondo: true, t0: -1 },
    { tipo: "brillos", quien: "flaco", t0: "e1", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "bajo2", t1: ["e2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "intento", t1: ["consejo", -0.1] },
    ...PALMADAS.map(([w, d]) => ({ tipo: "icono", x: X0 + 720, y: 1450, icono: "hands-clapping", color: "#F59E0B", size: 90, deco: true, t0: w, t1: [w, d + 0.55] })),
    { tipo: "icono", x: X0 + 700, y: 1600, icono: "star-four", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "suelo", t1: ["consejo", -0.05] },
    { tipo: "icono", x: X0 + 760, y: 1700, icono: "star-four", color: "#FDE68A", size: 50, tiembla: true, deco: true, t0: "suelo", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: W[0], y: 1000, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1000, texto: "HACER FLEXIONES", icono: "arrows-down-up", color: "#F59E0B", t0: "hacer", t1: ["e1", -0.25], size: 56, w: 760 },
    { tipo: "pildora", x: CX, y: 1250, texto: "BAJO Y SUBO…", icono: "arrows-down-up", color: "#22C55E", t0: "bajo1", t1: ["como1", -0.05], size: 42, w: 520 },
    { tipo: "pildora", x: CX, y: 1250, texto: "…COMO UN MUELLE", icono: "spiral", color: "#22C55E", t0: "como1", t1: ["veinte", -0.05], size: 42, w: 600 },
    { tipo: "pildora", x: CX, y: 1250, texto: "¡20 SEGUIDAS!", icono: "trophy", color: "#F59E0B", t0: "veinte", t1: ["r1", -0.25], size: 42, w: 540 },
    { tipo: "pildora", x: CX, y: 1250, texto: "BAJO…", icono: "arrow-fat-down", color: "#6B7280", t0: "bajo2", t1: ["y2", -0.05], size: 42, w: 340 },
    { tipo: "pildora", x: CX, y: 1250, texto: "…Y YA NO SUBO", icono: "smiley-x-eyes", color: "#EF4444", t0: "y2", t1: ["e2", -0.25], size: 42, w: 560 },
    { tipo: "pildora", x: CX, y: 1250, texto: "APLAUDO…", icono: "hands-clapping", color: "#F59E0B", t0: "aplaudo", t1: ["entre", -0.05], size: 42, w: 420 },
    { tipo: "pildora", x: CX, y: 1250, texto: "…ENTRE FLEXIÓN Y FLEXIÓN", icono: "hands-clapping", color: "#F59E0B", t0: "entre", t1: ["r2", -0.25], size: 42, w: 760 },
    { tipo: "pildora", x: CX, y: 1250, texto: "LO INTENTO…", icono: "hands-clapping", color: "#6B7280", t0: "lo", t1: ["y4", -0.05], size: 42, w: 480 },
    { tipo: "pildora", x: CX, y: 1250, texto: "…¡Y ME COMO EL SUELO!", icono: "smiley-x-eyes", color: "#EF4444", t0: "y4", t1: ["consejo", -0.25], size: 42, w: 700 },
  ],
  tarjeta: {
    x: CX - 500, y: 710, w: 1000, t0: "consejo", hasta: "cuantas", cierra: ["cuantas", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "empieza", icono: "person-simple", color: "#1D6BFF", texto: "LAS RODILLAS APOYADAS", size: 50 },
      { t: "baja", icono: "hourglass-medium", color: "#22C55E", texto: "BAJA DESPACIO", size: 54 },
    ],
  },
  cta: { t: ["cuantas", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿CUÁNTAS HACES TÚ?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡tres y media!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ...MUELLE.map((d) => [["bajo1", d + 0.15], "boing", -22, "muelle"]),
    ["veinte", "campanilla", -15, "¡veinte!"],
    ["y2", "pop-3", -16, "ya no subo"],
    [["subo2", 0.25], "golpe-madera", -14, "se queda en el suelo"],
    ...PALMADAS.map(([w, d]) => [[w, d + 0.3], "choque-manos", -14, "palmada"]),
    ["intento", "whoosh-2", -17, "lo intenta"],
    [["me", 0.3], "golpe-climax", -13, "se come el suelo"],
    ["suelo", "boing", -17, "estrellitas"],
    ["consejo", "pop-1", -11, "consejo"],
    ["empieza", "pop-2", -14, "fila"],
    ["baja", "pop-2", -14, "fila"],
    [["cuantas", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
