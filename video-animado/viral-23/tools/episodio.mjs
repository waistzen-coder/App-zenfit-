// Vídeo viral 23: «La creatina responde: ¿puedo tomarla con el café?» (lo preguntaron en el vídeo 20).
// Datos: un estudio de 1996 (Vandenberghe y cols.) vio que la cafeína contrarrestaba la carga de creatina; los
// estudios posteriores no lo han confirmado de forma clara. Si el café sienta mal: al médico. Lo importante, cada día.
export default {
  numero: 23,
  palabras: {
    que1: ["Que", 1], cafe1: ["café", 1], vamos: ["Vamos"], hace: ["Hace"], estudio: ["estudio"], cafeina: ["cafeína"],
    efecto: ["efecto"], pero: ["Pero"], posteriores: ["posteriores"], confirmado: ["confirmado"], asi: ["Así"], manana: ["mañana"],
    drama: ["drama"], eso: ["Eso"], sienta: ["sienta"], medico: ["médico"], importante: ["importante"], cada: ["cada"],
    otra: ["Otra"], comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["cafe", "estudio", "cafeina", "efecto", "confirmado", "drama", "medico", "importante", "dia", "comentarios"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["hace", -0.15], 6022, 1168, 1.27, "s"],
    [["hace", 0.3], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6210]],
      face: [[0, -1]],
      pose: [[0, "batido"], [["manana", -0.1], "batido"], [["manana", 0.15], "alto", "back"], [["drama", 0.3], "alto"], [["drama", 0.5], "batido", "io"],
        [["sienta", -0.1], "batido"], [["sienta", 0.15], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["cafeina", "wow"], ["pero", "neutro"], ["asi", "sonrisa"], ["sienta", "ceja"], ["importante", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["manana", 0.4, -0.6], ["eso", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["confirmado", "cada"],
      emo: [[0, "alegre"], ["hace", "seria"], ["cafeina", "triste"], ["pero", "alegre"], ["confirmado", "feliz"], ["eso", "seria"], ["importante", "alegre"], ["cada", "feliz"]],
      brazos: [[0, "jarras"], ["vamos", "abiertos"], ["hace", "abajo"], ["cafeina", "triste"], ["pero", "abajo"], ["confirmado", "arriba"], ["asi", "abiertos"],
        ["eso", "dedo"], ["importante", "abajo"], ["cada", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["cafe1", 1, -0.2], ["hace", 0, 0.2], ["manana", 1, -0.3], ["eso", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["hace", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Puedo tomarla", "con el café?"], size: 56, w: 620 },
    { tipo: "prop", que: "taza", quien: "flaco", t0: -1 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "hace", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿CON CAFÉ?", iconoTitulo: "coffee",
    filas: [
      { t: "estudio", icono: "warning", color: "#F59E0B", texto: "UN ESTUDIO VIEJO: «NO»", size: 52 },
      { t: "confirmado", icono: "flask", color: "#1D6BFF", texto: "NO SE HA CONFIRMADO", size: 54 },
      { t: "drama", icono: "coffee", color: "#8B5A2B", texto: "CAFÉ + CREATINA: SIN DRAMA", size: 48 },
      { t: "medico", icono: "stethoscope", color: "#EF4444", texto: "¿TE SIENTA MAL? AL MÉDICO", size: 48 },
      { t: "cada", icono: "calendar-check", color: "#22C55E", texto: "LO IMPORTANTE: CADA DÍA", size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comentarios", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿caduca?" },

  sfx: [
    ["hace", "pop-1", -11, "tarjeta"],
    ["estudio", "pop-2", -14, "fila estudio"],
    ["cafeina", "boing", -16, "me quitaba el efecto"],
    ["confirmado", "pop-2", -14, "fila no confirmado"],
    ["drama", "pop-3", -14, "fila sin drama"],
    ["medico", "pop-2", -14, "fila médico"],
    ["cada", "pop-1", -13, "fila cada día"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
