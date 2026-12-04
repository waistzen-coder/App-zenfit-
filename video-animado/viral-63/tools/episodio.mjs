// Vídeo viral 63: «Tipos de gente del gym · Nº 13: el que suelta las mancuernas desde arriba». Narración de
// documental. Termina su última repetición y, en lugar de bajar la mancuerna, la suelta: retumba el suelo, al flaco
// se le cae la botella y Laura grita; él, tranquilo, se mira en el espejo. Consejo: acompaña el peso hasta el suelo.
// Sin declaraciones de salud.
const at = (c, d) => (typeof c === "number" ? c + d : [c, d]);
const press = (desde, n, cada = 0.55) => Array.from({ length: n * 2 }, (_, k) => [at(0, desde + k * cada), k % 2 ? "flexR" : "bastonArriba", "io"]);

export default {
  numero: 63,
  sinMarcador: true,
  palabras: {
    trece: ["trece"], aqui: ["Aquí"], ultima: ["última"], y1: ["Y", 1], bajarlas: ["bajarlas"], suelta2: ["suelta", 2], retumba: ["Retumba"],
    cae: ["cae"], botella: ["botella"], alguien: ["Alguien"], grita: ["grita"], tranquilo: ["tranquilo"], espejo: ["espejo"], consejo: ["Consejo"],
    acompana: ["acompaña"], hasta: ["hasta"], vecinos: ["vecinos"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"],
    fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "trece", "suelta", "mancuernas", "arriba", "repeticion", "bajarlas", "retumba", "suelo", "botella", "grita", "tranquilo", "espejo", "consejo", "acompana", "peso", "vecinos", "etiquetalo"],

  cam: [
    [0, 3700, 1470, 1.1],
    [["aqui", -0.02], 3700, 1468, 1.13, "s"],
    [["aqui", 0], 3620, 1420, 1.4, "step"],
    [["y1", -0.02], 3620, 1416, 1.45, "s"],
    [["y1", 0], 3650, 1500, 1.2, "step"],
    [["retumba", -0.02], 3650, 1496, 1.24, "s"],
    [["retumba", 0], 3700, 1470, 1.1, "step"],
    [["tranquilo", -0.27], 3700, 1468, 1.13, "s"],
    [["tranquilo", -0.25], 3620, 1400, 1.45, "step"],
    [["consejo", -0.25], 3620, 1396, 1.49, "s"],
    [["consejo", 0.2], 3770, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3770, 1390, 0.96, "s"],
    [["conoces", 0.15], 3770, 1150, 0.97, "io3"],
    [["fin", 0.5], 3770, 1149, 0.99, "s"],
  ],
  sacudidas: [["suelta2", 0.5, 18], ["retumba", 0.6, 12]],

  actores: {
    ruben: {
      m: 0.4,
      x: [[0, 3620]],
      face: [[0, 1]],
      pose: [[0, "flexR"], ...press(0.3, 6), [["ultima", 0], "flexR"], [["ultima", 0.4], "bastonArriba", "io"], [["suelta2", -0.02], "bastonArriba"],
        [["suelta2", 0.1], "reposo", "i"], [["tranquilo", -0.05], "reposo"], [["tranquilo", 0.15], "bicep", "back"], [["consejo", 0], "bicep"],
        [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "esfuerzo"], ["aqui", "orgullo"], ["ultima", "esfuerzo"], ["suelta2", "orgullo"], ["retumba", "sonrisa"], ["tranquilo", "orgullo"], ["consejo", "neutro"], ["conoces", "sonrisa"]],
      mira: [[0, 0.3, 0.1], ["suelta2", 0.4, 0.8], ["retumba", 0.3, 0.1], ["tranquilo", -0.2, 0], ["consejo", 0.3, 0.1]],
    },
    laura: {
      m: 0.1,
      x: [[0, 3290]],
      face: [[0, 1]],
      temblor: [[0, 0], [["retumba", 0], 0], [["retumba", 0.1], 1], [["tranquilo", -0.3], 1], [["tranquilo", 0], 0]],
      pose: [[0, "reposo"], [["grita", -0.1], "reposo"], [["grita", 0.1], "miedo", "back"], [["consejo", 0], "miedo"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "neutro"], ["suelta2", "wow"], ["grita", "miedo"], ["tranquilo", "serio"], ["consejo", "sonrisa"]],
      mira: [[0, 0.8, 0.1], ["suelta2", 0.8, 0.6], ["tranquilo", 0.8, 0.1]],
    },
    flaco: {
      m: 0,
      x: [[0, 4040]],
      face: [[0, -1]],
      temblor: [[0, 0], [["retumba", 0], 0], [["retumba", 0.1], 1], [["tranquilo", -0.3], 1], [["tranquilo", 0], 0]],
      pose: [[0, "reposo"], [["cae", -0.05], "reposo"], [["cae", 0.15], "miedo", "back"], [["consejo", 0], "miedo"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["suelta2", "wow"], ["cae", "miedo"], ["tranquilo", "cansado"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0.1], ["suelta2", 0.6, 0.6], ["cae", 0.2, 0.9], ["tranquilo", 0.6, 0.1]],
    },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 2000, t0: -1 },
    { tipo: "polea", x: 4190, t0: -1 },
    { tipo: "prop", que: "mancuerna", quien: "ruben", t0: -1, t1: ["suelta2", 0.05] },
    { tipo: "prop", que: "mancuerna", x: 3770, y: 1765, s: 1.6, t0: ["suelta2", 0.05] },
    { tipo: "prop", que: "batido", quien: "flaco", t0: -1, t1: "cae" },
    { tipo: "icono", x: 3990, y: 1745, icono: "drop", color: "#3BA4F6", size: 90, tiembla: true, t0: "cae", t1: ["tranquilo", -0.3] },
    { tipo: "icono", x: 3700, y: 1660, icono: "speaker-high", color: "#F59E0B", size: 110, tiembla: true, t0: "suelta2", t1: ["retumba", -0.05] },
    { tipo: "bocadillo", quien: "laura", cola: "izq", dx: 130, t0: "grita", t1: ["tranquilo", -0.3], lineas: ["¡AAAH!"], size: 48 },
    { tipo: "brillos", quien: "ruben", t0: "tranquilo", t1: "consejo" },
    { tipo: "pildora", x: 3700, y: 1100, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["trece", -0.05], size: 38 },
    { tipo: "pildora", x: 3700, y: 1100, texto: "Nº 13: EL QUE SUELTA LAS PESAS", icono: "barbell", color: "#D946EF", t0: "trece", t1: ["aqui", -0.05], size: 32 },
    { tipo: "pildora", x: 3650, y: 1150, texto: "¡PUM!", icono: "warning", color: "#EF4444", t0: "suelta2", t1: ["retumba", -0.05], size: 60 },
  ],
  tarjeta: {
    x: 3270, y: 850, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "acompana", icono: "arrow-fat-down", color: "#1D6BFF", texto: "ACOMPAÑA EL PESO", size: 54 },
      { t: "hasta", icono: "barbell", color: "#22C55E", texto: "HASTA EL SUELO", size: 54 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3770, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_pum" },

  sfx: [
    ["trece", "pop-1", -13, "Nº 13"],
    ["aqui", "whoosh-3", -18, "corte"],
    ["y1", "whoosh-3", -18, "corte"],
    [["suelta2", 0.05], "golpe-madera", -9, "¡PUM!"],
    ["retumba", "golpe-climax", -13, "retumba", 1.0],
    ["cae", "pop-3", -13, "la botella"],
    ["grita", "boing", -14, "grito"],
    ["tranquilo", "campanilla", -15, "tranquilo"],
    ["consejo", "pop-1", -11, "consejo"],
    ["acompana", "pop-2", -14, "fila"],
    ["hasta", "pop-2", -14, "fila"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
