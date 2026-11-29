// Vídeo viral 15: «Tipos de gente del gym · Nº 3: el que lo graba todo». Narración de documental.
// Laura monta su trípode en mitad del gimnasio: tres ángulos, dos tomas y un filtro; el flaco pasa por delante
// y sale en su vídeo. Consejo: graba lo que quieras, pero sin cortar el paso.
export default {
  numero: 15,
  palabras: {
    gym1: ["gym"], tres1: ["tres", 1], graba1: ["graba", 1], graba: ["graba", 2], aqui: ["Aquí"], montando: ["montando"], tripode: ["trípode"],
    mitad: ["mitad"], una: ["Una"], serie: ["serie"], angulos: ["ángulos"], tomas: ["tomas"], filtro: ["filtro"], si: ["Si"],
    pasas: ["pasas"], delante: ["delante"], sales: ["sales"], video: ["vídeo"], consejo: ["Consejo"], cortar: ["cortar"],
    paso: ["paso"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "graba", "tripode", "gimnasio", "angulos", "filtro", "video", "consejo", "paso", "etiquetalo"],

  cam: [
    [0, 3470, 1500, 1.3],
    [["consejo", -0.25], 3470, 1498, 1.33, "s"],
    [["consejo", 0.2], 3400, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3400, 1390, 0.96, "s"],
    [["conoces", 0.15], 3400, 1150, 0.97, "io3"],
    [["fin", 0.5], 3400, 1149, 0.99, "s"],
  ],
  sacudidas: [["sales", 0.05, 6]],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, 3640]],
      face: [[0, -1], ["angulos", 1], ["tomas", -1], ["filtro", 1], ["consejo", -1]],
      pose: [[0, "flexR"], [["montando", -0.1], "flexR"], [["montando", 0.2], "cargar", "io"], [["mitad", 0.3], "cargar"], [["mitad", 0.55], "flex", "back"],
        [["angulos", 0], "flex"], [["angulos", 0.2], "flexR", "back"], [["tomas", 0], "flexR"], [["tomas", 0.2], "flex", "back"], [["filtro", 0], "flex"], [["filtro", 0.2], "brazos", "io"],
        [["sales", 0], "brazos"], [["sales", 0.2], "cruzados", "io"]],
      gesto: [[0, "orgullo"], ["montando", "esfuerzo"], ["mitad", "orgullo"], ["sales", "serio"], ["consejo", "neutro"], ["conoces", "sonrisa"]],
      mira: [[0, 0.3, 0], ["sales", 0.9, 0], ["conoces", 0.3, 0.1]],
    },
    flaco: {
      m: 0,
      x: [[0, 2700], [["pasas", -0.6], 2700], [["sales", 0.8], 4300, "lin"]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["delante", -0.1], "reposo"], [["delante", 0.15], "senala", "back"], [["sales", 0.4], "senala"], [["sales", 0.6], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["delante", "orgullo"]],
      mira: [[0, 0.9, 0], ["delante", -0.3, 0.1]],
    },
    gym: { m: 0.5, x: [[0, 4260]], face: [[0, 1]], pose: [[0, "telefono"]], gesto: [[0, "sonrisa"]], mira: [[0, 0.5, 0.6]] },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "prop", que: "movil", quien: "gym", t0: -1 },
    { tipo: "tripode", x: 3300, mira: 1, t0: "tripode" },
    { tipo: "pildora", x: 3470, y: 1110, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["graba1", -0.05], size: 38 },
    { tipo: "pildora", x: 3470, y: 1110, texto: "EL QUE LO GRABA TODO", icono: "video-camera", color: "#EF4444", t0: "graba1", t1: ["aqui", -0.05], size: 40 },
    { tipo: "pildora", x: 3300, y: 1150, texto: "REC", icono: "video-camera", color: "#EF4444", t0: "mitad", t1: ["sales", -0.05], size: 46 },
    { tipo: "pildora", quien: "laura", dx: -90, dy: -200, texto: "3 ÁNGULOS", icono: "camera", color: "#1D6BFF", t0: "angulos", t1: ["tomas", -0.05], size: 50 },
    { tipo: "pildora", quien: "laura", dx: -90, dy: -200, texto: "2 TOMAS", icono: "video-camera", color: "#F59E0B", t0: "tomas", t1: ["filtro", -0.05], size: 50 },
    { tipo: "pildora", quien: "laura", dx: -90, dy: -200, texto: "1 FILTRO", icono: "sparkle", color: "#D946EF", t0: "filtro", t1: ["si", -0.05], size: 50 },
    { tipo: "flash", x: 3300, y: 1250, t0: "sales" },
    { tipo: "pildora", x: 3500, y: 1150, texto: "SALES EN SU VÍDEO", icono: "camera", color: "#EF4444", t0: "sales", t1: ["consejo", -0.05], size: 42 },
  ],
  tarjeta: {
    x: 2900, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "graba", icono: "video-camera", color: "#1D6BFF", texto: "GRABA LO QUE QUIERAS…", size: 56 },
      { t: "cortar", icono: "x-circle", color: "#EF4444", texto: "…SIN CORTAR EL PASO", size: 56 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3400, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_tripode" },

  sfx: [
    ["graba1", "pop-1", -13, "el que lo graba todo"],
    ["tripode", "golpe-madera", -14, "trípode"],
    ["mitad", "click-2", -12, "REC"],
    ["angulos", "camara", -11, "ángulo"],
    ["tomas", "camara", -11, "toma"],
    ["filtro", "pop-3", -13, "filtro"],
    ["pasas", "whoosh-2", -15, "pasa el flaco"],
    ["sales", "camara", -8, "sales en su vídeo"],
    ["consejo", "pop-1", -11, "consejo"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
