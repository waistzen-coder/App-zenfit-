// Vídeo viral 79: «La creatina responde: ¿Cuánto es un cacito?». Depende del bote: la etiqueta dice cuántos gramos lleva;
// se llena raso, no colmado; si no te fías, báscula de cocina: tres gramos. Lo que cuenta es la constancia: tres gramos,
// cada día. Consejos de uso, sin promesas de salud.
export default {
  numero: 79,
  palabras: {
    que: ["Que"], cacito: ["cacito"], depende: ["Depende"], bote: ["bote"], mira: ["Mira"], etiqueta: ["etiqueta"], gramos1: ["gramos", 1],
    raso: ["raso"], colmado: ["colmado"], no2: ["No", 2], bascula: ["báscula"], tres1: ["tres", 1], lo: ["Lo"], constancia: ["constancia"],
    tres2: ["tres", 2], otra: ["Otra"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["cacito", "bote", "etiqueta", "gramos", "raso", "colmado", "bascula", "tres", "constancia", "dia", "comenta"],

  cam: [
    [0, 6050, 1170, 1.15],
    [["mira", -0.15], 6052, 1168, 1.17, "s"],
    [["mira", 0.35], 6050, 1060, 0.95, "io3"],
    [["no2", -0.15], 6050, 1056, 0.97, "s"],
    [["no2", 0.2], 6030, 1260, 1.2, "io3"],
    [["lo", -0.02], 6030, 1256, 1.24, "s"],
    [["lo", 0], 5990, 1280, 1.3, "step"],
    [["otra", -0.3], 5990, 1276, 1.34, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],
  sacudidas: [["colmado", 0.05, 4]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6250]],
      face: [[0, -1]],
      pose: [[0, "reposo"], [["no2", 0], "reposo"], [["no2", 0.2], "batido", "back"], [["lo", -0.02], "batido"], [["lo", 0], "reposo"],
        [["otra", 0], "reposo"], [["otra", 0.2], "senala", "back"]],
      gesto: [[0, "ceja"], ["depende", "serio"], ["etiqueta", "sonrisa"], ["colmado", "wow"], ["no2", "ceja"], ["bascula", "orgullo"], ["tres1", "wow"], ["lo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["no2", 0.4, -0.5], ["lo", 0.4, 0.1], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["bote", "tres2"],
      emo: [[0, "alegre"], ["depende", "seria"], ["etiqueta", "alegre"], ["colmado", "sorpresa"], ["no2", "alegre"], ["tres1", "feliz"], ["lo", "alegre"], ["tres2", "feliz"]],
      brazos: [[0, "jarras"], ["depende", "abiertos"], ["mira", "dedo"], ["raso", "abajo"], ["colmado", "abiertos"], ["no2", "jarras"], ["tres1", "arriba"], ["lo", "abajo"], ["tres2", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["no2", 1, 0.1], ["lo", 0, 0.2]],
    },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["depende", -0.05], cabecera: "Respuesta a @usuario", lineas: ["¿Cuánto es", "un cacito?"], size: 56, w: 680 },
    { tipo: "prop", que: "bascula", quien: "flaco", t0: ["no2", 0.2], t1: "lo" },
    { tipo: "cacitos", quien: "flaco", t0: "tres1", t1: ["lo", -0.05], n: 1, color: "#FFFFFF", dy: -100 },
    { tipo: "brillos", bote: 1, t0: "tres2", t1: "otra" },
    { tipo: "pildora", x: 6050, y: 925, texto: "DEPENDE DEL BOTE", icono: "question", color: "#F59E0B", t0: "depende", t1: ["mira", -0.05], size: 50, w: 700 },
    { tipo: "pildora", x: 6030, y: 1010, texto: "¿NO TE FÍAS?", icono: "question", color: "#F59E0B", t0: "no2", t1: ["bascula", -0.05], size: 50, w: 560 },
    { tipo: "pildora", x: 6030, y: 1010, texto: "BÁSCULA DE COCINA", icono: "scales", color: "#3D7BD9", t0: "bascula", t1: ["tres1", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: 6030, y: 1010, texto: "3 G Y LISTO", icono: "check-circle", color: "#16A34A", t0: "tres1", t1: ["lo", -0.02], size: 50, w: 520 },
    { tipo: "pildora", x: 5990, y: 1040, texto: "CONSTANCIA", icono: "calendar-check", color: "#16A34A", t0: "constancia", t1: ["tres2", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: 5990, y: 1040, texto: "3 G, CADA DÍA", icono: "calendar-check", color: "#16A34A", t0: "tres2", t1: ["otra", -0.05], size: 50, w: 560 },
  ],
  tarjeta: {
    x: 5550, y: 560, w: 1000, t0: "mira", hasta: "no2", cierra: ["no2", -0.3], titulo: "CÓMO MEDIRLO", iconoTitulo: "magnifying-glass",
    filas: [
      { t: "etiqueta", icono: "tag", color: "#3D7BD9", texto: "MIRA LA ETIQUETA", size: 56 },
      { t: "gramos1", icono: "scales", color: "#7C3AED", texto: "GRAMOS POR CACITO", size: 56 },
      { t: "raso", icono: "check-circle", color: "#16A34A", texto: "LLÉNALO RASO", size: 56 },
      { t: "colmado", icono: "x-circle", color: "#EF4444", texto: "NO COLMADO", size: 56 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿sabe a algo?" },

  sfx: [
    ["depende", "pop-3", -14, "depende del bote"],
    ["mira", "pop-1", -11, "tarjeta"],
    ["etiqueta", "pop-2", -14, "fila etiqueta"],
    ["gramos1", "pop-2", -14, "fila gramos"],
    ["raso", "pop-2", -14, "fila raso"],
    ["colmado", "boing", -13, "¡no colmado!"],
    ["no2", "whoosh-3", -17, "corte"],
    ["bascula", "pop-3", -14, "báscula"],
    ["tres1", "campanilla", -15, "3 g"],
    ["lo", "whoosh-3", -18, "corte"],
    ["tres2", "campanilla", -15, "tres gramos"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
