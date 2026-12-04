// Vídeo viral 74: «Tipos de gente del gym · Nº 15: el que da consejos sin que se los pidan». Narración de documental.
// Rubén se acerca a «su presa»: Laura, que entrena tranquila con su mancuerna. «Eso lo estás haciendo mal.» Nadie le ha
// preguntado; ella asiente y sigue a lo suyo; él se marcha satisfecho… y vuelve a los dos minutos. Consejo: si no te
// lo piden, no lo des; y si ves algo peligroso, avisa al monitor. Sin declaraciones de salud.
// curl de bíceps con mancuerna: brazo pegado al cuerpo y solo se dobla el codo
const ABAJO = { aL: 10, eL: 14, aR: 10, eR: 14 };
const ARRIBA = { aL: 10, eL: 14, aR: 10, eR: 128 };
const curl = (desde, n, cada = 0.6) => Array.from({ length: n * 2 }, (_, k) => [desde + k * cada, k % 2 ? ABAJO : ARRIBA, "io"]);

export default {
  numero: 74,
  sinMarcador: true,
  palabras: {
    quince: ["quince"], aqui: ["Aquí"], acercarse: ["acercarse"], presa: ["presa"], alguien: ["alguien"], eso: ["Eso"], mal: ["mal"], nadie: ["Nadie"],
    asiente: ["asiente"], sigue: ["sigue"], el2: ["Él", 2], marcha: ["marcha"], satisfecho: ["satisfecho"], vuelve: ["vuelve"], dos: ["dos"],
    consejo: ["Consejo"], no1: ["no", 1], peligroso: ["peligroso"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "quince", "consejos", "pidan", "presa", "tranquila", "mal", "nadie", "asiente", "suyo", "satisfecho", "vuelve", "minutos", "consejo", "piden", "peligroso", "monitor", "etiquetalo"],

  cam: [
    [0, 3100, 1390, 1.0],
    [["aqui", -0.02], 3100, 1389, 1.02, "s"],
    [["aqui", 0], 3110, 1395, 1.08, "step"],
    [["eso", -0.02], 3110, 1393, 1.12, "s"],
    [["eso", 0], 3130, 1400, 1.15, "step"],
    [["nadie", -0.02], 3130, 1398, 1.19, "s"],
    [["nadie", 0], 3170, 1400, 1.2, "step"],
    [["el2", -0.02], 3170, 1398, 1.24, "s"],
    [["el2", 0], 3100, 1390, 1.0, "step"],
    [["consejo", -0.25], 3100, 1389, 1.02, "s"],
    [["consejo", 0.2], 3120, 1290, 0.95, "io3"],
    [["conoces", -0.45], 3120, 1290, 0.96, "s"],
    [["conoces", -0.05], 3120, 1150, 0.97, "io3"],
    [["fin", 0.5], 3120, 1149, 0.99, "s"],
  ],
  sacudidas: [["vuelve", 0.05, 4]],

  actores: {
    ruben: {
      m: 0.45,
      x: [[0, 2730], [["acercarse", 0], 2730], [["presa", 0.4], 2950, "io"], [["el2", 0], 2950], [["satisfecho", 0.5], 2250, "io"], [["vuelve", 0], 2250],
        [["dos", 0.3], 2950, "io"]],
      face: [[0, 1], [["el2", 0.05], -1], ["vuelve", 1]],
      trota: [["acercarse", ["presa", 0.4]], [["el2", 0.05], ["satisfecho", 0.5]], ["vuelve", ["dos", 0.3]]],
      habla: [["eso", ["mal", 0.4]]],
      pose: [[0, "cruzados"], [["acercarse", -0.05], "cruzados"], [["acercarse", 0.15], "reposo", "io"], [["eso", -0.05], "reposo"], [["eso", 0.15], "dedo", "back"],
        [["nadie", 0], "dedo"], [["nadie", 0.2], "cruzados", "io"], [["el2", 0], "cruzados"], [["el2", 0.2], "reposo", "io"], [["dos", 0.3], "reposo"],
        [["dos", 0.5], "dedo", "back"], [["consejo", 0], "dedo"], [["consejo", 0.3], "reposo", "io"], [["conoces", 0], "reposo"], [["conoces", 0.2], "senala", "back"]],
      gesto: [[0, "ceja"], ["presa", "orgullo"], ["eso", "serio"], ["satisfecho", "orgullo"], ["vuelve", "ceja"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, 3300]],
      face: [[0, -1]],
      pose: [[0, ABAJO], ...curl(0.3, 7), [["eso", -0.05], ABAJO], [["sigue", 0], ABAJO], ...curl(13.6, 4), [["consejo", 0.1], ABAJO], [["consejo", 0.4], "reposo", "io"]],
      gesto: [[0, "esfuerzo"], ["eso", "wow"], ["nadie", "serio"], ["asiente", "sonrisa"], ["sigue", "esfuerzo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.4, -0.3], ["eso", 0.9, 0], ["sigue", 0.4, -0.3], ["vuelve", 0.9, 0], ["consejo", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "laura", t0: -1 },
    { tipo: "icono", quien: "ruben", dx: 160, dy: -30, icono: "megaphone", color: "#EF4444", size: 90, tiembla: true, t0: "eso", t1: ["nadie", -0.05] },
    { tipo: "pildora", x: 3100, y: 1000, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["quince", -0.05], size: 44 },
    { tipo: "pildora", x: 3100, y: 1000, texto: "Nº 15: CONSEJOS GRATIS", icono: "megaphone", color: "#D946EF", t0: "quince", t1: ["aqui", -0.05], size: 42, w: 760 },
    { tipo: "pildora", x: 3110, y: 1010, texto: "SE ACERCA…", icono: "binoculars", color: "#6366F1", t0: "acercarse", t1: ["presa", -0.05], size: 50, w: 520 },
    { tipo: "pildora", x: 3110, y: 1010, texto: "SU PRESA", icono: "target", color: "#EF4444", t0: "presa", t1: ["eso", -0.02], size: 52, w: 470 },
    { tipo: "pildora", x: 3130, y: 1030, texto: "CONSEJO NO PEDIDO", icono: "megaphone", color: "#EF4444", t0: "eso", t1: ["nadie", -0.02], size: 42, w: 700 },
    { tipo: "pildora", x: 3170, y: 1040, texto: "PREGUNTAS: 0", icono: "x-circle", color: "#6B7280", t0: "nadie", t1: ["sigue", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: 3170, y: 1040, texto: "SIGUE A LO SUYO", icono: "check-circle", color: "#22C55E", t0: "sigue", t1: ["el2", -0.02], size: 46, w: 640 },
    { tipo: "pildora", x: 3100, y: 1000, texto: "MISIÓN CUMPLIDA", icono: "medal", color: "#F59E0B", t0: "satisfecho", t1: ["vuelve", -0.05], size: 46, w: 660 },
    { tipo: "pildora", x: 3100, y: 1000, texto: "VUELVE EN 2 MIN", icono: "clock-countdown", color: "#EF4444", t0: "dos", t1: ["consejo", -0.05], size: 46, w: 640 },
  ],
  tarjeta: {
    x: 2620, y: 770, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "no1", icono: "hand-palm", color: "#1D6BFF", texto: "¿NO TE LO PIDEN? NO LO DES", size: 44 },
      { t: "peligroso", icono: "warning", color: "#EF4444", texto: "¿ALGO PELIGROSO? AL MONITOR", size: 42 },
    ],
  },
  cta: { t: ["conoces", -0.25], siguenos: "etiquetalo", x: 3120, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@consejos_gratis" },

  sfx: [
    ["quince", "pop-1", -13, "Nº 15"],
    ["acercarse", "pop-2", -15, "se acerca"],
    ["presa", "pop-3", -14, "su presa"],
    ["eso", "whoosh-3", -18, "corte"],
    [["eso", 0.05], "boing", -14, "¡consejo!"],
    ["nadie", "whoosh-3", -18, "corte"],
    ["nadie", "click-2", -13, "preguntas: 0"],
    ["sigue", "pop-2", -14, "sigue a lo suyo"],
    ["el2", "whoosh-3", -18, "corte"],
    ["satisfecho", "campanilla", -15, "misión cumplida"],
    ["vuelve", "boing", -13, "¡vuelve!"],
    ["dos", "click-2", -13, "2 minutos"],
    ["consejo", "pop-1", -11, "consejo"],
    ["no1", "pop-2", -14, "fila"],
    ["peligroso", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
