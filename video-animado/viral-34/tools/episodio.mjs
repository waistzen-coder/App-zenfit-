// Vídeo viral 34: «Tipos de gente del gym · Nº 7: el que entrena en vaqueros». Narración de documental.
// El compañero llega en vaqueros, camisa y mocasines; intenta una sentadilla y se oye un «¡crac!». Al día siguiente
// vuelve… con los mismos vaqueros. Consejo: ropa cómoda, que te deje moverte.
export default {
  numero: 34,
  sinMarcador: true,
  ropa: { comp: { pantalon: "#2F5D9A", ropa: "#EEF2F7", zapato: "#6B3F22", tibia: "pantalon" } },
  palabras: {
    gym1: ["gym"], siete: ["siete"], vaqueros1: ["vaqueros", 1], aqui: ["Aquí"], habitat: ["hábitat"], vaqueros2: ["vaqueros", 2],
    camisa: ["camisa"], mocasines: ["mocasines"], intenta: ["Intenta"], sentadilla: ["sentadilla"], y4: ["Y", 2], oye: ["oye"],
    crac: ["crac"], manana: ["Mañana"], mismos: ["mismos"], vaqueros3: ["vaqueros", 3], consejo: ["Consejo"], ropa: ["ropa"],
    comoda: ["cómoda"], moverte: ["moverte"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "vaqueros", "habitat", "camisa", "mocasines", "sentadilla", "crac", "manana", "mismos", "consejo", "comoda", "moverte", "etiquetalo"],

  cam: [
    [0, 3480, 1500, 1.3],
    [["aqui", -0.02], 3480, 1496, 1.33, "s"],
    [["aqui", 0], 3480, 1440, 1.5, "step"],
    [["intenta", -0.02], 3480, 1438, 1.54, "s"],
    [["intenta", 0], 3480, 1480, 1.2, "step"],
    [["manana", -0.02], 3480, 1476, 1.24, "s"],
    [["manana", 0], 3480, 1440, 1.5, "step"],
    [["consejo", -0.25], 3480, 1438, 1.53, "s"],
    [["consejo", 0.2], 3480, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3480, 1390, 0.96, "s"],
    [["conoces", 0.15], 3480, 1150, 0.97, "io3"],
    [["fin", 0.5], 3480, 1149, 0.99, "s"],
  ],
  sacudidas: [["crac", 0.02, 14]],

  actores: {
    comp: {
      m: 0.25,
      x: [[0, 3480]],
      face: [[0, 1]],
      pose: [[0, "cruzados"], [["intenta", 0], "cruzados"], [["intenta", 0.3], "manos", "io"], [["crac", 0.1], "manos"], [["crac", 0.3], "miedo", "back"],
        [["manana", 0], "cruzados"], [["mismos", 0], "cruzados"], [["mismos", 0.2], "flex", "back"], [["consejo", 0.1], "reposo", "io"]],
      gesto: [[0, "orgullo"], ["intenta", "esfuerzo"], ["crac", "miedo"], ["manana", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.3, 0.1], ["intenta", 0.4, 0.4], ["crac", 0.2, 0.6], ["manana", 0.3, 0.1]],
      lean: [[0, 0], [["intenta", 0.3], 0], [["sentadilla", 0.2], 16, "io"], [["crac", 0.3], 16], [["manana", 0], 0]],
      temblor: [[0, 0], [["sentadilla", 0], 0], [["sentadilla", 0.3], 0.7], [["crac", 0], 0.7], [["crac", 0.1], 0]],
    },
    ruben: { m: 0.45, x: [[0, 3110]], face: [[0, 1]], pose: [[0, "brazos"]], gesto: [[0, "neutro"], ["mocasines", "ceja"], ["crac", "wow"], [["crac", 0.5], "sonrisa"], ["consejo", "sonrisa"]], mira: [[0, 0.9, 0]] },
    marta: { m: 0.1, x: [[0, 3850]], face: [[0, -1]], pose: [[0, "telefono"]], gesto: [[0, "neutro"], ["crac", "wow"], ["consejo", "sonrisa"]], mira: [[0, 0.5, 0.6], ["crac", 0.9, 0]] },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "pildora", x: 3480, y: 1110, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["vaqueros1", -0.05], size: 38 },
    { tipo: "pildora", x: 3480, y: 1110, texto: "EL DE LOS VAQUEROS", icono: "pants", color: "#2F5D9A", t0: "vaqueros1", t1: ["aqui", -0.05], size: 42 },
    { tipo: "pildora", x: 3480, y: 1135, texto: "VAQUEROS", icono: "pants", color: "#2F5D9A", t0: "vaqueros2", t1: ["camisa", -0.05], size: 46 },
    { tipo: "pildora", x: 3480, y: 1135, texto: "CAMISA", icono: "t-shirt", color: "#6B7280", t0: "camisa", t1: ["mocasines", -0.05], size: 46 },
    { tipo: "pildora", x: 3480, y: 1135, texto: "MOCASINES", icono: "sneaker", color: "#6B3F22", t0: "mocasines", t1: ["intenta", -0.05], size: 46 },
    { tipo: "pildora", x: 3480, y: 1060, texto: "¡CRAC!", icono: "warning", color: "#EF4444", t0: "crac", t1: ["manana", -0.05], size: 60 },
    { tipo: "icono", quien: "comp", dx: 60, dy: 300, icono: "lightning", color: "#F2C230", size: 120, tiembla: true, t0: "crac", t1: ["manana", -0.05] },
    { tipo: "pildora", x: 3480, y: 1135, texto: "AL DÍA SIGUIENTE", icono: "calendar-blank", color: "#8B5CF6", t0: "manana", t1: ["consejo", -0.05], size: 42 },
  ],
  tarjeta: {
    x: 2980, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "comoda", icono: "t-shirt", color: "#1D6BFF", texto: "ROPA CÓMODA…", size: 56 },
      { t: "moverte", icono: "person-simple-run", color: "#16A34A", texto: "…QUE TE DEJE MOVERTE", size: 52 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3480, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_los_vaqueros" },

  sfx: [
    ["vaqueros1", "pop-1", -13, "el de los vaqueros"],
    ["aqui", "whoosh-3", -19, "corte"],
    ["vaqueros2", "pop-2", -14, "vaqueros"],
    ["camisa", "pop-2", -14, "camisa"],
    ["mocasines", "pop-3", -14, "mocasines"],
    ["intenta", "whoosh-3", -19, "corte"],
    ["sentadilla", "crujido", -16, "baja"],
    ["crac", "golpe-climax", -10, "¡crac!", 1.2],
    ["crac", "crujido", -9, "costura"],
    ["manana", "whoosh-3", -18, "corte"],
    ["mismos", "boing", -14, "los mismos vaqueros"],
    ["consejo", "pop-1", -11, "consejo"],
    ["moverte", "pop-2", -14, "moverte"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
