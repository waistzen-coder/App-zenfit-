// Vídeo viral 84: «Expectativa vs realidad: tu primera dominada». Narración en primera persona (el flaco).
// Expectativa: salta a la barra y sube como si nada / realidad: salta a la barra y se queda colgando.
// Expectativa: diez seguidas y baja saludando / realidad: sube… tres centímetros.
// Consejo: empieza con dominadas asistidas o con goma elástica y ve sumando poco a poco. Sin declaraciones de salud.
// Barra de dominadas (objeto «barrafija»); el flaco se cuelga con actor.barraFija (altura) y actor.colgado (cuándo):
// el motor le sube o le baja para que las manos queden siempre en la barra, así que basta con mover los brazos.
const BX = 3600, BY = 990;
const ABAJO = "arriba"; // colgado con los brazos estirados
const ARRIBA = { aL: 64, eL: 148, aR: 64, eR: 148 }; // barbilla por encima de la barra
const CASI = { aL: 152, eL: 34, aR: 152, eR: 34 }; // tres centímetros
const SALUDO_A = { aL: 10, eL: 8, aR: 150, eR: 24 };
const SALUDO_B = { aL: 10, eL: 8, aR: 150, eR: 70 };
const serie = (desde, n, cada) => Array.from({ length: n }, (_, k) => [desde + k * cada, k % 2 ? ABAJO : ARRIBA, "io"]);
const W = [3600, 1390, 0.9];
const E1 = [3600, 1240, 1.1];
const R1 = [3580, 1250, 1.15];
const E2 = [3600, 1240, 1.05];
const R2 = [3600, 1150, 1.45];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -4 : 0), z * 1.04, "s"],
];

