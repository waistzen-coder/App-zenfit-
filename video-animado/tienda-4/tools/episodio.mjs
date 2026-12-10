// Tienda IRON FUEL (estilo 3D) · Nº 4: Antonio y el omega 3.
// Antonio solo come pescado en Navidad; el resto del año, croquetas. Va a la tienda, bastón en mano, y el dependiente le
// saca omega 3: con la comida, todos los días (declaración autorizada: el EPA y el DHA contribuyen al funcionamiento
// normal del corazón) y lo de siempre: el bote no sustituye al pescado, pescado dos veces por semana y a caminar.
// Semana 1: diez minutos en la cinta; semana 4: media hora, y hablando por teléfono.
// Un momento se escribe "clave" (cuándo empieza esa palabra), ["clave", desfase en s] o un número.

const CO = 5200; // la cocina (de CO a CO + 1800)
const AX = CO + 700; // Antonio en la cocina
const CINTA = 3000;
const GYM = [3200, 1240, 0.92];

export default {
  numero: 4,
  estilo: "3d",
  palabras: {
    antonio: ["Antonio"], pescado1: ["pescado", 1], navidad: ["Navidad"], resto: ["resto"], croquetas: ["croquetas"], asi: ["Así"], tienda: ["tienda"],
    baston: ["bastón"], dependiente: ["dependiente"], bote1: ["bote", 1], omega: ["omega"], con1: ["Con", 1], todos: ["todos"], epa: ["EPA"],
    corazon: ["corazón"], normalidad: ["normalidad"], siempre: ["siempre"], bote2: ["bote", 2], pescado3: ["Pescado", 3], caminar: ["caminar"],
    sem1: ["Semana", 2], diez: ["diez"], cinta: ["cinta"], sem4: ["Semana", 3], media: ["media"], hablando: ["hablando"],
    que: ["Qué", 3], comentarios: ["comentarios"], siguenos: ["síguenos"], fin: ["perdértelo", 1, "fin"],
  },
  clave: ["pescado", "navidad", "croquetas", "tienda", "baston", "dependiente", "omega", "comida", "corazon", "sustituye", "caminar", "diez", "minutos", "media", "hora", "telefono", "comentarios", "siguenos"],

  // [momento, x, y, zum, curva]
  cam: [
    [0, AX, 1300, 0.95],
    ["croquetas", AX, 1290, 1.0, "s"],
    [["asi", 0.1], AX, 1285, 1.02, "s"],
    [["tienda", 0.15], 1320, 1250, 0.97, "io"],
    [["omega", -0.25], 1320, 1245, 0.98, "s"],
    [["omega", 0.3], 1320, 962, 0.92, "io3"],
    [["sem1", -0.25], 1320, 967, 0.92, "s"],
    [["sem1", 0.15], ...GYM, "io3"],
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
      pose: [[0, "reposo"], [["dependiente", -0.1], "reposo"], [["dependiente", 0.25], "explica", "back"], [["omega", -0.15], "explica"], [["omega", 0.1], "senala", "back"],
        [["con1", 0.5], "senala"], [["con1", 0.8], "explica", "io"], [["bote2", -0.15], "explica"], [["bote2", 0.1], "dedo", "back"], [["pescado3", -0.1], "dedo"],
        [["pescado3", 0.2], "explica", "io"], [["caminar", 0.4], "explica"], [["caminar", 0.7], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["siempre", "ceja"], [["pescado3", 0], "sonrisa"]],
      habla: [["con1", ["caminar", 0.4]]],
      mira: [[0, 0.8, 0]],
      oculto: [["que", null]],
    },
    antonio: {
      m: 0.2,
      x: [[0, AX], [["asi", 0.05], AX], [["asi", 0.06], 2560, "step"], [["dependiente", 0.35], 1640, "io"], [["sem1", 0.05], 1640], [["sem1", 0.06], CINTA, "step"]],
      y: [[0, 1800], [["sem1", 0.05], 1800], [["sem1", 0.06], 1736, "step"]],
      sinPasos: [[["asi", 0.04], ["asi", 0.1]], [["sem1", 0.04], ["sem1", 0.1]]],
      face: [[0, 1], [["asi", 0.05], -1], [["sem1", 0.05], 1]],
      anda: [[["sem1", 0.2], ["que", 0]]],
      pose: [
        [0, "reposo"], [["navidad", -0.1], "reposo"], [["navidad", 0.2], "dedo", "back"], [["resto", -0.1], "dedo"], [["resto", 0.2], "explica", "back"],
        [["asi", 0.0], "explica"], [["asi", 0.06], "baston", "step"], [["sem1", 0.05], "baston"], [["sem1", 0.1], "reposo", "step"],
        [["hablando", -0.05], "reposo"], [["hablando", 0.2], "telefono", "io"],
      ],
      gesto: [[0, "orgullo"], ["navidad", "sonrisa"], ["croquetas", "orgullo"], ["asi", "neutro"], ["omega", "wow"], ["con1", "sonrisa"], ["bote2", "ceja"],
        ["caminar", "sonrisa"], ["sem1", "neutro"], ["sem4", "orgullo"], ["hablando", "sonrisa"]],
      mira: [[0, 0.9, 0], ["asi", 0.9, 0], ["omega", 0.7, 0.4], ["con1", 0.9, 0], ["sem1", 0.9, 0]],
      habla: [["hablando", ["telefono", 0.6]]],
    },
  },

  objetos: [
    { tipo: "cocina", x: CO, t0: -1 },
    { tipo: "pildora", x: AX, y: 800, w: 940, texto: "PESCADO: SOLO EN NAVIDAD", icono: "fish", color: "#1D6BFF", t0: -1, t1: ["resto", -0.05], size: 52 },
    { tipo: "pildora", x: AX, y: 800, w: 940, texto: "RESTO DEL AÑO: CROQUETAS", icono: "fork-knife", color: "#F59E0B", t0: "resto", t1: ["asi", 0.1], size: 52 },
    { tipo: "prop", que: "baston", quien: "antonio", t0: "asi", t1: ["sem1", 0.05] },
    { tipo: "pildora", quien: "antonio", dx: 0, dy: -260, texto: "10 MIN", icono: "timer", color: "#1D6BFF", t0: "diez", t1: ["sem4", -0.05], size: 56 },
    { tipo: "marcador", t0: ["sem4", 0.05], desde: 1, hasta: 4 },
    { tipo: "pildora", quien: "antonio", dx: 0, dy: -260, texto: "30 MIN", icono: "timer", color: "#22C55E", t0: "media", t1: ["que", -0.05], size: 60 },
    { tipo: "prop", que: "movil", quien: "antonio", t0: "hablando", t1: ["que", 0] },
  ],
  producto: { tipo: "omega3", t: "omega", t1: ["sem1", 0.05], x: 1300 },
  tarjeta: {
    x: 820, y: 420, w: 1000, t0: "omega", hasta: "sem1", cierra: "sem1", titulo: "OMEGA 3", iconoTitulo: "heart",
    filas: [
      { t: "con1", icono: "calendar-check", color: "#22C55E", texto: ["CON LA COMIDA,", "TODOS LOS DÍAS"], size: 54 },
      { t: "epa", icono: "heart", color: "#EF4444", texto: ["EPA Y DHA: FUNCIÓN", "NORMAL DEL CORAZÓN"], size: 54 },
      { t: "bote2", icono: "fish", color: "#1D6BFF", texto: ["EL BOTE NO SUSTITUYE", "AL PESCADO"], size: 54 },
      { t: "pescado3", icono: "person-simple-walk", color: "#22C55E", texto: ["PESCADO 2 VECES POR", "SEMANA, Y A CAMINAR"], size: 54 },
    ],
  },
  cta: { t: ["que", -0.1], siguenos: "siguenos", titulo: "¿QUÉ PRODUCTO TOCA?", ejemplo: "¿y la isotónica?" },

  // [momento, efecto, dB, qué lo provoca, duración]
  sfx: [
    ["resto", "pop-3", -13, "RESTO DEL AÑO: CROQUETAS"],
    [["asi", 0.1], "whoosh-2", -13, "se va a la tienda"],
    [["tienda", 0.3], "campanilla", -15, "entra en la tienda"],
    ["omega", "golpe-madera", -13, "el bote en el mostrador"],
    [["omega", 0.15], "pop-1", -11, "la tarjeta OMEGA 3"],
    ["con1", "pop-3", -14, "fila con la comida"],
    ["epa", "pop-2", -14, "fila corazón"],
    ["bote2", "pop-3", -14, "fila no sustituye al pescado"],
    ["pescado3", "pop-2", -14, "fila pescado y caminar"],
    [["caminar", 0.2], "datafono", -14, "paga"],
    [["sem1", -0.1], "whoosh-1", -12, "al gimnasio"],
    ["diez", "pop-2", -13, "10 MIN"],
    [["sem4", 0.05], "click-2", -11, "marcador: semana 4"],
    ["media", "pop-3", -12, "30 MIN"],
    ["hablando", "pop-1", -14, "saca el móvil"],
    [["que", -0.3], "whoosh-3", -13, "baja a la llamada"],
    [["siguenos", 0.1], "pop-1", -13, "la mano"],
    [["siguenos", 0.25], "click-1", -8, "SEGUIR"],
  ],
};
