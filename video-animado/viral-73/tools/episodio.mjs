// Vídeo viral 73: «La creatina responde: ¿y con leche vegetal?» (era el ejemplo de la llamada del 67). De avena, de
// soja o de almendra, la que más te guste; eso sí, prepárala y tómatela al momento, no la dejes para mañana; lo que
// cuenta es la constancia: tres gramos, cada día. Consejos de uso, sin promesas de salud.
export default {
  numero: 73,
  palabras: {
    claro: ["Claro"], de1: ["De", 1], avena: ["avena"], soja: ["soja"], almendra: ["almendra"], guste: ["guste"], eso: ["Eso"], prepara: ["prepárame"],
    momento: ["momento"], no: ["no"], manana: ["mañana"], lo: ["Lo"], constancia: ["constancia"], tres: ["tres"], cada: ["cada"], otra: ["Otra"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["vegetal", "claro", "avena", "soja", "almendra", "guste", "preparame", "momento", "manana", "constancia", "tres", "gramos", "dia", "comenta"],

  cam: [
    [0, 6050, 1170, 1.15],
    [["de1", -0.15], 6052, 1168, 1.17, "s"],
    [["de1", 0.35], 6050, 1040, 0.9, "io3"],
    [["eso", -0.15], 6050, 1036, 0.93, "s"],
    [["eso", 0.2], 6000, 1260, 1.3, "io3"],
    [["lo", -0.02], 6000, 1256, 1.34, "s"],
    [["lo", 0], 5960, 1280, 1.3, "step"],
    [["otra", -0.3], 5960, 1276, 1.34, "s"],
    [["otra", 0.15], 6050, 1107, 0.97, "io3"],
    [["fin", 0.5], 6050, 1106, 0.99, "s"],
  ],
  sacudidas: [["manana", 0.05, 4]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6200]],
      face: [[0, -1]],
      temblor: [[0, 0], [["prepara", 0], 0], [["prepara", 0.1], 0.5], [["momento", -0.05], 0.5], ["momento", 0]],
      pose: [[0, "reposo"], [["eso", 0], "reposo"], [["eso", 0.2], "batido", "back"], [["lo", -0.02], "batido"], [["lo", 0], "reposo"],
        [["otra", 0], "reposo"], [["otra", 0.2], "senala", "back"]],
      gesto: [[0, "ceja"], ["claro", "sonrisa"], ["prepara", "esfuerzo"], ["momento", "orgullo"], ["manana", "wow"], ["lo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["prepara", 0.4, -0.5], ["momento", 0.4, 0.1], ["otra", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["claro", "guste"],
      emo: [[0, "alegre"], ["claro", "feliz"], ["eso", "seria"], ["momento", "alegre"], ["manana", "sorpresa"], ["lo", "alegre"], ["tres", "feliz"]],
      brazos: [[0, "jarras"], ["claro", "arriba"], ["de1", "abajo"], ["guste", "abiertos"], ["eso", "dedo"], ["manana", "abiertos"], ["lo", "abajo"], ["tres", "arriba"], ["otra", "saludo"]],
      saluda: [[["otra", 0.2], "fin"]],
      mira: [[0, 0, 0.2], ["eso", 1, 0.1], ["lo", 0, 0.2]],
    },
    { tipo: "comentario", x: 6100, y: 925, t0: -1, t1: ["de1", -0.15], cabecera: "Respuesta a @usuario", lineas: ["¿Y con leche", "vegetal?"], size: 56, w: 680 },
    { tipo: "prop", que: "batido", quien: "flaco", t0: ["eso", 0.2], t1: "lo" },
    { tipo: "icono", quien: "flaco", mano: "R", dy: -200, icono: "lightning", color: "#F59E0B", size: 80, tiembla: true, t0: "momento", t1: ["no", -0.05] },
    { tipo: "brillos", bote: 1, t0: "tres", t1: "otra" },
    { tipo: "pildora", x: 6000, y: 1000, texto: "AL MOMENTO", icono: "lightning", color: "#F59E0B", t0: "momento", t1: ["no", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: 6000, y: 1000, texto: "¡NO PARA MAÑANA!", icono: "calendar-x", color: "#EF4444", t0: "no", t1: ["lo", -0.02], size: 44, w: 660 },
    { tipo: "pildora", x: 5960, y: 1040, texto: "CONSTANCIA", icono: "calendar-check", color: "#16A34A", t0: "constancia", t1: ["tres", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: 5960, y: 1040, texto: "3 G, CADA DÍA", icono: "calendar-check", color: "#16A34A", t0: "tres", t1: ["otra", -0.05], size: 50, w: 560 },
  ],
  tarjeta: {
    x: 5550, y: 496, w: 1000, t0: "de1", hasta: "eso", cierra: ["eso", -0.3], titulo: "¿CON CUÁL ME TOMAS?", iconoTitulo: "chat-circle-dots",
    filas: [
      { t: "avena", icono: "grains", color: "#D97706", texto: "DE AVENA", size: 56 },
      { t: "soja", icono: "plant", color: "#16A34A", texto: "DE SOJA", size: 56 },
      { t: "almendra", icono: "acorn", color: "#92400E", texto: "DE ALMENDRA", size: 56 },
    ],
  },
  cta: { t: ["otra", -0.05], siguenos: "comenta", x: 6050, y: 854, titulo: "¿OTRA DUDA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¿y con café?" },

  sfx: [
    ["claro", "campanilla", -15, "¡claro!"],
    ["de1", "pop-1", -11, "tarjeta"],
    ["avena", "pop-2", -14, "fila avena"],
    ["soja", "pop-2", -14, "fila soja"],
    ["almendra", "pop-2", -14, "fila almendra"],
    ["eso", "whoosh-3", -17, "corte"],
    ["momento", "pop-3", -14, "al momento"],
    ["manana", "boing", -13, "¡no para mañana!"],
    ["lo", "whoosh-3", -18, "corte"],
    ["tres", "campanilla", -15, "tres gramos"],
    [["otra", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
