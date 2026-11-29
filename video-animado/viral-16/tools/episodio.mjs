// Vídeo viral 16: «La creatina responde: ¿hay que hacer fase de carga?».
// Datos: la carga típica son unos 20 g al día durante 5-7 días y llena antes el músculo; con 3 g al día se llega
// al mismo nivel en unas 4 semanas (Hultman y cols., 1996). Lo importante es tomarla todos los días.
export default {
  numero: 16,
  palabras: {
    que1: ["Que", 1], carga1: ["carga", 1], te: ["Te"], la: ["La"], veinte: ["veinte"], semana: ["semana"], llenas: ["Llenas"],
    pero: ["Pero"], tres: ["tres"], llegas: ["llegas"], cuatro: ["cuatro"], sin: ["Sin"], cacitos: ["cacitos"], lo2: ["Lo", 2],
    importante: ["importante"], todos: ["todos"], otra: ["Otra"], comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["carga", "veinte", "semana", "musculo", "tres", "semanas", "cacitos", "importante", "dias", "comentarios"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["la", -0.15], 6022, 1168, 1.27, "s"],
    [["la", 0.35], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6130]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["la", 0], "cruzados"], [["la", 0.3], "reposo", "io"], [["veinte", -0.1], "reposo"], [["veinte", 0.15], "batido", "back"],
        [["llenas", 0.2], "batido"], [["llenas", 0.45], "reposo", "io"], [["tres", -0.1], "reposo"], [["tres", 0.15], "batido", "back"], [["importante", 0], "batido"], [["importante", 0.25], "flexR", "back"]],
      gesto: [[0, "ceja"], ["veinte", "wow"], ["tres", "sonrisa"], ["importante", "orgullo"]],
      mira: [[0, 0.4, 0.2], ["veinte", 0.4, -0.7], ["tres", 0.4, -0.7], ["importante", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["cacitos", "todos"],
      emo: [[0, "seria"], ["veinte", "sorpresa"], ["llenas", "alegre"], ["pero", "seria"], ["llegas", "alegre"], ["cacitos", "feliz"], ["lo2", "seria"], ["todos", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["la", "dedo"], ["veinte", "abiertos"], ["llenas", "abajo"], ["tres", "dedo"], ["cacitos", "arriba"], ["lo2", "dedo"], ["todos", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["veinte", 1, -0.3], ["tres", 1, -0.3], ["lo2", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["la", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Hay que hacer", "fase de carga?"], size: 56, w: 600 },
    { tipo: "cacitos", quien: "flaco", t0: "veinte", t1: ["llenas", 0.2], n: 4, color: "#FFFFFF", dx: 80, dy: -270, dt: 0.12 },
    { tipo: "cacitos", quien: "flaco", t0: "tres", t1: ["importante", 0], n: 1, color: "#FFFFFF", dx: 60, dy: -270 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "la", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿CARGA O SIN CARGA?", iconoTitulo: "hourglass",
    filas: [
      { t: "veinte", icono: "lightning", color: "#F59E0B", texto: "CARGA: ~20 G/DÍA, 1 SEMANA", size: 50 },
      { t: "tres", icono: "jar", color: "#1D6BFF", texto: ["3 G AL DÍA:", "MISMO NIVEL EN ~4 SEMANAS"], size: 52 },
      { t: "importante", icono: "calendar-check", color: "#22C55E", texto: ["LO IMPORTANTE:", "TODOS LOS DÍAS"], size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comentarios", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿antes o después?" },

  sfx: [
    ["la", "pop-1", -11, "tarjeta"],
    ["veinte", "pop-2", -14, "fila carga"],
    ...[0, 0.12, 0.24, 0.36].map((d) => [["veinte", d], "pop-3", -16, "cacito"]),
    ["tres", "pop-2", -14, "fila 3 g"],
    ["cacitos", "boing", -16, "menos cacitos"],
    ["importante", "pop-1", -13, "fila todos los días"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
