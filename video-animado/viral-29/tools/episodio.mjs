// Vídeo viral 29: «La creatina responde: ¿y si me salto un día?» (lo preguntaron en el vídeo 28). Un día no pasa
// nada: los depósitos del músculo no se vacían de golpe; al día siguiente, los 3 g de siempre, sin tomar el doble.
// Remate: si te saltas uno cada semana, ya no es un día, es costumbre.
export default {
  numero: 29,
  palabras: {
    que1: ["Que", 1], saltarte: ["saltarte"], tranquilo: ["Tranquilo"], musculos: ["músculos"], llenos: ["llenos"], vacian: ["vacían"],
    otro: ["otro"], siguiente: ["siguiente"], tres: ["tres"], gramos: ["gramos"], no3: ["No", 2], falta: ["falta"], doble: ["doble"],
    eso: ["Eso"], saltas: ["saltas"], semana: ["semana"], costumbre: ["costumbre"], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["saltarte", "tranquilo", "llenos", "vacian", "gramos", "doble", "semana", "costumbre", "comenta"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["musculos", -0.15], 6022, 1168, 1.27, "s"],
    [["musculos", 0.3], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6210]],
      face: [[0, -1]],
      pose: [[0, "suplica"], [["tranquilo", 0], "suplica"], [["tranquilo", 0.3], "reposo", "io"], [["saltas", -0.1], "reposo"], [["saltas", 0.15], "miedo", "back"],
        [["costumbre", 0.6], "miedo"], [["costumbre", 0.9], "reposo", "io"]],
      gesto: [[0, "pena"], ["tranquilo", "sonrisa"], ["doble", "ceja"], ["saltas", "wow"], ["costumbre", "pena"], ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["saltas", 0.3, 0.4], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["tranquilo", "gramos"],
      emo: [[0, "alegre"], ["tranquilo", "feliz"], ["musculos", "alegre"], ["doble", "seria"], ["eso", "seria"], ["costumbre", "enfadada"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["saltarte", "abiertos"], ["tranquilo", "abajo"], ["llenos", "posa"], ["siguiente", "abajo"], ["gramos", "arriba"], ["doble", "dedo"],
        ["eso", "abajo"], ["saltas", "dedo"], ["costumbre", "jarras"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["saltas", 1, -0.2], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["musculos", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Y si me salto", "un día?"], size: 56, w: 620 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "musculos", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿TE SALTAS UN DÍA?", iconoTitulo: "calendar-x",
    filas: [
      { t: "vacian", icono: "battery-high", color: "#16A34A", texto: "NO SE VACÍA DE GOLPE", size: 52 },
      { t: "gramos", icono: "calendar-check", color: "#1D6BFF", texto: "SIGUE CON TUS 3 G", size: 54 },
      { t: "doble", icono: "x-circle", color: "#EF4444", texto: "SIN TOMAR EL DOBLE", size: 54 },
      { t: "costumbre", icono: "warning", color: "#F59E0B", texto: "CADA SEMANA = COSTUMBRE", size: 50 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿cuánto tarda en notarse?" },

  sfx: [
    ["tranquilo", "pop-3", -14, "tranquilo"],
    ["musculos", "pop-1", -11, "tarjeta"],
    ["vacian", "pop-2", -14, "fila no se vacía"],
    ["gramos", "pop-2", -14, "fila 3 g"],
    ["doble", "pop-2", -14, "fila doble"],
    ["saltas", "boing", -15, "cada semana"],
    ["costumbre", "pop-2", -14, "fila costumbre"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
