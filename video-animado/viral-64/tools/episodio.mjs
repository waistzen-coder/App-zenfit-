// Vídeo viral 64: «POV: eres el whey del flaco (te echa en todo)». El whey cuenta su semana: lunes en el batido,
// martes en las tortitas, miércoles en el yogur, jueves en el café… y el viernes el flaco le mira y saca una pizza.
// Recuerda: la proteína en polvo complementa, no sustituye una dieta variada. Sin declaraciones de salud.
const WHEY = { cuerpo: "#5B3A29", borde: "#3E2618", tapa: "#111317", raya: "#2A2E35", texto: "WHEY", sub: "CHOCOLATE", subColor: "#E8B07A" };
const DIA = { x: 5990, y: 990, size: 42 };

export default {
  numero: 64,
  palabras: {
    lunes: ["Lunes"], batido: ["batido"], normal: ["Normal"], martes: ["Martes"], tortitas: ["tortitas"], miercoles: ["Miércoles"], yogur: ["yogur"],
    jueves: ["Jueves"], cafe: ["café"], viernes: ["Viernes"], mira: ["mira"], saca: ["saca"], pizza: ["pizza"], recuerda: ["Recuerda"],
    complementa: ["complementa"], sustituye: ["sustituye"], dieta: ["dieta"], y2: ["Y", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "whey", "lunes", "batido", "martes", "tortitas", "miercoles", "yogur", "jueves", "cafe", "viernes", "pizza", "recuerda", "complementa", "sustituye", "dieta", "variada", "comenta"],

  cam: [
    [0, 5800, 1300, 1.4],
    [["lunes", -0.02], 5800, 1296, 1.44, "s"],
    [["lunes", 0], 5985, 1210, 1.1, "step"],
    [["viernes", -0.02], 5985, 1206, 1.13, "s"],
    [["viernes", 0], 5990, 1250, 1.2, "step"],
    [["recuerda", -0.25], 5990, 1246, 1.24, "s"],
    [["recuerda", 0.2], 5990, 1040, 0.9, "io3"],
    [["y2", -0.3], 5990, 1036, 0.93, "s"],
    [["y2", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["pizza", 0.3, 8]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6290]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["lunes", 0], "reposo"], [["lunes", 0.15], "batido", "back"], [["martes", -0.02], "batido"], [["martes", 0.12], "explica", "back"],
        [["jueves", -0.02], "explica"], [["jueves", 0.12], "batido", "back"], [["viernes", -0.02], "batido"], [["viernes", 0.12], "reposo", "io"],
        [["saca", -0.05], "reposo"], [["saca", 0.15], "explica", "back"], [["recuerda", 0], "explica"], [["recuerda", 0.3], "reposo", "io"],
        [["y2", 0], "reposo"], [["y2", 0.2], "senala", "back"]],
      gesto: [[0, "neutro"], ["lunes", "sonrisa"], ["martes", "orgullo"], ["miercoles", "sonrisa"], ["jueves", "orgullo"], ["mira", "ceja"], ["pizza", "orgullo"], ["recuerda", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["lunes", 0.4, 0.1], ["mira", 0.9, 0.4], ["saca", 0.4, -0.4], ["recuerda", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 1, alto: 110, t0: -1, gafas: true, diseno: WHEY,
      saltos: ["lunes"],
      emo: [[0, "alegre"], ["lunes", "feliz"], ["martes", "sorpresa"], ["miercoles", "seria"], ["jueves", "enfadada"], ["viernes", "triste"], ["pizza", "sorpresa"], ["recuerda", "alegre"]],
      brazos: [[0, "posa"], ["lunes", "arriba"], ["martes", "abajo"], ["miercoles", "jarras"], ["viernes", "triste"], ["pizza", "arriba"], ["recuerda", "dedo"], ["y2", "saludo"]],
      temblor: [[0, 0], [["jueves", 0.1], 0], [["jueves", 0.3], 0.5], [["viernes", -0.02], 0.5], ["viernes", 0]],
      saluda: [[["y2", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["lunes", 1, 0.1], ["recuerda", 0, 0.2]],
    },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "lunes", t1: "martes" },
    { tipo: "icono", quien: "flaco", mano: "R", icono: "cake", color: "#F59E0B", size: 100, t0: "martes", t1: ["miercoles", -0.02] },
    { tipo: "icono", quien: "flaco", mano: "R", icono: "bowl-food", color: "#F4F5F7", size: 100, t0: "miercoles", t1: ["jueves", -0.02] },
    { tipo: "prop", que: "taza", quien: "flaco", t0: "jueves", t1: "viernes" },
    { tipo: "icono", quien: "flaco", mano: "R", icono: "pizza", color: "#F59E0B", size: 120, t0: "saca", t1: "recuerda" },
    { tipo: "pildora", x: 5810, y: 1040, texto: "POV: ERES EL WHEY", icono: "jar", color: "#8B5A3C", t0: -1, t1: ["lunes", -0.05], size: 40 },
    { tipo: "pildora", ...DIA, texto: "LUNES: BATIDO", icono: "check-circle", color: "#22C55E", t0: "lunes", t1: ["martes", -0.05] },
    { tipo: "pildora", ...DIA, texto: "MARTES: TORTITAS", icono: "cake", color: "#F59E0B", t0: "martes", t1: ["miercoles", -0.05] },
    { tipo: "pildora", ...DIA, texto: "MIÉRCOLES: YOGUR", icono: "bowl-food", color: "#3BA4F6", t0: "miercoles", t1: ["jueves", -0.05] },
    { tipo: "pildora", ...DIA, texto: "JUEVES: ¿CAFÉ?", icono: "coffee", color: "#B7794A", t0: "jueves", t1: ["viernes", -0.05], size: 44 },
    { tipo: "pildora", x: 6040, y: 1040, texto: "VIERNES…", icono: "eyes", color: "#6366F1", t0: "viernes", t1: ["pizza", -0.05], size: 48 },
    { tipo: "pildora", x: 6040, y: 1040, texto: "VIERNES: PIZZA", icono: "pizza", color: "#EF4444", t0: "pizza", t1: ["recuerda", -0.05], size: 46 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "recuerda", hasta: "y2", cierra: ["y2", -0.3], titulo: "RECUERDA", iconoTitulo: "lightbulb",
    filas: [
      { t: "complementa", icono: "plus-circle", color: "#22C55E", texto: "COMPLEMENTA", size: 56 },
      { t: "sustituye", icono: "prohibit", color: "#EF4444", texto: "NO SUSTITUYE", size: 56 },
      { t: "dieta", icono: "fork-knife", color: "#F59E0B", texto: "UNA DIETA VARIADA", size: 54 },
    ],
  },
  cta: { t: ["y2", -0.05], siguenos: "comenta", x: 5990, y: 810, titulo: "¿DÓNDE LA ECHAS TÚ?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡en la avena!" },

  sfx: [
    ["lunes", "whoosh-3", -18, "corte"],
    ["batido", "pop-2", -14, "batido"],
    ["martes", "pop-2", -14, "tortitas"],
    ["miercoles", "pop-2", -14, "yogur"],
    ["jueves", "pop-2", -14, "café"],
    ["cafe", "boing", -15, "¿café?"],
    ["viernes", "whoosh-3", -18, "corte"],
    ["pizza", "boing", -12, "¡pizza!"],
    ["recuerda", "pop-1", -11, "recuerda"],
    ["complementa", "pop-2", -14, "fila"],
    ["sustituye", "pop-2", -14, "fila"],
    ["dieta", "pop-2", -14, "fila"],
    [["y2", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
