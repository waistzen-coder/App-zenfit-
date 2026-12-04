// Vídeo viral 52: «La creatina responde: ¿antes o después de entrenar?». Lo importante no es la hora, es no
// olvidarse: elige un momento fijo (con el desayuno, por ejemplo) y tómala también los días de descanso; lo que
// cuenta son 3 g cada día (la cantidad de la declaración autorizada de la UE). Sin promesas.
export default {
  numero: 52,
  palabras: {
    que1: ["Que", 1], antes: ["antes"], despues: ["después"], te: ["Te"], lo1: ["Lo", 1], importante: ["importante"], hora: ["hora"],
    olvidarte: ["olvidarte"], asi: ["Así"], elige: ["elige"], fijo: ["fijo"], desayuno: ["desayuno"], y4: ["Y", 1], descanso: ["descanso"],
    tambien: ["también"], lo2: ["Lo", 2], tres: ["tres"], cada: ["cada"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["antes", "despues", "entrenar", "hora", "olvidarte", "momento", "fijo", "desayuno", "descanso", "tres", "gramos", "dia", "comenta"],

  cam: [
    [0, 6020, 1170, 1.25],
    [["lo1", -0.15], 6022, 1168, 1.27, "s"],
    [["lo1", 0.35], 5990, 1040, 0.9, "io3"],
    [["otra", -0.3], 5990, 1036, 0.93, "s"],
    [["otra", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6215]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["lo1", 0], "cruzados"], [["lo1", 0.3], "reposo", "io"], [["desayuno", -0.1], "reposo"], [["desayuno", 0.15], "batido", "back"],
        [["descanso", 0], "batido"], [["descanso", 0.2], "reposo", "io"], [["tres", -0.1], "reposo"], [["tres", 0.15], "flexR", "back"], [["otra", 0], "flexR"], [["otra", 0.25], "reposo", "io"]],
      gesto: [[0, "ceja"], ["hora", "wow"], ["elige", "sonrisa"], ["descanso", "dormido"], ["tambien", "orgullo"], ["tres", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["desayuno", 0.4, -0.7], ["descanso", 0.3, 0.1], ["tres", 0.4, -0.7], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["olvidarte", "tres"],
      emo: [[0, "seria"], ["te", "alegre"], ["hora", "seria"], ["olvidarte", "feliz"], ["elige", "alegre"], ["descanso", "seria"], ["tambien", "feliz"], ["tres", "feliz"]],
      brazos: [[0, "jarras"], ["te", "dedo"], ["hora", "abiertos"], ["olvidarte", "arriba"], ["elige", "dedo"], ["descanso", "abajo"], ["tambien", "abiertos"], ["tres", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["hora", 1, -0.3], ["desayuno", 1, -0.3], ["tres", 1, -0.3], ["otra", 0, 0.2]],
    },
    { tipo: "comentario", x: 6020, y: 925, t0: -1, t1: ["lo1", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Antes o después", "de entrenar?"], size: 56, w: 680 },
    { tipo: "prop", que: "batido", quien: "flaco", t0: "desayuno", t1: "descanso" },
    { tipo: "icono", quien: "flaco", dx: 0, dy: -250, icono: "coffee", color: "#B7794A", size: 120, t0: "desayuno", t1: ["y4", -0.05] },
    { tipo: "icono", quien: "flaco", dx: 0, dy: -250, icono: "couch", color: "#8B5CF6", size: 120, t0: "descanso", t1: ["lo2", -0.05] },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "lo1", hasta: "otra", cierra: ["otra", -0.3], titulo: "¿ANTES O DESPUÉS?", iconoTitulo: "clock",
    filas: [
      { t: "olvidarte", icono: "bell-ringing", color: "#F59E0B", texto: "LO CLAVE: NO OLVIDARLA", size: 52 },
      { t: "fijo", icono: "alarm", color: "#EF4444", texto: "UN MOMENTO FIJO", size: 54 },
      { t: "descanso", icono: "calendar-check", color: "#22C55E", texto: "TAMBIÉN EN DESCANSO", size: 52 },
      { t: "tres", icono: "jar", color: "#1D6BFF", texto: "3 G CADA DÍA", size: 54 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y si me voy de viaje?" },

  sfx: [
    ["lo1", "pop-1", -11, "tarjeta"],
    ["olvidarte", "pop-2", -14, "fila no olvidarla"],
    ["fijo", "pop-2", -14, "fila momento fijo"],
    ["desayuno", "pop-3", -15, "café"],
    ["descanso", "pop-2", -14, "fila descanso"],
    ["tres", "pop-2", -14, "fila 3 g"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
