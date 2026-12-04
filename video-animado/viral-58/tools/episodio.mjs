// Vídeo viral 58: «Tipos de gente del gym · Nº 12: el que viene a charlar». Narración de documental. Lleva cuarenta
// minutos en el gimnasio y cero series: saluda a todos, cuenta su fin de semana y se apoya en tu máquina; cuando por
// fin coge una mancuerna, se acuerda de otra historia. Consejo: charla entre series, no en lugar de las series.
// Sin declaraciones de salud.
const at = (c, d) => (typeof c === "number" ? c + d : [c, d]);
const reps = (clave, desde, n, cada = 0.45) => Array.from({ length: n * 2 }, (_, k) => [at(clave, desde + k * cada), k % 2 ? "brazos" : "pecho", "io"]);

export default {
  numero: 58,
  sinMarcador: true,
  palabras: {
    gym1: ["gym"], doce: ["doce"], charlar: ["charlar"], aqui: ["Aquí"], cuarenta: ["cuarenta"], cero: ["cero"], saluda: ["Saluda"],
    cuenta: ["cuenta"], y2: ["Y", 2], apoya: ["apoya"], cuando: ["Cuando"], coge: ["coge"], mancuerna: ["mancuerna"], acuerda: ["acuerda"],
    otra: ["otra"], consejo: ["Consejo"], charla: ["charla"], lugar: ["lugar"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"],
    fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "doce", "charlar", "cuarenta", "minutos", "cero", "series", "saluda", "semana", "apoya", "maquina", "mancuerna", "historia", "consejo", "charla", "lugar", "etiquetalo"],

  cam: [
    [0, 3720, 1470, 1.1],
    [["aqui", -0.02], 3720, 1468, 1.13, "s"],
    [["aqui", 0], 3560, 1420, 1.4, "step"],
    [["saluda", -0.02], 3560, 1416, 1.45, "s"],
    [["saluda", 0], 3720, 1470, 1.1, "step"],
    [["y2", -0.02], 3720, 1468, 1.12, "s"],
    [["y2", 0], 4060, 1450, 1.2, "step"],
    [["cuando", -0.02], 4060, 1448, 1.24, "s"],
    [["cuando", 0], 4150, 1360, 1.3, "step"],
    [["consejo", -0.25], 4150, 1356, 1.34, "s"],
    [["consejo", 0.2], 3770, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3770, 1390, 0.96, "s"],
    [["conoces", 0.15], 3770, 1150, 0.97, "io3"],
    [["fin", 0.5], 3770, 1149, 0.99, "s"],
  ],
  sacudidas: [["otra", 0.05, 5]],

  actores: {
    gym: {
      m: 0.5,
      x: [[0, 3590], [["y2", 0], 3590], [["apoya", 0.3], 4260, "io"], [["consejo", 0], 4260], [["consejo", 0.5], 4100, "io"]],
      face: [[0, -1], ["saluda", 1], ["cuenta", -1], ["y2", 1], [["apoya", 0.3], -1], ["coge", 1], ["acuerda", -1]],
      trota: [[["y2", 0], ["apoya", 0.3]], [["consejo", 0], ["consejo", 0.5]]],
      lean: [[0, 0], [["apoya", 0.3], 0], [["apoya", 0.55], 14, "io"], [["cuando", -0.02], 14], ["cuando", 0]],
      pose: [[0, "explica"], [["saluda", 0], "explica"], [["saluda", 0.15], "alto", "back"], [["cuenta", 0], "alto"], [["cuenta", 0.2], "explica", "io"],
        [["y2", 0], "explica"], [["y2", 0.2], "reposo", "io"], [["coge", -0.05], "reposo"], [["coge", 0.15], "flexR", "back"], [["acuerda", 0], "flexR"],
        [["acuerda", 0.2], "dedo", "back"], [["consejo", 0], "dedo"], [["consejo", 0.25], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["aqui", "orgullo"], ["saluda", "sonrisa"], ["coge", "esfuerzo"], ["acuerda", "wow"], ["consejo", "pena"], ["conoces", "sonrisa"]],
      mira: [[0, -0.6, 0.1], ["aqui", -0.3, 0.1], ["y2", 0.6, 0.1], ["consejo", -0.3, 0.1]],
      habla: [[0, ["aqui", -0.1]], ["saluda", ["coge", -0.1]], ["acuerda", ["consejo", -0.2]]],
    },
    laura: {
      m: 0.1,
      x: [[0, 3360]],
      face: [[0, 1]],
      pose: [[0, "reposo"]],
      gesto: [[0, "neutro"], ["saluda", "sonrisa"], ["cuenta", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["consejo", 0.6, 0.1]],
    },
    flaco: {
      m: 0,
      x: [[0, 3860]],
      face: [[0, 1]],
      pose: [[0, "pecho"], ...reps(0, 0.3, 11), [["apoya", 0], "brazos"], [["apoya", 0.25], "cruzados", "io"], [["consejo", 0], "cruzados"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "esfuerzo"], ["apoya", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0.2], ["apoya", 0.6, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 2000, t0: -1 },
    { tipo: "polea", x: 4000, t0: -1 },
    { tipo: "corazones", quien: "gym", icono: "chat-teardrop-dots", color: "#8FD3FF", t0: "cuenta", t1: ["y2", -0.02] },
    { tipo: "prop", que: "mancuerna", quien: "gym", t0: "mancuerna", t1: "consejo" },
    { tipo: "bocadillo", quien: "gym", cola: "der", dx: -60, dy: 50, t0: "otra", t1: ["consejo", -0.05], lineas: ["¿TE HE CONTADO", "LO DEL SÁBADO?"], size: 36 },
    { tipo: "pildora", x: 3740, y: 1100, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["doce", -0.05], size: 38 },
    { tipo: "pildora", x: 3740, y: 1100, texto: "Nº 12: EL QUE VIENE A CHARLAR", icono: "chat-circle-dots", color: "#D946EF", t0: "doce", t1: ["aqui", -0.05], size: 34 },
    { tipo: "pildora", x: 3560, y: 1110, texto: "EN EL GYM: 40 MIN", icono: "timer", color: "#F59E0B", t0: "cuarenta", t1: ["cero", -0.05], size: 40 },
    { tipo: "pildora", x: 3560, y: 1110, texto: "SERIES: 0", icono: "barbell", color: "#EF4444", t0: "cero", t1: ["saluda", -0.05], size: 44 },
  ],
  tarjeta: {
    x: 3270, y: 850, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "charla", icono: "chat-circle-dots", color: "#1D6BFF", texto: "CHARLA ENTRE SERIES", size: 50 },
      { t: "lugar", icono: "barbell", color: "#EF4444", texto: "NO EN LUGAR DE LAS SERIES", size: 44 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3770, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_finde" },

  sfx: [
    ["doce", "pop-1", -13, "Nº 12"],
    ["aqui", "whoosh-3", -18, "corte"],
    ["cuarenta", "click-2", -12, "40 min"],
    ["cero", "pop-2", -14, "cero series"],
    ["saluda", "whoosh-3", -18, "corte"],
    ["cuenta", "pop-3", -15, "bla bla"],
    ["apoya", "whoosh-1", -17, "se apoya"],
    ["cuando", "whoosh-3", -18, "corte"],
    ["mancuerna", "pop-2", -14, "mancuerna"],
    ["otra", "boing", -14, "otra historia"],
    ["consejo", "pop-1", -11, "consejo"],
    ["lugar", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
