// Tienda IRON FUEL (estilo 3D) · Nº 5: Rubén y la bebida isotónica.
// Rubén hace spinning en pleno agosto; a la media hora está seco y el agua, solo cuando se acuerda. En la tienda, el
// dependiente le saca una bebida isotónica (hidratos y electrolitos): a sorbos, mientras entrenas. Declaraciones
// autorizadas de las soluciones de hidratos y electrolitos: ayudan a mantener la resistencia en esfuerzos largos y
// mejoran la absorción del agua. Y lo de siempre: con calor, bebe antes de tener sed.
// Semana 1: la clase entera; semana 4: dos clases seguidas.
// Un momento se escribe "clave" (cuándo empieza esa palabra), ["clave", desfase en s] o un número.

const BX = 3000; // eje de los pedales de la bici, en la puerta del gimnasio
const RX = BX - 60; // Rubén sentado en el sillín
const ySentado = 1762;
const GYM = [3200, 1240, 0.92]; // la bici y el marcador de semanas a la vez
const SENTADO = { aL: -50, eL: -10, aR: 50, eR: 10 };
const BEBE = { aL: -50, eL: -10, aR: 36, eR: 118 }; // la botella a la boca

export default {
  numero: 5,
  estilo: "3d",
  palabras: {
    ruben: ["Rubén"], spinning: ["spinning"], agosto: ["agosto"], media: ["media"], seco: ["seco"], agua1: ["agua", 1], acordaba: ["acordaba"],
    asi: ["Así"], tienda: ["tienda"], dependiente: ["dependiente"], bote: ["bote"], isotonica: ["isotónica"], hidratos: ["hidratos"],
    sorbos: ["sorbos"], resistencia: ["resistencia"], largos: ["largos"], absorber: ["absorber"], siempre: ["siempre"], calor: ["calor"], sed: ["sed"],
    sem1: ["Semana", 1], clase: ["clase"], entera: ["entera"], sem4: ["Semana", 2], dos: ["dos"], seguidas: ["seguidas"],
    que: ["Qué", 2], comentarios: ["comentarios"], siguenos: ["síguenos"], fin: ["perdértelo", 1, "fin"],
  },
  clave: ["spinning", "agosto", "media", "seco", "agua", "tienda", "dependiente", "isotonica", "electrolitos", "sorbos", "resistencia", "absorber", "calor", "sed", "entera", "dos", "seguidas", "comentarios", "siguenos"],

  // [momento, x, y, zum, curva]
  cam: [
    [0, BX + 20, 1330, 1.0],
    ["media", BX + 10, 1310, 1.04, "s"],
    [["asi", 0.1], BX, 1300, 1.06, "s"],
    [["tienda", 0.0], 1320, 1250, 0.97, "io"],
    [["isotonica", -0.25], 1320, 1245, 0.98, "s"],
    [["isotonica", 0.3], 1320, 962, 0.92, "io3"],
    [["sem1", -0.25], 1320, 967, 0.92, "s"],
    [["sem1", 0.15], ...GYM, "io3"],
    [["que", -0.36], GYM[0], GYM[1] + 5, GYM[2] * 1.02, "s"],
    [["que", -0.02], 1350, 450, 1.04, "io3"],
    [["fin", 0.6], 1350, 455, 1.055, "s"],
  ],
  sacudidas: [["dos", 0.1, 8]],

  actores: {
    dep: {
      m: 0.78,
      x: [[0, 1000]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["dependiente", -0.1], "reposo"], [["dependiente", 0.25], "explica", "back"], [["isotonica", -0.15], "explica"], [["isotonica", 0.1], "senala", "back"],
        [["sorbos", 0.3], "senala"], [["sorbos", 0.6], "explica", "io"], [["siempre", -0.15], "explica"], [["siempre", 0.1], "dedo", "back"], [["calor", -0.1], "dedo"],
        [["calor", 0.2], "explica", "io"], [["sed", 0.3], "explica"], [["sed", 0.6], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["siempre", "ceja"], [["calor", 0], "sonrisa"]],
      habla: [["sorbos", ["sed", 0.3]]],
      mira: [[0, 0.8, 0]],
      oculto: [["que", null]],
    },
    ruben: {
      m: 0.45,
      x: [[0, RX], [["asi", 0.05], RX], [["asi", 0.06], 2600, "step"], [["dependiente", 0.35], 1640, "io"], [["sem1", 0.05], 1640], [["sem1", 0.06], RX, "step"]],
      y: [[0, ySentado], [["asi", 0.05], ySentado], [["asi", 0.06], 1800, "step"], [["sem1", 0.05], 1800], [["sem1", 0.06], ySentado, "step"]],
      sinPasos: [[["asi", 0.04], ["asi", 0.1]], [["sem1", 0.04], ["sem1", 0.1]]],
      face: [[0, 1], [["asi", 0.05], -1], [["sem1", 0.05], 1]],
      lean: [[0, 22], [["seco", -0.1], 22], [["seco", 0.3], 32, "io"], [["asi", 0.05], 32], [["asi", 0.06], 0, "step"], [["sem1", 0.05], 0], [["sem1", 0.06], 22, "step"]],
      bici: [BX, 1650, 55],
      pedal: [[0, ["asi", 0.05]], [["sem1", 0.06], 99]],
      cadencia: [[0, 9], [["seco", -0.2], 9], [["seco", 0.4], 3, "io"], [["sem1", 0], 9], [["sem4", 0], 9], [["sem4", 0.4], 12, "io"]],
      pose: [
        [0, SENTADO], [["asi", 0.05], SENTADO], [["asi", 0.06], "reposo", "step"],
        [["sed", 0.0], "reposo"], [["sed", 0.25], "bolsa", "io"], [["sem1", 0.05], "bolsa"], [["sem1", 0.06], SENTADO, "step"],
        [["entera", -0.1], SENTADO], [["entera", 0.15], BEBE, "io"], [["entera", 0.55], BEBE], [["entera", 0.8], SENTADO, "io"],
        [["seguidas", -0.1], SENTADO], [["seguidas", 0.15], BEBE, "io"], [["seguidas", 0.55], BEBE], [["seguidas", 0.8], SENTADO, "io"],
      ],
      gesto: [[0, "esfuerzo"], ["seco", "cansado"], ["agua1", "pena"], ["asi", "neutro"], ["isotonica", "wow"], ["sorbos", "sonrisa"], ["siempre", "serio"], ["calor", "sonrisa"],
        ["sem1", "esfuerzo"], ["entera", "sonrisa"], ["sem4", "esfuerzo"], ["dos", "orgullo"]],
      mira: [[0, 0.9, 0], ["seco", 0.6, 0.6], ["asi", 0.9, 0], ["isotonica", 0.7, 0.4], ["sorbos", 0.9, 0], ["sem1", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "bici", x: BX, y: 1800, quien: "ruben", color: "#1D6BFF", fondo: true, t0: -1 },
    { tipo: "oscuro", x: 2200, w: 2600, color: "#FF6A00", t0: -1, nivel: [[0, 0.12], [["asi", 0.0], 0.12], [["asi", 0.1], 0]] },
    { tipo: "pildora", quien: "ruben", dx: -200, dy: -260, texto: "SPINNING", icono: "bicycle", color: "#1D6BFF", t0: -1, t1: ["agosto", -0.05], size: 54 },
    { tipo: "pildora", quien: "ruben", dx: -200, dy: -260, texto: "AGOSTO: 38 ºC", icono: "thermometer-hot", color: "#EF4444", t0: "agosto", t1: ["media", -0.05], size: 54 },
    { tipo: "pildora", quien: "ruben", dx: -200, dy: -260, texto: "MINUTO 30", icono: "timer", color: "#F59E0B", t0: "media", t1: ["agua1", -0.05], size: 54 },
    { tipo: "pildora", quien: "ruben", dx: -200, dy: -260, texto: "AGUA: A VECES", icono: "drop", color: "#EF4444", t0: "agua1", t1: ["asi", 0.1], size: 54 },
    { tipo: "gotas", quien: "ruben", t0: "media", t1: ["asi", 0.1] },
    { tipo: "prop", que: "bolsa", quien: "ruben", t0: "sed", t1: ["sem1", 0.05] },
    { tipo: "prop", que: "batido", quien: "ruben", t0: ["sem1", 0.06], t1: ["que", 0] },
    { tipo: "pildora", quien: "ruben", dx: -90, dy: -260, texto: "1 CLASE", icono: "check-circle", color: "#22C55E", t0: "clase", t1: ["sem4", -0.05], size: 54 },
    { tipo: "marcador", t0: ["sem4", 0.05], desde: 1, hasta: 4 },
    { tipo: "pildora", quien: "ruben", dx: -90, dy: -260, texto: "2 CLASES", icono: "fire", color: "#F59E0B", t0: "dos", t1: ["que", -0.05], size: 58 },
    { tipo: "brillos", quien: "ruben", t0: "dos", t1: ["que", -0.05] },
  ],
  producto: { tipo: "isotonica", t: "bote", t1: ["sem1", 0.05], x: 1300 },
  tarjeta: {
    x: 820, y: 420, w: 1000, t0: "isotonica", hasta: "sem1", cierra: "sem1", titulo: "ISOTÓNICA", iconoTitulo: "drop",
    filas: [
      { t: "sorbos", icono: "drop", color: "#1D6BFF", texto: ["A SORBOS,", "MIENTRAS ENTRENAS"], size: 54 },
      { t: "resistencia", icono: "lightning", color: "#F59E0B", texto: ["RESISTENCIA EN", "ESFUERZOS LARGOS"], size: 54 },
      { t: "absorber", icono: "drop-half-bottom", color: "#22C55E", texto: ["ABSORBES MEJOR", "EL AGUA"], size: 54 },
      { t: "calor", icono: "sun", color: "#EF4444", texto: ["CON CALOR, BEBE", "ANTES DE TENER SED"], size: 54 },
    ],
  },
  cta: { t: ["que", -0.1], siguenos: "siguenos", titulo: "¿QUÉ PRODUCTO TOCA?", ejemplo: "¿y la proteína?" },

  // [momento, efecto, dB, qué lo provoca, duración]
  sfx: [
    ["agosto", "pop-3", -13, "AGOSTO: 38 ºC"],
    ["media", "pop-2", -13, "MINUTO 30 y las gotas"],
    ["agua1", "pop-3", -13, "AGUA: A VECES"],
    [["asi", 0.1], "whoosh-2", -13, "se va a la tienda"],
    [["tienda", 0.3], "campanilla", -15, "entra en la tienda"],
    ["bote", "golpe-madera", -13, "el bote en el mostrador"],
    [["isotonica", 0.15], "pop-1", -11, "la tarjeta ISOTÓNICA"],
    ["sorbos", "pop-3", -14, "fila a sorbos"],
    ["resistencia", "pop-2", -14, "fila resistencia"],
    ["absorber", "pop-3", -14, "fila absorbes mejor el agua"],
    ["calor", "pop-2", -14, "fila con calor"],
    [["sed", 0.2], "datafono", -14, "paga"],
    [["sem1", -0.1], "whoosh-1", -12, "al gimnasio"],
    ["clase", "pop-2", -13, "1 CLASE"],
    [["sem4", 0.05], "click-2", -11, "marcador: semana 4"],
    ["dos", "punch", -10, "2 CLASES"],
    [["que", -0.3], "whoosh-3", -13, "baja a la llamada"],
    [["siguenos", 0.1], "pop-1", -13, "la mano"],
    [["siguenos", 0.25], "click-1", -8, "SEGUIR"],
  ],
};
