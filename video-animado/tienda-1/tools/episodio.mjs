// Tienda IRON FUEL (estilo 3D) · Nº 1: Laura y la creatina.
// Laura hace sprints en la cinta y al tercero no puede más. En la tienda, el dependiente le saca creatina: 3 g al día
// (declaración autorizada: más rendimiento en esfuerzos cortos e intensos) y lo de siempre, el bote no entrena por ti.
// Semana 1: tres sprints; semana 8: seis. Llamada: ¿qué producto sacamos en el siguiente?
// Un momento se escribe "clave" (cuándo empieza esa palabra), ["clave", desfase en s] o un número.

const CINTA = 3000; // la cinta del gimnasio (Laura corre encima, a y 1736)
const GYM = [3200, 1240, 0.92]; // la cinta y el marcador de semanas a la vez

export default {
  numero: 1,
  estilo: "3d",
  palabras: {
    laura1: ["Laura", 1], sprints1: ["sprints", 1], cinta1: ["cinta", 1], tercero: ["tercero"], ya: ["ya"], mas1: ["más", 1],
    asi: ["Así"], tienda: ["tienda"], conto: ["contó"], dependiente: ["dependiente"], bote1: ["bote", 1], creatina: ["creatina"],
    tres1: ["Tres", 1], dias: ["días"], rendir: ["rendir"], intensos: ["intensos"], siempre: ["siempre"], bote2: ["bote", 2], ti: ["ti"],
    semana1: ["Semana", 1], tres2: ["tres", 2], semana2: ["Semana", 2], seis: ["seis"],
    que: ["Qué", 2], comentarios: ["comentarios"], siguenos: ["síguenos"], fin: ["perdértelo", 1, "fin"],
  },
  clave: ["sprints", "cinta", "tercero", "tienda", "dependiente", "creatina", "tres", "gramos", "rendir", "intensos", "entrena", "seis", "comentarios", "siguenos"],

  // [momento, x, y, zum, curva]
  cam: [
    [0, 3060, 1330, 1.0],
    ["tercero", 3060, 1310, 1.03, "s"],
    [["asi", 0.15], 3060, 1300, 1.05, "s"],
    [["dependiente", -0.15], 1320, 1250, 0.97, "io"],
    [["creatina", -0.25], 1320, 1245, 0.98, "s"],
    [["creatina", 0.3], 1320, 990, 0.92, "io3"],
    [["semana1", -0.25], 1320, 995, 0.92, "s"],
    [["semana1", 0.15], ...GYM, "io3"],
    [["que", -0.36], GYM[0], GYM[1] + 5, GYM[2] * 1.02, "s"],
    [["que", -0.02], 1350, 450, 1.04, "io3"],
    [["fin", 0.6], 1350, 455, 1.055, "s"],
  ],
  sacudidas: [["seis", 0.1, 9]],

  actores: {
    dep: {
      m: 0.78,
      x: [[0, 1000]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["dependiente", -0.1], "reposo"], [["dependiente", 0.25], "explica", "back"], [["creatina", -0.15], "explica"], [["creatina", 0.1], "senala", "back"],
        [["tres1", 0.4], "senala"], [["tres1", 0.7], "explica", "io"], [["rendir", -0.1], "explica"], [["rendir", 0.2], "senala", "back"], [["intensos", 0.4], "senala"],
        [["intensos", 0.7], "explica", "io"], [["bote2", -0.15], "explica"], [["bote2", 0.1], "dedo", "back"], [["ti", 0.3], "dedo"], [["ti", 0.6], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["siempre", "ceja"], [["ti", 0.3], "sonrisa"]],
      habla: [["tres1", ["ti", 0.4]]],
      mira: [[0, 0.8, 0]],
      oculto: [["que", null]],
    },
    laura: {
      m: 0.1,
      x: [[0, CINTA], [["asi", 0.05], CINTA], [["dependiente", -0.05], 1640, "io"], [["semana1", 0.05], 1640], [["semana1", 0.06], CINTA, "step"]],
      y: [[0, 1736], [["asi", 0.05], 1736], [["asi", 0.3], 1800, "io"], [["semana1", 0.05], 1800], [["semana1", 0.06], 1736, "step"]],
      sinPasos: [[["semana1", 0.04], ["semana1", 0.1]]],
      face: [[0, 1], [["asi", 0.0], -1], [["semana1", 0.05], 1]],
      trota: [[0, ["tercero", 0.35]], [["semana1", 0.2], ["seis", 0.15]]],
      lean: [[0, 0], [["tercero", 0.3], 0], [["ya", 0.1], 16, "io"], [["asi", -0.1], 16], [["asi", 0.2], 0, "io"]],
      pose: [
        [0, "brazos"], [["tercero", 0.3], "brazos"], [["ya", 0.1], "reposo", "io"], [["conto", -0.1], "reposo"], [["conto", 0.15], "suplica", "back"],
        [["bote1", -0.15], "suplica"], [["bote1", 0.15], "reposo", "io"], [["ti", 0.1], "reposo"], [["ti", 0.3], "bolsa", "io"],
        [["semana1", 0.05], "bolsa"], [["semana1", 0.1], "brazos", "step"], [["seis", 0.1], "brazos"], [["seis", 0.35], "arriba", "back"],
      ],
      gesto: [[0, "esfuerzo"], ["ya", "cansado"], ["asi", "neutro"], ["conto", "pena"], ["creatina", "wow"], ["tres1", "sonrisa"], ["semana1", "esfuerzo"], ["seis", "orgullo"]],
      mira: [[0, 0.9, 0], ["ya", 0.6, 0.6], ["asi", 0.9, 0], ["creatina", 0.7, 0.4], ["tres1", 0.9, 0], ["semana1", 0.9, 0]],
      habla: [["conto", ["bote1", -0.2]]],
    },
  },

  objetos: [
    { tipo: "cinta", x: CINTA, t0: -1 },
    { tipo: "pildora", quien: "laura", dx: 0, dy: -260, texto: "SPRINT Nº 1", icono: "sneaker-move", color: "#1D6BFF", t0: -1, t1: ["tercero", -0.05], size: 52 },
    { tipo: "pildora", quien: "laura", dx: 0, dy: -260, texto: "SPRINT Nº 3", icono: "timer", color: "#EF4444", t0: "tercero", t1: ["asi", 0.1], size: 52 },
    { tipo: "gotas", quien: "laura", t0: "ya", t1: ["asi", 0.2] },
    { tipo: "bocadillo", quien: "laura", t0: "conto", t1: ["bote1", -0.05], lineas: ["¡ME QUEDO SIN", "GASOLINA!"], size: 62, dx: -290 },
    { tipo: "prop", que: "bolsa", quien: "laura", t0: "ti", t1: ["semana1", 0.05] },
    { tipo: "marcador", t0: ["semana2", 0.05], desde: 1, hasta: 8 },
    { tipo: "pildora", quien: "laura", dx: 0, dy: -260, texto: "3 SPRINTS", icono: "sneaker-move", color: "#1D6BFF", t0: "tres2", t1: ["seis", -0.05], size: 54 },
    { tipo: "pildora", quien: "laura", dx: 0, dy: -260, texto: "6 SPRINTS", icono: "lightning", color: "#F59E0B", t0: "seis", t1: ["que", -0.05], size: 58 },
    { tipo: "brillos", quien: "laura", t0: "seis", t1: ["que", -0.05] },
  ],
  producto: { tipo: "creatina", t: "creatina", t1: ["semana1", 0.05], x: 1300 },
  tarjeta: {
    x: 820, y: 420, w: 1000, t0: "creatina", hasta: "semana1", cierra: "semana1", titulo: "CREATINA", iconoTitulo: "lightning",
    filas: [
      { t: "tres1", icono: "calendar-check", color: "#22C55E", texto: "3 G AL DÍA, TODOS LOS DÍAS", size: 54 },
      { t: "rendir", icono: "lightning", color: "#F59E0B", texto: ["RINDES MÁS EN ESFUERZOS", "CORTOS E INTENSOS"], size: 54 },
      { t: "bote2", icono: "barbell", color: "#EF4444", texto: "EL BOTE NO ENTRENA POR TI", size: 54 },
    ],
  },
  cta: { t: ["que", -0.1], siguenos: "siguenos", titulo: "¿QUÉ PRODUCTO TOCA?", ejemplo: "¿y el magnesio?" },

  // [momento, efecto, dB, qué lo provoca, duración]
  sfx: [
    ["tercero", "pop-3", -13, "SPRINT Nº 3"],
    ["ya", "pop-2", -15, "las gotas"],
    [["asi", 0.3], "whoosh-2", -14, "se va a la tienda"],
    [["dependiente", -0.25], "campanilla", -15, "entra en la tienda"],
    ["conto", "pop-3", -12, "¡ME QUEDO SIN GASOLINA!"],
    ["creatina", "golpe-madera", -13, "el bote en el mostrador"],
    [["creatina", 0.15], "pop-1", -11, "la tarjeta CREATINA"],
    ["tres1", "pop-3", -14, "fila 3 g"],
    ["rendir", "pop-2", -14, "fila rendimiento"],
    ["bote2", "pop-3", -14, "fila el bote no entrena"],
    [["ti", 0.15], "datafono", -14, "paga"],
    [["semana1", -0.1], "whoosh-1", -12, "al gimnasio"],
    ["tres2", "pop-2", -13, "3 SPRINTS"],
    [["semana2", 0.05], "click-2", -11, "marcador: semana 8"],
    ["seis", "punch", -10, "6 SPRINTS"],
    [["que", -0.3], "whoosh-3", -13, "baja a la llamada"],
    [["siguenos", 0.1], "pop-1", -13, "la mano"],
    [["siguenos", 0.25], "click-1", -8, "SEGUIR"],
  ],
};
