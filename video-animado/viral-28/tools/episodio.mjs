// Vídeo viral 28: «La creatina responde: ¿caduca?». La fecha del bote es la que manda; en polvo y bien guardada
// es muy estable; cerrada, en sitio fresco y seco; si hace bultos, es la humedad. Remate: si te sobra mucho, es
// que no la tomas cada día.
export default {
  numero: 28,
  palabras: {
    que1: ["Que", 1], caduco: ["caduco"], buena: ["Buena"], mira: ["Mira"], fecha: ["fecha"], manda: ["manda"], polvo: ["polvo"],
    estable: ["estable"], guardame: ["Guárdame"], cerrada: ["cerrada"], seco: ["seco"], bultos: ["bultos"], humedad: ["humedad"],
    cierrame: ["ciérrame"], y6: ["Y", 1], sobra: ["sobra"], tomas: ["tomas"], cada: ["cada"], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["caduco", "fecha", "manda", "estable", "cerrada", "seco", "bultos", "humedad", "sobra", "dia", "comenta"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["mira", -0.15], 6022, 1168, 1.27, "s"],
    [["mira", 0.3], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6210]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["mira", 0], "cruzados"], [["mira", 0.3], "senala", "io"], [["manda", 0.3], "senala"], [["manda", 0.5], "reposo", "io"],
        [["sobra", -0.1], "reposo"], [["sobra", 0.15], "suplica", "back"]],
      gesto: [[0, "ceja"], ["fecha", "neutro"], ["estable", "sonrisa"], ["bultos", "wow"], ["sobra", "pena"], ["otra", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["fecha", 0.5, 0.3], ["sobra", 0.3, 0.4], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["estable", "cierrame"],
      emo: [[0, "alegre"], ["mira", "feliz"], ["estable", "feliz"], ["bultos", "seria"], ["sobra", "seria"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["caduco", "abiertos"], ["mira", "dedo"], ["polvo", "abajo"], ["estable", "arriba"], ["guardame", "abajo"], ["bultos", "dedo"], ["sobra", "jarras"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["sobra", 1, -0.2], ["otra", 0, 0.2]],
      temblor: [[0, 0], ["humedad", 0], [["humedad", 0.1], 0.4], [["cierrame", 0], 0.4], [["cierrame", 0.2], 0]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["mira", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿La creatina", "caduca?"], size: 56, w: 620 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "mira", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿CADUCA?", iconoTitulo: "calendar-check",
    filas: [
      { t: "fecha", icono: "calendar-check", color: "#1D6BFF", texto: "MANDA LA FECHA DEL BOTE", size: 50 },
      { t: "estable", icono: "check-circle", color: "#16A34A", texto: "EN POLVO: MUY ESTABLE", size: 52 },
      { t: "cerrada", icono: "lock", color: "#8B5A2B", texto: "CERRADA, FRESCA Y SECA", size: 50 },
      { t: "bultos", icono: "warning", color: "#F59E0B", texto: "¿BULTOS? ES HUMEDAD", size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si me salto un día?" },

  sfx: [
    ["mira", "pop-1", -11, "tarjeta"],
    ["fecha", "pop-2", -14, "fila fecha"],
    ["estable", "pop-3", -14, "fila estable"],
    ["cerrada", "pop-2", -14, "fila cerrada"],
    ["bultos", "pop-2", -14, "fila bultos"],
    ["humedad", "boing", -16, "humedad"],
    ["sobra", "crujido", -15, "te sobra"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
