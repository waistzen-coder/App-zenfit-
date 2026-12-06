// Vídeo viral 161: «Tipos de gente del gym · Nº 33: el que trae media casa en la mochila». Narración de documental.
// El ejemplar (Rubén) abre la mochila y va sacando cosas: una toalla (al cuello), unas chanclas (las tira encima de la
// mochila), un altavoz… ¡y una tortilla, con sartén y todo! Laura, que pasaba: «¿Vienes a entrenar… o te mudas?».
// «¡Por si acaso!». Consejo: lleva solo lo justo: agua, toalla y candado. Sin promesas de salud.
const SUELO = 1800;
const MX = 3150; // la mochila, en el suelo (460 de ancho)
const EX = 3560; // el ejemplar, mirando a la mochila
const LX = 3960; // Laura
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [3400, 1420, 0.95]; // presentación
const W = [3360, 1440, 1.05]; // saca cosas de la mochila
const D = [3660, 1440, 1.0]; // la conversación
const CX = 3660; // el consejo
const REBUSCA = { aL: -15, eL: 10, aR: 60, eR: 10 }; // rebusca dentro de la mochila (la R va hacia delante; la L, hacia atrás)
const REBUSCA2 = { aL: -25, eL: 10, aR: 48, eR: 14 };
const PRES2 = { aL: 100, eL: 25, aR: 100, eR: 25 }; // las chanclas, una en cada mano
const ALZA = { aL: 10, eL: 8, aR: 140, eR: 20 }; // el altavoz, en alto
const SARTEN = { aL: 10, eL: 8, aR: 95, eR: 35 }; // la sartén, por delante
const SARTEN2 = { aL: 10, eL: 8, aR: 30, eR: 60 }; // la sartén, a la altura de la cintura (mirando a Laura)
const ACASO = { aL: 140, eL: 15, aR: 140, eR: 15 }; // ¡por si acaso!: todo en alto, por encima de la cabeza
// las chanclas vuelan de las manos a lo alto de la mochila
const chancla = (x, dx, k) => ({
  tipo: "prop", que: "chancla", x, y: SUELO - 250, s: 1.0, t0: "altavoz", t1: 99,
  xk: [[["altavoz", 0], dx], [["altavoz", 0.35 + k * 0.06], 0, "o"]],
  yk: [[["altavoz", 0], -260], [["altavoz", 0.15 + k * 0.06], -360, "o"], [["altavoz", 0.35 + k * 0.06], 0, "i"]],
});

