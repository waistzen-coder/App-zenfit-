// Vídeo viral 109: «Expectativa vs realidad: preparar la bolsa del gym». Narra Laura.
// Expectativa: la prepara la noche antes, todo doblado y en orden / realidad: la hace corriendo, cinco minutos antes de salir.
// Expectativa: llega al gym con todo / realidad: sin toalla y sin candado.
// Consejo: ten una lista junto a la bolsa, y prepárala la noche antes. Sin promesas de salud.
// Las dos primeras partes pasan en la cocina de casa (la bolsa encima de la encimera); las dos últimas, en el vestuario.
const LC = 6150; // Laura en la cocina
const BX = 5800; // la bolsa, encima de la encimera (y 1520)
const LG = 3700; // Laura en el vestuario
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.05 ? -4 : 0), z * 1.04, "s"],
];
const W = [5980, 1183, 1.1]; // la cocina
const E1 = [5950, 1230, 1.2]; // la bolsa preparada con calma
const R1 = [6000, 1183, 1.1]; // a las prisas
const E2 = [3650, 1300, 0.95]; // llega al vestuario
const R2 = [3720, 1300, 1.02]; // abre la bolsa
const CX = 3700;
// tinte dorado en las expectativas y azul oscuro en las realidades (en casa y en el gimnasio)
const dorado = [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]];
const azul = [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]];
// las cosas de la bolsa: en fila y ordenadas (expectativa) o volando (realidad)
const COSAS = [["t-shirt", "#1D6BFF"], ["towel", "#F4F6F8"], ["sneaker", "#F59E0B"], ["lock", "#22C55E"]];
const VUELAN = [["t-shirt", "#1D6BFF", 5650, 1150, -25], ["sock", "#F4F6F8", 5830, 1120, 30], ["towel", "#F4F6F8", 5990, 1160, -15]];

