// Vídeo viral 20: «La creatina responde: ¿con qué la mezclo?». Con agua, zumo o el batido; mezclarla y beberla
// al momento (disuelta, con las horas, se degrada a creatinina); la hora importa menos que tomarla cada día.
export default {
  numero: 20,
  palabras: {
    que1: ["Que", 1], mezclas: ["mezclas"], con2: ["Con", 2], agua: ["agua"], zumo: ["zumo"], batido: ["batido"], eso: ["Eso"],
    mezclame: ["mézclame"], momento: ["momento"], disuelta: ["Disuelta"], estropeando: ["estropeando"], y2: ["Y", 2],
    importante: ["importante"], cada: ["cada"], otra: ["Otra"], comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["mezclas", "agua", "zumo", "batido", "momento", "horas", "importante", "dia", "comentarios"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["con2", -0.15], 6022, 1168, 1.27, "s"],
    [["con2", 0.3], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6130]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["con2", 0], "cruzados"], [["con2", 0.3], "reposo", "io"], [["batido", -0.1], "reposo"], [["batido", 0.15], "batido", "back"]],
      gesto: [[0, "ceja"], ["agua", "neutro"], ["batido", "sonrisa"], ["momento", "orgullo"], ["estropeando", "wow"], ["y2", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["batido", 0.4, -0.7], ["y2", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["mezclas", "cada"],
      emo: [[0, "alegre"], ["agua", "feliz"], ["eso", "seria"], ["disuelta", "triste"], ["y2", "alegre"], ["cada", "feliz"]],
      brazos: [[0, "jarras"], ["mezclas", "abiertos"], ["agua", "abajo"], ["eso", "dedo"], ["disuelta", "triste"], ["y2", "abajo"], ["cada", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["batido", 1, -0.3], ["eso", 0, 0.2]],
      temblor: [[0, 0], ["estropeando", 0], [["estropeando", 0.1], 0.4], [["y2", 0], 0.4], [["y2", 0.2], 0]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["con2", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Con qué mezclo", "la creatina?"], size: 56, w: 620 },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "batido" },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "con2", hasta: "otra", cierra: ["otra", -0.3], titulo: "CÓMO MEZCLARME", iconoTitulo: "drop",
    filas: [
      { t: "agua", icono: "drop", color: "#3D8BFF", texto: "AGUA, ZUMO O TU BATIDO", size: 52 },
      { t: "mezclame", icono: "timer", color: "#1D6BFF", texto: "MÉZCLALA Y BÉBELA YA", size: 54 },
      { t: "estropeando", icono: "warning", color: "#F59E0B", texto: "DISUELTA, SE ESTROPEA", size: 54 },
      { t: "cada", icono: "calendar-check", color: "#22C55E", texto: "LO IMPORTANTE: CADA DÍA", size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comentarios", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿con café?" },

  sfx: [
    ["con2", "pop-1", -11, "tarjeta"],
    ["agua", "pop-2", -14, "fila agua"],
    ["batido", "pop-3", -14, "el batido"],
    ["mezclame", "pop-2", -14, "fila mézclala"],
    ["estropeando", "boing", -15, "se estropea"],
    ["cada", "pop-1", -13, "fila cada día"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
