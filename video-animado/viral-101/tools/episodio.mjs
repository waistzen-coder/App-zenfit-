// Vídeo viral 101: «Tipos de gente del gym · Nº 21: el que cuenta las repeticiones en voz alta». Narración de documental.
// El ejemplar coge la mancuerna y cuenta a gritos: «¡Uno! ¡Dos! ¡Tres!… ¡Ocho! ¡Nueve! ¡Diez!» (cada número sale como
// una ficha en su palabra; del 3 al 8 queda un hueco). Se ha saltado cuatro. Y Marta, al lado, ha perdido la cuenta.
// Consejo: cuenta por dentro y cada repetición, completa. Sin promesas de salud.
const X = 3700; // el ejemplar
const MX = 4180; // Marta, haciendo curl a su ritmo
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const curl = (base, desde, n, cada = 0.6) => Array.from({ length: n }, (_, k) => [[base, desde + k * cada], k % 2 ? ABAJO_C : ARRIBA_C, "io"]);
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W0 = [3800, 1390, 0.9];
const E = [X, 1400, 1.15];
const CC = [3820, 1350, 0.95]; // la cuenta: las fichas encima
const M = [3950, 1350, 1.0]; // Marta
const CX = 3820;
const CUENTA = [["uno", "1", -390], ["dos", "2", -260], ["tres", "3", -130], ["ocho", "8", 130], ["nueve", "9", 260], ["diez", "10", 390]];

export default {
  numero: 101,
  sinMarcador: true,
  palabras: {
    veintiuno: ["veintiuno"], observen: ["Observen"], coge: ["Coge"], empieza: ["empieza"], uno: ["Uno"], dos: ["Dos"], tres: ["Tres"], ocho: ["Ocho"],
    nueve: ["Nueve"], diez: ["Diez"], del: ["Del", 2], se: ["se"], saltado: ["saltado"], y: ["Y", 2], lado: ["lado"], perdido: ["perdido"], consejo: ["Consejo"],
    cuenta3: ["cuenta", 3], cada: ["cada"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veintiuno", "cuenta", "repeticiones", "voz", "alta", "ejemplar", "mancuerna", "uno", "dos", "tres", "ocho", "nueve", "diez",
    "saltado", "lado", "perdido", "consejo", "dentro", "repeticion", "completa", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W0, true),
    ...plano("observen", ["uno", -0.01], E),
    ...plano("uno", ["y", -0.01], CC),
    ...plano("y", ["consejo", -0.25], M),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["conoces", -0.45], CX, 1250, 0.95, "s"],
    [["conoces", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["diez", 0.05, 2]],

  actores: {
    gym: {
      x: [[0, X]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["coge", 0], "reposo"], [["coge", 0.3], ABAJO_C, "io"],
        ...CUENTA.flatMap(([w]) => [[[w, -0.1], ABAJO_C, "io"], [[w, 0.05], ARRIBA_C, "io"]]),
        [["diez", 0.3], "flex", "back"], [["consejo", 0], "flex"], [["consejo", 0.25], "reposo", "io"]],
      gesto: [[0, "serio"], ["observen", "orgullo"], ["uno", "esfuerzo"], ["diez", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["coge", 0.5, 0.5], ["uno", 0.6, -0.2], ["diez", 0.4, -0.2], ["consejo", 0.4, 0.1]],
      habla: [[["uno", -0.05], ["diez", 0.5]]],
    },
    marta: {
      x: [[0, MX]],
      face: [[0, -1]],
      pose: [[0, ABAJO_C], ...curl(0.4, 0, 24), [["lado", -0.1], ABAJO_C, "io"], [["consejo", 0.2], "reposo", "io"]],
      gesto: [[0, "esfuerzo"], ["uno", "ceja"], ["lado", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0.3], ["uno", 0.9, -0.1], ["lado", 0.3, -0.6], ["consejo", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "gym", t0: "coge", t1: ["consejo", 0.25] },
    { tipo: "prop", que: "mancuerna", quien: "marta", t0: -1, t1: ["consejo", 0.2] },
    { tipo: "pildora", x: W0[0], y: 950, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veintiuno", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: W0[0], y: 950, texto: "Nº 21: CUENTA EN VOZ ALTA", icono: "megaphone", color: "#EF4444", t0: "veintiuno", t1: ["observen", -0.2], size: 52, w: 960 },
    { tipo: "pildora", x: X, y: 1050, texto: "COGE LA MANCUERNA…", icono: "barbell", color: "#6B7280", t0: "coge", t1: ["uno", -0.05], size: 42, w: 660 },
    // las fichas de la cuenta: cada número en su palabra; queda el hueco del 4 al 7
    ...CUENTA.map(([w, n, dx]) => ({ tipo: "pildora", x: CX + dx, y: 950, texto: n, color: "#1D6BFF", t0: w, t1: ["y", -0.05], size: 56, w: n.length > 1 ? 130 : 110 })),
    { tipo: "pildora", x: CX, y: 950, texto: "?", color: "#EF4444", t0: "del", t1: ["y", -0.05], size: 56, w: 110 },
    { tipo: "pildora", x: CX, y: 1065, texto: "¡SE LOS HA SALTADO!", icono: "x-circle", color: "#EF4444", t0: "se", t1: ["y", -0.05], size: 50, w: 740 },
    { tipo: "bocadillo", quien: "marta", cola: "der", dx: -110, t0: "lado", t1: ["consejo", -0.1], lineas: ["¿POR CUÁL IBA?"], size: 48 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "cuenta3", icono: "chat-circle-slash", color: "#1D6BFF", texto: "CUENTA POR DENTRO", size: 52 },
      { t: "cada", icono: "check-circle", color: "#22C55E", texto: "CADA REPETICIÓN, COMPLETA", size: 50 },
    ],
  },
  cta: { t: ["conoces", -0.25], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@uno_dos_diez" },

  sfx: [
    ["veintiuno", "pop-1", -13, "Nº 21"],
    ...["observen", "uno", "y"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["coge", "pop-2", -15, "la mancuerna"],
    ...CUENTA.map(([w], k) => [w, ["pop-1", "pop-2", "pop-3"][k % 3], -16, "ficha"]),
    [["diez", 0.05], "golpe-climax", -17, "¡diez!", 0.6],
    ["del", "rebobinado", -15, "el hueco del 3 al 8"],
    ["se", "boing", -15, "se los ha saltado"],
    ["lado", "pop-3", -15, "¿por cuál iba?"],
    ["consejo", "pop-1", -11, "consejo"],
    ["cuenta3", "pop-2", -14, "fila"],
    ["cada", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
