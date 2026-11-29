// Vídeo viral 32: «"El lunes empiezo": la dieta del flaco». La creatina narra la frase favorita del flaco: el
// domingo pizza, helado y hamburguesa; el lunes ensalada… hasta las once; el martes «empiezo el lunes que viene»;
// y así desde enero (lunes nº 47). Consejo: no esperes al lunes, empieza hoy con algo pequeño. Sin promesas.
const comida = (icono, t0, t1, color) => ({ tipo: "icono", quien: "flaco", mano: "R", dx: 0, dy: -30, icono, color, size: 110, t0, t1 });

export default {
  numero: 32,
  palabras: {
    frase: ["frase"], lunes1: ["lunes", 1], domingo: ["Domingo"], pizza: ["pizza"], helado: ["helado"], hamburguesa: ["hamburguesa"],
    lunes2: ["Lunes", 2], ensalada: ["ensalada"], once: ["once"], manana: ["mañana"], martes: ["Martes"], bueno: ["bueno"],
    viene: ["viene"], y3: ["Y", 3], asi: ["así"], enero: ["enero"], consejo: ["Consejo"], esperes: ["esperes"], empieza: ["Empieza"],
    hoy: ["hoy"], pequeno: ["pequeño"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["frase", "lunes", "empiezo", "domingo", "pizza", "helado", "hamburguesa", "ensalada", "once", "martes", "enero", "consejo", "hoy", "pequeno", "comenta"],

  cam: [
    [0, 6005, 1183, 1.2],
    [["domingo", -0.02], 6005, 1181, 1.24, "s"],
    [["domingo", 0], 6005, 1200, 1.3, "step"],
    [["lunes2", -0.02], 6005, 1198, 1.34, "s"],
    [["lunes2", 0], 6005, 1183, 1.2, "step"],
    [["martes", -0.02], 6005, 1181, 1.24, "s"],
    [["martes", 0], 6005, 1200, 1.3, "step"],
    [["consejo", -0.25], 6005, 1198, 1.33, "s"],
    [["consejo", 0.2], 5990, 1040, 0.9, "io3"],
    [["tu", -0.3], 5990, 1036, 0.93, "s"],
    [["tu", 0.15], 5990, 1107, 0.97, "io3"],
    [["fin", 0.5], 5990, 1106, 0.99, "s"],
  ],
  sacudidas: [["hamburguesa", 0.05, 5], ["enero", 0.05, 6]],

  actores: {
    flaco: {
      m: 0,
      x: [[0, 6230]],
      face: [[0, -1]],
      pose: [[0, "cruzados"], [["domingo", 0], "cruzados"], [["domingo", 0.2], "batido", "back"], [["lunes2", 0], "batido"], [["once", 0.3], "batido"],
        [["martes", 0], "batido"], [["martes", 0.2], "suplica", "io"], [["y3", 0], "suplica"], [["y3", 0.2], "reposo", "io"], [["tu", 0.2], "senala", "back"]],
      gesto: [[0, "orgullo"], ["domingo", "sonrisa"], ["lunes2", "pena"], ["once", "ceja"], ["manana", "sonrisa"], ["martes", "sonrisa"], ["enero", "pena"], ["consejo", "sonrisa"]],
      mira: [[0, 0.4, 0.2], ["domingo", 0.4, -0.7], ["martes", 0.4, 0.1], ["consejo", 0.3, 0.1]],
    },
  },

  objetos: [
    { tipo: "cocina", x: 5200, t0: -1 },
    {
      tipo: "botevivo", x: 5820, y: 1500, s: 0.8, alto: 100, t0: -1,
      saltos: ["hoy"],
      emo: [[0, "alegre"], ["domingo", "aburrida"], ["hamburguesa", "sorpresa"], ["lunes2", "seria"], ["manana", "triste"], ["martes", "aburrida"], ["enero", "enfadada"], ["consejo", "alegre"], ["hoy", "feliz"]],
      brazos: [[0, "jarras"], ["domingo", "jarras"], ["hamburguesa", "abiertos"], ["lunes2", "abajo"], ["martes", "jarras"], ["enero", "abiertos"], ["consejo", "dedo"], ["hoy", "arriba"], ["tu", "saludo"]],
      saluda: [[["tu", 0.2], "fin"]],
      mira: [[0, 1, 0], ["consejo", 0, 0.2], ["tu", 0, 0.2]],
    },
    comida("pizza", "pizza", ["helado", -0.02], "#F59E0B"),
    comida("ice-cream", "helado", ["hamburguesa", -0.02], "#FF8FA3"),
    comida("hamburger", "hamburguesa", ["lunes2", 0], "#C2410C"),
    comida("leaf", "ensalada", ["manana", -0.02], "#22C55E"),
    comida("cookie", "manana", ["martes", 0], "#B07A52"),
    comida("pizza", ["viene", 0], ["y3", 0], "#F59E0B"),
    { tipo: "pildora", x: 6005, y: 845, texto: "«EL LUNES EMPIEZO»", icono: "calendar-check", color: "#1D6BFF", t0: "lunes1", t1: ["domingo", -0.05], size: 46 },
    { tipo: "pildora", x: 6005, y: 875, texto: "DOMINGO", icono: "calendar-blank", color: "#EF4444", t0: "domingo", t1: ["lunes2", -0.05], size: 50 },
    { tipo: "pildora", x: 6005, y: 845, texto: "LUNES", icono: "calendar-blank", color: "#16A34A", t0: "lunes2", t1: ["once", -0.05], size: 50 },
    { tipo: "pildora", x: 6005, y: 845, texto: "LUNES · 11:00", icono: "clock-afternoon", color: "#F59E0B", t0: "once", t1: ["martes", -0.05], size: 48 },
    { tipo: "pildora", x: 6005, y: 875, texto: "MARTES", icono: "calendar-blank", color: "#8B5CF6", t0: "martes", t1: ["enero", -0.05], size: 50 },
    { tipo: "pildora", x: 6005, y: 875, texto: "LUNES Nº 47", icono: "calendar-x", color: "#EF4444", t0: "enero", t1: ["consejo", -0.05], size: 50 },
  ],
  tarjeta: {
    x: 5490, y: 496, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "esperes", icono: "calendar-x", color: "#EF4444", texto: "NO ESPERES AL LUNES", size: 54 },
      { t: "hoy", icono: "check-circle", color: "#16A34A", texto: "EMPIEZA HOY…", size: 56 },
      { t: "pequeno", icono: "carrot", color: "#F59E0B", texto: "…CON ALGO PEQUEÑO", size: 54 },
    ],
  },
  cta: { t: ["tu", -0.05], siguenos: "comenta", x: 5990, y: 854, titulo: "¿EMPIEZAS EL LUNES?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yo sí, el lunes!" },

  sfx: [
    ["lunes1", "pop-1", -13, "el lunes empiezo"],
    ["domingo", "whoosh-3", -18, "corte"],
    ["pizza", "pop-2", -13, "pizza"],
    ["helado", "pop-2", -13, "helado"],
    ["hamburguesa", "pop-3", -12, "hamburguesa"],
    ["lunes2", "whoosh-3", -18, "corte"],
    ["ensalada", "pop-1", -13, "ensalada"],
    ["once", "click-2", -12, "las once"],
    ["manana", "boing", -14, "galleta"],
    ["martes", "whoosh-3", -18, "corte"],
    ["viene", "pop-2", -13, "pizza otra vez"],
    ["enero", "golpe-climax", -15, "lunes 47", 1.0],
    ["consejo", "pop-1", -11, "consejo"],
    ["hoy", "pop-2", -14, "empieza hoy"],
    ["pequeno", "pop-3", -14, "algo pequeño"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
