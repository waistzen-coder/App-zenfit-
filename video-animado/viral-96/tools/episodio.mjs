// Vídeo viral 96: «Tipos de gente del gym · Nº 20: el que pone su música sin cascos». Narración de documental.
// El ejemplar (Rubén) saca el móvil y le da al play: todo el gimnasio escucha su lista. Cuando él hace pierna, todos
// hacen sentadillas al ritmo (Marta deja el curl, Laura deja de estirar). Él: «¡Esta canción es un temazo!». Ellas, de
// brazos cruzados. Consejo: trae tus cascos y deja que cada uno elija su música. Sin promesas de salud.
const X = 3700; // el ejemplar
const MX = 3250; // Marta, haciendo curl
const LX = 4150; // Laura, estirando
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const SENTADILLA = { aL: 40, eL: -120, aR: 40, eR: -120 }; // brazos recogidos delante del pecho
const curl = (base, desde, n, cada = 0.36) => Array.from({ length: n }, (_, k) => [[base, desde + k * cada], k % 2 ? ABAJO_C : ARRIBA_C, "io"]);
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
// sentadillas al ritmo: una bajada cada 0,465 s desde «entrena»; el resto se une en «todos» (k = 2)
const PER = 0.465;
const ritmo = (desde) => [...Array.from({ length: 6 - desde }, (_, j) => { const k = desde + j; return [["entrena", k * PER], k % 2 ? 1 : 0, "io"]; }), [["esta", 0.1], 0, "io"]];
const BAILE = (n) => Array.from({ length: n }, (_, k) => [["esta", 0.1 + k * 0.3], k % 2 ? "brazos" : "arriba", "io"]);
const W = [X, 1390, 0.9];
const E = [X, 1400, 1.15];
const W2 = [X, 1400, 0.92];
const D = [X, 1400, 0.95];

