// Vídeo viral 26: «Tipos de gente del gym · Nº 5: el que grita en cada repetición». Narración de documental.
// Rubén se prepara como para un récord… con una mancuerna de cinco kilos: «¡vamos, vamos, VAMOS!», todo el gimnasio
// se gira a mirar, y hace una repetición. Una. Consejo: motivarse está bien, pero sin dejar sordo a nadie.
export default {
  numero: 26,
  sinMarcador: true,
  palabras: {
    gym1: ["gym"], cinco1: ["cinco", 1], grita: ["grita"], aqui: ["Aquí"], preparandose: ["preparándose"], levantar: ["levantar"],
    mancuerna: ["mancuerna"], kilos: ["kilos"], vamos1: ["Vamos", 1], vamos2: ["Vamos", 2], vamos3: ["Vamos", 3], todo: ["Todo"],
    gira: ["gira"], mirar: ["mirar"], una2: ["Una", 2], una3: ["Una", 3], consejo: ["Consejo"], motivarse: ["motivarse"],
    sordo: ["sordo"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "grita", "mancuerna", "kilos", "vamos", "gimnasio", "mirar", "una", "consejo", "sordo", "etiquetalo"],

  cam: [
    [0, 3480, 1500, 1.3],
    [["aqui", -0.02], 3480, 1496, 1.33, "s"],
    [["aqui", 0], 3480, 1430, 1.5, "step"],
    [["vamos1", -0.02], 3480, 1428, 1.55, "s"],
    [["vamos1", 0], 3480, 1440, 1.35, "step"],
    [["todo", -0.02], 3480, 1438, 1.4, "s"],
    [["todo", 0], 3480, 1400, 0.85, "step"],
    [["una2", -0.02], 3480, 1398, 0.88, "s"],
    [["una2", 0], 3480, 1430, 1.5, "step"],
    [["consejo", -0.25], 3480, 1428, 1.53, "s"],
    [["consejo", 0.2], 3480, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3480, 1390, 0.96, "s"],
    [["conoces", 0.15], 3480, 1150, 0.97, "io3"],
    [["fin", 0.5], 3480, 1149, 0.99, "s"],
  ],
  sacudidas: [["vamos1", 0.02, 5], ["vamos2", 0.02, 8], ["vamos3", 0.02, 16]],

  actores: {
    ruben: {
      m: 0.45,
      x: [[0, 3480]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["preparandose", -0.1], "reposo"], [["preparandose", 0.2], "brazos", "io"], [["vamos3", -0.05], "brazos"], [["vamos3", 0.2], "flexR", "back"],
        [["todo", 0.6], "flexR"], [["todo", 1.0], "reposo", "io"], [["una3", -0.1], "reposo"], [["una3", 0.15], "flex", "back"], [["consejo", 0.2], "flex"], [["consejo", 0.5], "reposo", "io"]],
      gesto: [[0, "serio"], ["preparandose", "esfuerzo"], ["vamos1", "esfuerzo"], ["una2", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.3, 0.1], ["kilos", 0.6, 0.4], ["vamos1", 0.2, -0.2], ["una2", 0.3, 0.1]],
    },
    marta: { m: 0.1, x: [[0, 2900]], face: [[0, -1], ["gira", 1]], pose: [[0, "telefono"]], gesto: [[0, "neutro"], ["gira", "wow"], ["una3", "ceja"]], mira: [[0, 0.5, 0.6], ["gira", 0.9, 0]] },
    flaco: { m: 0, x: [[0, 3150]], face: [[0, -1], [["gira", 0.12], 1]], pose: [[0, "cruzados"]], gesto: [[0, "neutro"], ["gira", "wow"], ["una3", "pena"]], mira: [[0, 0.8, 0], ["gira", 0.9, 0]] },
    comp: { m: 0.25, x: [[0, 3840]], face: [[0, 1], [["gira", 0.06], -1]], pose: [[0, "brazos"]], gesto: [[0, "neutro"], ["gira", "wow"], ["una3", "ceja"]], mira: [[0, 0.8, 0], ["gira", 0.9, 0]] },
    laura: { m: 0.1, x: [[0, 4080]], face: [[0, 1], [["gira", 0.18], -1]], pose: [[0, "telefono"]], gesto: [[0, "neutro"], ["gira", "wow"], ["una3", "sonrisa"]], mira: [[0, 0.5, 0.6], ["gira", 0.9, 0]] },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: -1 },
    { tipo: "rayos", quien: "ruben", dy: 140, t0: "vamos1", t1: ["todo", 0.3] },
    { tipo: "pildora", x: 3480, y: 1110, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["grita", -0.05], size: 38 },
    { tipo: "pildora", x: 3480, y: 1110, texto: "EL QUE GRITA", icono: "megaphone", color: "#EF4444", t0: "grita", t1: ["aqui", -0.05], size: 46 },
    { tipo: "pildora", x: 3480, y: 1110, texto: "PESO: 5 KG", icono: "barbell", color: "#F59E0B", t0: "kilos", t1: ["vamos1", -0.05], size: 46 },
    { tipo: "pildora", x: 3480, y: 1095, texto: "VOLUMEN: 120 dB", icono: "speaker-high", color: "#EF4444", t0: "vamos3", t1: ["todo", -0.05], size: 44 },
    { tipo: "pildora", x: 3480, y: 830, texto: "TODOS MIRANDO", icono: "eyes", color: "#1D6BFF", t0: "mirar", t1: ["una2", -0.05], size: 54 },
    { tipo: "pildora", x: 3480, y: 1110, texto: "REPETICIONES: 1", icono: "barbell", color: "#16A34A", t0: "una2", t1: ["consejo", -0.05], size: 44 },
  ],
  tarjeta: {
    x: 2980, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "motivarse", icono: "fire", color: "#F59E0B", texto: "MOTÍVATE…", size: 56 },
      { t: "sordo", icono: "speaker-slash", color: "#EF4444", texto: "…SIN DEJAR SORDO A NADIE", size: 48 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3480, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_grito" },

  sfx: [
    ["grita", "pop-1", -13, "el que grita"],
    ["aqui", "whoosh-3", -19, "corte"],
    ["kilos", "boing", -14, "cinco kilos"],
    ["vamos1", "punch", -13, "¡vamos!"],
    ["vamos2", "punch", -11, "¡vamos!"],
    ["vamos3", "golpe-climax", -9, "¡VAMOS!", 1.4],
    ["todo", "whoosh-3", -18, "corte"],
    ["gira", "whoosh-2", -14, "se giran"],
    ["mirar", "pop-3", -13, "todos mirando"],
    ["una2", "whoosh-3", -19, "corte"],
    ["una3", "boing", -13, "una"],
    ["consejo", "pop-1", -11, "consejo"],
    ["sordo", "pop-2", -14, "sin dejar sordo"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
