// Vídeo viral 171: «Tipos de gente del gym · Nº 35: el que anda en la cinta agarrado a las barras». Narración de
// documental. El ejemplar (el flaco) sube la velocidad, se agarra fuerte a las barras de la cinta y se echa hacia
// atrás, como si hiciera esquí acuático (olas). Laura: «¿Por qué no te sueltas?». «¡Porque salgo volando!». Consejo:
// pon una velocidad cómoda y suelta las barras, que los brazos se muevan (y lo hace). Sin promesas de salud: el consejo
// es solo de técnica.
const CINTA = 3300, ENCIMA = 1734; // la cinta (la del 124 y el 143: la barra para las manos, de x + 60 a x + 280, en y 1400)
const SUELO = 1800;
const EX = CINTA - 40; // el ejemplar, en la cinta
const LX = CINTA + 620; // Laura, al lado de la cinta
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [CINTA + 150, 1420, 0.95]; // presentación
const W = [CINTA + 80, 1400, 1.05]; // el ejemplar
const D = [CINTA + 300, 1440, 1.0]; // la conversación
const CX = CINTA + 250; // el consejo
const AGARRA = { aL: -70, eL: -6, aR: 70, eR: 6 }; // los brazos estirados hacia la barra

export default {
  numero: 171,
  sinMarcador: true,
  palabras: {
    treinta: ["treinta"], anda: ["anda"], agarrado: ["agarrado"], observen: ["Observen"], sube: ["Sube"], agarra: ["agarra"], y2: ["y", 2],
    echa: ["echa"], como: ["como"], esqui: ["esquí"], por: ["Por"], porque: ["Porque"], volando: ["volando"], consejo: ["Consejo"], pon: ["pon"],
    suelta: ["suelta"], deja: ["deja"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "treinta", "cinco", "anda", "cinta", "agarrado", "barras", "ejemplar", "velocidad", "agarra", "fuerte", "atras", "esqui",
    "acuatico", "sueltas", "volando", "consejo", "comoda", "suelta", "brazos", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["por", -0.01], W),
    ...plano("por", ["consejo", -0.01], D),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["conoces", -0.05], CX, 1250, 0.96, "s"],
    [["conoces", 0.4], CX, 1090, 0.97, "io3"],
    [["fin", 0.5], CX, 1089, 0.99, "s"],
  ],
  sacudidas: [["porque", 0.03, 2]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, EX]],
      y: [[0, ENCIMA]],
      face: [[0, 1]],
      anda: [[0, ["sube", 0.2]], [["consejo", 0], ["fin", 1]]],
      trota: [[["sube", 0.2], ["consejo", 0]]],
      habla: [[["porque", -0.05], ["volando", 0.7]]],
      pose: [[0, "brazos"], [["agarra", -0.1], "brazos"], [["agarra", 0.15], AGARRA, "io"], [["suelta", 0], AGARRA], [["suelta", 0.3], "brazos", "io"]],
      lean: [[0, 0], [["echa", -0.1], 0], [["echa", 0.35], -26, "io"], [["suelta", 0], -26], [["suelta", 0.3], 0, "io"]],
      gesto: [[0, "neutro"], ["sube", "orgullo"], ["agarra", "esfuerzo"], ["echa", "miedo"], ["esqui", "esfuerzo"], ["porque", "miedo"],
        ["consejo", "neutro"], ["suelta", "sonrisa"]],
      mira: [[0, 0.9, 0], ["porque", 0.9, -0.2], ["consejo", 0.9, 0]],
      temblor: [[0, 0], [["agarra", 0.1], 0], [["agarra", 0.2], 0.5], [["suelta", 0], 0.5], [["suelta", 0.1], 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4800], [["esqui", 0], 4800], [["por", -0.1], LX, "lin"]],
      y: [[0, SUELO]],
      face: [[0, -1]],
      oculto: [[-1, ["esqui", 0]]],
      habla: [[["por", -0.05], ["porque", -0.2]]],
      pose: [[0, "reposo"], [["por", -0.1], "reposo"], [["por", 0.15], "explica", "io"], [["porque", 0], "explica"], [["porque", 0.3], "miedo", "io"],
        [["consejo", -0.01], "miedo"], ["consejo", "reposo", "step"]],
      gesto: [[0, "neutro"], ["por", "ceja"], ["porque", "wow"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["por", 0.6, -0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "cinta", x: CINTA, t0: -1 },
    { tipo: "gotas", quien: "flaco", t0: "agarra", t1: ["consejo", -0.05] },
    { tipo: "icono", x: CINTA + 300, y: 1210, icono: "speedometer", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: "sube", t1: ["agarra", -0.05] },
    { tipo: "icono", x: CINTA + 300, y: 1210, icono: "hand-grabbing", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "agarra", t1: ["y2", -0.05] },
    { tipo: "icono", x: CINTA - 330, y: 1560, icono: "waves", color: "#38BDF8", size: 100, tiembla: true, deco: true, t0: "esqui", t1: ["por", -0.05] },
    { tipo: "icono", x: CINTA - 330, y: 1400, icono: "waves", color: "#7DD3FC", size: 80, tiembla: true, deco: true, t0: ["esqui", 0.2], t1: ["por", -0.05] },
    { tipo: "icono", quien: "laura", dx: 170, dy: -40, icono: "question", color: "#F59E0B", size: 90, deco: true, t0: "por", t1: ["porque", -0.05] },
    { tipo: "icono", x: EX - 230, y: 1160, icono: "rocket-launch", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: "volando", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["treinta", -0.05], size: 50, w: 880 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 35", icono: "list-numbers", color: "#1D6BFF", t0: "treinta", t1: ["anda", -0.05], size: 50, w: 340 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "ANDA EN LA CINTA…", icono: "person-simple-walk", color: "#16A34A", t0: "anda", t1: ["agarrado", -0.05], size: 50, w: 720 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…AGARRADO A LAS BARRAS", icono: "hand-grabbing", color: "#F97316", t0: "agarrado", t1: ["observen", -0.25], size: 50, w: 860 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["sube", -0.05], size: 48, w: 820 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "SUBE LA VELOCIDAD…", icono: "speedometer", color: "#EF4444", t0: "sube", t1: ["agarra", -0.05], size: 48, w: 720 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…SE AGARRA FUERTE…", icono: "hand-grabbing", color: "#F97316", t0: "agarra", t1: ["y2", -0.05], size: 48, w: 720 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…Y SE ECHA HACIA ATRÁS…", icono: "arrow-fat-left", color: "#F97316", t0: "y2", t1: ["como", -0.05], size: 48, w: 840 },
    { tipo: "pildora", x: W[0], y: 1040, texto: "…¡COMO EN ESQUÍ ACUÁTICO!", icono: "waves", color: "#38BDF8", t0: "como", t1: ["por", -0.25], size: 46, w: 860 },
    { tipo: "pildora", x: D[0], y: 1000, texto: "«¿POR QUÉ NO TE SUELTAS?»", icono: "question", color: "#DB2777", t0: "por", t1: ["porque", -0.05], size: 50, w: 900 },
    { tipo: "pildora", x: D[0], y: 1000, texto: "«¡PORQUE SALGO VOLANDO!»", icono: "rocket-launch", color: "#EF4444", t0: "porque", t1: ["consejo", 0.1], size: 50, w: 900 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "pon", icono: "speedometer", color: "#16A34A", texto: "UNA VELOCIDAD CÓMODA", size: 52 },
      { t: "suelta", icono: "hand-palm", color: "#1D6BFF", texto: "SUELTA LAS BARRAS", size: 54 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 845, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_esquiador_de_cinta" },

  sfx: [
    ["treinta", "pop-1", -13, "Nº 35"],
    ...["observen", "por"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ...[0, 0.18, 0.36].map((d) => [["sube", d], "click-1", -16, "pip de la cinta"]),
    ["agarra", "pop-2", -15, "se agarra"],
    [["echa", 0.1], "whoosh-1", -18, "se echa hacia atrás"],
    ["esqui", "pop-3", -16, "olas"],
    ["porque", "boing", -17, "¡salgo volando!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["pon", "pop-2", -14, "fila"],
    ["suelta", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