export default {
  numero: 96,
  sinMarcador: true,
  palabras: {
    veinte: ["veinte"], observen: ["Observen"], saca: ["Saca"], play: ["play"], todo: ["Todo"], gimnasio: ["gimnasio"], escucha: ["escucha"],
    si: ["Si"], entrena: ["entrena"], todos: ["todos"], esta: ["Esta"], temazo: ["temazo"], consejo: ["Consejo"], trae: ["trae"], cada: ["cada"],
    conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veinte", "musica", "cascos", "ejemplar", "movil", "play", "gimnasio", "escucha", "lista", "pierna", "todos", "temazo", "consejo",
    "trae", "cada", "elija", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W, true),
    ...plano("observen", ["todo", -0.01], E),
    ...plano("todo", ["si", -0.01], W),
    ...plano("si", ["esta", -0.01], W2),
    ...plano("esta", ["consejo", -0.25], D),
    [["consejo", 0.2], X, 1250, 0.95, "io3"],
    [["conoces", -0.45], X, 1250, 0.95, "s"],
    [["conoces", -0.05], X, 1150, 0.97, "io3"],
    [["fin", 0.5], X, 1149, 0.99, "s"],
  ],

  actores: {
    ruben: {
      x: [[0, X]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["saca", 0], "reposo"], [["saca", 0.25], "telefono", "back"], [["play", 0.25], "telefono"], [["play", 0.45], "alto", "back"],
        [["todo", 0], "alto"], [["entrena", -0.2], SENTADILLA, "io"], [["esta", 0], SENTADILLA], ...BAILE(7), [["consejo", 0.2], "reposo", "io"]],
      agacha: [[0, 0], ...ritmo(0)],
      gesto: [[0, "serio"], ["observen", "orgullo"], ["play", "sonrisa"], ["entrena", "esfuerzo"], ["esta", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["saca", 0.4, 0.6], ["play", 0.6, 0], ["esta", 0.4, -0.1], ["consejo", 0.4, 0.1]],
      habla: [[["esta", 0], ["temazo", 0.5]]],
    },
    marta: {
      x: [[0, MX]],
      face: [[0, 1]],
      pose: [[0, ABAJO_C], ...curl(0.3, 0, 22), [["todo", 0.1], ABAJO_C, "io"], [["todos", 0], ABAJO_C], [["todos", 0.15], SENTADILLA, "io"],
        [["esta", 0.05], SENTADILLA], [["esta", 0.3], "cruzados", "io"], [["consejo", 0.2], "reposo", "io"]],
      agacha: [[0, 0], [["todos", 0], 0], ...ritmo(2)],
      gesto: [[0, "esfuerzo"], ["todo", "ceja"], ["todos", "pena"], ["esta", "ceja"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0.1], ["todo", 0.9, 0], ["consejo", 0.4, 0.1]],
    },
    laura: {
      x: [[0, LX]],
      face: [[0, -1]],
      pose: [[0, "arriba"], [["todo", 0.1], "arriba"], [["todo", 0.35], "reposo", "io"], [["todos", 0], "reposo"], [["todos", 0.15], SENTADILLA, "io"],
        [["esta", 0.05], SENTADILLA], [["esta", 0.3], "cruzados", "io"], [["consejo", 0.2], "reposo", "io"]],
      lean: [[0, 0], ...Array.from({ length: 6 }, (_, k) => [[0.6 + k * 1.3, 0], k % 2 ? -12 : 12, "io"]), [["todo", 0.35], 0, "io"]],
      agacha: [[0, 0], [["todos", 0], 0], ...ritmo(2)],
      gesto: [[0, "sonrisa"], ["todo", "ceja"], ["todos", "pena"], ["esta", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["todo", 0.9, 0], ["consejo", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "marta", t0: -1, t1: ["todos", 0.1] },
    { tipo: "prop", que: "movil", quien: "ruben", t0: "saca", t1: ["consejo", 0.15] },
    ...[["play", 3560, 1150, "#8B5CF6"], ["play", 3850, 1110, "#1D6BFF"], ["gimnasio", 3330, 1150, "#D946EF"], ["escucha", 4080, 1130, "#22C55E"]].map(([t0, x, y, color]) => ({
      tipo: "icono", x, y, icono: "music-notes", color, size: 84, deco: true, t0, t1: ["consejo", -0.1],
    })),
    { tipo: "pildora", x: X, y: 950, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veinte", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: X, y: 950, texto: "Nº 20: SIN CASCOS", icono: "speaker-high", color: "#EF4444", t0: "veinte", t1: ["observen", -0.2], size: 52, w: 760 },
    { tipo: "pildora", x: X, y: 1050, texto: "SACA EL MÓVIL", icono: "device-mobile", color: "#6B7280", t0: "saca", t1: ["todo", -0.05], size: 46, w: 560 },
    { tipo: "pildora", x: X, y: 950, texto: "TODO EL GYM LO ESCUCHA", icono: "ear", color: "#8B5CF6", t0: "todo", t1: ["si", -0.05], size: 52, w: 940 },
    { tipo: "pildora", x: X, y: 960, texto: "SI ÉL HACE PIERNA…", icono: "barbell", color: "#1D6BFF", t0: "si", t1: ["todos", -0.05], size: 50, w: 720 },
    { tipo: "pildora", x: X, y: 960, texto: "TODOS HACEN PIERNA", icono: "users-three", color: "#EF4444", t0: "todos", t1: ["esta", -0.05], size: 50, w: 780 },
    { tipo: "pildora", x: X, y: 960, texto: "SU CANCIÓN FAVORITA", icono: "music-notes", color: "#D946EF", t0: "esta", t1: ["consejo", -0.25], size: 50, w: 800 },
  ],
  tarjeta: {
    x: X - 500, y: 710, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "trae", icono: "headphones", color: "#1D6BFF", texto: "TRAE TUS CASCOS", size: 52 },
      { t: "cada", icono: "music-notes", color: "#D946EF", texto: "CADA UNO SU MÚSICA", size: 50 },
    ],
  },
  cta: { t: ["conoces", -0.25], siguenos: "etiquetalo", x: X, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_altavoz" },

  sfx: [
    ["veinte", "pop-1", -13, "Nº 20"],
    ...["observen", "todo", "si", "esta"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["saca", "pop-2", -15, "el móvil"],
    [["play", 0.05], "click-1", -10, "play"],
    [["play", 0.1], "pop-3", -15, "notas"],
    ["gimnasio", "pop-2", -16, "notas"],
    ["escucha", "pop-2", -16, "notas"],
    ["si", "pop-3", -15, "si él hace pierna"],
    ["todos", "boing", -15, "todos a pierna"],
    [["esta", 0.05], "pop-1", -14, "su canción favorita"],
    ["consejo", "pop-1", -11, "consejo"],
    ["trae", "pop-2", -14, "fila"],
    ["cada", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