export default {
  numero: 84,
  sinMarcador: true,
  palabras: {
    tu: ["tu", 1], e1: ["Expectativa", 2], salto1: ["salto", 1], como: ["como"], r1: ["Realidad", 2], salto2: ["salto", 2], quedo: ["quedo"],
    colgando: ["colgando"], e2: ["Expectativa", 3], diez: ["diez"], bajo: ["bajo"], saludando: ["saludando"], r2: ["Realidad", 3], subo2: ["subo", 2],
    tres: ["tres"], consejo: ["Consejo"], asistidas: ["asistidas"], goma: ["goma"], poco1: ["poco", 1], cuantas: ["Cuántas"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "primera", "dominada", "barra", "nada", "colgando", "diez", "seguidas", "saludando", "tres", "centimetros", "consejo", "asistidas", "goma", "poco", "cuantas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], 3800, 1290, 0.95, "io3"],
    [["cuantas", -0.45], 3800, 1290, 0.95, "s"],
    [["cuantas", -0.05], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],

  actores: {
    flaco: {
      x: [[0, BX]],
      face: [[0, 1]],
      barraFija: BY,
      colgado: [[["salto1", 0.2], ["r1", -0.01]], [["salto2", 0.2], ["e2", -0.01]], [["e2", 0], ["bajo", 0.1]], [["r2", 0], ["consejo", -0.01]]],
      pose: [
        [0, "reposo"], [["e1", 0], "reposo"], [["salto1", 0.15], ABAJO, "back"], ...serie(4.55, 4, 0.45), [["r1", -0.02], ABAJO],
        [["r1", 0], "reposo"], [["salto2", -0.05], "reposo"], [["salto2", 0.15], ABAJO, "back"], [["e2", -0.02], ABAJO],
        [["e2", 0], ABAJO], ...serie(9.7, 6, 0.28), [["bajo", 0], ABAJO], [["bajo", 0.2], SALUDO_A, "back"],
        ...Array.from({ length: 4 }, (_, k) => [["bajo", 0.45 + k * 0.25], k % 2 ? SALUDO_A : SALUDO_B, "io"]), [["r2", -0.02], SALUDO_A],
        [["r2", 0], ABAJO], [["subo2", 0], ABAJO], [["subo2", 0.4], CASI, "io"], [["tres", 0.9], CASI], [["tres", 1.2], ABAJO, "io"],
        [["consejo", -0.02], ABAJO], [["consejo", 0], "reposo"], [["asistidas", 0], "reposo"], [["asistidas", 0.2], "explica", "back"],
        [["cuantas", 0], "explica"], [["cuantas", 0.2], "dedo", "back"],
      ],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "neutro"], ["quedo", "esfuerzo"], ["e2", "orgullo"], ["saludando", "sonrisa"], ["r2", "esfuerzo"], ["consejo", "sonrisa"]],
      mira: [[0, 0, -0.7], ["e1", 0.4, -0.2], ["r1", 0, -0.7], ["quedo", 0.4, 0.3], ["e2", 0.4, -0.2], ["saludando", 0.2, 0], ["r2", 0, -0.8], ["consejo", 0.6, 0]],
      temblor: [[0, 0], [["quedo", 0], 0], [["quedo", 0.2], 0.7], [["e2", -0.01], 0.7], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.7], [["consejo", -0.01], 0.7], ["consejo", 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "barrafija", x: BX, y: BY, w: 560, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.35], [["e2", -0.01], 0.35], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "brillos", quien: "flaco", t0: "como", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "diez", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "quedo", t1: ["e2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "r2", t1: ["consejo", -0.1] },
    { tipo: "pildora", x: 3600, y: 880, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["tu", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: 3600, y: 880, texto: "1ª DOMINADA", icono: "barbell", color: "#D946EF", t0: "tu", t1: ["e1", -0.25], size: 58, w: 620 },
    { tipo: "pildora", x: 3600, y: 880, texto: "COMO SI NADA", icono: "sparkle", color: "#D946EF", t0: "como", t1: ["r1", -0.25], size: 50, w: 600 },
    { tipo: "pildora", x: 3580, y: 900, texto: "COLGANDO…", icono: "hand-grabbing", color: "#EF4444", t0: "colgando", t1: ["e2", -0.25], size: 50, w: 520 },
    { tipo: "pildora", x: 3600, y: 880, texto: "10 SEGUIDAS", icono: "repeat", color: "#D946EF", t0: "diez", t1: ["bajo", -0.05], size: 52, w: 540 },
    { tipo: "pildora", x: 3600, y: 880, texto: "¡HOLA, HOLA!", icono: "hand-waving", color: "#D946EF", t0: "saludando", t1: ["r2", -0.25], size: 52, w: 540 },
    { tipo: "pildora", x: 3600, y: 870, texto: "+3 CM", icono: "ruler", color: "#EF4444", t0: "tres", t1: ["consejo", -0.25], size: 46, w: 340 },
  ],
  tarjeta: {
    x: 3300, y: 790, w: 1000, t0: "consejo", hasta: "cuantas", cierra: ["cuantas", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "asistidas", icono: "hand-grabbing", color: "#1D6BFF", texto: "DOMINADAS ASISTIDAS", size: 50 },
      { t: "goma", icono: "arrow-up", color: "#F59E0B", texto: "O CON GOMA ELÁSTICA", size: 50 },
      { t: "poco1", icono: "stairs", color: "#22C55E", texto: "POCO A POCO", size: 54 },
    ],
  },
  cta: { t: ["cuantas", -0.25], siguenos: "comenta", x: 3800, y: 872, titulo: "¿CUÁNTAS HACES TÚ?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡voy por la segunda!" },

  sfx: [
    ["tu", "pop-1", -13, "título"],
    ["e1", "whoosh-3", -18, "corte"],
    [["salto1", 0.2], "disco-metal", -18, "se agarra"],
    ["como", "pop-2", -14, "como si nada"],
    ["r1", "whoosh-3", -18, "corte"],
    [["salto2", 0.2], "disco-metal", -18, "se agarra"],
    ["colgando", "boing", -14, "colgando"],
    ["e2", "whoosh-3", -18, "corte"],
    ["diez", "pop-3", -13, "10 seguidas"],
    [["bajo", 0.1], "golpe-madera", -16, "aterriza"],
    ["r2", "whoosh-3", -18, "corte"],
    ["tres", "pop-2", -13, "+3 cm"],
    ["consejo", "pop-1", -11, "consejo"],
    ["asistidas", "pop-2", -14, "fila"],
    ["goma", "pop-2", -14, "fila"],
    ["poco1", "pop-2", -14, "fila"],
    [["cuantas", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
