// Vídeo viral 49: «POV: eres la botella de agua del flaco». La botella cuenta su semana: el lunes la llena, la mira
// y la deja en la encimera; el martes, lo mismo; en el gimnasio el flaco bebe del grifo con la mano, y ella sigue
// llena desde el lunes (con telaraña). Consejo: prepara la mochila la noche antes, con la botella dentro.
const AGUA = { cuerpo: "#8FD3FF", borde: "#4FA9E0", tapa: "#1D6BFF", raya: "#1550D8", texto: "AGUA", sub: "1 LITRO", subColor: "#8FD3FF" };
const FUERA = 6800;
const DENTRO = 6080;

export default {
  numero: 49,
  sinMarcador: true,
  palabras: {
    soy: ["Soy"], botella: ["botella"], lunes1: ["Lunes", 1], llena1: ["llena", 1], mira: ["mira"], deja: ["deja"], encimera: ["encimera"],
    martes: ["Martes"], mismo: ["mismo"], gimnasio: ["gimnasio"], bebe: ["bebe"], grifo: ["grifo"], mano: ["mano"], y5: ["Y", 2],
    llena2: ["llena", 2], desde: ["desde"], lunes2: ["lunes", 2], consejo: ["Consejo"], mochila: ["mochila"], noche: ["noche"],
    dentro: ["dentro"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["botella", "agua", "lunes", "llena", "encimera", "martes", "mismo", "gimnasio", "grifo", "mano", "consejo", "mochila", "noche", "dentro", "olvidas", "comenta"],

  cam: [
    [0, 6005, 1183, 1.2],
    [["martes", -0.02], 6005, 1181, 1.24, "s"],
    [["martes", 0], 6000, 1220, 1.35, "step"],
    [["gimnasio", -0.02], 6000, 1218, 1.38, "s"],
    [["gimnasio", 0], 3800, 1450, 1.2, "step"],
    [["y5", -0.02], 3800, 1448, 1.24, "s"],
    [["y5", 0], 5860, 1300, 1.6, "step"],
    [["consejo", -0.25], 5860, 1296, 1.66, "s"],
    [["consejo", 0.2], 5990, 1040, 0.9, "io3"],
    [["tu", -0.3], 5990, 1036, 0.93, "s"],
    [["tu", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["desde", 0.05, 4]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, FUERA], [["lunes1", -0.3], FUERA], [["lunes1", 0.35], DENTRO, "o"], [["deja", 0.1], DENTRO], [["encimera", 0.5], FUERA, "i"],
        [["martes", 0], FUERA], [["martes", 0.45], DENTRO, "o"], [["mismo", 0.05], DENTRO], [["mismo", 0.5], FUERA, "i"],
        [["gimnasio", -0.02], FUERA], ["gimnasio", 3800], [["y5", -0.02], 3800], ["y5", FUERA], [["consejo", 0], FUERA], [["consejo", 0.6], 6150, "o"]],
      face: [[0, -1], [["deja", 0.1], 1], [["martes", 0], -1], [["mismo", 0.05], 1], ["gimnasio", -1]],
      trota: [[["lunes1", -0.3], ["lunes1", 0.35]], [["deja", 0.1], ["encimera", 0.5]], [["martes", 0], ["martes", 0.45]], [["mismo", 0.05], ["mismo", 0.5]],
        [["consejo", 0], ["consejo", 0.6]]],
      pose: [[0, "reposo"], [["llena1", 0], "reposo"], [["llena1", 0.15], "senala", "back"], [["mira", 0.1], "reposo", "io"], [["bebe", 0], "reposo"],
        [["bebe", 0.15], "flexR", "back"], ["y5", "reposo"], [["dentro", 0], "reposo"], [["dentro", 0.2], "senala", "back"]],
      gesto: [[0, "sonrisa"], ["deja", "orgullo"], ["martes", "sonrisa"], ["gimnasio", "cansado"], ["bebe", "esfuerzo"], ["consejo", "sonrisa"]],
      mira: [[0, -0.9, 0.3], ["gimnasio", 0.3, 0.4], ["consejo", -0.9, 0.3]],
      lean: [[0, 0], [["bebe", 0], 0], [["bebe", 0.3], 14, "io"], [["y5", -0.02], 14], ["y5", 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5850, y: 1500, s: 0.75, alto: 120, t0: -1, diseno: AGUA,
      saltos: ["llena1", "dentro"],
      emo: [[0, "alegre"], ["lunes1", "feliz"], ["deja", "triste"], ["martes", "aburrida"], ["y5", "triste"], ["lunes2", "enfadada"], ["consejo", "alegre"], ["dentro", "feliz"]],
      brazos: [[0, "abajo"], ["lunes1", "abiertos"], ["deja", "abajo"], ["martes", "jarras"], ["y5", "abajo"], ["lunes2", "jarras"], ["consejo", "dedo"], ["dentro", "arriba"], ["tu", "saludo"]],
      saluda: [[["tu", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["lunes1", 1, 0], ["y5", 0, 0.2]],
    },
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "gotas", quien: "flaco", t0: "bebe", t1: ["y5", -0.02] },
    { tipo: "icono", quien: "flaco", mano: "R", dy: -30, icono: "drop", color: "#8FD3FF", size: 80, t0: "grifo", t1: ["y5", -0.02] },
    { tipo: "telarana", x: 5985, y: 1140, r: 125, sx: -1, t0: "desde", t1: ["consejo", 0.1] },
    { tipo: "pildora", x: 6005, y: 860, texto: "POV: ERES LA BOTELLA", icono: "drop", color: "#1D6BFF", t0: -1, t1: ["lunes1", -0.05], size: 46 },
    { tipo: "pildora", x: 6005, y: 860, texto: "LUNES", icono: "calendar-blank", color: "#1D6BFF", t0: "lunes1", t1: ["martes", -0.05], size: 52 },
    { tipo: "pildora", x: 6000, y: 900, texto: "MARTES", icono: "calendar-blank", color: "#8B5CF6", t0: "martes", t1: ["gimnasio", -0.05], size: 52 },
    { tipo: "pildora", x: 3800, y: 1100, texto: "PLAN B: EL GRIFO", icono: "drop", color: "#EF4444", t0: "grifo", t1: ["y5", -0.05], size: 46 },
    { tipo: "pildora", x: 5860, y: 1080, texto: "DESDE EL LUNES", icono: "calendar-x", color: "#EF4444", t0: "lunes2", t1: ["consejo", -0.05], size: 36 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "mochila", icono: "backpack", color: "#F59E0B", texto: "PREPARA LA MOCHILA", size: 54 },
      { t: "noche", icono: "moon", color: "#8B5CF6", texto: "LA NOCHE ANTES", size: 54 },
      { t: "dentro", icono: "drop", color: "#1D6BFF", texto: "CON LA BOTELLA DENTRO", size: 50 },
    ],
  },
  cta: { t: ["tu", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿TE LA OLVIDAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡todos los lunes!" },

  sfx: [
    ["lunes1", "pop-1", -13, "lunes"],
    ["llena1", "pop-3", -15, "la llena"],
    ["deja", "whoosh-1", -17, "se va"],
    ["martes", "whoosh-3", -16, "martes"],
    ["mismo", "whoosh-1", -17, "otra vez"],
    ["gimnasio", "whoosh-3", -16, "gimnasio"],
    ["grifo", "pop-2", -14, "el grifo"],
    ["y5", "whoosh-3", -16, "vuelta a la cocina"],
    ["desde", "boing", -15, "telaraña"],
    ["consejo", "pop-1", -11, "consejo"],
    ["mochila", "pop-2", -14, "fila mochila"],
    ["noche", "pop-2", -14, "fila noche"],
    ["dentro", "pop-3", -14, "fila dentro"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
