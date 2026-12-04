// Vídeo viral 67: «La creatina responde: ¿la puedo tomar con zumo?» (era el ejemplo de la llamada del 62). Con agua,
// con zumo o en el batido, como más te guste; eso sí, remueve bien para que no queden grumos; lo que cuenta es la
// constancia: tres gramos, cada día. Consejos de uso, sin promesas de salud.
export default {
  numero: 67,
  palabras: {
    claro: ["Claro"], con2: ["Con", 2], agua: ["agua"], zumo2: ["zumo", 2], batido: ["batido"], guste: ["guste"], eso: ["Eso"], remueve: ["remueve"],
    grumos: ["grumos"], lo: ["Lo"], constancia: ["constancia"], tres: ["tres"], cada: ["cada"], otra: ["Otra"], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["zumo", "claro", "agua", "batido", "guste", "remueve", "grumos", "fondo", "constancia", "tres", "gramos", "dia", "comenta"],

  cam: [
    [0, 6050, 1170, 1.15],
    [["con2", -0.15], 6052, 1168, 1.17, "s"],
    [["con2", 0.35], 6050, 1040, 0.9, "io3"],
    [["eso", -0.15], 6050, 1036, 0.93, "s"],
    [["eso", 0.2], 6000, 1260, 1.3, "io3"],
    [["lo", -0.02], 6000, 1256, 1.34, "s"],
    [["lo", 0], 5960, 1280, 1.3, "step"],
    [["otra", -0.3], 5960, 1276, 1.34, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],
  sacudidas: [["grumos", 0.05, 4]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6200]],
      face: [[0, -1]],
      temblor: [[0, 0], [["remueve", 0], 0], [["remueve", 0.1], 0.5], [["grumos", -0.05], 0.5], ["grumos", 0]],
      pose: [[0, "reposo"], [["eso", 0], "reposo"], [["eso", 0.2], "batido", "back"], [["lo", -0.02], "batido"], [["lo", 0], "reposo"],
        [["otra", 0], "reposo"], [["otra", 0.2], "senala", "back"]],
      gesto: [[0, "ceja"], ["claro", "sonrisa"], ["remueve", "esfuerzo"], ["grumos", "wow"], ["lo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["remueve", 0.4, -0.5], ["grumos", 0.4, 0.1], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["claro", "guste"],
      emo: [[0, "alegre"], ["claro", "feliz"], ["eso", "seria"], ["grumos", "sorpresa"], ["lo", "alegre"], ["tres", "feliz"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["con2", "abajo"], ["guste", "abiertos"], ["eso", "dedo"], ["grumos", "abiertos"], ["lo", "abajo"], ["tres", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["eso", 1, 0.1], ["lo", 0, 0.2]],
    },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["con2", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿La puedo tomar", "con zumo?"], size: 56, w: 680 },
    { tipo: "prop", que: "batido", quien: "flaco", t0: ["eso", 0.2], t1: "lo" },
    { tipo: "icono", quien: "flaco", mano: "R", dy: -200, icono: "arrows-clockwise", color: "#1D6BFF", size: 80, tiembla: true, t0: "remueve", t1: ["grumos", -0.05] },
    { tipo: "brillos", bote: 1, t0: "tres", t1: "otra" },
    { tipo: "pildora", x: 6000, y: 1000, texto: "REMUEVE BIEN", icono: "arrows-clockwise", color: "#1D6BFF", t0: "remueve", t1: ["grumos", -0.05], size: 48, w: 560 },
    { tipo: "pildora", x: 6000, y: 1000, texto: "¡SIN GRUMOS!", icono: "cube", color: "#EF4444", t0: "grumos", t1: ["lo", -0.02], size: 50, w: 560 },
    { tipo: "pildora", x: 5960, y: 1040, texto: "CONSTANCIA", icono: "calendar-check", color: "#16A34A", t0: "constancia", t1: ["tres", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: 5960, y: 1040, texto: "3 G, CADA DÍA", icono: "calendar-check", color: "#16A34A", t0: "tres", t1: ["otra", -0.05], size: 50, w: 560 },
  ],
  tarjeta: {
    x: 5550, y: 496, w: 1000, t0: "con2", hasta: "eso", cierra: ["eso", -0.3], titulo: "¿CON QUÉ ME TOMAS?", iconoTitulo: "chat-circle-dots",
    filas: [
      { t: "agua", icono: "drop", color: "#3BA4F6", texto: "CON AGUA", size: 56 },
      { t: "zumo2", icono: "orange-slice", color: "#F59E0B", texto: "CON ZUMO", size: 56 },
      { t: "batido", icono: "drop-half-bottom", color: "#1D6BFF", texto: "EN TU BATIDO", size: 56 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con leche vegetal?" },

  sfx: [
    ["claro", "campanilla", -15, "¡claro!"],
    ["con2", "pop-1", -11, "tarjeta"],
    ["agua", "pop-2", -14, "fila agua"],
    ["zumo2", "pop-2", -14, "fila zumo"],
    ["batido", "pop-2", -14, "fila batido"],
    ["eso", "whoosh-3", -17, "corte"],
    ["remueve", "pop-3", -14, "remueve"],
    ["grumos", "boing", -13, "¡grumos!"],
    ["lo", "whoosh-3", -18, "corte"],
    ["tres", "campanilla", -15, "tres gramos"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
