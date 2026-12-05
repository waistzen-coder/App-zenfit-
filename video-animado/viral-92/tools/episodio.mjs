// Vídeo viral 92: «Tipos de gente del gym · Nº 19: el que calienta tanto que no le da tiempo a entrenar».
// Narración de documental. El ejemplar (el de la cinta verde) calienta… y calienta: estiramientos, rotaciones de brazos,
// más rotaciones, saltos de tijera; un reloj sobre su cabeza marca 20 minutos… y luego 40. Se va a casa con la bolsa y
// suelta «¡Uf, qué buen entreno!» mientras Marta, que lleva todo el rato haciendo curl, le mira raro. Consejo: calienta
// unos minutos, sube poco a poco y a tu rutina. Sin promesas de salud.
const X = 3700; // donde calienta
const SALIDA = 3420; // camino de la puerta
const MX = 4150; // Marta, entrenando de verdad
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const curl = (base, desde, n, cada = 0.34) => Array.from({ length: n }, (_, k) => [[base, desde + k * cada], k % 2 ? ABAJO_C : ARRIBA_C, "io"]);
const cada = (base, desde, n, paso, f) => Array.from({ length: n }, (_, k) => f([base, desde + k * paso], k));
const CIRCULO = ["arriba", "manos", "reposo", "manos"];
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [3750, 1390, 0.9];
const E = [X, 1400, 1.15];
const B = [X, 1400, 1.05];
const J = [3800, 1400, 1.0];
const S = [3600, 1400, 1.0];
const U = [3700, 1400, 1.0]; // se ven él y Marta

