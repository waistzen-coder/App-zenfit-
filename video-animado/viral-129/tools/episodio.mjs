// Vídeo viral 129: «Expectativa vs realidad: estirar después de entrenar». Narra el flaco (en primera persona, como en
// el 124). Expectativa: diez minutos de estiramientos, como un bailarín / realidad: intenta tocarse los pies y llega a
// las rodillas. Expectativa: estira todo, sin prisa y respirando / realidad: dos segundos por brazo y a la ducha (toalla
// a la cabeza y se va). Consejo: estira suave, sin rebotes y sin forzar. Sin promesas de salud.
// Tinte dorado en las expectativas y azul oscuro en las realidades.
const X = 3300; // la esterilla
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.05 ? -4 : 0), z * 1.04, "s"],
];
const T = [X, 1400, 1.0]; // el flaco en la esterilla
const E1 = [X, 1400, 1.1]; // como un bailarín
const R1 = [X + 20, 1440, 1.15]; // llega a las rodillas
const E2 = [X + 20, 1420, 1.1]; // sin prisa y respirando
const R2 = [X + 160, 1400, 1.0]; // dos segundos por brazo… y a la ducha
const CX = X;
const TOCA = { aL: 4, eL: 0, aR: 4, eR: 0 }; // los brazos estirados hacia abajo (con «lean», hacia los pies)
const CRUZA_R = { aL: 8, eL: 6, aR: 46, eR: -128 }; // el brazo derecho cruzado delante del pecho
const CRUZA_L = { aL: 46, eL: -128, aR: 8, eR: 6 };
const dorado = [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]];
const azul = [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]];
// expectativa 1: se estira a un lado y a otro, con los brazos arriba
const VAIVEN = [0.5, 1.4, 2.3, 3.2].map((d, k) => [["e1", d], k % 2 ? -12 : 12, "io"]);

