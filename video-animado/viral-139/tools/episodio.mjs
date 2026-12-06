// Vídeo viral 139: «Expectativa vs realidad: entrenar en el parque». Narra el flaco (en primera persona, como en el 84).
// Expectativa: sale el sol y entrena al aire libre, tan a gusto (saltos de tijera) / realidad: hace un frío que pela y
// las barras están mojadas (salta a la barra… y resbala). Expectativa: hace dominadas y todo el parque le mira (Laura y
// Rubén, boquiabiertos) / realidad: el único que le mira es una paloma (posada en la barra). Consejo: abrígate bien y
// calienta antes de empezar. Sin promesas de salud.
// Novedad del motor común: el decorado «parque» (césped, setos, árboles y banco), a la izquierda de la tienda.
const BX = -900, BY = 900; // la barra de dominadas del parque
const FX = BX - 560; // donde hace los saltos de tijera (lejos del poste)
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [BX - 300, 1400, 1.0]; // el parque
const E1 = [FX + 30, 1420, 1.05]; // sale el sol: saltos de tijera
const R1 = [BX - 60, 1420, 1.0]; // hace un frío que pela
const B = [BX, 1050, 1.25]; // las barras, mojadas (de cerca)
const E2 = [BX, 1300, 0.9]; // dominadas… y todo el parque mira
const R2 = [BX + 60, 1220, 1.05]; // …una paloma
const CX = BX;
const ABAJO = "arriba"; // colgado con los brazos estirados
const ARRIBA = { aL: 64, eL: 148, aR: 64, eR: 148 }; // la barbilla por encima de la barra
const CASI = { aL: 150, eL: 36, aR: 150, eR: 36 }; // tres centímetros
const TIJERA_ABRE = { aL: 150, eL: 10, aR: 150, eR: 10 };
const TIJERA_CIERRA = { aL: 16, eL: 6, aR: 16, eR: 6 };
const SALTOS = [0, 0.5, 1.0, 1.5].map((d) => ["entreno", d]);
const SALTA_Y = SALTOS.flatMap(([w, d]) => [[[w, d], 1800], [[w, d + 0.16], 1755, "o"], [[w, d + 0.32], 1800, "i"]]);
const TIJERA = SALTOS.flatMap(([w, d]) => [[[w, d + 0.16], TIJERA_ABRE, "o"], [[w, d + 0.32], TIJERA_CIERRA, "i"]]);
const SERIE = Array.from({ length: 7 }, (_, k) => [["hago", 0.1 + k * 0.33], k % 2 ? ABAJO : ARRIBA, "io"]);
const dorado = [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]];
const azul = [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]];
const MIRON = (x, face) => ({
  oculto: [[-1, ["e2", -0.01]], [["r2", 0], 99]],
  x: [[0, x]],
  face: [[0, face]],
  pose: [[0, "telefono"], [["todo", 0], "telefono"], [["todo", 0.25], "miedo", "io"]],
  gesto: [[0, "neutro"], ["todo", "wow"]],
  mira: [[0, 0.6, 0.7], ["todo", 0.6, -0.6]],
});

