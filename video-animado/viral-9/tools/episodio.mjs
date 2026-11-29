// Vídeo viral 9: «Tipos de gente del gym · Nº 1: el ocupamáquinas». Narración de documental de naturaleza
// (voz em_alex pausada) sobre el que no suelta la máquina; consejo de etiqueta: mientras descansas, deja que
// otro meta su serie. En el gimnasio de la serie, con una máquina de poleas delante del espejo.
const reps = (clave, desde, n, cada = 0.5) => Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? "pecho" : "arriba", k % 2 ? "io" : "back"]);

export default {
  numero: 9,
  palabras: {
    gym1: ["gym"], uno: ["uno"], ocupamaquinas: ["ocupamáquinas"], aqui: ["Aquí"], maquina: ["máquina"], mirando: ["mirando"],
    movil: ["móvil"], una: ["Una"], serie1: ["serie", 1], doce: ["Doce"], otra: ["Otra"], videos: ["vídeos"],
    mientras1: ["Mientras", 1], manada: ["manada"], cuarenta: ["Cuarenta"], sigue: ["sigue"], consejo: ["Consejo"],
    descansas: ["descansas"], deja: ["deja"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "ocupamaquinas", "habitat", "movil", "descanso", "videos", "manada", "despues", "consejo", "serie", "etiquetalo"],

  cam: [
    [0, 4100, 1300, 1.25],
    [["mientras1", -0.1], 4102, 1296, 1.3, "s"],
    [["mientras1", 0.35], 3600, 1320, 1.1, "io3"],
    [["sigue", -0.02], 3605, 1318, 1.14, "s"],
    [["sigue", 0], 4100, 1300, 1.3, "step"],
    [["consejo", -0.25], 4100, 1300, 1.33, "s"],
    [["consejo", 0.2], 3800, 1330, 0.95, "io3"],
    [["conoces", -0.25], 3800, 1330, 0.96, "s"],
    [["conoces", 0.15], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],
  sacudidas: [["sigue", 0.05, 5]],

  actores: {
    gym: {
      m: 0.5,
      x: [[0, 4110], [["deja", 0], 4110], [["deja", 0.5], 4380, "io"]],
      face: [[0, 1]],
      pose: [[0, "telefono"], [["una", -0.1], "telefono"], [["una", 0.12], "pecho", "back"], [["serie1", 0.3], "pecho"], [["serie1", 0.55], "telefono", "io"]],
      gesto: [[0, "sonrisa"], ["una", "esfuerzo"], ["doce", "sonrisa"], ["sigue", "orgullo"], ["deja", "sonrisa"]],
      mira: [[0, 0.5, 0.6], ["una", 0.8, 0], ["doce", 0.5, 0.6], ["deja", 0.8, 0.1]],
    },
    flaco: {
      m: 0,
      x: [[0, 3830], [["deja", 0.2], 3830], [["deja", 0.85], 4100, "io"]],
      face: [[0, 1]],
      pose: [[0, "cruzados"], [["deja", 0.6], "cruzados"], [["deja", 0.9], "pecho", "io"], ...reps("deja", 1.0, 2)],
      gesto: [[0, "serio"], ["manada", "cansado"], ["cuarenta", "pena"], ["deja", "sonrisa"], [["deja", 1.0], "esfuerzo"], ["conoces", "sonrisa"]],
      mira: [[0, 0.9, 0], ["conoces", 0.2, 0.1]],
    },
    marta: {
      m: 0.1,
      x: [[0, 3600]],
      face: [[0, 1]],
      pose: [[0, "brazos"], [["manada", 0], "brazos"], [["manada", 0.3], "cruzados", "io"]],
      gesto: [[0, "neutro"], ["manada", "serio"], ["cuarenta", "cansado"], ["deja", "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
    comp: {
      m: 0.25,
      x: [[0, 3380]],
      face: [[0, 1]],
      pose: [[0, "reposo"]],
      gesto: [[0, "neutro"], ["manada", "pena"], ["cuarenta", "dormido"], ["deja", "sonrisa"]],
      ojos: [[0, 1], [["cuarenta", 0], 1], [["cuarenta", 0.3], 0.06], [["deja", 0], 0.06], [["deja", 0.3], 1]],
      mira: [[0, 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "polea", x: 4180, t0: -1 },
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "prop", que: "movil", quien: "gym", t0: -1, t1: ["deja", 0] },
    { tipo: "pildora", x: 4100, y: 1000, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["ocupamaquinas", -0.05], size: 44 },
    { tipo: "pildora", quien: "gym", dx: 0, dy: -250, texto: "EL OCUPAMÁQUINAS", icono: "hourglass", color: "#F59E0B", t0: "ocupamaquinas", t1: ["una", -0.05], size: 48 },
    { tipo: "pildora", quien: "gym", dx: 0, dy: -250, texto: "12 MIN DE DESCANSO", icono: "timer", color: "#EF4444", t0: "doce", t1: ["videos", -0.05], size: 46 },
    { tipo: "pildora", quien: "gym", dx: 0, dy: -250, texto: "SERIE… DE VÍDEOS", icono: "device-mobile", color: "#1D6BFF", t0: "videos", t1: ["mientras1", -0.05], size: 46 },
    { tipo: "pildora", x: 3720, y: 1030, texto: "40 MIN DESPUÉS", icono: "hourglass", color: "#F59E0B", t0: "cuarenta", t1: ["sigue", -0.05], size: 50 },
    { tipo: "telarana", x: 3760, y: 1170, r: 130, t0: "cuarenta", t1: ["deja", 0] },
    { tipo: "telarana", x: 3680, y: 1170, r: 110, sx: -1, t0: "cuarenta", t1: ["deja", 0] },
    { tipo: "zzz", quien: "comp", dx: -150, dy: 0, t0: "cuarenta", t1: ["deja", 0] },
  ],
  tarjeta: {
    x: 3300, y: 814, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "descansas", icono: "timer", color: "#1D6BFF", texto: "MIENTRAS DESCANSAS…", size: 56 },
      { t: "deja", icono: "users-three", color: "#22C55E", texto: "…DEJA QUE OTRO META SU SERIE", size: 50 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3800, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_polea" },

  sfx: [
    ["ocupamaquinas", "pop-1", -13, "el ocupamáquinas"],
    ["movil", "click-2", -15, "móvil"],
    [["una", 0.12], "disco-metal", -14, "una serie"],
    ["doce", "pop-2", -14, "12 minutos"],
    ["videos", "pop-3", -14, "serie de vídeos"],
    [["mientras1", 0.1], "whoosh-3", -15, "la manada"],
    ["cuarenta", "pop-2", -13, "40 minutos"],
    ["sigue", "boing", -15, "sigue ahí"],
    ["consejo", "pop-1", -11, "consejo"],
    ["descansas", "pop-2", -14, "fila descanso"],
    ["deja", "pop-3", -14, "fila deja"],
    [["deja", 1.0], "disco-metal", -15, "serie del flaco"],
    [["deja", 2.0], "disco-metal", -16, "serie del flaco"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
