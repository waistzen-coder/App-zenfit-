// Vídeo viral 98: «POV: eres la barra de dominadas (solo te usan de percha)». Habla la barra. La pusieron para que la
// gente se colgara de ella… y llegan Rubén (le cuelga la toalla), Marta (la sudadera) y otro (la mochila). «Ya no soy
// una barra. Soy un perchero.» Consejo: tus cosas, a la taquilla… y la barra, para colgarte tú (Rubén se cuelga y la
// barra tiembla de alegría). Sin promesas de salud.
const X = 3700; // la barra
const BY = 1050; // altura de la barra de agarre
const SUBE = { aL: 8, eL: 6, aR: 165, eR: 8 }; // brazo arriba para colgar algo
const RX = 3280, GX = 3400, MX = 4080; // donde se quedan charlando
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const C = [X, 1050, 1.2]; // la cara de la barra
const W = [X, 1230, 0.8]; // la barra entera y la gente
const C2 = [X, 1130, 1.1]; // la barra con la ropa colgada

export default {
  numero: 98,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], me: ["Me"], pusieron: ["pusieron"], para: ["para"], colgara: ["colgara"], llega: ["Llega"], uno: ["uno"], alla: ["Allá"],
    y1: ["Y"], me2: ["me", 2], cuelga: ["cuelga"], toalla: ["toalla"], luego: ["Luego"], otra: ["otra"], sudadera: ["sudadera"], y2: ["Y", 2],
    otro: ["otro"], mochila: ["mochila"], ya: ["Ya"], soy2: ["Soy", 2], perchero: ["perchero"], consejo: ["Consejo"], tus: ["tus"],
    taquilla: ["taquilla"], y3: ["y", 3], la7: ["la", 7], colgarte: ["colgarte"], que: ["Qué", 2], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "barra", "dominadas", "gym", "pusieron", "colgara", "llega", "alla", "cuelga", "toalla", "sudadera", "mochila", "perchero",
    "consejo", "taquilla", "colgarte", "raro", "colgado", "comenta"],

  cam: [
    ...plano(0, ["llega", -0.01], C, true),
    ...plano("llega", ["ya", -0.01], W),
    ...plano("ya", ["tus", -0.01], C2),
    ...plano("tus", ["que", -0.45], W),
    [["que", -0.05], X, 1150, 0.97, "io3"],
    [["fin", 0.5], X, 1149, 0.99, "s"],
  ],
  sacudidas: [["mochila", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, 2850], ["llega", 2850], [["uno", 0.35], 3540, "io"], [["toalla", 0.3], 3540], [["luego", 0.35], RX, "io"], [["y3", 0], RX], [["colgarte", -0.15], 3640, "io"]],
      face: [[0, 1], [["toalla", 0.3], -1], [["luego", 0.4], 1]],
      y: [[0, 1800], [["colgarte", -0.05], 1800], [["colgarte", 0.12], 1720, "o"], [["colgarte", 0.25], 1770, "io"]],
      patas: [[0, { L: 0, R: 0, kL: 0, kR: 0 }], [["colgarte", 0.1], { L: 0, R: 0, kL: 0, kR: 0 }], [["colgarte", 0.35], { L: 18, R: 8, kL: 85, kR: 75 }, "io"]],
      pose: [[0, "reposo"], [["cuelga", -0.25], "reposo"], [["cuelga", 0.05], SUBE, "back"], [["toalla", 0.25], SUBE], [["toalla", 0.45], "reposo", "io"],
        [["luego", 0.45], "cruzados", "io"], [["y3", 0], "cruzados"], [["y3", 0.2], "reposo", "io"], [["colgarte", -0.2], "reposo"], [["colgarte", 0], "arriba", "back"]],
      gesto: [[0, "sonrisa"], ["toalla", "neutro"], ["luego", "sonrisa"], ["consejo", "neutro"], ["colgarte", "esfuerzo"], ["que", "sonrisa"]],
      mira: [[0, 0.6, 0], ["cuelga", 0.3, -0.8], ["luego", 0.5, 0], ["colgarte", 0.3, -0.8], ["que", 0.5, 0]],
    },
    marta: {
      x: [[0, 4550], [["toalla", 0.3], 4550], [["sudadera", -0.25], 3760, "io"], [["sudadera", 0.35], 3760], [["y2", 0.3], MX, "io"], [["taquilla", 0], MX],
        [["taquilla", 0.8], 4600, "io"]],
      face: [[0, -1], [["sudadera", 0.4], 1], [["y2", 0.35], -1], [["taquilla", 0], 1]],
      pose: [[0, "reposo"], [["sudadera", -0.3], "reposo"], [["sudadera", 0], SUBE, "back"], [["sudadera", 0.3], SUBE], [["sudadera", 0.5], "reposo", "io"],
        [["ya", 0], "telefono", "io"], [["taquilla", 0], "reposo", "io"]],
      gesto: [[0, "neutro"], ["sudadera", "sonrisa"], ["ya", "neutro"]],
      mira: [[0, 0.5, 0], ["sudadera", 0.3, -0.8], ["ya", 0.4, 0.6], ["taquilla", 0.5, 0]],
    },
    gym: {
      x: [[0, 2850], ["otra", 2850], [["mochila", -0.25], 3880, "io"], [["mochila", 0.35], 3880], [["ya", 0.2], GX, "io"], [["taquilla", 0], GX],
        [["taquilla", 0.8], 2850, "io"]],
      face: [[0, 1], [["mochila", 0.4], -1], [["ya", 0.25], 1], [["taquilla", 0], -1]],
      pose: [[0, "reposo"], [["mochila", -0.3], "reposo"], [["mochila", 0], SUBE, "back"], [["mochila", 0.3], SUBE], [["mochila", 0.5], "reposo", "io"],
        [["ya", 0.3], "cruzados", "io"], [["taquilla", 0], "reposo", "io"]],
      gesto: [[0, "neutro"], ["mochila", "sonrisa"], ["consejo", "neutro"]],
      mira: [[0, 0.5, 0], ["mochila", 0.3, -0.8], ["ya", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      tipo: "barravivo", x: X, y: BY, w: 560, fondo: true, t0: -1,
      cejas: [[0, 0], ["llega", -0.3], ["toalla", -0.9], ["luego", -0.5], ["sudadera", -0.9], ["mochila", -1], ["perchero", 0.8], ["consejo", 0], ["colgarte", -0.3]],
      mira: [[0, 0], ["pusieron", 0.3], ["llega", -1], ["uno", -0.5], ["toalla", -0.2], ["luego", 1], ["sudadera", 0], ["otro", -1], ["mochila", 0.4], ["ya", 0],
        ["colgarte", -0.2]],
      temblor: [[0, 0], ["alla", 0], [["alla", 0.05], 0.5], [["toalla", -0.05], 0.5], ["toalla", 0], ["colgarte", 0], [["colgarte", 0.1], 0.4], [["que", -0.1], 0.4], ["que", 0]],
    },
    { tipo: "prop", fondo: true, que: "toallaColgada", x: 3530, y: BY, t0: "toalla", t1: "taquilla" },
    { tipo: "prop", fondo: true, que: "sudaderaColgada", x: 3700, y: BY, t0: "sudadera", t1: "taquilla" },
    { tipo: "prop", fondo: true, que: "mochilaColgada", x: 3870, y: BY, t0: "mochila", t1: "taquilla" },
    { tipo: "prop", que: "movil", quien: "marta", t0: "ya", t1: "taquilla" },
    { tipo: "pildora", x: X, y: 1170, texto: "POV: ERES LA BARRA", icono: "hand-grabbing", color: "#8B5CF6", t0: -1, t1: ["me", -0.05], size: 42, w: 700 },
    { tipo: "pildora", x: X, y: 1170, texto: "ME PUSIERON AQUÍ…", icono: "barbell", color: "#1D6BFF", t0: "me", t1: ["para", -0.05], size: 42, w: 650 },
    { tipo: "pildora", x: X, y: 1170, texto: "PARA COLGARSE DE MÍ", icono: "hand-grabbing", color: "#22C55E", t0: "para", t1: ["llega", -0.05], size: 42, w: 720 },
    { tipo: "pildora", x: X, y: 720, texto: "LLEGA UNO…", icono: "person-simple-walk", color: "#1D6BFF", t0: "llega", t1: ["y1", -0.05], size: 60, w: 560 },
    { tipo: "pildora", x: X, y: 720, texto: "ME CUELGA LA TOALLA", icono: "towel", color: "#EF4444", t0: "me2", t1: ["otra", -0.05], size: 60, w: 880 },
    { tipo: "pildora", x: X, y: 720, texto: "OTRA: LA SUDADERA", icono: "hoodie", color: "#8B5CF6", t0: "otra", t1: ["otro", -0.05], size: 60, w: 820 },
    { tipo: "pildora", x: X, y: 720, texto: "OTRO: LA MOCHILA", icono: "backpack", color: "#F97316", t0: "otro", t1: ["ya", -0.05], size: 60, w: 800 },
    { tipo: "pildora", x: X, y: 750, texto: "YA NO SOY UNA BARRA…", icono: "x-circle", color: "#6B7280", t0: "ya", t1: ["soy2", -0.05], size: 44, w: 760 },
    { tipo: "pildora", x: X, y: 750, texto: "SOY UN PERCHERO", icono: "coat-hanger", color: "#EF4444", t0: "soy2", t1: ["tus", -0.05], size: 44, w: 640 },
    { tipo: "pildora", x: X, y: 720, texto: "TUS COSAS, A LA TAQUILLA", icono: "lockers", color: "#22C55E", t0: "tus", t1: ["y3", -0.05], size: 60, w: 1040 },
    { tipo: "pildora", x: X, y: 720, texto: "LA BARRA, PARA COLGARTE TÚ", icono: "hand-grabbing", color: "#1D6BFF", t0: "la7", t1: ["que", -0.3], size: 60, w: 1080 },
  ],
  cta: { t: ["que", -0.05], siguenos: "comenta", x: X, y: 872, titulo: "¿QUÉ HAS VISTO COLGADO?", icono: "coat-hanger", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡una bolsa de la compra!" },

  sfx: [
    ["pov", "pop-1", -14, "pov"],
    ["me", "pop-2", -15, "me pusieron aquí"],
    ["para", "pop-3", -15, "para colgarse"],
    ...["llega", "ya", "tus"].map((k) => [k, "whoosh-3", -19, "corte"]),
    ["alla", "boing", -15, "¡allá vamos!"],
    ["toalla", "whoosh-1", -16, "la toalla"],
    ["sudadera", "whoosh-1", -16, "la sudadera"],
    ["mochila", "disco-metal", -16, "la mochila contra la barra"],
    ["perchero", "punch", -15, "perchero"],
    ["taquilla", "whoosh-2", -15, "se llevan sus cosas"],
    ["colgarte", "golpe-madera", -14, "se cuelga"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
