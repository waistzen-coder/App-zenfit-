// Vídeo viral 12: «La creatina responde: ¿solo para hombres?». Con Marta. El contenido sobre creatina crece
// sobre todo entre mujeres. Lo autorizado no distingue entre hombres y mujeres: con 3 g al día, más rendimiento
// en series sucesivas de ejercicios cortos y de alta intensidad. Ganar mucho músculo cuesta años de entreno.
export default {
  numero: 12,
  palabras: {
    que1: ["Que", 1], hombres: ["hombres"], pero: ["Pero"], tu: ["Tu"], musculo: ["músculo"], chica: ["chica"],
    dosis: ["dosis"], tres: ["tres"], y: ["Y"], rendimiento: ["rendimiento"], ponerte: ["Ponerte"], enorme: ["enorme"],
    anos: ["años"], cacito: ["cacito"], cada: ["Cada"], chicas: ["chicas"], otra: ["Otra"], comentarios: ["comentarios"],
    fin: ["comentarios", 1, "fin"],
  },
  clave: ["hombres", "musculo", "chica", "dosis", "gramos", "intensos", "enorme", "anos", "chicas", "comentarios"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["tu", -0.15], 6022, 1168, 1.27, "s"],
    [["tu", 0.3], 6080, 1170, 1.15, "io3"],
    [["dosis", -0.3], 6080, 1170, 1.16, "s"],
    [["dosis", 0.2], 5990, 1040, 0.9, "io3"],
    [["ponerte", -0.2], 5990, 1040, 0.91, "s"],
    [["ponerte", 0.2], 6100, 1060, 0.9, "io3"],
    [["cada", -0.2], 6100, 1060, 0.91, "s"],
    [["cada", 0.2], 6050, 1170, 1.2, "io3"],
    [["otra", -0.25], 6050, 1170, 1.22, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["pero", 0.05, 5]],

  actores: {
    marta: {
      m: 0.1,
      x: [[0, 6130]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["tu", 0], "cruzados"], [["tu", 0.25], "brazos", "io"], [["rendimiento", -0.1], "brazos"], [["rendimiento", 0.15], "flexR", "back"],
        [["ponerte", -0.1], "flexR"], [["ponerte", 0.15], "miedo", "back"], [["anos", 0], "miedo"], [["anos", 0.25], "reposo", "io"], [["chicas", -0.1], "reposo"], [["chicas", 0.15], "flex", "back"], [["otra", 0], "flex"], [["otra", 0.25], "reposo", "io"]],
      gesto: [[0, "ceja"], ["tu", "neutro"], ["rendimiento", "orgullo"], ["ponerte", "miedo"], ["anos", "sonrisa"], ["chicas", "orgullo"], ["otra", "sonrisa"]],
      mira: [[0, 0.5, 0.2], ["tu", 0.8, 0.2], ["ponerte", 0.3, -0.8], ["anos", 0.8, 0.2], ["chicas", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["pero", "rendimiento", "chicas"],
      emo: [[0, "enfadada"], ["tu", "seria"], ["dosis", "alegre"], ["ponerte", "sorpresa"], ["anos", "alegre"], ["chicas", "feliz"], ["otra", "alegre"]],
      brazos: [[0, "jarras"], ["tu", "dedo"], ["dosis", "abajo"], ["rendimiento", "arriba"], ["ponerte", "abiertos"], ["anos", "dedo"], ["chicas", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["tu", 1, -0.2], ["ponerte", 1, -0.4], ["anos", 0, 0.2], ["chicas", 1, -0.2], ["otra", 0, 0.2]],
      temblor: [[0, 0.5], [["pero", 0.3], 0.5], [["tu", 0], 0]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["tu", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿La creatina es solo", "para hombres?"], size: 52, w: 660 },
    { tipo: "nube", quien: "marta", mini: "marta_mini", gag: "gigante", t0: "enorme", t1: ["anos", 0.1], dx: 0, dy: -105 },
    { tipo: "pildora", quien: "marta", dx: -60, dy: -250, texto: "AÑOS, NO UN CACITO", icono: "calendar-check", color: "#22C55E", t0: "anos", t1: ["cada", -0.05], size: 44 },
    { tipo: "pildora", quien: "marta", dx: -60, dy: -250, texto: "CADA VEZ MÁS CHICAS", icono: "trend-up", color: "#1D6BFF", t0: "chicas", t1: ["otra", -0.1], size: 44 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "dosis", hasta: "ponerte", cierra: ["ponerte", -0.2], titulo: "IGUAL QUE EN ELLOS", iconoTitulo: "users-three",
    filas: [
      { t: "dosis", icono: "jar", color: "#1D6BFF", texto: "MISMA DOSIS: 3 G AL DÍA", size: 54 },
      { t: "rendimiento", icono: "lightning", color: "#F59E0B", texto: ["MÁS RENDIMIENTO EN", "ESFUERZOS CORTOS E INTENSOS"], size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comentarios", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si entreno en casa?" },

  sfx: [
    ["pero", "boing", -15, "¡pero bueno!"],
    ["dosis", "pop-1", -11, "tarjeta"],
    ["rendimiento", "pop-2", -14, "fila rendimiento"],
    [["rendimiento", 0.15], "punch", -15, "bíceps"],
    ["enorme", "pop-2", -12, "se imagina enorme"],
    [["enorme", 0.45], "disco-metal", -13, "gigante"],
    ["anos", "pop-3", -14, "años"],
    ["chicas", "pop-1", -13, "cada vez más chicas"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comentarios", 0.1], "pop-1", -13, "la mano"],
    [["comentarios", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
