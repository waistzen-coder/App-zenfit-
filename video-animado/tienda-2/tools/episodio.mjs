// Tienda IRON FUEL (estilo 3D) · Nº 2: Marta y el magnesio.
// Marta es enfermera de noche: llega al gimnasio y bosteza entre serie y serie. En la tienda, el dependiente le saca
// magnesio: uno al día con la cena (declaración autorizada: ayuda a reducir el cansancio y la fatiga y a la función
// muscular normal) y lo de siempre, el descanso no viene en un bote. Semana 1: aguanta el entreno; semana 4: la última.
// Un momento se escribe "clave" (cuándo empieza esa palabra), ["clave", desfase en s] o un número.

const reps = (clave, desde, n, cada = 0.55, abajo = "pecho", arriba = "arriba") =>
  Array.from({ length: n * 2 }, (_, k) => [[clave, desde + k * cada], k % 2 ? abajo : arriba, k % 2 ? "io" : "back"]);
const GX = 3660; // el plano del gimnasio (el marcador de semanas a la izquierda)
const MX = 3980; // donde levanta Marta, a la derecha del marcador
const GYM = [GX, 1250, 0.85];

export default {
  numero: 2,
  estilo: "3d",
  ropa: { marta: { ropa: "#5EC4B6", pantalon: "#4AA89B", raya: "#2F8F83" } }, // pijama de enfermera
  palabras: {
    marta1: ["Marta", 1], enfermera: ["enfermera"], turnos: ["turnos"], noche: ["noche"], llegaba: ["Llegaba"], bostezaba: ["bostezaba"],
    serie2: ["serie", 2], asi: ["Así"], paso: ["pasó"], tienda: ["tienda"], dependiente: ["dependiente"], bote1: ["bote", 1], magnesio: ["magnesio"],
    uno1: ["Uno", 1], cena: ["cena"], reducir: ["reducir"], musculos: ["músculos"], normalidad: ["normalidad"], siempre: ["siempre"],
    descanso: ["descanso"], bote2: ["bote", 2], semana1: ["Semana", 1], aguantaba: ["aguantaba"], semana2: ["Semana", 2], ultima: ["última"],
    que: ["Qué", 3], comentarios: ["comentarios"], siguenos: ["síguenos"], fin: ["perdértelo", 1, "fin"],
  },
  clave: ["enfermera", "noche", "bostezaba", "tienda", "dependiente", "magnesio", "cena", "cansancio", "musculos", "descanso", "aguantaba", "entero", "ultima", "comentarios", "siguenos"],

  // [momento, x, y, zum, curva]
  cam: [
    [0, ...GYM],
    ["turnos", GX, 1240, 0.87, "s"],
    [["asi", 0.1], GX, 1235, 0.89, "s"],
    [["tienda", -0.35], 1320, 1250, 0.97, "io"],
    [["magnesio", -0.25], 1320, 1245, 0.98, "s"],
    [["magnesio", 0.3], 1320, 990, 0.92, "io3"],
    [["semana1", -0.25], 1320, 995, 0.92, "s"],
    [["semana1", 0.15], ...GYM, "io3"],
    [["que", -0.36], GX, 1255, 0.87, "s"],
    [["que", -0.02], 1350, 450, 1.04, "io3"],
    [["fin", 0.6], 1350, 455, 1.055, "s"],
  ],
  sacudidas: [["ultima", 0.1, 7]],

  actores: {
    dep: {
      m: 0.78,
      x: [[0, 1000]],
      face: [[0, 1]],
      pose: [[0, "reposo"], [["dependiente", -0.1], "reposo"], [["dependiente", 0.25], "explica", "back"], [["magnesio", -0.15], "explica"], [["magnesio", 0.1], "senala", "back"],
        [["uno1", 0.5], "senala"], [["uno1", 0.8], "explica", "io"], [["musculos", -0.1], "explica"], [["musculos", 0.2], "flex", "back"], [["normalidad", 0.4], "flex"],
        [["normalidad", 0.7], "explica", "io"], [["descanso", -0.15], "explica"], [["descanso", 0.1], "dedo", "back"], [["bote2", 0.2], "dedo"], [["bote2", 0.5], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["siempre", "ceja"], [["bote2", 0.2], "sonrisa"]],
      habla: [["uno1", ["bote2", 0.4]]],
      mira: [[0, 0.8, 0]],
      oculto: [["que", null]],
    },
    marta: {
      m: 0.1,
      x: [[0, MX], [["paso", -0.45], MX], [["dependiente", 0.1], 1640, "io"], [["semana1", 0.05], 1640], [["semana1", 0.06], MX, "step"]],
      sinPasos: [[["semana1", 0.04], ["semana1", 0.1]]],
      face: [[0, 1], [["paso", -0.5], -1], [["semana1", 0.05], 1]],
      ojos: [[0, 1], [["bostezaba", 0], 1], [["bostezaba", 0.25], 0.45, "io"], [["serie2", -0.1], 0.45], [["serie2", 0.15], 1, "io"], [["asi", 0], 1], [["asi", 0.3], 0.7, "io"], [["magnesio", 0], 0.7], [["magnesio", 0.2], 1.15, "back"], [["uno1", 0], 1, "io"]],
      pose: [
        [0, "reposo"], [["llegaba", 0.05], "reposo"], [["llegaba", 0.3], "pecho", "io"], ...reps("llegaba", 0.55, 1, 0.5),
        [["serie2", -0.05], "pecho"], [["serie2", 0.2], "arriba", "back"], [["serie2", 0.55], "pecho", "io"], [["asi", 0.05], "pecho"], [["asi", 0.3], "reposo", "io"],
        [["dependiente", 0.2], "reposo"], [["dependiente", 0.45], "suplica", "back"], [["bote1", 0.2], "suplica"], [["bote1", 0.5], "reposo", "io"],
        [["bote2", 0.0], "reposo"], [["bote2", 0.25], "bolsa", "io"], [["semana1", 0.05], "bolsa"], [["semana1", 0.1], "pecho", "step"], ...reps("semana1", 0.45, 5, 0.6),
      ],
      gesto: [[0, "neutro"], ["enfermera", "sonrisa"], ["turnos", "cansado"], ["llegaba", "esfuerzo"], ["bostezaba", "wow"], ["serie2", "esfuerzo"], ["asi", "cansado"],
        ["magnesio", "wow"], ["uno1", "sonrisa"], ["semana1", "esfuerzo"], ["ultima", "orgullo"]],
      mira: [[0, 0.9, 0], ["bostezaba", 0.4, -0.6], ["asi", 0.9, 0], ["magnesio", 0.7, 0.4], ["uno1", 0.9, 0], ["semana1", 0.4, -0.8]],
      habla: [["dependiente", ["bote1", -0.2]]],
    },
  },

  objetos: [
    { tipo: "oscuro", x: 2650, w: 2100, color: "#0B1630", t0: -1, nivel: [[0, 0.4], [["llegaba", -0.15], 0.4], [["llegaba", 0.2], 0, "io"], [["ultima", -0.05], 0], [["ultima", 0.3], 0.42, "io"]] },
    { tipo: "pildora", x: GX, y: 760, w: 540, texto: "ENFERMERA", icono: "first-aid", color: "#EF4444", t0: -1, t1: ["turnos", -0.05], size: 56 },
    { tipo: "pildora", x: GX, y: 760, w: 740, texto: "TURNOS DE NOCHE", icono: "moon", color: "#4F46E5", t0: "turnos", t1: ["llegaba", -0.05], size: 56 },
    { tipo: "barra", quien: "marta", t0: ["llegaba", 0.05], t1: ["asi", 0.3], discos: 2 },
    { tipo: "zzz", quien: "marta", dx: -20, dy: -170, t0: "bostezaba", t1: ["serie2", 0.1] },
    { tipo: "bocadillo", quien: "marta", t0: "dependiente", t1: ["magnesio", -0.05], lineas: ["¡ESTOY", "AGOTADA!"], size: 62, dx: -290 },
    { tipo: "prop", que: "bolsa", quien: "marta", t0: "bote2", t1: ["semana1", 0.05] },
    { tipo: "barra", quien: "marta", t0: ["semana1", 0.1], t1: ["que", 0], discos: 4 },
    { tipo: "pildora", x: GX, y: 760, w: 720, texto: "ENTRENO ENTERO", icono: "check-circle", color: "#22C55E", t0: "aguantaba", t1: ["semana2", -0.05], size: 56 },
    { tipo: "marcador", t0: ["semana2", 0.05], desde: 1, hasta: 4 },
    { tipo: "pildora", x: GX, y: 760, w: 780, texto: "LA ÚLTIMA EN IRSE", icono: "moon", color: "#4F46E5", t0: "ultima", t1: ["que", -0.05], size: 56 },
  ],
  producto: { tipo: "magnesio", t: "magnesio", t1: ["semana1", 0.05], x: 1300 },
  tarjeta: {
    x: 820, y: 420, w: 1000, t0: "magnesio", hasta: "semana1", cierra: "semana1", titulo: "MAGNESIO", iconoTitulo: "pill",
    filas: [
      { t: "uno1", icono: "calendar-check", color: "#22C55E", texto: "1 AL DÍA, CON LA CENA", size: 54 },
      { t: "reducir", icono: "lightning", color: "#F59E0B", texto: ["AYUDA A REDUCIR EL", "CANSANCIO Y LA FATIGA"], size: 54 },
      { t: "musculos", icono: "barbell", color: "#1D6BFF", texto: "MÚSCULOS: FUNCIÓN NORMAL", size: 54 },
      { t: "descanso", icono: "moon", color: "#4F46E5", texto: ["EL DESCANSO NO VIENE", "EN UN BOTE"], size: 54 },
    ],
  },
  cta: { t: ["que", -0.1], siguenos: "siguenos", titulo: "¿QUÉ PRODUCTO TOCA?", ejemplo: "¿y la vitamina D?" },

  // [momento, efecto, dB, qué lo provoca, duración]
  sfx: [
    ["turnos", "pop-3", -13, "TURNOS DE NOCHE"],
    [["llegaba", 0.1], "disco-metal", -16, "coge la barra"],
    ["bostezaba", "pop-2", -14, "los zzz"],
    [["serie2", 0.2], "disco-metal", -16, "levanta"],
    [["paso", -0.3], "whoosh-2", -14, "se va a la tienda"],
    [["dependiente", -0.2], "campanilla", -15, "entra en la tienda"],
    ["dependiente", "pop-3", -12, "¡ESTOY AGOTADA!"],
    ["magnesio", "golpe-madera", -13, "el bote en el mostrador"],
    [["magnesio", 0.15], "pop-1", -11, "la tarjeta MAGNESIO"],
    ["uno1", "pop-3", -14, "fila 1 al día"],
    ["reducir", "pop-2", -14, "fila cansancio"],
    ["musculos", "pop-3", -14, "fila músculos"],
    ["descanso", "pop-2", -14, "fila descanso"],
    [["bote2", 0.15], "datafono", -14, "paga"],
    [["semana1", -0.1], "whoosh-1", -12, "al gimnasio"],
    ["aguantaba", "pop-2", -13, "ENTRENO ENTERO"],
    [["semana2", 0.05], "click-2", -11, "marcador: semana 4"],
    ["ultima", "punch", -11, "LA ÚLTIMA EN IRSE"],
    [["que", -0.3], "whoosh-3", -13, "baja a la llamada"],
    [["siguenos", 0.1], "pop-1", -13, "la mano"],
    [["siguenos", 0.25], "click-1", -8, "SEGUIR"],
  ],
};
