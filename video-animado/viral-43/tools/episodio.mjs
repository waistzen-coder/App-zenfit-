// Vídeo viral 43: «Tipos de gente del gym · Nº 9: el que reserva la máquina con la toalla». Narración de documental.
// Deja su toalla en la polea y se va muy lejos; veinte minutos después la toalla sigue ahí y él no, y nadie se
// atreve a tocarla. Consejo: si no la estás usando, deja la máquina libre.
export default {
  numero: 43,
  sinMarcador: true,
  palabras: {
    gym1: ["gym"], nueve: ["nueve"], reserva: ["reserva"], toalla1: ["toalla", 1], aqui: ["Aquí"], dejando: ["dejando"], toalla2: ["toalla", 2],
    polea: ["polea"], marchandose: ["marchándose"], cosa: ["cosa"], lejos: ["lejos"], veinte: ["Veinte"], despues: ["después"],
    toalla3: ["toalla", 3], ahi: ["ahí"], nadie: ["nadie"], atreve: ["atreve"], tocarla: ["tocarla"], consejo: ["Consejo"], usando: ["usando"],
    libre: ["libre"], conoces: ["Conoces"], etiquetalo: ["Etiquétalo"], fin: ["Etiquétalo", 1, "fin"],
  },
  clave: ["gym", "reserva", "toalla", "polea", "lejos", "minutos", "nadie", "tocarla", "consejo", "libre", "etiquetalo"],

  cam: [
    [0, 4100, 1480, 1.3],
    [["marchandose", -0.02], 4100, 1476, 1.34, "s"],
    [["marchandose", 0], 3650, 1460, 0.95, "step"],
    [["veinte", -0.02], 3650, 1458, 0.98, "s"],
    [["veinte", 0], 4200, 1450, 1.4, "step"],
    [["nadie", -0.02], 4200, 1448, 1.44, "s"],
    [["nadie", 0], 4090, 1460, 1.2, "step"],
    [["consejo", -0.25], 4090, 1458, 1.23, "s"],
    [["consejo", 0.2], 3800, 1390, 0.95, "io3"],
    [["conoces", -0.25], 3800, 1390, 0.96, "s"],
    [["conoces", 0.15], 3800, 1150, 0.97, "io3"],
    [["fin", 0.5], 3800, 1149, 0.99, "s"],
  ],
  sacudidas: [["tocarla", 0.05, 5]],

  actores: {
    gym: {
      m: 0.5,
      x: [[0, 4120], [["marchandose", 0], 4120], [["lejos", 0.6], 2700, "lin"], [["consejo", 0], 2700], [["consejo", 0.1], 3400]],
      face: [[0, 1], [["marchandose", 0], -1], ["consejo", 1]],
      trota: [[["marchandose", 0], ["lejos", 0.6]]],
      pose: [[0, "reposo"], [["dejando", 0], "reposo"], [["dejando", 0.2], "senala", "back"], [["polea", 0.3], "senala"], [["polea", 0.5], "reposo", "io"], [["consejo", 0.2], "suplica", "back"]],
      gesto: [[0, "sonrisa"], ["marchandose", "orgullo"], ["consejo", "pena"]],
      mira: [[0, 0.8, 0], ["marchandose", 0.9, 0], ["consejo", 0.9, 0]],
    },
    flaco: {
      m: 0,
      x: [[0, 5000], [["nadie", -0.4], 5000], [["nadie", 0.5], 3980, "o"]],
      face: [[0, -1], [["nadie", 0.5], 1]],
      trota: [[["nadie", -0.4], ["nadie", 0.5]]],
      pose: [[0, "reposo"], [["atreve", 0], "reposo"], [["atreve", 0.2], "senala", "back"], [["tocarla", 0], "senala"], [["tocarla", 0.15], "miedo", "back"], [["consejo", 0.4], "reposo", "io"]],
      gesto: [[0, "neutro"], ["nadie", "ceja"], ["tocarla", "miedo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["atreve", 0.6, 0.3]],
    },
    marta: {
      m: 0.1,
      x: [[0, 5100], [["nadie", -0.3], 5100], [["nadie", 0.6], 3790, "o"]],
      face: [[0, -1], [["nadie", 0.6], 1]],
      trota: [[["nadie", -0.3], ["nadie", 0.6]]],
      pose: [[0, "cruzados"]],
      gesto: [[0, "neutro"], ["nadie", "ceja"], ["tocarla", "miedo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 2700, w: 1900, t0: -1 },
    { tipo: "polea", x: 4280, t0: -1 },
    { tipo: "prop", que: "toalla", quien: "gym", t0: -1, t1: "polea" },
    { tipo: "prop", que: "toalla", x: 4400, y: 1360, s: 1.1, t0: "polea" },
    { tipo: "pildora", x: 4100, y: 1140, texto: "TIPOS DE GENTE DEL GYM", icono: "binoculars", color: "#1D6BFF", t0: -1, t1: ["reserva", -0.05], size: 38 },
    { tipo: "pildora", x: 4100, y: 1140, texto: "EL DE LA TOALLA", icono: "warning", color: "#F59E0B", t0: "reserva", t1: ["aqui", -0.05], size: 44 },
    { tipo: "pildora", x: 4100, y: 1140, texto: "«RESERVADO»", icono: "lock", color: "#EF4444", t0: "polea", t1: ["marchandose", -0.05], size: 46 },
    { tipo: "pildora", x: 4200, y: 1110, texto: "+20 MIN", icono: "timer", color: "#8B5CF6", t0: "veinte", t1: ["nadie", -0.05], size: 52 },
  ],
  tarjeta: {
    x: 3300, y: 874, w: 1000, t0: "consejo", hasta: "conoces", cierra: ["conoces", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "usando", icono: "x-circle", color: "#EF4444", texto: "¿NO LA ESTÁS USANDO?", size: 52 },
      { t: "libre", icono: "check-circle", color: "#16A34A", texto: "DEJA LA MÁQUINA LIBRE", size: 52 },
    ],
  },
  cta: { t: ["conoces", -0.05], siguenos: "etiquetalo", x: 3800, y: 872, titulo: "¿CONOCES A ALGUNO?", icono: "at", boton: ["ENVIAR", "ENVIADO"], ejemplo: "@el_de_la_toalla" },

  sfx: [
    ["reserva", "pop-1", -13, "el de la toalla"],
    ["polea", "pop-2", -13, "deja la toalla"],
    ["marchandose", "whoosh-2", -15, "se va"],
    ["lejos", "whoosh-1", -17, "muy lejos"],
    ["veinte", "rebobinado", -15, "veinte minutos"],
    ["nadie", "whoosh-3", -18, "llegan"],
    ["tocarla", "boing", -13, "nadie se atreve"],
    ["consejo", "pop-1", -11, "consejo"],
    ["libre", "pop-2", -14, "libre"],
    [["conoces", -0.3], "whoosh-3", -13, "llamada"],
    [["etiquetalo", 0.1], "pop-1", -13, "la mano"],
    [["etiquetalo", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
