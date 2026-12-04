// Vídeo viral 48: «Tipos de gente del gym · Nº 10: el que canta con los cascos puestos». Narración de documental.
// Rubén hace su serie en la polea convencido de que nadie le oye: primero tararea bajito y luego suelta el estribillo
// a pleno pulmón; el resto del gimnasio (que se tapa los oídos) acaba sabiéndose la canción y cantándola con él.
// Consejo: si llevas cascos, canta por dentro. Sin declaraciones de salud.
const at = (c, d) => (typeof c === "number" ? c + d : [c, d]);
const reps = (clave, desde, n, cada = 0.45) => Array.from({ length: n * 2 }, (_, k) => [at(clave, desde + k * cada), k % 2 ? "brazos" : "pecho", "io"]);
const publico = (x, m, face) => ({
  m, x: [[0, x]], face: [[0, face]],
  pose: [[0, "reposo"], [["estribillo", 0], "reposo"], [["estribillo", 0.15], "miedo", "back"], [["resto", 0], "miedo"], [["resto", 0.25], "reposo", "io"]],
  gesto: [[0, "neutro"], ["nadie", "ceja"], ["estribillo", "esfuerzo"], ["resto", "cansado"], ["consejo", "sonrisa"]],
  mira: [[0, 0.9, 0], ["resto", 0.3, 0.1], ["consejo", 0.9, 0]],
  habla: [["resto", ["cancion", 0.6]]],
  temblor: [[0, 0], ["estribillo", 0.6], [["resto", -0.02], 0.6], ["resto", 0]],
});

export default {
  numero: 48,
  sinMarcador: true,
  ropa: { ruben: { cascos: "#22C55E" } },
  palabras: {
    gym1: ["gym"], diez: ["diez"], canta1: ["canta", 1], cascos1: ["cascos", 1], aqui: ["Aquí"], nadie: ["nadie"], oye: ["oye"],
    primero: ["Primero"], tararea: ["tararea"], bajito: ["bajito"], luego: ["luego"], estribillo: ["estribillo"], pulmon: ["pulmón"],
    resto: ["resto"], sabe: ["sabe"], cancion: ["canción"], consejo: ["Consejo"], llevas: ["llevas"], canta2: ["canta", 2],
    dentro: ["dentro"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "diez", "canta", "cascos", "nadie", "oye", "tararea", "bajito", "estribillo", "pulmon", "resto", "cancion", "consejo", "dentro", "etiquetalo"],

  cam: [
    [0, 3840, 1470, 1.1],
    [["aqui", -0.02], 3840, 1468, 1.13, "s"],
    [["aqui", 0], 4090, 1420, 1.4, "step"],
    [["luego", -0.02], 4090, 1416, 1.45, "s"],
    [["luego", 0], 3840, 1470, 1.1, "step"],
    [["consejo", -0.25], 3840, 1468, 1.13, "s"],
    [["consejo", 0.2], 3800, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3800, 1390, 0.96, "s"],
    [["conoces", 0.15], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],
  sacudidas: [["estribillo", 0.05, 8]],

  actores: {
    ruben: {
      m: 0.45,
      x: [[0, 4140]],
      face: [[0, 1], ["consejo", -1]],
      pose: [[0, "pecho"], ...reps(0, 0.3, 8), [["tararea", 0], "pecho"], ...reps("tararea", 0.2, 2), [["estribillo", 0], "pecho"], [["estribillo", 0.15], "arriba", "back"],
        [["consejo", 0], "arriba"], [["consejo", 0.25], "reposo", "io"]],
      gesto: [[0, "esfuerzo"], ["aqui", "orgullo"], ["tararea", "dormido"], ["estribillo", "wow"], ["consejo", "pena"], ["conoces", "sonrisa"]],
      mira: [[0, 0.6, 0.2], ["estribillo", 0.3, -0.5], ["consejo", 0.3, 0.1]],
      habla: [["tararea", ["luego", -0.1]], ["estribillo", ["consejo", -0.2]]],
    },
    laura: publico(3480, 0.1, 1),
    marta: publico(3650, 0.1, 1),
    flaco: publico(3820, 0, 1),
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "corazones", quien: "ruben", icono: "music-notes", color: "#F2C230", t0: "tararea", t1: ["estribillo", -0.02] },
    { tipo: "corazones", quien: "ruben", icono: "music-notes", color: "#EF4444", t0: "estribillo", t1: ["consejo", -0.02] },
    { tipo: "corazones", quien: "marta", icono: "music-notes", color: "#8B5CF6", t0: "resto", t1: ["consejo", -0.02] },
    { tipo: "corazones", quien: "flaco", icono: "music-notes", color: "#1D6BFF", t0: "resto", t1: ["consejo", -0.02] },
    { tipo: "pildora", x: 3840, y: 1100, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["canta1", -0.05], size: 38 },
    { tipo: "pildora", x: 3840, y: 1100, texto: "Nº 10: EL QUE CANTA", icono: "microphone", color: "#D946EF", t0: "canta1", t1: ["aqui", -0.05], size: 44 },
    { tipo: "pildora", x: 4030, y: 1110, texto: "«NADIE ME OYE»", icono: "headphones", color: "#1D6BFF", t0: "nadie", t1: ["primero", -0.05], size: 44 },
    { tipo: "pildora", x: 4030, y: 1110, texto: "VOLUMEN: BAJITO", icono: "speaker-high", color: "#16A34A", t0: "bajito", t1: ["luego", -0.05], size: 42 },
    { tipo: "pildora", x: 3840, y: 1100, texto: "VOLUMEN: 100", icono: "speaker-high", color: "#EF4444", t0: "estribillo", t1: ["resto", -0.05], size: 48 },
    { tipo: "pildora", x: 3840, y: 1100, texto: "TODOS SE LA SABEN", icono: "users-three", color: "#8B5CF6", t0: "sabe", t1: ["consejo", -0.05], size: 44 },
  ],
  tarjeta: {
    x: 3300, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "llevas", icono: "headphones", color: "#1D6BFF", texto: "¿LLEVAS CASCOS?", size: 56 },
      { t: "canta2", icono: "music-notes", color: "#16A34A", texto: "CANTA POR DENTRO", size: 56 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3800, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_del_estribillo" },

  sfx: [
    ["canta1", "pop-1", -13, "el que canta"],
    ["aqui", "whoosh-3", -18, "corte"],
    ["nadie", "pop-2", -14, "nadie me oye"],
    ["tararea", "campanilla", -17, "tarareo"],
    ["luego", "whoosh-3", -18, "corte"],
    ["estribillo", "golpe-climax", -12, "estribillo", 1.2],
    ["resto", "whoosh-2", -16, "todos"],
    ["sabe", "pop-2", -14, "se la saben"],
    ["consejo", "pop-1", -11, "consejo"],
    ["canta2", "pop-2", -14, "canta por dentro"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
