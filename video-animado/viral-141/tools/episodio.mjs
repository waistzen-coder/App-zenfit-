// Vídeo viral 141: «Tipos de gente del gym · Nº 29: el que hace curl con todo el cuerpo». Narración de documental.
// El ejemplar coge la mancuerna más pesada y, para subirla, se balancea entero: brazos, espalda, rodillas. Llega Laura:
// «¿Estás entrenando el bíceps o bailando?». «¡Es que pesa mucho!». Consejo: baja el peso y sube la mancuerna despacio,
// sin balanceo (y lo hace con una más ligera). Sin promesas de salud.
// Novedad del motor común: un objeto en la mano («prop» con quien) acepta s (escala): la mancuerna más pesada, más grande.
const BX = 3300; // el ejemplar
const LX = BX + 430; // donde se para Laura, de cara a la izquierda
const CX = BX + 170;
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const T = [BX + 40, 1420, 1.05]; // el ejemplar, presentado
const W = [BX + 60, 1400, 1.0]; // coge la mancuerna más pesada
const J = [BX + 20, 1420, 1.1]; // el balanceo
const D = [BX + 215, 1400, 1.0]; // llega Laura
const ABAJO_C = { aL: 8, eL: 6, aR: 12, eR: 10 };
const ARRIBA_C = { aL: 8, eL: 6, aR: 16, eR: 138 };
const ARRIBA_S = { aL: 22, eL: 12, aR: 42, eR: 134 }; // arriba, a tirones (el hombro también sube)
// el curl con todo el cuerpo: abajo, inclinado y con las rodillas dobladas; arriba, echado hacia atrás
const REPS = Array.from({ length: 6 }, (_, k) => ["y1", 0.1 + k * 0.72]);
const LENTAS = [0, 0.9, 1.8].map((d) => ["sube", d]);
const curlS = REPS.flatMap(([w, d]) => [[[w, d], ABAJO_C, "io"], [[w, d + 0.36], ARRIBA_S, "o"]]);
const leanS = REPS.flatMap(([w, d]) => [[[w, d], 16, "io"], [[w, d + 0.36], -22, "o"]]);
const agachaS = REPS.flatMap(([w, d]) => [[[w, d], 0.3, "io"], [[w, d + 0.36], 0, "o"]]);
const curlL = LENTAS.flatMap(([w, d]) => [[[w, d + 0.45], ARRIBA_C, "io"], [[w, d + 0.9], ABAJO_C, "io"]]);

