// Tienda IRON FUEL (estilo 3D) · Nº 3: Javi y la vitamina D.
// Javi trabaja en una oficina sin ventanas; en invierno sale y vuelve de noche, y el único sol que ve es el del fondo de
// pantalla. En la tienda, el dependiente le saca vitamina D: una cápsula al día con la comida (declaración autorizada:
// ayuda a mantener los huesos y los músculos en condiciones normales) y lo de siempre: si tienes dudas, a tu médico.
// Semana 1: paseo al sol a la hora de comer; semana 4: al gimnasio andando.
// Un momento se escribe "clave" (cuándo empieza esa palabra), ["clave", desfase en s] o un número.

const OF = 5200; // la oficina (de OF a OF + 1800; el monitor en OF + 1000)
const JX = OF + 600; // Javi, de pie delante de la mesa
const PQ = [-1050, 1250, 0.9]; // el parque a mediodía
const GYM = [3250, 1240, 0.9]; // la puerta del gimnasio con el marcador de semanas

export default {
  numero: 3,
  estilo: "3d",
  palabras: {
    javi: ["Javi"], oficina: ["oficina"], ventanas: ["ventanas"], invierno: ["invierno"], sale: ["sale"], vuelve: ["vuelve"], unico: ["único"],
    sol1: ["sol", 1], pantalla: ["pantalla"], asi: ["Así"], tienda: ["tienda"], preguntar: ["preguntar"], dependiente: ["dependiente"], bote: ["bote"],
    vitamina: ["vitamina"], una: ["Una", 2], comida: ["comida"], huesos: ["huesos"], musculos: ["músculos"], siempre: ["siempre"], dudas: ["dudas"],
    medico: ["médico"], semana1: ["Semana", 1], paseo: ["paseo"], semana2: ["Semana", 2], gimnasio: ["gimnasio"], andando: ["andando"],
    que: ["Qué", 3], comentarios: ["comentarios"], siguenos: ["síguenos"], fin: ["perdértelo", 1, "fin"],
  },
  clave: ["oficina", "ventanas", "invierno", "noche", "sol", "pantalla", "tienda", "dependiente", "vitamina", "comida", "huesos", "musculos", "medico", "paseo", "gimnasio", "andando", "comentarios", "siguenos"],

  // [momento, x, y, zum, curva]
  cam: [
    [0, OF + 800, 1300, 0.95],
    ["invierno", OF + 800, 1295, 0.97, "s"],
    [["sol1", -0.2], OF + 800, 1290, 0.98, "s"],
    [["sol1", 0.4], OF + 900, 1255, 1.22, "io3"],
    [["asi", 0.05], OF + 900, 1250, 1.24, "s"],
    [["tienda", 0.2], 1320, 1250, 0.97, "io"],
    [["vitamina", -0.25], 1320, 1245, 0.98, "s"],
    [["vitamina", 0.3], 1320, 990, 0.92, "io3"],
    [["semana1", -0.25], 1320, 995, 0.92, "s"],
    [["semana1", 0.15], ...PQ, "io3"],
    [["semana2", -0.2], PQ[0], PQ[1] + 5, PQ[2] * 1.02, "s"],
    [["semana2", 0.2], ...GYM, "io3"],
    [["que", -0.36], GYM[0], GYM[1] + 5, GYM[2] * 1.02, "s"],
    [["que", -0.02], 1350, 450, 1.04, "io3"],
    [["fin", 0.6], 1350, 455, 1.055, "s"],
  ],
  sacudidas: [],

  actores: {
    dep: {
      m: 0.78,
      x: [[0, 1000]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["dependiente", -0.1], "reposo"], [["dependiente", 0.25], "explica", "back"], [["vitamina", -0.15], "explica"], [["vitamina", 0.1], "senala", "back"],
        [["una", 0.5], "senala"], [["una", 0.8], "explica", "io"], [["musculos", -0.1], "explica"], [["musculos", 0.2], "flex", "back"], [["musculos", 0.9], "flex"],
        [["musculos", 1.2], "explica", "io"], [["dudas", -0.15], "explica"], [["dudas", 0.1], "dedo", "back"], [["medico", 0.2], "dedo"], [["medico", 0.5], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["siempre", "ceja"], [["medico", 0.2], "sonrisa"]],
      habla: [["una", ["medico", 0.4]]],
      mira: [[0, 0.8, 0]],
      oculto: [["que", null]],
    },
    comp: {
      m: 0.25,
      x: [[0, JX], [["asi", 0.05], JX], [["asi", 0.06], 2600, "step"], [["dependiente", 0.1], 1640, "io"], [["semana1", 0.05], 1640], [["semana1", 0.06], -1560, "step"],
        [["semana2", -0.1], -640, "lin"], [["semana2", 0.1], 2620, "step"], [["que", -0.4], 3020, "lin"]],
      sinPasos: [[["asi", 0.04], ["asi", 0.1]], [["semana1", 0.04], ["semana1", 0.1]], [["semana2", 0.08], ["semana2", 0.14]]],
      face: [[0, 1], [["asi", 0.05], -1], [["semana1", 0.05], 1]],
      pose: [
        [0, "reposo"], [["sale", -0.1], "reposo"], [["sale", 0.2], "cruzados", "back"], [["sol1", -0.1], "cruzados"], [["sol1", 0.25], "reposo", "io"],
        [["preguntar", -0.1], "reposo"], [["preguntar", 0.15], "explica", "back"], [["vitamina", -0.2], "explica"], [["vitamina", 0.1], "reposo", "io"],
        [["medico", 0.0], "reposo"], [["medico", 0.25], "bolsa", "io"], [["semana1", 0.05], "bolsa"], [["semana1", 0.1], "reposo", "step"], [["semana2", 0.08], "reposo"], [["semana2", 0.12], "bolsa", "step"],
      ],
      gesto: [[0, "serio"], ["sale", "cansado"], ["sol1", "pena"], ["asi", "neutro"], ["vitamina", "wow"], ["una", "sonrisa"], ["dudas", "serio"], ["medico", "sonrisa"], ["semana1", "sonrisa"], ["semana2", "orgullo"]],
      mira: [[0, 0.9, 0], ["sol1", 1, -0.2], ["asi", 0.9, 0], ["vitamina", 0.7, 0.4], ["una", 0.9, 0], ["semana1", 0.6, -0.8], ["semana2", 0.9, 0]],
      habla: [["preguntar", ["bote", -0.2]]],
    },
  },

  objetos: [
    { tipo: "oficina", x0: OF, fondo: true, t0: -1 },
    { tipo: "parque", x0: -2400, x1: 160, dia: true, sol: -1000, solY: 760, banco: null, fondo: true, t0: -1 },
    { tipo: "pildora", x: OF + 800, y: 760, w: 520, texto: "SALE: 8:00", icono: "moon", color: "#4F46E5", t0: "sale", t1: ["sol1", -0.05], size: 56 },
    { tipo: "pildora", x: OF + 800, y: 900, w: 580, texto: "VUELVE: 19:00", icono: "moon", color: "#4F46E5", t0: "vuelve", t1: ["sol1", -0.05], size: 56 },
    { tipo: "bocadillo", quien: "comp", t0: "preguntar", t1: ["bote", -0.05], lineas: ["¡NO VEO", "EL SOL!"], size: 62, dx: -290 },
    { tipo: "prop", que: "bolsa", quien: "comp", t0: "medico", t1: ["semana1", 0.05] },
    { tipo: "pildora", x: PQ[0], y: 1010, w: 600, texto: "PASEO AL SOL", icono: "sun", color: "#F59E0B", t0: "paseo", t1: ["semana2", 0.1], size: 56 },
    { tipo: "prop", que: "bolsa", quien: "comp", t0: "semana2", t1: ["que", 0] },
    { tipo: "marcador", t0: ["semana2", 0.3], desde: 1, hasta: 4 },
    { tipo: "pildora", x: GYM[0], y: 760, w: 820, texto: "AL GIMNASIO, ANDANDO", icono: "person-simple-walk", color: "#22C55E", t0: "gimnasio", t1: ["que", -0.05], size: 56 },
  ],
  producto: { tipo: "vitaminaD", t: "vitamina", t1: ["semana1", 0.05], x: 1300 },
  tarjeta: {
    x: 820, y: 420, w: 1000, t0: "vitamina", hasta: "semana1", cierra: "semana1", titulo: "VITAMINA D", iconoTitulo: "sun",
    filas: [
      { t: "una", icono: "calendar-check", color: "#22C55E", texto: ["1 CÁPSULA AL DÍA,", "CON LA COMIDA"], size: 54 },
      { t: "huesos", icono: "bone", color: "#1D6BFF", texto: ["HUESOS Y MÚSCULOS EN", "CONDICIONES NORMALES"], size: 54 },
      { t: "dudas", icono: "stethoscope", color: "#EF4444", texto: ["¿DUDAS? PREGUNTA", "A TU MÉDICO"], size: 54 },
    ],
  },
  cta: { t: ["que", -0.1], siguenos: "siguenos", titulo: "¿QUÉ PRODUCTO TOCA?", ejemplo: "¿y el omega 3?" },

  // [momento, efecto, dB, qué lo provoca, duración]
  sfx: [
    ["sale", "pop-3", -13, "SALE: 8:00"],
    ["vuelve", "pop-2", -13, "VUELVE: 19:00"],
    [["sol1", 0.05], "whoosh-1", -15, "zoom al monitor"],
    [["asi", 0.1], "whoosh-2", -13, "se va a la tienda"],
    [["tienda", 0.2], "campanilla", -15, "entra en la tienda"],
    ["preguntar", "pop-3", -12, "¡NO VEO EL SOL!"],
    ["vitamina", "golpe-madera", -13, "el bote en el mostrador"],
    [["vitamina", 0.15], "pop-1", -11, "la tarjeta VITAMINA D"],
    ["una", "pop-3", -14, "fila 1 cápsula"],
    ["huesos", "pop-2", -14, "fila huesos y músculos"],
    ["dudas", "pop-3", -14, "fila médico"],
    [["medico", 0.15], "datafono", -14, "paga"],
    [["semana1", -0.1], "whoosh-1", -12, "al parque"],
    ["paseo", "pop-2", -13, "PASEO AL SOL"],
    [["semana2", -0.05], "whoosh-2", -12, "al gimnasio"],
    [["semana2", 0.3], "click-2", -11, "marcador: semana 4"],
    ["gimnasio", "pop-3", -12, "AL GIMNASIO, ANDANDO"],
    [["que", -0.3], "whoosh-3", -13, "baja a la llamada"],
    [["siguenos", 0.1], "pop-1", -13, "la mano"],
    [["siguenos", 0.25], "click-1", -8, "SEGUIR"],
  ],
};