export default {
  numero: 161,
  sinMarcador: true,
  palabras: {
    treinta: ["treinta"], media: ["media"], casa: ["casa"], mochila1: ["mochila", 1], observen: ["Observen"], abre: ["Abre"],
    saca: ["saca"], toalla1: ["toalla", 1], unas: ["unas"], chanclas: ["chanclas"], altavoz: ["altavoz"], tortilla: ["tortilla"],
    con: ["con"], sarten: ["sartén"], todo: ["todo"], vienes: ["Vienes"], o: ["o"], mudas: ["mudas"], por: ["Por"], acaso: ["acaso"],
    consejo: ["Consejo"], lleva: ["lleva"], agua: ["agua"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"],
    fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "casa", "mochila", "ejemplar", "abre", "toalla", "chanclas", "altavoz", "tortilla", "sarten", "todo", "vienes",
    "entrenar", "mudas", "acaso", "consejo", "justo", "agua", "candado", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["vienes", -0.01], W),
    ...plano("vienes", ["consejo", -0.01], D),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["todo", 0.03, 2], ["por", 0.03, 2]],

  actores: {
    ruben: {
      x: [[0, EX]],
      face: [[0, -1], [["vienes", 0.25], 1]],
      // se agacha a rebuscar en la mochila (al abrirla y antes de las chanclas)
      lean: [[0, 0], [["abre", 0], 0], [["abre", 0.25], 40, "io"], [["toalla1", -0.2], 40], [["toalla1", 0.05], 0, "io"],
        [["unas", 0], 0], [["unas", 0.2], 30, "io"], [["chanclas", 0], 0, "io"]],
      habla: [[["por", -0.05], ["acaso", 0.6]]],
      pose: [[0, "reposo"], [["abre", 0], "reposo"], [["abre", 0.25], REBUSCA, "io"],
        ...[0.5, 0.75, 1.0, 1.25].map((d, k) => [["abre", d], k % 2 ? REBUSCA : REBUSCA2, "io"]),
        [["toalla1", -0.05], REBUSCA], [["toalla1", 0.2], "toalla", "io"],
        [["unas", 0], "toalla"], [["unas", 0.2], REBUSCA, "io"], [["chanclas", 0], REBUSCA], [["chanclas", 0.2], PRES2, "io"],
        [["altavoz", -0.02], PRES2], [["altavoz", 0.2], ALZA, "io"],
        [["tortilla", -0.02], ALZA], [["tortilla", 0.2], SARTEN, "io"],
        [["vienes", 0.1], SARTEN], [["vienes", 0.35], SARTEN2, "io"],
        [["por", 0], SARTEN2], [["por", 0.2], ACASO, "back"], [["consejo", 0], ACASO], [["consejo", 0.3], SARTEN2, "io"]],
      gesto: [[0, "orgullo"], ["observen", "neutro"], ["abre", "esfuerzo"], ["toalla1", "sonrisa"], ["chanclas", "orgullo"], ["altavoz", "sonrisa"],
        ["tortilla", "orgullo"], ["vienes", "neutro"], ["mudas", "ceja"], ["por", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["abre", 0.6, 0.5], ["toalla1", 0.6, 0], ["altavoz", 0.6, -0.3], ["tortilla", 0.6, 0], ["vienes", 0.6, 0.1]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4700], [["tortilla", 0], 4700], [["vienes", -0.15], LX, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["tortilla", 0]]],
      habla: [[["vienes", -0.05], ["mudas", 0.6]]],
      pose: [[0, "reposo"], [["vienes", -0.1], "reposo"], [["vienes", 0.15], "explica", "io"], [["o", 0], "explica"], [["o", 0.2], "cruzados", "io"],
        [["consejo", -0.01], "cruzados"], ["consejo", "reposo", "step"]],
      gesto: [[0, "neutro"], ["vienes", "ceja"], ["mudas", "wow"], ["por", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["vienes", 0.6, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "mochila", x: MX, y: SUELO, t0: -1 },
    // lo que sale de la mochila
    { tipo: "prop", que: "toalla", quien: "ruben", t0: "toalla1", t1: 99 },
    { tipo: "prop", que: "chancla", quien: "ruben", t0: "chanclas", t1: "altavoz" },
    { tipo: "prop", que: "chancla", quien: "ruben", mano: "L", t0: "chanclas", t1: "altavoz" },
    chancla(MX - 40, 300, 0),
    chancla(MX + 70, 230, 1),
    { tipo: "prop", que: "altavoz", quien: "ruben", t0: "altavoz", t1: "tortilla" },
    { tipo: "prop", que: "altavoz", quien: "ruben", mano: "L", t0: "tortilla", t1: 99 },
    { tipo: "prop", que: "sarten", quien: "ruben", s: 0.6, t0: "tortilla", t1: 99 },
    { tipo: "icono", x: MX, y: 1330, icono: "house-line", color: "#F97316", size: 110, deco: true, t0: "casa", t1: ["observen", -0.05] },
    { tipo: "brillos", quien: "ruben", t0: "por", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 50, w: 880 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 33", icono: "list-numbers", color: "#1D6BFF", t0: "treinta", t1: ["media", -0.05], size: 50, w: 340 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TRAE MEDIA CASA…", icono: "house-line", color: "#F97316", t0: "media", t1: ["mochila1", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…¡EN LA MOCHILA!", icono: "backpack", color: "#EF4444", t0: "mochila1", t1: ["observen", -0.25], size: 50, w: 680 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["abre", -0.05], size: 48, w: 820 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "ABRE LA MOCHILA…", icono: "backpack", color: "#6B7280", t0: "abre", t1: ["toalla1", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "UNA TOALLA…", icono: "shower", color: "#1D6BFF", t0: "toalla1", t1: ["chanclas", -0.05], size: 48, w: 520 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "UNAS CHANCLAS…", icono: "footprints", color: "#F59E0B", t0: "chanclas", t1: ["altavoz", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "UN ALTAVOZ…", icono: "speaker-high", color: "#7C3AED", t0: "altavoz", t1: ["tortilla", -0.05], size: 48, w: 520 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "¡UNA TORTILLA…", icono: "egg", color: "#F59E0B", t0: "tortilla", t1: ["con", -0.05], size: 48, w: 600 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…CON SARTÉN Y TODO!", icono: "cooking-pot", color: "#EF4444", t0: "con", t1: ["vienes", -0.25], size: 48, w: 780 },
    { tipo: "pildora", x: D[0], y: 1000, texto: "«¿VIENES A ENTRENAR…»", icono: "barbell", color: "#DB2777", t0: "vienes", t1: ["o", -0.05], size: 50, w: 820 },
    { tipo: "pildora", x: D[0], y: 1000, texto: "«…O TE MUDAS?»", icono: "truck", color: "#F97316", t0: "o", t1: ["por", -0.05], size: 50, w: 600 },
    { tipo: "pildora", x: D[0], y: 1000, texto: "«¡POR SI ACASO!»", icono: "package", color: "#16A34A", t0: "por", t1: ["consejo", 0.1], size: 50, w: 640 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "lleva", icono: "backpack", color: "#1D6BFF", texto: "LLEVA LO JUSTO", size: 54 },
      { t: "agua", icono: "lock", color: "#16A34A", texto: "AGUA · TOALLA · CANDADO", size: 50 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_tortilla" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 33"],
    ["mochila1", "campanilla", -17, "en la mochila"],
    ...["observen", "vienes"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["abre", "click-2", -13, "abre la mochila"],
    ["toalla1", "pop-1", -14, "la toalla"],
    ["chanclas", "pop-2", -14, "las chanclas"],
    [["altavoz", 0.35], "pop-3", -17, "caen las chanclas"],
    ["altavoz", "pop-2", -14, "el altavoz"],
    ["tortilla", "boing", -15, "¡una tortilla!"],
    ["sarten", "disco-metal", -18, "la sartén"],
    ["mudas", "pop-3", -16, "¿te mudas?"],
    ["por", "punch", -16, "¡por si acaso!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["lleva", "pop-2", -14, "fila"],
    ["agua", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