export default {
  numero: 92,
  sinMarcador: true,
  palabras: {
    diecinueve: ["diecinueve"], calienta1: ["calienta", 1], calienta2: ["calienta", 2], calienta3: ["calienta", 3], observen: ["Observen"],
    estiramientos: ["estiramientos"], luego: ["Luego"], rotaciones1: ["rotaciones", 1], mas: ["Más"], veinte: ["Veinte"], sigue: ["sigue"],
    cuarenta: ["Cuarenta"], va: ["va"], casa: ["casa"], uf: ["Uf"], entreno: ["entreno"], consejo: ["Consejo"], calienta4: ["calienta", 4],
    sube: ["sube"], rutina: ["rutina"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "diecinueve", "calienta", "ejemplar", "estiramientos", "rotaciones", "brazos", "veinte", "calentando", "cuarenta", "casa", "entreno", "consejo", "minutos", "sube", "rutina", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W, true),
    ...plano("observen", ["luego", -0.01], E),
    ...plano("luego", ["veinte", -0.01], B),
    ...plano("veinte", ["cuarenta", -0.01], J),
    ...plano("cuarenta", ["uf", -0.01], S),
    ...plano("uf", ["consejo", -0.25], U),
    [["consejo", 0.2], 3800, 1290, 0.95, "io3"],
    [["conoces", -0.45], 3800, 1290, 0.95, "s"],
    [["conoces", -0.05], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],

  actores: {
    gym: {
      x: [[0, X], [["va", 0.1], X], [["casa", 0.4], SALIDA, "io"]],
      y: [[0, 1800], ...cada("veinte", 0.1, 9, 0.3, (t, k) => [t, k % 2 ? 1800 : 1772, k % 2 ? "i" : "o"]), [["veinte", 2.85], 1800]],
      face: [[0, 1], [["va", 0.05], -1], [["uf", 0], 1]],
      pose: [[0, "reposo"], ["calienta1", "arriba", "back"], ["calienta2", "manos", "back"], ["calienta3", "arriba", "back"], [["observen", 0], "reposo", "io"],
        [["estiramientos", 0], "arriba", "io"], [["luego", -0.05], "arriba"],
        ...cada("rotaciones1", 0, 14, 0.2, (t, k) => [t, CIRCULO[k % 4], "io"]),
        ...cada("mas", 0.35, 6, 0.2, (t, k) => [t, CIRCULO[(k + 2) % 4], "io"]),
        ...cada("veinte", 0.1, 9, 0.3, (t, k) => [t, k % 2 ? "reposo" : "arriba", "io"]),
        [["cuarenta", 0], "reposo", "io"], [["va", 0], "bolsa"], [["uf", 0], "bolsa"], [["uf", 0.2], "flexR", "back"]],
      lean: [[0, 0], [["estiramientos", 0.2], 0], ...cada("estiramientos", 0.4, 2, 0.5, (t, k) => [t, k % 2 ? -14 : 14, "io"]), [["luego", 0], 0, "io"]],
      gesto: [[0, "serio"], ["calienta1", "esfuerzo"], ["observen", "orgullo"], ["estiramientos", "esfuerzo"], ["veinte", "esfuerzo"], ["cuarenta", "cansado"],
        ["uf", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["observen", 0.4, -0.1], ["va", 0.6, 0], ["uf", 0.4, 0], ["consejo", 0.4, 0.1]],
      habla: [[["uf", 0], ["entreno", 0.5]]],
    },
    marta: {
      x: [[0, MX]],
      face: [[0, -1]],
      pose: [[0, ABAJO_C], ...curl(0.3, 0, 49), [["uf", -0.05], ABAJO_C], [["uf", 0.2], "cruzados", "back"]],
      gesto: [[0, "esfuerzo"], ["uf", "ceja"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["uf", 0.9, 0.1], ["consejo", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "marta", t0: -1, t1: ["uf", 0.15] },
    { tipo: "prop", que: "bolsa", quien: "gym", t0: "va" },
    { tipo: "reloj", quien: "gym", dx: -170, dy: -40, escala: 0.8, t0: "observen", t1: ["cuarenta", -0.02], desde: 0, sube: true, hasta: 1200, velocidad: 200 },
    { tipo: "reloj", quien: "gym", dx: -170, dy: -40, escala: 0.8, t0: "cuarenta", t1: ["va", -0.02], desde: 2400, sube: true, hasta: 2400, velocidad: 0 },
    { tipo: "gotas", quien: "gym", t0: "veinte", t1: ["va", -0.05] },
    ...[["calienta1", 3460, 1180], ["calienta2", 3940, 1180], ["calienta3", 3460, 1430]].map(([t0, x, y]) => ({ tipo: "icono", x, y, icono: "fire", color: "#F97316", size: 90, deco: true, t0, t1: ["observen", -0.1] })),
    { tipo: "pildora", x: 3750, y: 1000, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["diecinueve", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: 3750, y: 1000, texto: "Nº 19: EL QUE CALIENTA", icono: "fire", color: "#F97316", t0: "diecinueve", t1: ["observen", -0.2], size: 52, w: 880 },
    { tipo: "pildora", x: X, y: 1040, texto: "ESTIRAMIENTOS", icono: "person", color: "#8B5CF6", t0: "estiramientos", t1: ["luego", -0.05], size: 44, w: 560 },
    { tipo: "pildora", x: X, y: 1020, texto: "ROTACIONES DE BRAZOS", icono: "arrows-clockwise", color: "#1D6BFF", t0: "rotaciones1", t1: ["mas", -0.05], size: 46, w: 820 },
    { tipo: "pildora", x: X, y: 1020, texto: "MÁS ROTACIONES", icono: "arrows-counter-clockwise", color: "#1D6BFF", t0: "mas", t1: ["veinte", -0.05], size: 46, w: 640 },
    { tipo: "pildora", x: J[0], y: 1000, texto: "20 MIN DESPUÉS", icono: "clock", color: "#6B7280", t0: "veinte", t1: ["sigue", -0.05], size: 48, w: 580 },
    { tipo: "pildora", x: J[0], y: 1000, texto: "SIGUE CALENTANDO", icono: "fire", color: "#F97316", t0: "sigue", t1: ["cuarenta", -0.05], size: 48, w: 660 },
    { tipo: "pildora", x: S[0], y: 1000, texto: "40 MIN DESPUÉS", icono: "clock", color: "#6B7280", t0: "cuarenta", t1: ["va", -0.05], size: 48, w: 580 },
    { tipo: "pildora", x: S[0], y: 1000, texto: "SE VA A CASA", icono: "house", color: "#EF4444", t0: "va", t1: ["uf", -0.05], size: 48, w: 500 },
    { tipo: "pildora", x: U[0], y: 1000, texto: "¿QUÉ ENTRENO?", icono: "question", color: "#6B7280", t0: "entreno", t1: ["consejo", -0.25], size: 48, w: 560 },
  ],
  tarjeta: {
    x: 3300, y: 790, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "calienta4", icono: "fire", color: "#F97316", texto: "CALIENTA UNOS MINUTOS", size: 48 },
      { t: "sube", icono: "trend-up", color: "#1D6BFF", texto: "SUBE POCO A POCO", size: 52 },
      { t: "rutina", icono: "barbell", color: "#22C55E", texto: "Y A TU RUTINA", size: 52 },
    ],
  },
  cta: { t: ["conoces", -0.25], siguenos: "etiquetalo", x: 3800, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_que_calienta" },

  sfx: [
    ["diecinueve", "pop-1", -13, "Nº 19"],
    ...["calienta1", "calienta2", "calienta3"].map((k) => [k, "pop-2", -16, "fuego"]),
    ...["observen", "luego", "veinte", "cuarenta", "uf"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["estiramientos", "pop-2", -15, "estiramientos"],
    ["rotaciones1", "pop-2", -15, "rotaciones"],
    ["mas", "pop-3", -15, "más rotaciones"],
    [["veinte", 0.05], "pop-3", -16, "20 min"],
    ["sigue", "boing", -16, "sigue calentando"],
    [["cuarenta", 0.05], "pop-3", -16, "40 min"],
    ["va", "whoosh-1", -16, "se va"],
    ["entreno", "boing", -15, "¿qué entreno?"],
    ["consejo", "pop-1", -11, "consejo"],
    ["calienta4", "pop-2", -14, "fila"],
    ["sube", "pop-2", -14, "fila"],
    ["rutina", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
