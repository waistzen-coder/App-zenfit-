// Vídeo viral 46: «La creatina responde: ¿hay que descansar de tomarla?». No hace falta hacer ciclos ni parar
// unas semanas: tómala cada día, también los días que no entrenas; lo que cuenta es la constancia (3 g al día, la
// cantidad de la declaración autorizada de la UE). Dudas de salud: pregunta a tu médico. Sin promesas.
export default {
  numero: 46,
  palabras: {
    que1: ["Que", 1], descansar: ["descansar"], te: ["Te"], no1: ["No", 1], ciclos: ["ciclos"], semanas: ["semanas"], tomame: ["Tómame"],
    cada: ["cada"], tambien: ["también"], entrenas: ["entrenas"], lo2: ["Lo", 2], constancia: ["constancia"], tres: ["tres"],
    dudas: ["dudas"], salud: ["salud"], pregunta: ["pregunta"], medico: ["médico"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["descansar", "ciclos", "semanas", "dia", "entrenas", "constancia", "tres", "gramos", "salud", "medico", "comenta"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["no1", -0.15], 6022, 1168, 1.27, "s"],
    [["no1", 0.35], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6130]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["no1", 0], "cruzados"], [["no1", 0.3], "reposo", "io"], [["tomame", -0.1], "reposo"], [["tomame", 0.15], "batido", "back"],
        [["entrenas", 0], "batido"], [["entrenas", 0.2], "reposo", "io"], [["tres", -0.1], "reposo"], [["tres", 0.15], "flexR", "back"], [["dudas", 0], "flexR"], [["dudas", 0.25], "reposo", "io"]],
      gesto: [[0, "ceja"], ["ciclos", "wow"], ["tomame", "sonrisa"], ["entrenas", "orgullo"], ["dudas", "neutro"], ["medico", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["tomame", 0.4, -0.7], ["entrenas", 0.3, 0.1], ["tres", 0.4, -0.7], ["dudas", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["tomame", "tres"],
      emo: [[0, "seria"], ["te", "alegre"], ["ciclos", "seria"], ["tomame", "feliz"], ["entrenas", "alegre"], ["constancia", "seria"], ["tres", "feliz"], ["dudas", "seria"], ["medico", "alegre"]],
      brazos: [[0, "jarras"], ["te", "dedo"], ["ciclos", "abiertos"], ["tomame", "arriba"], ["entrenas", "abajo"], ["constancia", "dedo"], ["tres", "arriba"], ["dudas", "abiertos"], ["medico", "dedo"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["ciclos", 1, -0.3], ["tomame", 1, -0.3], ["dudas", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["no1", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Hay que descansar", "de tomarla?"], size: 56, w: 680 },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "tomame", t1: "dudas" },
    { tipo: "icono", quien: "flaco", dx: 0, dy: -250, icono: "couch", color: "#8B5CF6", size: 120, t0: "entrenas", t1: ["lo2", -0.05] },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "no1", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿HAY QUE DESCANSAR?", iconoTitulo: "hourglass",
    filas: [
      { t: "ciclos", icono: "x-circle", color: "#EF4444", texto: "SIN CICLOS NI PAUSAS", size: 54 },
      { t: "cada", icono: "calendar-check", color: "#22C55E", texto: "CADA DÍA, ENTRENES O NO", size: 50 },
      { t: "tres", icono: "jar", color: "#1D6BFF", texto: "CONSTANCIA: 3 G AL DÍA", size: 52 },
      { t: "pregunta", icono: "stethoscope", color: "#8B5CF6", texto: "PREGUNTA A TU MÉDICO", size: 52 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con el pre-entreno?" },

  sfx: [
    ["no1", "pop-1", -11, "tarjeta"],
    ["ciclos", "pop-2", -14, "fila ciclos"],
    ["cada", "pop-2", -14, "fila cada día"],
    ["entrenas", "pop-3", -15, "sofá"],
    ["tres", "pop-2", -14, "fila constancia"],
    ["pregunta", "pop-2", -14, "fila médico"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
