// Vídeo viral 33: «La creatina responde: ¿cuánto tarda en hacer efecto?». Con 3 g al día los depósitos del
// músculo se llenan en unas cuatro semanas (calendario que pasa del día 1 al 28). Efecto: solo la declaración
// autorizada de la UE (rendimiento en series sucesivas de ejercicio corto e intenso). No es magia: entrenar, dieta
// variada y cada día.
export default {
  numero: 33,
  palabras: {
    que1: ["Que", 1], tardo: ["tardo"], efecto: ["efecto"], cuento: ["cuento"], tres: ["tres"], gramos: ["gramos"], musculos: ["músculos"],
    llenando: ["llenando"], cuatro: ["cuatro"], semanas: ["semanas"], tope: ["tope"], y4: ["Y", 1], hago: ["hago"], rendimiento: ["rendimiento"],
    series: ["series"], intensas: ["intensas"], magia: ["magia"], entrena: ["entrena"], variada: ["variada"], cada: ["cada"],
    otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["efecto", "gramos", "llenando", "semanas", "tope", "rendimiento", "intensas", "magia", "variada", "dia", "comenta"],

  cam: [
    [0, 5900, 1170, 1.25],
    [["y4", -0.15], 5902, 1168, 1.27, "s"],
    [["y4", 0.3], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6230]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["semanas", 0], "cruzados"], [["semanas", 0.2], "alto", "back"], [["tope", 0.6], "alto"], [["tope", 0.8], "reposo", "io"], [["entrena", 0], "reposo"], [["entrena", 0.2], "pecho", "back"], [["variada", 0], "pecho"], [["variada", 0.2], "reposo", "io"]],
      gesto: [[0, "ceja"], ["gramos", "neutro"], ["tope", "wow"], ["y4", "sonrisa"], ["magia", "ceja"], ["entrena", "esfuerzo"], ["variada", "sonrisa"]],
      mira: [[0, -0.5, 0.2], ["gramos", -0.3, -0.8], ["y4", -0.5, 0.2]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["tope", "intensas"],
      emo: [[0, "alegre"], ["llenando", "feliz"], ["tope", "feliz"], ["magia", "seria"], ["variada", "alegre"], ["cada", "feliz"]],
      brazos: [[0, "jarras"], ["efecto", "abiertos"], ["gramos", "dedo"], ["llenando", "posa"], ["tope", "arriba"], ["y4", "abajo"], ["rendimiento", "posa"], ["magia", "dedo"], ["cada", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["gramos", 1, -0.4], ["y4", 0, 0.2]],
    },
    { tipo: "comentario", x: 5900, y: 925, t0: -1, t1: ["tres", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Cuánto tarda en", "hacer efecto?"], size: 54, w: 640 },
    { tipo: "calendario", x: 6150, y: 1010, t0: "gramos", t1: ["y4", -0.05], dia0: 1, dias: [["gramos", 1], ["llenando", 7], ["semanas", 28]] },
    { tipo: "pildora", x: 5760, y: 830, texto: "3 G AL DÍA", icono: "calendar-check", color: "#1D6BFF", t0: "tres", t1: ["tope", -0.05], size: 50 },
    { tipo: "pildora", x: 5820, y: 830, texto: "~4 SEMANAS", icono: "battery-high", color: "#16A34A", t0: "tope", t1: ["y4", -0.05], size: 44 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "y4", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿QUÉ HAGO?", iconoTitulo: "lightning",
    filas: [
      { t: "rendimiento", icono: "lightning", color: "#F59E0B", texto: "MÁS RENDIMIENTO…", size: 54 },
      { t: "intensas", icono: "barbell", color: "#1D6BFF", texto: "…EN SERIES CORTAS E INTENSAS", size: 44 },
      { t: "magia", icono: "magic-wand", color: "#8B5CF6", texto: "NO ES MAGIA", size: 54 },
      { t: "variada", icono: "bowl-food", color: "#16A34A", texto: "ENTRENO + DIETA VARIADA", size: 50 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con la proteína?" },

  sfx: [
    ["tres", "pop-1", -12, "3 g"],
    ["gramos", "pop-2", -14, "calendario"],
    ["llenando", "click-1", -13, "día 7"],
    ["semanas", "click-2", -12, "día 28"],
    ["tope", "pop-3", -12, "a tope"],
    ["y4", "pop-1", -11, "tarjeta"],
    ["rendimiento", "pop-2", -14, "fila rendimiento"],
    ["intensas", "pop-2", -14, "fila series"],
    ["magia", "boing", -15, "no es magia"],
    ["variada", "pop-3", -14, "fila dieta"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