export default {
  numero: 129,
  sinMarcador: true,
  palabras: {
    estirar: ["estirar"], e1: ["Expectativa", 2], diez: ["diez"], como: ["como"], r1: ["Realidad", 2], intento: ["intento"], tocarme: ["tocarme"],
    y1: ["y", 1], llego: ["llego"], e2: ["Expectativa", 3], estiro: ["estiro"], sin1: ["sin", 1], respirando: ["respirando"], r2: ["Realidad", 3],
    dos: ["dos"], segundos: ["segundos"], y3: ["y", 3], ducha: ["ducha"], consejo: ["Consejo"], estira: ["estira"], sin2: ["sin", 2], tu: ["Tú"],
    comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "estirar", "entrenar", "diez", "minutos", "estiramientos", "bailarin", "tocarme", "pies", "rodillas", "estiro",
    "todo", "prisa", "respirando", "dos", "segundos", "brazo", "ducha", "consejo", "suave", "rebotes", "forzar", "estiras", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], T, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["tu", -0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.15], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["llego", 0.05, 2]],
  musica: {
    // el bailarín: la música sube; en la realidad, baja
    curva: [[0, -26], [["como", -0.02], -26], [["como", 0.3], -20], [["r1", -0.02], -20], [["r1", 0.2], -27], [["consejo", 0], -27], [["consejo", 0.4], -26]],
  },

  actores: {
    flaco: {
      m: 0,
      x: [[0, X], [["y3", 0.1], X], [["ducha", 0.9], X + 520, "lin"], [["consejo", -0.01], X + 520], ["consejo", X, "step"]],
      face: [[0, 1]],
      sinPasos: [[["consejo", -0.02], ["consejo", 0.02]]],
      gira: [[0, 0], [["e1", 0], 0], ...VAIVEN, [["r1", -0.01], -12], ["r1", 0, "step"]],
      lean: [[0, 0], [["tocarme", 0], 0], [["tocarme", 0.4], 34, "io"], [["e2", -0.01], 34], ["e2", 0, "step"], [["sin1", 0], 0], [["sin1", 0.8], 62, "io"],
        [["r2", -0.01], 62], ["r2", 0, "step"], [["estira", 0], 0], [["estira", 0.7], 26, "io"], [["tu", -0.4], 26], [["tu", 0], 0, "io"]],
      temblor: [[0, 0], [["y1", 0], 0], [["y1", 0.1], 0.5], [["e2", -0.01], 0.5], ["e2", 0]],
      pose: [[0, "reposo"], ["e1", "arriba", "step"], [["r1", -0.01], "arriba"], ["r1", "reposo", "step"], [["tocarme", 0], "reposo"], [["tocarme", 0.3], TOCA, "io"],
        [["e2", -0.01], TOCA], ["e2", "reposo", "step"], [["estiro", 0], "reposo"], [["estiro", 0.4], "arriba", "io"], [["sin1", 0], "arriba"], [["sin1", 0.6], TOCA, "io"],
        [["r2", -0.01], TOCA], ["r2", "reposo", "step"], [["dos", 0], "reposo"], [["dos", 0.15], CRUZA_R, "io"], [["segundos", 0.35], CRUZA_R], [["segundos", 0.5], CRUZA_L, "io"],
        [["y3", -0.05], CRUZA_L], [["y3", 0.15], "toalla", "io"], [["consejo", -0.01], "toalla"], ["consejo", "reposo", "step"], [["estira", 0], "reposo"],
        [["estira", 0.5], TOCA, "io"], [["tu", -0.4], TOCA], [["tu", 0], "reposo", "io"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "neutro"], ["tocarme", "esfuerzo"], ["llego", "pena"], ["e2", "orgullo"], ["sin1", "dormido"], ["r2", "neutro"],
        ["y3", "sonrisa"], ["consejo", "sonrisa"]],
      mira: [[0, 0.9, 0], ["e1", 0.6, -0.4], ["r1", 0.9, 0], ["tocarme", 0.6, 0.8], ["e2", 0.9, 0], ["sin1", 0.5, 0.5], ["r2", 0.9, 0], ["consejo", 0.9, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "prop", que: "esterillaYoga", x: X, y: 1800, s: 1.1, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: dorado },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: azul },
    { tipo: "brillos", quien: "flaco", t0: "como", t1: ["r1", -0.05] },
    { tipo: "icono", x: X - 260, y: 1250, icono: "timer", color: "#F59E0B", size: 90, deco: true, t0: "diez", t1: ["r1", -0.05] },
    { tipo: "icono", x: X + 250, y: 1560, icono: "ruler", color: "#F59E0B", size: 90, rot: 90, deco: true, t0: "llego", t1: ["e2", -0.05] },
    { tipo: "icono", x: X - 250, y: 1330, icono: "wind", color: "#BFDBFE", size: 90, tiembla: true, deco: true, t0: "respirando", t1: ["r2", -0.05] },
    { tipo: "icono", x: X + 260, y: 1290, icono: "flower-lotus", color: "#F472B6", size: 90, deco: true, t0: "sin1", t1: ["r2", -0.05] },
    { tipo: "prop", que: "toalla", quien: "flaco", t0: "y3", t1: ["consejo", -0.01] },
    { tipo: "icono", x: X + 540, y: 1180, icono: "shower", color: "#38BDF8", size: 100, deco: true, t0: "ducha", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: T[0], y: 1030, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["estirar", -0.05], size: 48, w: 900 },
    { tipo: "pildora", x: T[0], y: 1030, texto: "ESTIRAR AL ACABAR", icono: "person-simple-tai-chi", color: "#16A34A", t0: "estirar", t1: ["e1", -0.25], size: 52, w: 760 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "10 MIN DE ESTIRAMIENTOS…", icono: "timer", color: "#F59E0B", t0: "diez", t1: ["como", -0.05], size: 44, w: 820 },
    { tipo: "pildora", x: E1[0], y: 1060, texto: "…COMO UN BAILARÍN", icono: "sparkle", color: "#F59E0B", t0: "como", t1: ["r1", -0.25], size: 44, w: 700 },
    { tipo: "pildora", x: R1[0], y: 1080, texto: "INTENTO TOCARME LOS PIES…", icono: "arrow-down", color: "#6B7280", t0: "intento", t1: ["y1", -0.05], size: 42, w: 780 },
    { tipo: "pildora", x: R1[0], y: 1080, texto: "…¡Y LLEGO A LAS RODILLAS!", icono: "ruler", color: "#EF4444", t0: "y1", t1: ["e2", -0.25], size: 42, w: 780 },
    { tipo: "pildora", x: E2[0], y: 1060, texto: "ESTIRO TODO…", icono: "person-simple-tai-chi", color: "#F59E0B", t0: "estiro", t1: ["sin1", -0.05], size: 44, w: 540 },
    { tipo: "pildora", x: E2[0], y: 1060, texto: "…SIN PRISA Y RESPIRANDO", icono: "wind", color: "#F59E0B", t0: "sin1", t1: ["r2", -0.25], size: 44, w: 820 },
    { tipo: "pildora", x: R2[0], y: 1020, texto: "2 SEGUNDOS POR BRAZO…", icono: "timer", color: "#6B7280", t0: "dos", t1: ["y3", -0.05], size: 50, w: 840 },
    { tipo: "pildora", x: R2[0], y: 1020, texto: "…¡Y A LA DUCHA!", icono: "shower", color: "#0EA5E9", t0: "y3", t1: ["consejo", 0.1], size: 50, w: 620 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["tu", 0.5], cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "estira", icono: "feather", color: "#16A34A", texto: "ESTIRA SUAVE", size: 54 },
      { t: "sin2", icono: "prohibit", color: "#EF4444", texto: "SIN REBOTES NI FORZAR", size: 54 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿TÚ ESTIRAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡dos segundos!" },

  sfx: [
    ["estirar", "pop-1", -13, "estirar"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["diez", "click-2", -12, "diez minutos"],
    [["como", 0.05], "campanilla", -14, "como un bailarín"],
    ["tocarme", "whoosh-1", -17, "se agacha"],
    ["llego", "boing", -14, "a las rodillas"],
    ["estiro", "whoosh-2", -17, "estira"],
    ["respirando", "pop-3", -16, "respira"],
    ["dos", "pop-2", -15, "un brazo"],
    [["segundos", 0.5], "pop-2", -15, "el otro"],
    [["y3", 0.1], "pop-1", -14, "la toalla"],
    ["ducha", "whoosh-1", -16, "se va"],
    ["consejo", "pop-1", -11, "consejo"],
    ["estira", "pop-2", -14, "fila"],
    ["sin2", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
