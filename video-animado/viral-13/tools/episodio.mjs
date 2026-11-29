// Vídeo viral 13: «Tipos de gente del gym · Nº 2: el que no recoge los discos». Narración de documental
// (em_alex pausado). Rubén termina su serie, deja la barra cargada y los discos por el suelo; Marta tiene que
// quitar cien kilos antes de empezar. Consejo: lo que cargas, lo descargas.
const reps = (desde, n, cada = 0.55) => Array.from({ length: n * 2 }, (_, k) => [desde + k * cada, k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);

export default {
  numero: 13,
  palabras: {
    gym1: ["gym"], dos: ["dos"], recoge: ["recoge"], aqui: ["Aquí"], terminar: ["terminar"], con: ["con"], orgullo: ["orgullo"],
    y: ["Y"], marcharse: ["marcharse"], barra: ["barra"], cargada: ["cargada"], los2: ["Los", 2], discos2: ["discos", 2],
    suelo: ["suelo"], siguiente: ["siguiente"], quitar: ["quitar"], cien: ["cien"], consejo: ["Consejo"], cargas: ["cargas"],
    descargas: ["descargas"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "discos", "orgullo", "cargada", "suelo", "cien", "consejo", "descargas", "etiquetalo"],

  cam: [
    [0, 3440, 1390, 1.15],
    [["los2", -0.15], 3440, 1388, 1.18, "s"],
    [["los2", 0.3], 3440, 1500, 1.15, "io3"],
    [["siguiente", -0.2], 3440, 1498, 1.17, "s"],
    [["siguiente", 0.3], 3250, 1400, 1.15, "io3"],
    [["consejo", -0.25], 3250, 1398, 1.18, "s"],
    [["consejo", 0.2], 3400, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3400, 1390, 0.96, "s"],
    [["conoces", 0.15], 3400, 1150, 0.97, "io3"],
    [["fin", 0.5], 3400, 1149, 0.99, "s"],
  ],
  sacudidas: [["cien", 0.1, 6]],

  actores: {
    ruben: {
      m: 0.45,
      x: [[0, 3440], [["marcharse", 0], 3440], [["marcharse", 1.2], 4750, "io"]],
      face: [[0, -1], [["marcharse", 0], 1]],
      pose: [...reps(0, 5), [["con", -0.1], "arriba"], [["con", 0.15], "flex", "back"], [["marcharse", 0], "flex"], [["marcharse", 0.2], "reposo", "io"]],
      gesto: [[0, "esfuerzo"], ["con", "orgullo"], ["marcharse", "sonrisa"]],
      mira: [[0, 0.4, -0.8], ["con", 0.3, 0], ["marcharse", 0.9, 0]],
    },
    marta: {
      m: 0.1,
      x: [[0, 2600], [["siguiente", -0.3], 2600], [["siguiente", 0.6], 2980, "io"]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["quitar", -0.15], "reposo"], [["quitar", 0.1], "cargar", "io"], [["consejo", 0], "cargar"], [["consejo", 0.3], "cruzados", "io"]],
      gesto: [[0, "serio"], ["siguiente", "pena"], ["quitar", "esfuerzo"], ["consejo", "serio"], ["conoces", "sonrisa"]],
      mira: [[0, 0.9, 0], ["quitar", 0.9, -0.3], ["conoces", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "barra", quien: "ruben", t0: -1, t1: ["con", 0], discos: 6 },
    { tipo: "barraRack", x: 3440, y: 1262, t0: ["con", 0], quita: [["quitar", 0], ["quitar", 0.22], ["quitar", 0.44], ["quitar", 0.66], ["quitar", 0.88], ["quitar", 1.1]] },
    { tipo: "discosSuelo", t0: "discos2" },
    { tipo: "pildora", x: 3440, y: 1000, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["dos", -0.05], size: 44 },
    { tipo: "pildora", x: 3440, y: 1000, texto: "EL QUE NO RECOGE", icono: "x-circle", color: "#EF4444", t0: "dos", t1: ["aqui", -0.05], size: 48 },
    { tipo: "pildora", x: 3440, y: 1110, texto: "CARGADA", icono: "barbell", color: "#F59E0B", t0: "cargada", t1: ["los2", -0.05], size: 50 },
    { tipo: "pildora", x: 3440, y: 1110, texto: "100 KG", icono: "barbell", color: "#EF4444", t0: "cien", t1: ["consejo", -0.05], size: 56 },
    { tipo: "gotas", quien: "marta", t0: "quitar", t1: ["consejo", 0.3] },
  ],
  tarjeta: {
    x: 2900, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "cargas", icono: "barbell", color: "#1D6BFF", texto: "LO QUE CARGAS…", size: 58 },
      { t: "descargas", icono: "check-circle", color: "#22C55E", texto: "…LO DESCARGAS", size: 58 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3400, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_los_discos" },

  sfx: [
    [0.3, "disco-metal", -16, "rep"],
    [1.4, "disco-metal", -16, "rep"],
    [2.5, "disco-metal", -16, "rep"],
    ["dos", "pop-1", -13, "el que no recoge"],
    [["con", 0], "golpe-madera", -11, "deja la barra"],
    ["orgullo", "punch", -15, "orgullo"],
    ["marcharse", "whoosh-2", -14, "se va"],
    ["cargada", "pop-2", -13, "cargada"],
    ["discos2", "golpe-madera", -13, "discos en el suelo"],
    ...[0, 0.22, 0.44, 0.66, 0.88, 1.1].map((d) => [["quitar", d + 0.3], "disco-metal", -14, "disco al suelo"]),
    ["cien", "pop-1", -12, "100 kg"],
    ["consejo", "pop-1", -11, "consejo"],
    ["cargas", "pop-2", -14, "fila cargas"],
    ["descargas", "pop-3", -14, "fila descargas"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
