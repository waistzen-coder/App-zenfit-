// Vídeo viral 124: «Expectativa vs realidad: tu primera vez en la cinta de correr». Narra el flaco (en primera persona,
// como en el 80). Expectativa: corre como en las películas, con el pelo al viento / realidad: le da al botón de más y
// sale disparado hacia atrás. Expectativa: sprint final con música épica / realidad: diez minutos andando y agarrado a
// la barra. Consejo: empieza despacio y sube la velocidad poco a poco. Sin promesas de salud.
// Tinte dorado en las expectativas y azul oscuro en las realidades.
const CINTA = 3300; // la cinta (la banda va de 2980 a 3620; los mandos, a la derecha)
const ENCIMA = 1734; // encima de la banda
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.05 ? -4 : 0), z * 1.04, "s"],
];
const T = [CINTA + 40, 1400, 1.0]; // la cinta entera
const E1 = [CINTA + 40, 1400, 1.1]; // corre como en las películas
const R1 = [CINTA - 200, 1420, 1.0]; // el botón… y sale disparado hacia atrás
const E2 = [CINTA + 40, 1400, 1.1]; // sprint final
const R2 = [CINTA + 80, 1380, 1.2]; // andando y agarrado a la barra
const CX = CINTA + 40;
const AGARRA = { aL: -62, eL: -14, aR: 62, eR: 14 }; // agarrado a la barra (como en el 69)
const BOTON = { aL: 10, eL: 8, aR: 70, eR: 30 }; // la derecha, al panel
const VUELA = { aL: 150, eL: 10, aR: 150, eR: 10 }; // los brazos arriba, al salir disparado
const dorado = [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]];
const azul = [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]];