export default {
  numero: 109,
  sinMarcador: true,
  palabras: {
    prep: ["preparar"], e1: ["Expectativa", 2], noche: ["noche"], todo: ["todo"], doblado: ["doblado"], orden: ["orden"], r1: ["Realidad", 2],
    corriendo: ["corriendo"], cinco: ["cinco"], e2: ["Expectativa", 3], llego: ["llego"], todo2: ["todo", 2], r2: ["Realidad", 3], sin: ["sin"],
    toalla: ["toalla"], sin2: ["sin", 2], candado: ["candado"], consejo: ["Consejo"], lista: ["lista"], preparala: ["prepárala"], que: ["Qué"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "preparar", "bolsa", "gym", "noche", "doblado", "orden", "corriendo", "cinco", "minutos", "salir", "todo",
    "toalla", "candado", "consejo", "lista", "preparala", "olvida", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["que", -0.45], CX, 1250, 0.95, "s"],
    [["que", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["corriendo", 0.05, 3], ["cinco", 0.05, 2]],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, LC], [["r1", 0], LC], [["r1", 0.5], LC + 100, "io"], [["r1", 1.1], LC - 60, "io"], [["r1", 1.7], LC + 90, "io"], [["r1", 2.3], LC - 40, "io"],
        [["r1", 2.9], LC + 40, "io"], [["e2", -0.01], LC + 40], ["e2", LG - 350, "step"], [["llego", 0.1], LG, "io"]],
      sinPasos: [[["e2", -0.02], ["e2", 0.02]]],
      face: [[0, -1], ["r1", 1], [["r1", 0.5], -1], [["r1", 1.1], 1], [["r1", 1.7], -1], [["r1", 2.3], 1], [["r1", 2.9], -1], ["e2", 1]],
      trota: [[["r1", 0], ["r1", 3.2]]],
      pose: [[0, "reposo"], [["orden", 0], "reposo"], [["orden", 0.2], "cruzados", "back"], [["r1", -0.01], "cruzados"], ["r1", "manos", "step"],
        [["e2", -0.01], "manos"], ["e2", "reposo", "step"], [["todo2", 0], "reposo"], [["todo2", 0.2], "arriba", "back"], [["r2", -0.01], "arriba"],
        ["r2", "reposo", "step"], [["sin", 0], "reposo"], [["sin", 0.2], "manos", "back"], [["consejo", 0], "manos"], [["consejo", 0.3], "reposo", "io"],
        [["que", 0], "reposo"], [["que", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "esfuerzo"], ["e2", "orgullo"], ["r2", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, -0.3], ["e1", 0.6, -0.4], ["r1", 0.6, 0], ["e2", 0.6, 0], ["r2", 0.3, 0.7], ["consejo", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "taquillas", x: 3300, n: 5, w: 200, alto: 900, t0: -1 },
    { tipo: "oscuro", x: 5200, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: 5200, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "mochila", x: BX, y: 1520, t0: -1 },
    ...COSAS.map(([icono, color], k) => ({ tipo: "icono", x: BX - 160 + k * 113, y: 1140, icono, color, size: 84, deco: true, t0: ["doblado", k * 0.18], t1: ["r1", -0.02] })),
    ...VUELAN.map(([icono, color, x, y, rot], k) => ({ tipo: "icono", x, y, rot, icono, color, size: 90, deco: true, tiembla: true, t0: "corriendo", t1: ["e2", -0.02] })),
    { tipo: "icono", quien: "laura", mano: "R", icono: "t-shirt", color: "#E85D75", size: 80, deco: true, tiembla: true, t0: "r1", t1: ["e2", -0.02] },
    { tipo: "brillos", quien: "laura", t0: "orden", t1: ["r1", -0.05] },
    { tipo: "prop", que: "bolsa", quien: "laura", t0: "e2" },
    { tipo: "brillos", quien: "laura", t0: "todo2", t1: ["r2", -0.05] },
    { tipo: "pildora", x: W[0], y: 880, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["prep", -0.05], size: 44, w: 760 },
    { tipo: "pildora", x: W[0], y: 880, texto: "LA BOLSA DEL GYM", icono: "backpack", color: "#1D6BFF", t0: "prep", t1: ["e1", -0.25], size: 44, w: 580 },
    { tipo: "pildora", x: E1[0], y: 915, texto: "LA NOCHE ANTES", icono: "moon-stars", color: "#6366F1", t0: "noche", t1: ["r1", -0.25], size: 42, w: 560 },
    { tipo: "pildora", x: E1[0], y: 1040, texto: "TODO EN ORDEN", icono: "check-circle", color: "#22C55E", t0: "todo", t1: ["r1", -0.25], size: 42, w: 560 },
    { tipo: "pildora", x: R1[0], y: 870, texto: "¡CORRIENDO!", icono: "person-simple-run", color: "#EF4444", t0: "corriendo", t1: ["e2", -0.25], size: 44, w: 500 },
    { tipo: "pildora", x: R1[0], y: 1000, texto: "5 MIN ANTES DE SALIR", icono: "alarm", color: "#EF4444", t0: "cinco", t1: ["e2", -0.25], size: 44, w: 820 },
    { tipo: "pildora", x: E2[0], y: 930, texto: "¡CON TODO!", icono: "seal-check", color: "#22C55E", t0: "llego", t1: ["r2", -0.25], size: 50, w: 520 },
    { tipo: "pildora", x: R2[0], y: 920, texto: "SIN TOALLA…", icono: "towel", color: "#EF4444", t0: "sin", t1: ["consejo", 0.1], size: 46, w: 560 },
    { tipo: "pildora", x: R2[0], y: 1060, texto: "…Y SIN CANDADO", icono: "lock-open", color: "#EF4444", t0: "sin2", t1: ["consejo", 0.1], size: 46, w: 640 },
  ],
  tarjeta: {
    x: CX - 500, y: 790, w: 1000, t0: "consejo", hasta: "que", cierra: ["que", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "lista", icono: "list-checks", color: "#1D6BFF", texto: "UNA LISTA JUNTO A LA BOLSA", size: 48 },
      { t: "preparala", icono: "moon-stars", color: "#6366F1", texto: "PREPÁRALA LA NOCHE ANTES", size: 48 },
    ],
  },
  cta: { t: ["que", -0.25], siguenos: "comenta", x: CX, y: 892, titulo: "¿QUÉ SE TE OLVIDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡las chanclas!" },

  sfx: [
    ["prep", "pop-1", -13, "la bolsa"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["noche", "campanilla", -16, "la noche antes"],
    ...COSAS.map((c, k) => [["doblado", k * 0.18], ["pop-1", "pop-2", "pop-3", "pop-2"][k], -16, "en fila"]),
    ["orden", "campanilla", -16, "todo en orden"],
    ["corriendo", "boing", -15, "corriendo"],
    [["corriendo", 0.05], "whoosh-1", -16, "vuelan"],
    ["cinco", "click-2", -14, "5 minutos"],
    ["llego", "pop-2", -15, "con todo"],
    ["todo2", "campanilla", -16, "con todo"],
    ["sin", "boing", -15, "sin toalla"],
    ["sin2", "pop-3", -15, "sin candado"],
    ["consejo", "pop-1", -11, "consejo"],
    ["lista", "pop-2", -14, "fila"],
    ["preparala", "pop-2", -14, "fila"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
