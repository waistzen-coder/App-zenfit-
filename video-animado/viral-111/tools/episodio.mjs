// Vídeo viral 111: «Tipos de gente del gym · Nº 23: el que entrena con gafas de sol». Narración de documental.
// El ejemplar entrena dentro del gimnasio con gafas de sol: «¿Qué pasa? Es que aquí hay mucha luz». Va a por la barra
// y se choca con el soporte. Y al salir a la calle, de noche… ¡se las quita! Consejo: en el gym, gafas fuera, y así ves
// por dónde vas. Sin promesas de salud. Las gafas de sol son la opción «gafasSol» del motor común (EP.ropa) y el
// ejemplar se las quita con «sinGafas».
const X = 4000; // el ejemplar
const POSTE = 3740; // el soporte de la barra (derecho)
const CALLE = 4700; // sale del gimnasio por la derecha
const CX = 3650;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W0 = [CX, 1390, 0.9];
const E = [X, 1330, 1.05];
const S = [X + 10, 1330, 1.35]; // «hay mucha luz», de cerca
const CC = [3640, 1400, 0.95]; // la barra y el soporte
const N = [5020, 1400, 1.0]; // la calle, de noche

export default {
  numero: 111,
  sinMarcador: true,
  ropa: { gym: { gafasSol: true } },
  palabras: {
    veintitres: ["veintitrés"], observen: ["Observen"], dentro: ["Dentro"], con2: ["con", 2], que: ["Qué", 2], aqui: ["aquí"], luz: ["luz"], va: ["Va"],
    y2: ["y", 2], choca: ["choca"], y3: ["Y", 3], salir: ["salir"], se2: ["se", 2], quita: ["quita"], consejo: ["Consejo"], en: ["en"],
    asi: ["así"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veintitres", "gafas", "sol", "ejemplar", "gimnasio", "luz", "barra", "choca", "soporte", "calle", "noche", "quita",
    "consejo", "fuera", "ves", "vas", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], W0, true),
    ...plano("observen", ["que", -0.01], E),
    ...plano("que", ["va", -0.01], S),
    ...plano("va", ["y3", -0.01], CC),
    ...plano("y3", ["consejo", -0.25], N),
    [["consejo", 0], CX, 1250, 0.95, "step"],
    [["conoces", 0], CX, 1250, 0.96, "s"],
    [["conoces", 0.4], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["choca", 0.02, 4]],

  actores: {
    gym: {
      x: [[0, X], [["va", 0.1], X], [["choca", 0], POSTE + 65, "io"], [["choca", 0.25], POSTE + 130, "o"], [["y3", -0.01], POSTE + 130], ["y3", CALLE, "step"],
        [["se2", 0], CALLE + 300, "io"], [["consejo", -0.01], CALLE + 300], ["consejo", 3950, "step"]],
      sinPasos: [[["choca", 0], ["choca", 0.3]], [["y3", -0.02], ["y3", 0.02]], [["consejo", -0.02], ["consejo", 0.02]]],
      face: [[0, -1], ["y3", 1], ["consejo", -1]],
      sinGafas: [[["quita", 0], null]],
      habla: [[["que", -0.05], ["luz", 0.4]]],
      temblor: [[0, 0], [["choca", 0], 0], [["choca", 0.05], 0.8], [["choca", 0.7], 0]],
      pose: [[0, "cruzados"], [["observen", 0], "cruzados"], [["observen", 0.3], "reposo", "io"], [["que", 0], "reposo"], [["que", 0.2], "explica", "back"],
        [["va", -0.02], "explica"], [["va", 0.2], "reposo", "io"], [["choca", 0], "reposo"], [["choca", 0.1], "miedo", "back"], [["choca", 0.7], "miedo"],
        [["choca", 1.0], "reposo", "io"], [["quita", -0.1], "reposo"], [["quita", 0.1], "telefono", "io"], [["quita", 0.4], "telefono"],
        [["quita", 0.65], "reposo", "io"]],
      gesto: [[0, "orgullo"], ["que", "sonrisa"], ["choca", "wow"], [["choca", 0.5], "cansado"], ["y3", "orgullo"], ["quita", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["que", 0.6, 0], ["choca", 0.9, -0.3], ["y3", 0.6, 0], ["consejo", 0.4, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2620, t0: -1 },
    { tipo: "barraRack", x: 3440, y: 1262, t0: -1 },
    { tipo: "rayos", quien: "gym", t0: "choca", t1: ["choca", 0.9] },
    { tipo: "icono", quien: "gym", mano: "R", icono: "sunglasses", color: "#111317", size: 70, deco: true, t0: "quita", t1: ["consejo", -0.02] },
    { tipo: "pildora", x: W0[0], y: 950, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veintitres", -0.05], size: 52, w: 930 },
    { tipo: "pildora", x: W0[0], y: 950, texto: "Nº 23: GAFAS DE SOL", icono: "sunglasses", color: "#111317", t0: "veintitres", t1: ["observen", -0.2], size: 52, w: 820 },
    { tipo: "pildora", x: E[0], y: 950, texto: "DENTRO DEL GYM…", icono: "barbell", color: "#6B7280", t0: "dentro", t1: ["que", -0.05], size: 46, w: 640 },
    { tipo: "pildora", x: E[0], y: 1075, texto: "…Y CON GAFAS DE SOL", icono: "sunglasses", color: "#111317", t0: ["con2", -0.1], t1: ["que", -0.05], size: 46, w: 790 },
    { tipo: "pildora", x: S[0], y: 1040, texto: "«HAY MUCHA LUZ»", icono: "sun", color: "#F59E0B", t0: "aqui", t1: ["va", -0.05], size: 36, w: 540 },
    { tipo: "pildora", x: CC[0], y: 970, texto: "VA A POR LA BARRA…", icono: "barbell", color: "#6B7280", t0: "va", t1: ["y3", -0.05], size: 52, w: 760 },
    { tipo: "pildora", x: CC[0], y: 1110, texto: "…¡Y SE CHOCA!", icono: "warning", color: "#EF4444", t0: "y2", t1: ["y3", -0.05], size: 52, w: 600 },
    { tipo: "pildora", x: N[0], y: 990, texto: "AL SALIR, DE NOCHE…", icono: "moon-stars", color: "#6366F1", t0: "salir", t1: ["consejo", 0.1], size: 48, w: 760 },
    { tipo: "pildora", x: N[0], y: 1125, texto: "…¡SE LAS QUITA!", icono: "sunglasses", color: "#EF4444", t0: "se2", t1: ["consejo", 0.1], size: 48, w: 640 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "en", icono: "sunglasses", color: "#EF4444", texto: "EN EL GYM, GAFAS FUERA", size: 50 },
      { t: "asi", icono: "eye", color: "#22C55E", texto: "Y VES POR DÓNDE VAS", size: 52 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_las_gafas" },

  sfx: [
    ["veintitres", "pop-1", -13, "Nº 23"],
    ...["observen", "que", "va", "y3"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["dentro", "pop-2", -15, "dentro del gym"],
    [["con2", -0.1], "pop-3", -15, "con gafas de sol"],
    ["aqui", "pop-1", -15, "mucha luz"],
    [["choca", 0.02], "golpe-madera", -11, "se choca"],
    [["choca", 0.1], "boing", -16, "rebote"],
    ["salir", "pop-2", -15, "al salir"],
    ["quita", "campanilla", -15, "se las quita"],
    ["consejo", "pop-1", -11, "consejo"],
    ["en", "pop-2", -14, "fila"],
    ["asi", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