export default {
  numero: 124,
  sinMarcador: true,
  palabras: {
    tu: ["tu", 1], e1: ["Expectativa", 2], corro: ["corro"], con1: ["con", 1], viento: ["viento"], r1: ["Realidad", 2], doy: ["doy"], boton: ["botón"],
    mas: ["más"], y1: ["y", 1], salgo: ["salgo"], atras: ["atrás"], e2: ["Expectativa", 3], sprint: ["sprint"], con2: ["con", 2], musica: ["música"],
    r2: ["Realidad", 3], diez: ["diez"], y2: ["y", 2], agarrado: ["agarrado"], consejo: ["Consejo"], empieza: ["empieza"], sube: ["sube"],
    cual: ["Cuál"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "primera", "cinta", "correr", "peliculas", "pelo", "viento", "boton", "mas", "disparado", "atras",
    "sprint", "final", "musica", "epica", "diez", "minutos", "andando", "agarrado", "barra", "consejo", "despacio", "velocidad", "poco", "maquina", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], T, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["cual", -0.3], CX, 1250, 0.96, "s"],
    [["cual", 0.15], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["atras", 0.05, 4]],
  musica: {
    // la música épica del sprint sube de verdad
    curva: [[0, -26], [["e2", -0.02], -26], [["e2", 0.3], -18], [["r2", -0.02], -18], [["r2", 0.2], -28], [["consejo", 0], -28], [["consejo", 0.4], -26]],
  },

  actores: {
    flaco: {
      m: 0,
      x: [[0, CINTA], [["salgo", -0.05], CINTA], [["salgo", 0.5], CINTA - 420, "o"], [["e2", -0.01], CINTA - 420], ["e2", CINTA, "step"]],
      y: [[0, ENCIMA], [["salgo", -0.05], ENCIMA], [["salgo", 0.25], ENCIMA - 120, "o"], [["salgo", 0.5], 1800, "i"], [["e2", -0.01], 1800], ["e2", ENCIMA, "step"]],
      gira: [[0, 0], [["salgo", -0.05], 0], [["salgo", 0.25], -18, "o"], [["salgo", 0.5], 0, "i"]],
      agacha: [[0, 0], [["salgo", 0.45], 0], [["salgo", 0.6], 0.8, "o"], [["atras", 0.6], 0.8], [["atras", 0.9], 0.2, "io"], [["e2", -0.01], 0.2], ["e2", 0, "step"]],
      face: [[0, 1]],
      anda: [[0, ["e1", 0]], [["r1", 0], ["salgo", -0.05]], ["r2", ["fin", 1]]],
      trota: [["e1", ["r1", 0]], ["e2", ["r2", 0]]],
      sinPasos: [[["salgo", -0.05], ["e2", -0.01]]],
      temblor: [[0, 0], [["atras", 0], 0], [["atras", 0.1], 0.5], [["e2", -0.05], 0.5], ["e2", 0], [["r2", 0], 0], [["r2", 0.2], 0.25], [["consejo", 0], 0.25], [["consejo", 0.2], 0]],
      lean: [[0, 0], [["r2", 0], 0], [["r2", 0.3], 14, "io"], [["consejo", 0], 14], [["consejo", 0.3], 0, "io"]],
      pose: [[0, "reposo"], [["e1", 0], "brazos", "step"], [["r1", -0.01], "brazos"], ["r1", "reposo", "step"], [["doy", -0.05], "reposo"], [["doy", 0.15], BOTON, "back"],
        [["salgo", -0.05], BOTON], [["salgo", 0.2], VUELA, "o"], [["atras", 0.5], VUELA], [["atras", 0.8], "miedo", "io"], [["e2", -0.01], "miedo"], ["e2", "brazos", "step"],
        [["r2", -0.01], "brazos"], ["r2", AGARRA, "step"], [["consejo", 0], AGARRA], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "sonrisa"], ["mas", "orgullo"], ["salgo", "miedo"], ["e2", "esfuerzo"], ["musica", "orgullo"], ["r2", "cansado"],
        ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["doy", 0.8, 0.3], ["salgo", 0.6, -0.4], ["e2", 0.9, 0], ["r2", 0.7, 0.3], ["consejo", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "cinta", x: CINTA, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "icono", x: CINTA - 210, y: 1330, icono: "wind", color: "#BFDBFE", size: 100, tiembla: true, deco: true, t0: "con1", t1: ["r1", -0.05] },
    { tipo: "icono", x: CINTA - 250, y: 1480, icono: "wind", color: "#DBEAFE", size: 80, tiembla: true, deco: true, t0: "con1", t1: ["r1", -0.05] },
    { tipo: "icono", x: CINTA + 260, y: 1230, icono: "plus-circle", color: "#16A34A", size: 80, deco: true, t0: "mas", t1: ["e2", -0.05] },
    { tipo: "icono", x: CINTA - 170, y: 1520, icono: "wind", color: "#BFDBFE", size: 100, tiembla: true, deco: true, t0: "salgo", t1: ["e2", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "musica", t1: ["r2", -0.05] },
    { tipo: "icono", x: CINTA - 220, y: 1260, icono: "music-notes", color: "#F59E0B", size: 100, tiembla: true, deco: true, t0: "con2", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "r2", t1: "consejo" },
    { tipo: "icono", x: CINTA - 200, y: 1330, icono: "timer", color: "#F59E0B", size: 84, deco: true, t0: "diez", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1030, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["tu", -0.05], size: 48, w: 900 },
    { tipo: "pildora", x: T[0], y: 1030, texto: "1ª VEZ EN LA CINTA", icono: "person-simple-run", color: "#16A34A", t0: "tu", t1: ["e1", -0.25], size: 52, w: 760 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "COMO EN LAS PELÍCULAS…", icono: "film-slate", color: "#F59E0B", t0: "corro", t1: ["con1", -0.05], size: 44, w: 820 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "…CON EL PELO AL VIENTO", icono: "wind", color: "#F59E0B", t0: "con1", t1: ["r1", -0.25], size: 44, w: 820 },
    { tipo: "pildora", x: R1[0], y: 1040, texto: "LE DOY AL BOTÓN DE MÁS…", icono: "plus-circle", color: "#16A34A", t0: "doy", t1: ["y1", -0.05], size: 48, w: 900 },
    { tipo: "pildora", x: R1[0], y: 1040, texto: "…¡Y SALGO DISPARADO!", icono: "rocket-launch", color: "#EF4444", t0: "y1", t1: ["e2", -0.25], size: 50, w: 860 },
    { tipo: "pildora", x: E2[0], y: 1060, texto: "SPRINT FINAL…", icono: "lightning", color: "#F59E0B", t0: "sprint", t1: ["con2", -0.05], size: 46, w: 560 },
    { tipo: "pildora", x: E2[0], y: 1060, texto: "…CON MÚSICA ÉPICA", icono: "music-notes", color: "#F59E0B", t0: "con2", t1: ["r2", -0.25], size: 46, w: 700 },
    { tipo: "pildora", x: R2[0], y: 1070, texto: "10 MINUTOS ANDANDO…", icono: "person-simple-walk", color: "#6B7280", t0: "diez", t1: ["y2", -0.05], size: 40, w: 700 },
    { tipo: "pildora", x: R2[0], y: 1070, texto: "…Y AGARRADO A LA BARRA", icono: "hand-grabbing", color: "#6B7280", t0: "y2", t1: ["consejo", 0.1], size: 40, w: 740 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["cual", 0.5], cierra: ["cual", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "empieza", icono: "person-simple-walk", color: "#16A34A", texto: "EMPIEZA DESPACIO", size: 54 },
      { t: "sube", icono: "trend-up", color: "#1D6BFF", texto: "SUBE POCO A POCO", size: 54 },
    ],
  },
  cta: { t: ["cual", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿TU PRIMERA MÁQUINA?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡la bici!" },

  sfx: [
    ["tu", "pop-1", -13, "primera vez"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["corro", "whoosh-2", -16, "corro"],
    ["con1", "whoosh-1", -16, "el pelo al viento"],
    ["mas", "click-2", -10, "el botón de más"],
    ["salgo", "whoosh-1", -12, "sale disparado"],
    [["atras", 0.05], "golpe-madera", -12, "aterriza"],
    ["sprint", "pop-3", -15, "sprint"],
    [["musica", 0.05], "campanilla", -14, "música épica"],
    ["diez", "pop-2", -15, "diez minutos"],
    ["agarrado", "pop-3", -15, "agarrado"],
    ["consejo", "pop-1", -11, "consejo"],
    ["empieza", "pop-2", -14, "fila"],
    ["sube", "pop-2", -14, "fila"],
    [["cual", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
