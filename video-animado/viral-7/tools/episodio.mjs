// Vídeo viral 7: «La creatina responde: ¿es un esteroide?». Formato de responder a un comentario.
// Datos: el cuerpo fabrica creatina (alrededor de 1 g al día) a partir de aminoácidos; está en la carne y el
// pescado; no es una hormona; no está prohibida por la Agencia Mundial Antidopaje. Declaración autorizada en la UE:
// con 3 g al día, mejora el rendimiento en series sucesivas de ejercicios cortos y de alta intensidad.
export default {
  numero: 7,
  palabras: {
    que1: ["Que", 1], esteroide: ["esteroide"], perdona: ["Perdona"], tu: ["Tu"], fabrica: ["fabrica"], gramo: ["gramo"],
    y1: ["Y", 1], carne: ["carne"], no1: ["No", 1], hormona: ["hormona"], ni: ["Ni"], y3: ["Y", 3], prohibida: ["prohibida"],
    con: ["Con"], tres: ["tres"], rendir: ["rendir"], esfuerzos: ["esfuerzos"], que2: ["Qué", 2], comentarios: ["comentarios"],
    fin: ["comentarios", 1, "fin"],
  },
  clave: ["esteroide", "cuerpo", "carne", "hormona", "prohibida", "gramos", "intensos", "comentarios"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["tu", -0.15], 6022, 1168, 1.27, "s"],
    [["tu", 0.35], 5990, 1040, 0.9, "io3"],
    [["que2", -0.3], 5990, 1040, 0.91, "s"],
    [["que2", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["perdona", 0.05, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6130]],
      face: [[0, -1]],
      pose: [[0, "telefono"], [["tu", -0.1], "telefono"], [["tu", 0.2], "reposo", "io"], [["rendir", -0.1], "reposo"], [["rendir", 0.15], "flexR", "back"], [["que2", -0.1], "flexR"], [["que2", 0.2], "reposo", "io"]],
      gesto: [[0, "neutro"], ["esteroide", "wow"], ["tu", "ceja"], ["prohibida", "sonrisa"], ["rendir", "orgullo"], ["que2", "sonrisa"]],
      mira: [[0, 0.4, 0.6], ["esteroide", 0.8, 0.2], ["tu", 0.8, 0.2], ["rendir", 0.3, 0], ["que2", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["perdona", "prohibida", "rendir"],
      emo: [[0, "enfadada"], ["tu", "seria"], ["carne", "alegre"], ["hormona", "seria"], ["prohibida", "feliz"], ["con", "alegre"], ["que2", "alegre"]],
      brazos: [[0, "jarras"], ["tu", "dedo"], ["carne", "abiertos"], ["no1", "jarras"], ["prohibida", "arriba"], ["con", "dedo"], ["rendir", "posa"], ["que2", "saludo"]],
      saluda: [[["que2", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["rendir", 1, -0.2], ["que2", 0, 0.2]],
      temblor: [[0, 0.5], [["perdona", 0.3], 0.5], [["tu", 0], 0]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["tu", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿La creatina es", "un esteroide?"], size: 56, w: 600 },
    { tipo: "prop", que: "movil", quien: "flaco", t0: -1, t1: ["tu", 0.1] },
    { tipo: "rayos", quien: "flaco", dy: 140, t0: "rendir", t1: ["que2", -0.2] },
  ],
  tarjeta: {
    x: 5470, y: 496, w: 1040, t0: "tu", hasta: "que2", cierra: ["que2", -0.3], titulo: "LO QUE SOY DE VERDAD", iconoTitulo: "dna",
    filas: [
      { t: "fabrica", icono: "dna", color: "#D946EF", texto: "TU CUERPO ME FABRICA", size: 56 },
      { t: "carne", icono: "fork-knife", color: "#D97706", texto: "EN CARNE Y PESCADO", size: 56 },
      { t: "hormona", icono: "x-circle", color: "#EF4444", texto: "NO SOY UNA HORMONA", size: 56 },
      { t: "prohibida", icono: "seal-check", color: "#22C55E", texto: "NO ESTOY PROHIBIDA", size: 56 },
      { t: "tres", icono: "lightning", color: "#F59E0B", texto: ["3 G/DÍA: RINDES MÁS EN", "ESFUERZOS CORTOS E INTENSOS"], size: 52 },
    ],
  },
  cta: { t: ["que2", -0.05], siguenos: "comentarios", x: 5990, y: 854, titulo: "¿QUÉ MÁS QUIERES SABER?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿con zumo o con agua?" },

  sfx: [
    ["perdona", "boing", -15, "¿perdona?"],
    ["tu", "pop-1", -11, "tarjeta"],
    ["fabrica", "pop-2", -14, "fila cuerpo"],
    ["carne", "pop-3", -14, "fila carne"],
    ["hormona", "pop-2", -14, "fila hormona"],
    ["prohibida", "pop-3", -14, "fila deporte"],
    [["prohibida", 0.1], "choque-manos", -14, "¡bien!"],
    ["tres", "pop-1", -12, "fila 3 g"],
    ["rendir", "punch", -14, "saca bíceps"],
    [["que2", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
