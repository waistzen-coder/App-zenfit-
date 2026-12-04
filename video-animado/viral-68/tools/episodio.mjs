// Vídeo viral 68: «Tipos de gente del gym · Nº 14: el que hace curl en el rack de sentadilla». Narración de documental.
// El único rack libre y Rubén haciendo curl de bíceps con la barra; detrás, una cola de tres esperando para hacer
// sentadilla. Él no se da cuenta: termina… y empieza otra serie. Consejo: si el ejercicio se puede hacer en otro
// sitio, deja el rack libre. Sin declaraciones de salud.
// curl de bíceps con barra: brazo pegado al cuerpo y solo se dobla el codo
const ABAJO = { aL: 10, eL: 14, aR: 10, eR: 14 };
const ARRIBA = { aL: 10, eL: 128, aR: 10, eR: 128 };
const curl = (desde, n, cada = 0.6) => Array.from({ length: n * 2 }, (_, k) => [desde + k * cada, k % 2 ? ABAJO : ARRIBA, "io"]);

export default {
  numero: 68,
  sinMarcador: true,
  palabras: {
    catorce: ["catorce"], aqui: ["Aquí"], unico: ["único"], haciendo: ["haciendo"], curl2: ["curl", 2], detras: ["Detrás"], cola: ["cola"],
    tres: ["tres"], esperando: ["esperando"], no: ["no"], termina: ["Termina"], empieza: ["empieza"], otra: ["otra"], consejo: ["Consejo"],
    otro: ["otro"], deja: ["deja"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "catorce", "curl", "rack", "sentadilla", "unico", "libre", "biceps", "cola", "tres", "esperando", "cuenta", "otra", "serie", "consejo", "sitio", "deja", "etiquetalo"],

  cam: [
    [0, 3440, 1390, 1.15],
    [["aqui", -0.02], 3440, 1388, 1.18, "s"],
    [["aqui", 0], 3440, 1400, 1.3, "step"],
    [["detras", -0.02], 3440, 1396, 1.34, "s"],
    [["detras", 0], 2680, 1400, 1.05, "step"],
    [["no", -0.02], 2680, 1398, 1.08, "s"],
    [["no", 0], 3440, 1360, 1.35, "step"],
    [["otra", -0.02], 3440, 1356, 1.39, "s"],
    [["otra", 0], 2680, 1400, 1.05, "step"],
    [["consejo", -0.25], 2680, 1398, 1.08, "s"],
    [["consejo", 0.2], 3500, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3500, 1390, 0.96, "s"],
    [["conoces", 0.15], 3500, 1150, 0.97, "io3"],
    [["fin", 0.5], 3500, 1149, 0.99, "s"],
  ],
  sacudidas: [["otra", 0.05, 5]],

  actores: {
    ruben: {
      m: 0.45,
      x: [[0, 3440]],
      face: [[0, 1]],
      pose: [[0, ABAJO], ...curl(0.3, 11), [["termina", 0], ABAJO], ...curl(15.3, 7)],
      gesto: [[0, "esfuerzo"], ["aqui", "orgullo"], ["haciendo", "esfuerzo"], ["termina", "orgullo"], ["empieza", "esfuerzo"]],
      mira: [[0, 0.4, -0.3], ["no", 0.5, -0.5], ["termina", 0.4, 0], ["empieza", 0.4, -0.3]],
    },
    marta: {
      m: 0.1,
      x: [[0, 2520]],
      face: [[0, 1]],
      pose: [[0, "cruzados"]],
      gesto: [[0, "serio"], ["esperando", "pena"], ["otra", "wow"], ["consejo", "serio"], ["conoces", "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 2670]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["esperando", -0.05], "reposo"], [["esperando", 0.15], "manos", "back"], [["consejo", 0], "manos"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "neutro"], ["cola", "serio"], ["otra", "miedo"], ["consejo", "serio"], ["conoces", "sonrisa"]],
      mira: [[0, 0.9, 0], ["esperando", 0.6, -0.6], [["esperando", 0.6], 0.9, 0]],
    },
    flaco: {
      m: 0,
      x: [[0, 2820]],
      face: [[0, 1]],
      pose: [[0, "reposo"]],
      gesto: [[0, "sonrisa"], ["cola", "cansado"], ["otra", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["otra", 0.9, 0.4]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "barra", quien: "ruben", t0: -1, discos: 2 },
    { tipo: "icono", quien: "laura", dy: -250, icono: "hourglass-medium", color: "#F59E0B", size: 100, tiembla: true, t0: "esperando", t1: ["no", -0.05] },
    { tipo: "pildora", x: 3440, y: 1000, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["catorce", -0.05], size: 44 },
    { tipo: "pildora", x: 3440, y: 1000, texto: "Nº 14: CURL EN EL RACK", icono: "barbell", color: "#D946EF", t0: "catorce", t1: ["aqui", -0.05], size: 42, w: 760 },
    { tipo: "pildora", x: 3440, y: 1060, texto: "RACK LIBRE: 1", icono: "check-circle", color: "#22C55E", t0: "unico", t1: ["haciendo", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: 3440, y: 1060, texto: "CURL DE BÍCEPS", icono: "hand-fist", color: "#F59E0B", t0: "curl2", t1: ["detras", -0.02], size: 46, w: 600 },
    { tipo: "pildora", x: 2800, y: 1020, texto: "LA COLA: 3", icono: "users-three", color: "#EF4444", t0: "cola", t1: ["no", -0.02], size: 50, w: 520 },
    { tipo: "pildora", x: 3440, y: 1080, texto: "NI SE ENTERA", icono: "headphones", color: "#6366F1", t0: "no", t1: ["termina", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: 3440, y: 1080, texto: "TERMINA…", icono: "check-circle", color: "#22C55E", t0: "termina", t1: ["otra", -0.02], size: 50, w: 480 },
    { tipo: "pildora", x: 2800, y: 1020, texto: "¡OTRA SERIE!", icono: "arrows-clockwise", color: "#EF4444", t0: "otra", t1: ["consejo", -0.05], size: 56, w: 640 },
  ],
  tarjeta: {
    x: 3000, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "otro", icono: "question", color: "#F59E0B", texto: "¿SE PUEDE EN OTRO SITIO?", size: 48 },
      { t: "deja", icono: "check-circle", color: "#22C55E", texto: "DEJA EL RACK LIBRE", size: 54 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3500, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@curl_en_el_rack" },

  sfx: [
    ["catorce", "pop-1", -13, "Nº 14"],
    ["aqui", "whoosh-3", -18, "corte"],
    ["unico", "pop-2", -14, "rack libre"],
    ["curl2", "pop-2", -14, "curl"],
    ["detras", "whoosh-3", -18, "corte"],
    ["cola", "pop-3", -14, "la cola"],
    ["esperando", "click-2", -13, "reloj"],
    ["no", "whoosh-3", -18, "corte"],
    ["termina", "campanilla", -15, "termina"],
    ["otra", "whoosh-3", -18, "corte"],
    ["otra", "boing", -12, "¡otra serie!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["otro", "pop-2", -14, "fila"],
    ["deja", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
