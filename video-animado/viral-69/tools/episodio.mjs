// Vídeo viral 69: «POV: eres la cinta de correr del gym». Habla la cinta: la compraron para correr y la gente viene a
// andar mirando el móvil (el flaco, 40 minutos a 2 km/h); Marta se agarra a las barras como en una montaña rusa;
// Rubén corre a tope cinco minutos y se va. Consejo: si andas, suelta las barras y mira al frente. Sin declaraciones
// de salud.
const CINTA = 2960;
const ENCIMA = 1734;
// agarrada a las barras de la cinta: los dos brazos hacia delante, codos casi rectos
const AGARRA = { aL: -62, eL: -14, aR: 62, eR: 14 };

export default {
  numero: 69,
  sinMarcador: true,
  palabras: {
    me: ["Me"], correr2: ["correr", 2], gente: ["gente"], andar: ["andar"], mirando: ["mirando"], movil: ["móvil"], este1: ["Este", 1], cuarenta: ["cuarenta"],
    dos: ["dos"], esta: ["Esta"], agarra: ["agarra"], montana: ["montaña"], este2: ["este", 2], tope: ["tope"], cinco: ["cinco"], va: ["va"],
    consejo: ["Consejo"], suelta: ["suelta"], mira: ["mira"], tu: ["tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "cinta", "correr", "andar", "movil", "cuarenta", "minutos", "dos", "hora", "barras", "montana", "tope", "cinco", "consejo", "suelta", "frente", "tipo", "comenta"],

  cam: [
    [0, 3000, 1440, 1.1],
    [["este1", -0.02], 3000, 1438, 1.13, "s"],
    [["este1", 0], 2990, 1400, 1.2, "step"],
    [["esta", -0.02], 2990, 1398, 1.23, "s"],
    [["esta", 0], 3000, 1340, 1.1, "step"],
    [["este2", -0.02], 3000, 1338, 1.13, "s"],
    [["este2", 0], 3000, 1395, 1.18, "step"],
    [["consejo", -0.25], 3000, 1393, 1.21, "s"],
    [["consejo", 0.2], 3040, 1290, 0.95, "io3"],
    [["tu", -0.45], 3040, 1290, 0.96, "s"],
    [["tu", -0.05], 3040, 1150, 0.97, "io3"],
    [["fin", 0.5], 3040, 1149, 0.99, "s"],
  ],
  sacudidas: [["montana", 0.3, 5]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 2350], [["gente", 0], 2350], [["andar", 0], CINTA, "io"], [["consejo", -0.01], CINTA], ["consejo", 2380, "step"], [["consejo", 0.8], CINTA, "io"]],
      y: [[0, 1800], [["andar", -0.05], 1800], [["andar", 0.1], ENCIMA], [["consejo", -0.01], ENCIMA], ["consejo", 1800, "step"], [["consejo", 0.7], 1800], [["consejo", 0.85], ENCIMA]],
      face: [[0, 1]],
      trota: [[["andar", 0.1], "esta"], ["consejo", ["fin", 1]]],
      oculto: [["esta", "consejo"]],
      pose: [[0, "reposo"], [["movil", -0.05], "reposo"], [["movil", 0.15], "telefono", "back"], [["esta", -0.02], "telefono"], [["consejo", 0], "reposo"]],
      gesto: [[0, "sonrisa"], ["mirando", "orgullo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["mirando", 0.4, 0.6], ["consejo", 0.9, 0]],
    },
    marta: {
      m: 0.1,
      x: [[0, CINTA]],
      y: [[0, ENCIMA]],
      face: [[0, 1]],
      trota: [["esta", "este2"]],
      oculto: [[0, "esta"], ["este2", null]],
      temblor: [[0, 0], [["agarra", 0], 0], [["agarra", 0.1], 0.6]],
      pose: [[0, "miedo"], [["agarra", -0.05], "miedo"], [["agarra", 0.15], AGARRA, "back"]],
      gesto: [[0, "wow"], ["agarra", "miedo"]],
      mira: [[0, 0.9, 0.1]],
    },
    ruben: {
      m: 0.45,
      x: [[0, CINTA], [["va", -0.1], CINTA], [["va", 1.0], 3800, "io"]],
      y: [[0, ENCIMA], [["va", -0.1], ENCIMA], [["va", 0.1], 1800]],
      face: [[0, 1]],
      trota: [["este2", ["va", 1.0]]],
      oculto: [[0, "este2"]],
      pose: [[0, "brazos"]],
      gesto: [[0, "esfuerzo"], ["va", "orgullo"]],
      mira: [[0, 0.9, 0], ["va", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "cinta", x: 3000, t0: -1 },
    { tipo: "icono", x: 3260, y: 1210, icono: "chat-teardrop-dots", color: "#1D6BFF", size: 90, tiembla: true, t0: -1, t1: ["me", -0.05] },
    { tipo: "prop", que: "movil", quien: "flaco", t0: "movil", t1: "esta" },
    { tipo: "gotas", quien: "ruben", t0: "tope", t1: "va" },
    { tipo: "brillos", quien: "flaco", t0: ["consejo", 0.2], t1: "tu" },
    { tipo: "pildora", x: 3000, y: 1050, texto: "POV: ERES LA CINTA", icono: "person-simple-run", color: "#1D6BFF", t0: -1, t1: ["me", -0.05], size: 46, w: 680 },
    { tipo: "pildora", x: 3000, y: 1050, texto: "PARA CORRER…", icono: "person-simple-run", color: "#22C55E", t0: "correr2", t1: ["andar", -0.05], size: 50, w: 600 },
    { tipo: "pildora", x: 3000, y: 1050, texto: "…Y VIENEN A ANDAR", icono: "person-simple-walk", color: "#EF4444", t0: "andar", t1: ["este1", -0.02], size: 46, w: 700 },
    { tipo: "pildora", x: 2990, y: 1050, texto: "40 MINUTOS", icono: "timer", color: "#F59E0B", t0: "cuarenta", t1: ["dos", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: 2990, y: 1050, texto: "A 2 KM/H", icono: "gauge", color: "#EF4444", t0: "dos", t1: ["esta", -0.02], size: 52, w: 480 },
    { tipo: "pildora", x: 2990, y: 985, texto: "¡MONTAÑA RUSA!", icono: "warning", color: "#D946EF", t0: "montana", t1: ["este2", -0.02], size: 48, w: 650 },
    { tipo: "pildora", x: 2990, y: 1030, texto: "¡A TOPE!", icono: "lightning", color: "#EF4444", t0: "tope", t1: ["cinco", -0.05], size: 54, w: 480 },
    { tipo: "pildora", x: 2990, y: 1030, texto: "5 MINUTOS", icono: "timer", color: "#F59E0B", t0: "cinco", t1: ["va", -0.3], size: 52, w: 520 },
    { tipo: "pildora", x: 2990, y: 1030, texto: "…Y SE VA", icono: "door-open", color: "#6366F1", t0: "va", t1: ["consejo", -0.05], size: 54, w: 480 },
  ],
  tarjeta: {
    x: 2540, y: 770, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "suelta", icono: "hand-palm", color: "#1D6BFF", texto: "SUELTA LAS BARRAS", size: 54 },
      { t: "mira", icono: "eyes", color: "#22C55E", texto: "MIRA AL FRENTE", size: 56 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: 3040, y: 872, titulo: "¿QUÉ TIPO ERES?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el del móvil!" },

  sfx: [
    ["correr2", "pop-2", -14, "para correr"],
    ["andar", "boing", -15, "a andar"],
    ["este1", "whoosh-3", -18, "corte"],
    ["cuarenta", "click-2", -12, "40 minutos"],
    ["dos", "pop-3", -14, "2 km/h"],
    ["esta", "whoosh-3", -18, "corte"],
    ["montana", "boing", -13, "montaña rusa"],
    ["este2", "whoosh-3", -18, "corte"],
    ["tope", "pop-2", -14, "a tope"],
    ["cinco", "click-2", -12, "5 minutos"],
    ["va", "whoosh-1", -16, "se va"],
    ["consejo", "pop-1", -11, "consejo"],
    ["suelta", "pop-2", -14, "fila"],
    ["mira", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
