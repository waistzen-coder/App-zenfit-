// Vídeo viral 3: «La creatina responde: ¿deja calvo?». Formato de responder a un comentario.
// Datos: estudio de 2009 en jugadores de rugby (subió la DHT; no midió el pelo) y ensayo aleatorizado de
// 12 semanas publicado en 2025 (JISSN): ni más DHT ni cambios en el pelo frente a placebo.
// Un momento se escribe "clave" (cuándo empieza esa palabra), ["clave", desfase en s] o un número.
export default {
  numero: 3,
  palabras: {
    que1: ["Que", 1], calvo: ["calvo"], yo: ["Yo"], todo: ["Todo"], estudio: ["estudio"], jugadores: ["jugadores"],
    rugby: ["rugby"], subio: ["Subió"], dht: ["DHT", 1], nadie: ["nadie"], midieron: ["midieron"], doce: ["doce"],
    ni1: ["Ni", 1], menos: ["menos"], si2: ["Si", 2], genetica: ["genética"], abuelo: ["abuelo"], que2: ["Qué", 2],
    comentarios: ["comentarios"], fin: ["comentarios", 1, "fin"],
  },
  clave: ["calvo", "estudio", "rugby", "hormona", "pelo", "semanas", "genetica", "abuelo", "comentarios"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["todo", -0.15], 6022, 1168, 1.27, "s"],
    [["todo", 0.35], 5990, 1065, 0.95, "io3"],
    [["si2", -0.25], 5990, 1065, 0.96, "s"],
    [["si2", 0.2], 6080, 1170, 1.1, "io3"],
    [["que2", -0.3], 6080, 1170, 1.12, "s"],
    [["que2", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["yo", 0.05, 6], ["abuelo", 0.1, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6130]],
      face: [[0, -1], [["abuelo", 0], 1], [["que2", 0], -1]],
      pose: [[0, "cruzados"], [["todo", 0], "cruzados"], [["todo", 0.3], "reposo", "io"], [["ni1", 0], "reposo"], [["ni1", 0.25], "flexR", "back"], [["si2", 0], "flexR"], [["si2", 0.3], "reposo", "io"]],
      gesto: [[0, "pena"], ["todo", "neutro"], ["nadie", "ceja"], ["ni1", "orgullo"], ["abuelo", "wow"], ["que2", "sonrisa"]],
      mira: [[0, 0.3, -0.8], ["todo", 0.8, 0.2], ["ni1", 0.3, 0], ["abuelo", 0.9, 0], ["que2", 0.3, 0.1]],
    },
    antonio: {
      m: 0.2,
      x: [[0, 6750], [["abuelo", -0.75], 6750], [["abuelo", 0.05], 6370, "o"]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["abuelo", 0.1], "reposo"], [["abuelo", 0.35], "cruzados", "io"]],
      gesto: [[0, "ceja"], [["abuelo", 0.3], "serio"], ["que2", "sonrisa"]],
      mira: [[0, 0.8, 0]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["yo", "ni1"],
      emo: [[0, "enfadada"], ["todo", "seria"], ["nadie", "aburrida"], ["midieron", "alegre"], ["ni1", "feliz"], ["si2", "alegre"], ["abuelo", "feliz"], ["que2", "alegre"]],
      brazos: [[0, "jarras"], ["todo", "dedo"], ["nadie", "abiertos"], ["midieron", "dedo"], ["ni1", "arriba"], ["si2", "abajo"], ["abuelo", "senala"], ["que2", "saludo"]],
      saluda: [[["que2", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["abuelo", 1, -0.2], ["que2", 0, 0.2]],
      temblor: [[0, 0.5], [["yo", 0.2], 0.5], [["todo", 0], 0]],
    },
    { tipo: "comentario", x: 6020, y: 880, t0: -1, t1: ["todo", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿La creatina", "deja calvo?"], size: 58, w: 560 },
    { tipo: "pildora", quien: "flaco", dx: 0, dy: -260, texto: "ES GENÉTICA", icono: "dna", color: "#D946EF", t0: "genetica", t1: ["que2", -0.1], size: 50 },
  ],
  tarjeta: {
    x: 5490, y: 549, w: 1000, t0: "todo", hasta: "si2", cierra: ["si2", -0.2], titulo: "LO QUE DICEN LOS ESTUDIOS", iconoTitulo: "magnifying-glass",
    filas: [
      { t: "jugadores", icono: "users-three", color: "#1D6BFF", texto: "2009 · JUGADORES DE RUGBY", size: 52 },
      { t: "dht", icono: "dna", color: "#D946EF", texto: "SUBIÓ LA DHT (UNA HORMONA)", size: 50 },
      { t: "nadie", icono: "question", color: "#F59E0B", texto: "¿Y EL PELO? NADIE LO MIRÓ", size: 50 },
      { t: "midieron", icono: "calendar-check", color: "#22C55E", texto: "2025 · 12 SEMANAS MIDIENDO", size: 50 },
      { t: "ni1", icono: "check-circle", color: "#22C55E", texto: "NI MÁS DHT, NI MENOS PELO", size: 52 },
    ],
  },
  cta: { t: ["que2", -0.05], siguenos: "comentarios", x: 5990, y: 854, titulo: "¿QUÉ MÁS QUIERES SABER?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿retiene líquidos?" },

  sfx: [
    ["yo", "boing", -15, "¿yo?"],
    ["todo", "pop-1", -11, "tarjeta de los estudios"],
    ["jugadores", "pop-2", -14, "fila rugby"],
    ["dht", "pop-3", -14, "fila DHT"],
    ["nadie", "pop-2", -14, "fila pelo"],
    ["midieron", "pop-3", -14, "fila 2025"],
    ["ni1", "pop-1", -12, "fila resultado"],
    [["ni1", 0.1], "choque-manos", -14, "¡bien!"],
    ["genetica", "pop-3", -13, "es genética"],
    [["abuelo", -0.7], "whoosh-2", -16, "llega el abuelo"],
    [["abuelo", 0.05], "boing", -15, "el abuelo"],
    [["que2", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