export default {
  numero: 139,
  sinMarcador: true,
  palabras: {
    entrenar: ["entrenar"], e1: ["Expectativa", 2], sale: ["sale"], sol: ["sol"], entreno: ["entreno"], tan: ["tan"], r1: ["Realidad", 2], hace: ["hace"],
    frio: ["frío"], y2: ["y", 2], barras: ["barras"], mojadas: ["mojadas"], e2: ["Expectativa", 3], hago: ["hago"], y3: ["y", 3], todo: ["todo"],
    mira1: ["mira", 1], r2: ["Realidad", 3], unico: ["único"], es: ["es"], paloma: ["paloma"], consejo: ["Consejo"], abrigate: ["abrígate"],
    calienta: ["calienta"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "entrenar", "parque", "sol", "aire", "libre", "gusto", "frio", "pela", "barras", "mojadas", "dominadas", "mira",
    "unico", "paloma", "consejo", "abrigate", "calienta", "empezar", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], T, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["y2", -0.01], R1),
    ...plano("y2", ["e2", -0.01], B),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["tu", -0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.15], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["frio", 0.05, 1.5], [["mojadas", 0.3], 0, 3]],

  actores: {
    flaco: {
      x: [[0, FX], [["r1", -0.01], FX], ["r1", BX, "step"]],
      y: [[0, 1800], ...SALTA_Y],
      face: [[0, 1]],
      barraFija: BY,
      colgado: [[["barras", 0.15], ["mojadas", 0.2]], [["e2", 0], ["consejo", -0.01]]],
      agacha: [[0, 0], [["mojadas", 0.2], 0], [["mojadas", 0.3], 0.5, "o"], [["mojadas", 0.65], 0, "io"]],
      pose: [
        [0, "reposo"], [["sale", 0], "reposo"], [["sale", 0.35], "arriba", "io"], [["entreno", -0.1], "arriba"], [["entreno", 0.05], TIJERA_CIERRA, "io"],
        ...TIJERA, [["r1", -0.01], TIJERA_CIERRA], ["r1", "cruzados", "step"], [["barras", 0], "cruzados"], [["barras", 0.15], ABAJO, "o"],
        [["mojadas", 0.2], ABAJO], [["mojadas", 0.5], "reposo", "io"], [["e2", -0.01], "reposo"], ["e2", ABAJO, "step"], [["hago", 0], ABAJO], ...SERIE,
        [["r2", -0.01], ABAJO], ["r2", ABAJO], [["unico", 0], ABAJO], [["unico", 0.4], CASI, "io"], [["es", -0.1], ABAJO, "io"], [["paloma", 0], ABAJO],
        [["paloma", 0.4], CASI, "io"], [["consejo", -0.01], CASI], ["consejo", "reposo", "step"], [["abrigate", 0], "reposo"], [["abrigate", 0.25], "cruzados", "io"],
        [["calienta", 0], "cruzados"], [["calienta", 0.25], "explica", "io"],
      ],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "pena"], ["barras", "esfuerzo"], ["mojadas", "wow"], ["e2", "orgullo"], ["r2", "esfuerzo"], ["paloma", "ceja"],
        ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["r1", 0.6, 0.3], ["barras", 0.4, -0.8], ["e2", 0.4, -0.2], ["todo", 0.9, 0], ["r2", 0.4, -0.6], ["paloma", 0.9, -0.6], ["consejo", 0.9, 0]],
      temblor: [[0, 0], [["r1", -0.01], 0], ["r1", 0.6], [["barras", 0], 0.6], [["barras", 0.05], 0], [["r2", 0], 0], [["r2", 0.1], 0.6], [["consejo", -0.01], 0.6], ["consejo", 0]],
    },
    laura: MIRON(BX + 400, -1),
    ruben: MIRON(BX - 400, 1),
  },

  objetos: [
    { tipo: "parque", fondo: true, x0: -2400, x1: 160, arboles: [-1800, -30], banco: -1950, t0: -1 },
    { tipo: "barrafija", x: BX, y: BY, w: 560, t0: -1 },
    { tipo: "oscuro", x: -2600, w: 3000, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: -2600, w: 3000, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "brillos", quien: "flaco", t0: "tan", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "todo", t1: ["r2", -0.05] },
    { tipo: "icono", x: FX - 320, y: 1250, icono: "sun", color: "#F59E0B", size: 120, deco: true, t0: "sol", t1: ["r1", -0.05] },
    { tipo: "icono", x: BX - 330, y: 1250, icono: "snowflake", color: "#BAE6FD", size: 90, tiembla: true, deco: true, t0: "frio", t1: ["y2", -0.05] },
    { tipo: "icono", x: BX + 230, y: 1200, icono: "snowflake", color: "#BAE6FD", size: 90, tiembla: true, deco: true, t0: "frio", t1: ["y2", -0.05] },
    { tipo: "icono", x: BX - 170, y: 965, icono: "drop", color: "#38BDF8", size: 64, deco: true, t0: "barras", t1: ["e2", -0.05] },
    { tipo: "icono", x: BX + 150, y: 975, icono: "drop", color: "#38BDF8", size: 64, deco: true, t0: "barras", t1: ["e2", -0.05] },
    { tipo: "icono", x: BX - 400, y: 1080, icono: "heart", color: "#EF4444", size: 80, deco: true, t0: "mira1", t1: ["r2", -0.05] },
    { tipo: "icono", x: BX + 400, y: 1080, icono: "heart", color: "#EF4444", size: 80, deco: true, t0: "mira1", t1: ["r2", -0.05] },
    { tipo: "icono", x: BX + 205, y: 838, icono: "bird", color: "#9CA3AF", size: 116, deco: true, t0: "paloma", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1030, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["entrenar", -0.05], size: 48, w: 900 },
    { tipo: "pildora", x: T[0], y: 1030, texto: "ENTRENAR EN EL PARQUE", icono: "tree", color: "#16A34A", t0: "entrenar", t1: ["e1", -0.25], size: 50, w: 820 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "SALE EL SOL…", icono: "sun", color: "#F59E0B", t0: "sale", t1: ["entreno", -0.05], size: 48, w: 520 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "ENTRENO AL AIRE LIBRE", icono: "tree", color: "#F59E0B", t0: "entreno", t1: ["tan", -0.05], size: 46, w: 780 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "¡TAN A GUSTO!", icono: "heart", color: "#F59E0B", t0: "tan", t1: ["r1", -0.25], size: 50, w: 560 },
    { tipo: "pildora", x: R1[0], y: 1040, texto: "HACE UN FRÍO QUE PELA", icono: "snowflake", color: "#38BDF8", t0: "hace", t1: ["y2", -0.25], size: 48, w: 800 },
    { tipo: "pildora", x: B[0], y: 745, texto: "¡LAS BARRAS, MOJADAS!", icono: "drop", color: "#38BDF8", t0: "y2", t1: ["e2", -0.25], size: 40, w: 680 },
    { tipo: "pildora", x: E2[0], y: 1780, texto: "HAGO DOMINADAS…", icono: "trophy", color: "#F59E0B", t0: "hago", t1: ["y3", -0.05], size: 52, w: 720 },
    { tipo: "pildora", x: E2[0], y: 1780, texto: "¡TODOS ME MIRAN!", icono: "eye", color: "#F59E0B", t0: "y3", t1: ["r2", -0.25], size: 52, w: 720 },
    { tipo: "pildora", x: R2[0], y: 1640, texto: "EL ÚNICO QUE ME MIRA…", icono: "eye", color: "#6B7280", t0: "unico", t1: ["es", -0.05], size: 46, w: 760 },
    { tipo: "pildora", x: R2[0], y: 1640, texto: "…¡ES UNA PALOMA!", icono: "bird", color: "#6B7280", t0: "es", t1: ["consejo", 0.1], size: 48, w: 640 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["tu", 0.5], cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "abrigate", icono: "hoodie", color: "#1D6BFF", texto: "ABRÍGATE BIEN", size: 54 },
      { t: "calienta", icono: "fire", color: "#F59E0B", texto: "CALIENTA ANTES DE EMPEZAR", size: 50 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿ENTRENAS EN EL PARQUE?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡con guantes!" },

  sfx: [
    ["entrenar", "pop-1", -13, "el parque"],
    ...["e1", "r1", "y2", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["sol", "campanilla", -15, "sale el sol"],
    ...SALTOS.map(([w, d]) => [[w, d + 0.32], "golpe-madera", -21, "salto"]),
    ["tan", "pop-2", -15, "a gusto"],
    ["frio", "whoosh-2", -16, "viento frío"],
    [["barras", 0.15], "disco-metal", -17, "se agarra"],
    [["mojadas", 0.2], "boing", -15, "resbala"],
    [["mojadas", 0.32], "golpe-madera", -15, "aterriza"],
    ["todo", "pop-3", -16, "le miran"],
    ["mira1", "pop-2", -16, "corazones"],
    [["unico", 0.4], "crujido", -22, "lo intenta"],
    ["paloma", "pop-2", -13, "la paloma"],
    ["consejo", "pop-1", -11, "consejo"],
    ["abrigate", "pop-2", -14, "fila"],
    ["calienta", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
