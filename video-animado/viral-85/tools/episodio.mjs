// Vídeo viral 85: «La creatina responde: ¿Sabe a algo?» (lo pidió la llamada del vídeo 79: «¿sabe a algo?»).
// Si es monohidrato sin sabor, a casi nada; eso sí, si no se remueve se queda en el fondo como arenilla. Truco: con
// agua, zumo o el batido, y remover bien. Si es de sabor, sabe a lo que diga la etiqueta. Tres gramos al día, como más
// guste. Consejos de uso, sin promesas de salud. Vaso en la encimera (props «vasoArena» → «vaso» al remover).
const VASO = 6060;

export default {
  numero: 85,
  palabras: {
    que: ["Que"], monohidrato: ["monohidrato"], nada: ["nada"], eso: ["Eso"], remueves: ["remueves"], fondo: ["fondo"], arenilla: ["arenilla"],
    truco: ["Truco"], agua: ["agua"], zumo: ["zumo"], batido: ["batido"], remueve: ["remueve"], bien: ["bien"], y2: ["Y", 2], sabor2: ["sabor", 2],
    etiqueta: ["etiqueta"], tres: ["Tres"], guste: ["guste"], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["monohidrato", "sabor", "nada", "remueves", "fondo", "arenilla", "truco", "agua", "zumo", "batido", "remueve", "etiqueta", "tres", "gramos", "dia", "guste", "comenta"],

  cam: [
    [0, 6050, 1170, 1.15],
    [["eso", -0.02], 6052, 1166, 1.19, "s"],
    [["eso", 0], VASO, 1330, 1.35, "step"],
    [["truco", -0.15], VASO, 1326, 1.39, "s"],
    [["truco", 0.35], 6050, 1060, 0.95, "io3"],
    [["y2", -0.02], 6050, 1058, 0.97, "s"],
    [["y2", 0], 5860, 1290, 1.3, "step"],
    [["tres", -0.02], 5860, 1286, 1.34, "s"],
    [["tres", 0], 6000, 1250, 1.15, "step"],
    [["otra", -0.3], 6000, 1246, 1.18, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6300]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["truco", 0], "reposo"], [["truco", 0.2], "explica", "back"], [["y2", -0.02], "explica"], [["y2", 0], "reposo"],
        [["otra", 0], "reposo"], [["otra", 0.2], "dedo", "back"]],
      gesto: [[0, "ceja"], ["nada", "sonrisa"], ["eso", "ceja"], ["arenilla", "wow"], ["truco", "sonrisa"], ["sabor2", "wow"], ["etiqueta", "sonrisa"], ["tres", "orgullo"]],
      mira: [[0, 0.4, 0.2], ["eso", 0.4, 0.6], ["truco", 0.4, 0.1], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["nada", "tres"],
      emo: [[0, "alegre"], ["nada", "feliz"], ["eso", "seria"], ["arenilla", "triste"], ["truco", "alegre"], ["sabor2", "sorpresa"], ["etiqueta", "alegre"], ["tres", "feliz"]],
      brazos: [[0, "jarras"], ["monohidrato", "abiertos"], ["eso", "dedo"], ["fondo", "senala"], ["truco", "dedo"], ["remueve", "arriba"], ["sabor2", "abiertos"],
        ["etiqueta", "posa"], ["tres", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["eso", 1, 0.5], ["truco", 0, 0.2]],
    },
    { tipo: "prop", que: "vasoArena", x: VASO, y: 1500, s: 1, t0: -1, t1: ["bien", 0] },
    { tipo: "prop", que: "vaso", x: VASO, y: 1500, s: 1, t0: ["bien", 0] },
    { tipo: "icono", x: VASO + 120, y: 1350, icono: "arrows-clockwise", color: "#1D6BFF", size: 90, t0: "remueve", t1: ["y2", -0.05] },
    { tipo: "brillos", bote: 1, t0: "tres", t1: "otra" },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["monohidrato", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Sabe", "a algo?"], size: 56, w: 680 },
    { tipo: "pildora", x: 6050, y: 925, texto: "SIN SABOR: CASI NADA", icono: "smiley-meh", color: "#6B7280", t0: "monohidrato", t1: ["eso", -0.05], size: 50, w: 760 },
    { tipo: "pildora", x: VASO, y: 1080, texto: "ARENILLA EN EL FONDO", icono: "warning", color: "#F59E0B", t0: "fondo", t1: ["truco", -0.05], size: 40, w: 620 },
    { tipo: "pildora", x: 5860, y: 1030, texto: "¿DE SABOR?", icono: "question", color: "#F59E0B", t0: "sabor2", t1: ["etiqueta", -0.05], size: 48, w: 480 },
    { tipo: "pildora", x: 5860, y: 1030, texto: "LO QUE DIGA LA ETIQUETA", icono: "tag", color: "#3D7BD9", t0: "etiqueta", t1: ["tres", -0.05], size: 40, w: 660 },
    { tipo: "pildora", x: 6000, y: 1040, texto: "3 G AL DÍA", icono: "calendar-check", color: "#16A34A", t0: "tres", t1: ["guste", -0.05], size: 50, w: 480 },
    { tipo: "pildora", x: 6000, y: 1040, texto: "COMO MÁS TE GUSTE", icono: "check-circle", color: "#16A34A", t0: "guste", t1: ["otra", -0.05], size: 50, w: 680 },
  ],
  tarjeta: {
    x: 5550, y: 560, w: 1000, t0: "truco", hasta: "y2", cierra: ["y2", -0.3], titulo: "CÓMO TOMARLA", iconoTitulo: "lightbulb",
    filas: [
      { t: "agua", icono: "drop", color: "#0EA5E9", texto: "CON AGUA", size: 56 },
      { t: "zumo", icono: "orange-slice", color: "#F59E0B", texto: "CON ZUMO", size: 56 },
      { t: "batido", icono: "pint-glass", color: "#7C3AED", texto: "EN TU BATIDO", size: 56 },
      { t: "remueve", icono: "arrows-clockwise", color: "#16A34A", texto: "Y REMUEVE BIEN", size: 56 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿es apta para veganos?" },

  sfx: [
    ["monohidrato", "pop-3", -14, "sin sabor"],
    ["eso", "whoosh-3", -17, "corte"],
    ["fondo", "pop-2", -14, "arenilla"],
    [["truco", 0.1], "pop-1", -11, "tarjeta"],
    ["agua", "pop-2", -14, "fila agua"],
    ["zumo", "pop-2", -14, "fila zumo"],
    ["batido", "pop-2", -14, "fila batido"],
    ["remueve", "pop-2", -14, "fila remueve"],
    [["remueve", 0.15], "click-2", -16, "cucharilla"],
    [["bien", 0.05], "click-2", -16, "cucharilla"],
    ["y2", "whoosh-3", -18, "corte"],
    ["etiqueta", "pop-3", -14, "etiqueta"],
    ["tres", "campanilla", -15, "3 g"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
