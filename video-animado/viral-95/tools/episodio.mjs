// Vídeo viral 95: «La creatina responde: ¿Por qué se me apelmaza?» (lo pidió la llamada del vídeo 90).
// Por la humedad: si la dejas abierta o metes la cuchara mojada, se hace piedra. Truco: cierra bien la tapa, cuchara seca
// y guárdala en un sitio fresco y seco. ¿Ya hay grumos? Deshazlos con la cuchara y mira la fecha de la etiqueta.
// Sin promesas de salud.
const BX = 5820; // el bote, en la encimera
const C1 = [6050, 1170, 1.15];
const CB = [5860, 1290, 1.3];
const CT = [6050, 1060, 0.95];
const CG = [6050, 1250, 1.0];

export default {
  numero: 95,
  palabras: {
    apelmazo: ["apelmazo"], humedad: ["humedad"], dejas: ["dejas"], abierta: ["abierta"], cuchara1: ["cuchara", 1], mojada: ["mojada"],
    piedra: ["piedra"], truco: ["Truco"], cierra: ["cierra"], cuchara2: ["cuchara", 2], fresco: ["fresco"], ya: ["Ya"], grumos: ["grumos"],
    deshazlos: ["Deshazlos"], fecha: ["fecha"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["apelmazo", "humedad", "abierta", "cuchara", "mojada", "piedra", "truco", "cierra", "tapa", "seca", "fresco", "seco", "grumos", "deshazlos",
    "fecha", "etiqueta", "duda", "comenta"],

  cam: [
    [0, C1[0], C1[1], C1[2]],
    [["humedad", -0.02], C1[0] + 2, C1[1] - 4, C1[2] * 1.035, "s"],
    [["humedad", 0], CB[0], CB[1], CB[2], "step"],
    [["truco", -0.02], CB[0], CB[1] - 6, CB[2] * 1.04, "s"],
    [["truco", 0], CT[0], CT[1] + 190, 1.0, "step"],
    [["truco", 0.35], CT[0], CT[1], CT[2], "io3"],
    [["ya", -0.02], CT[0], CT[1] - 2, CT[2] * 1.005, "s"],
    [["ya", 0], CG[0], CG[1], CG[2], "step"],
    [["otra", -0.3], CG[0], CG[1] - 4, CG[2] * 1.03, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],
  sacudidas: [["piedra", 0.05, 3]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6360]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["truco", 0], "reposo"], [["truco", 0.2], "explica", "back"], [["ya", -0.02], "explica"], [["ya", 0], "reposo"],
        [["deshazlos", 0], "reposo"], [["deshazlos", 0.2], "dedo", "back"], [["otra", 0], "dedo"], [["otra", 0.2], "reposo", "io"]],
      gesto: [[0, "ceja"], ["humedad", "neutro"], ["piedra", "wow"], ["truco", "sonrisa"], ["grumos", "ceja"], ["deshazlos", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["truco", 0.4, 0.1], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: BX, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["humedad", "fresco"],
      emo: [[0, "sorpresa"], ["humedad", "seria"], ["abierta", "enfadada"], ["mojada", "triste"], ["piedra", "enfadada"], ["truco", "alegre"], ["fresco", "feliz"],
        ["ya", "seria"], ["deshazlos", "alegre"], ["fecha", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["humedad", "dedo"], ["dejas", "senala"], ["cuchara1", "izq"], ["piedra", "abajo"], ["truco", "dedo"], ["cierra", "posa"],
        ["fresco", "arriba"], ["ya", "jarras"], ["deshazlos", "dedo"], ["fecha", "posa"], ["otra", "saludo"]],
      temblor: [[0, 0], [["piedra", 0], 0], [["piedra", 0.05], 0.8], [["truco", -0.1], 0.8], ["truco", 0]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["humedad", 0, 0.2], ["dejas", 1, 0.3], ["truco", 0, 0.2]],
    },
    ...[[5600, 1250], [6040, 1230], [5610, 1400]].map(([x, y]) => ({ tipo: "icono", x, y, icono: "drop", color: "#60A5FA", size: 66, deco: true, t0: "humedad", t1: ["truco", -0.05] })),
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["humedad", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Por qué se me", "apelmaza?"], size: 56, w: 680 },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "LA HUMEDAD", icono: "drop", color: "#3D7BD9", t0: "humedad", t1: ["abierta", -0.05], size: 46, w: 480 },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "TAPA ABIERTA", icono: "warning", color: "#F59E0B", t0: "abierta", t1: ["cuchara1", -0.05], size: 46, w: 540 },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "CUCHARA MOJADA", icono: "drop", color: "#3D7BD9", t0: "cuchara1", t1: ["piedra", -0.05], size: 46, w: 620 },
    { tipo: "pildora", x: CB[0], y: 1030, texto: "¡ME HAGO PIEDRA!", icono: "cube", color: "#6B7280", t0: "piedra", t1: ["truco", -0.05], size: 46, w: 640 },
    { tipo: "pildora", x: CG[0], y: 1030, texto: "¿YA HAY GRUMOS?", icono: "circles-three", color: "#6B7280", t0: "grumos", t1: ["deshazlos", -0.05], size: 52, w: 640 },
    { tipo: "pildora", x: CG[0], y: 1030, texto: "DESHAZLOS", icono: "hand-fist", color: "#16A34A", t0: "deshazlos", t1: ["fecha", -0.05], size: 52, w: 480 },
    { tipo: "pildora", x: CG[0], y: 1030, texto: "MIRA LA FECHA", icono: "calendar-check", color: "#3D7BD9", t0: "fecha", t1: ["otra", -0.05], size: 52, w: 580 },
  ],
  tarjeta: {
    x: 5550, y: 560, w: 1000, t0: "truco", hasta: "ya", cierra: ["ya", -0.3], titulo: "TRUCO", iconoTitulo: "lightbulb",
    filas: [
      { t: "cierra", icono: "lock-simple", color: "#1D6BFF", texto: "CIERRA BIEN LA TAPA", size: 50 },
      { t: "cuchara2", icono: "sun", color: "#F59E0B", texto: "CUCHARA SECA", size: 52 },
      { t: "fresco", icono: "snowflake", color: "#06B6D4", texto: "SITIO FRESCO Y SECO", size: 50 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿cuánto me dura un bote?" },

  sfx: [
    ["humedad", "whoosh-3", -17, "corte"],
    [["humedad", 0.05], "pop-3", -15, "gotas"],
    ["abierta", "pop-2", -14, "tapa abierta"],
    ["cuchara1", "pop-2", -14, "cuchara mojada"],
    [["piedra", 0.05], "golpe-madera", -12, "piedra"],
    [["truco", 0.1], "pop-1", -11, "tarjeta"],
    ["cierra", "pop-2", -14, "fila tapa"],
    ["cuchara2", "pop-2", -14, "fila cuchara"],
    ["fresco", "campanilla", -15, "fila fresco y seco"],
    ["ya", "whoosh-3", -18, "corte"],
    ["grumos", "boing", -15, "grumos"],
    ["deshazlos", "pop-3", -14, "deshazlos"],
    ["fecha", "pop-2", -14, "fecha"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