export default {
  numero: 141,
  sinMarcador: true,
  ropa: { gym: { ropa: "#0EA5E9", cinta: "#F97316" } },
  palabras: {
    veintinueve: ["veintinueve"], todo: ["todo"], observen: ["Observen"], coge: ["Coge"], mas: ["más"], pesada: ["pesada"], y1: ["y", 1],
    balancea: ["balancea"], brazos: ["Brazos"], espalda: ["espalda"], rodillas: ["rodillas"], estas: ["Estás"], bailando: ["bailando"], es: ["Es"],
    mucho: ["mucho"], consejo: ["Consejo"], baja: ["baja"], sube: ["sube"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"],
    fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "veintinueve", "curl", "todo", "cuerpo", "ejemplar", "mancuerna", "pesada", "balancea", "entero", "brazos", "espalda", "rodillas",
    "biceps", "bailando", "pesa", "mucho", "consejo", "baja", "peso", "despacio", "balanceo", "etiquetalo"],

  cam: [
    ...plano(0, ["observen", -0.01], T, true),
    ...plano("observen", ["y1", -0.01], W),
    ...plano("y1", ["estas", -0.01], J),
    ...plano("estas", ["consejo", -0.25], D),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["conoces", 0.3], CX, 1250, 0.96, "s"],
    [["conoces", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["pesada", 0.05, 2], ["es", 0.03, 2]],

  actores: {
    gym: {
      x: [[0, BX]],
      face: [[0, 1]],
      habla: [[["es", -0.05], ["mucho", 0.6]]],
      agacha: [[0, 0], [["coge", 0], 0], [["coge", 0.35], 0.45, "io"], [["mas", 0.2], 0.2, "io"], [["y1", 0], 0.2], ...agachaS,
        [["es", -0.1], 0.3], [["es", 0.2], 0, "io"]],
      lean: [[0, 0], [["y1", 0], 0], ...leanS, [["es", -0.1], 16], [["es", 0.2], 0, "io"]],
      temblor: [[0, 0], [["pesada", 0], 0], [["pesada", 0.1], 0.6], [["y1", 0], 0], [["es", 0], 0], [["es", 0.1], 0.4], [["consejo", -0.01], 0.4], ["consejo", 0]],
      pose: [[0, "flex"], [["observen", 0], "flex"], [["observen", 0.3], "reposo", "io"], [["coge", 0], "reposo"], [["coge", 0.3], ABAJO_C, "io"],
        [["y1", 0], ABAJO_C], ...curlS, [["es", -0.1], ABAJO_C, "io"], [["sube", 0], ABAJO_C], ...curlL],
      gesto: [[0, "orgullo"], ["observen", "sonrisa"], ["coge", "esfuerzo"], ["y1", "esfuerzo"], ["es", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["coge", 0.6, 0.7], ["y1", 0.6, -0.2], ["es", 0.9, 0.1], ["consejo", 0.6, 0], ["sube", 0.6, 0.3]],
    },
    laura: {
      m: 0.1,
      x: [[0, 4300], [["rodillas", 0], 4300], [["estas", -0.1], LX, "lin"]],
      face: [[0, -1]],
      oculto: [[-1, ["rodillas", 0]]],
      habla: [[["estas", -0.05], ["bailando", 0.6]]],
      pose: [[0, "reposo"], [["estas", 0], "reposo"], [["estas", 0.2], "explica", "io"], [["es", 0], "explica"], [["es", 0.3], "cruzados", "io"]],
      gesto: [[0, "neutro"], ["estas", "ceja"], ["es", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["estas", 0.6, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    // la mancuerna más pesada (más grande); al consejo, una más ligera
    { tipo: "prop", que: "mancuerna", quien: "gym", s: 1.5, t0: "coge", t1: ["baja", 0] },
    { tipo: "prop", que: "mancuerna", quien: "gym", t0: "baja", t1: 99 },
    { tipo: "icono", x: BX + 330, y: 1440, icono: "warning", color: "#F59E0B", size: 80, deco: true, t0: "brazos", t1: ["estas", -0.05] },
    { tipo: "icono", x: BX - 210, y: 1350, icono: "warning", color: "#F59E0B", size: 80, deco: true, t0: "espalda", t1: ["estas", -0.05] },
    { tipo: "icono", x: BX + 210, y: 1640, icono: "warning", color: "#F59E0B", size: 80, deco: true, t0: "rodillas", t1: ["estas", -0.05] },
    { tipo: "icono", x: BX - 200, y: 1250, icono: "music-notes", color: "#DB2777", size: 96, tiembla: true, deco: true, t0: "bailando", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1050, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["veintinueve", -0.05], size: 48, w: 860 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "Nº 29: EL QUE HACE CURL…", icono: "barbell", color: "#0EA5E9", t0: "veintinueve", t1: ["todo", -0.05], size: 46, w: 860 },
    { tipo: "pildora", x: T[0], y: 1050, texto: "…¡CON TODO EL CUERPO!", icono: "person-simple-tai-chi", color: "#0EA5E9", t0: "todo", t1: ["observen", -0.25], size: 48, w: 820 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "OBSERVEN AL EJEMPLAR", icono: "binoculars", color: "#1D6BFF", t0: "observen", t1: ["coge", -0.05], size: 48, w: 800 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "LA MANCUERNA MÁS PESADA…", icono: "barbell", color: "#6B7280", t0: "coge", t1: ["y1", -0.25], size: 46, w: 920 },
    { tipo: "pildora", x: J[0], y: 1080, texto: "PARA SUBIRLA…", icono: "arrow-fat-up", color: "#1D6BFF", t0: "y1", t1: ["balancea", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: J[0], y: 1080, texto: "¡SE BALANCEA ENTERO!", icono: "arrows-left-right", color: "#EF4444", t0: "balancea", t1: ["brazos", -0.05], size: 46, w: 760 },
    { tipo: "pildora", x: J[0], y: 1080, texto: "BRAZOS, ESPALDA, RODILLAS", icono: "warning", color: "#F59E0B", t0: "brazos", t1: ["estas", -0.25], size: 42, w: 836 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "¿BÍCEPS… O BAILANDO?", icono: "music-notes", color: "#DB2777", t0: "estas", t1: ["es", -0.05], size: 48, w: 760 },
    { tipo: "pildora", x: D[0], y: 1010, texto: "¡ES QUE PESA MUCHO!", icono: "smiley-nervous", color: "#EF4444", t0: "es", t1: ["consejo", 0.1], size: 50, w: 720 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["conoces", 0.5], cierra: ["conoces", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "baja", icono: "arrow-fat-down", color: "#1D6BFF", texto: "BAJA EL PESO", size: 54 },
      { t: "sube", icono: "hourglass-medium", color: "#16A34A", texto: "DESPACIO, SIN BALANCEO", size: 52 },
    ],
  },
  cta: { t: ["conoces", 0.1], siguenos: "etiquetalo", x: CX, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_balanceo" },

  sfx: [
    ["veintinueve", "pop-1", -13, "Nº 29"],
    ...["observen", "y1", "estas"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["coge", 0.3], "disco-metal", -16, "coge la mancuerna"],
    ["pesada", "pop-3", -15, "la más pesada"],
    ...REPS.map(([w, d]) => [[w, d + 0.1], "whoosh-1", -20, "balanceo"]),
    ["brazos", "pop-2", -16, "brazos"],
    ["espalda", "pop-2", -16, "espalda"],
    ["rodillas", "pop-2", -16, "rodillas"],
    ["bailando", "boing", -16, "¿bailando?"],
    ["es", "pop-3", -15, "¡es que pesa!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["baja", "pop-2", -14, "fila"],
    ["sube", "pop-2", -14, "fila"],
    [["conoces", 0.1], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
