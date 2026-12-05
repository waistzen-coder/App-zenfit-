// Vídeo viral 123: «POV: eres el fitball del gym». Habla el fitball (objeto nuevo del motor común: «fitball», una
// pelota de entrenar con cara). Todos lo miran y nadie sabe para qué sirve. Viene Rubén, lo usa de silla y se pone a
// charlar con Laura. Laura lo usa de mesa para la bolsa. «¡Que soy una pelota de entrenar!». Y cuando por fin el flaco
// va a hacer un ejercicio… se escapa rodando. Consejo: pide que te enseñen un par de ejercicios y apoya bien los pies.
// Sin promesas de salud.
const FX = 3400; // el fitball (radio 95: arriba del todo en y 1610)
const R = 95;
const RX = FX + 27; // Rubén sentado encima (la cadera va 27 hacia atrás al agacharse 0,4)
const LX = FX + 400; // Laura, charlando
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.2 ? -4 : 0), z * 1.04, "s"],
];
const A = [FX, 1560, 1.5]; // el fitball, de cerca
const W0 = [FX + 150, 1450, 1.0]; // el fitball, Rubén y Laura
const B = [FX + 80, 1520, 1.3]; // la bolsa encima
const F = [FX + 250, 1450, 1.0]; // el flaco… y se escapa rodando
const CX = FX + 150;
const RUEDA = 650; // cuánto rueda al escaparse
const MANOS = { aL: -60, eL: -20, aR: 60, eR: 20 }; // las dos manos hacia la pelota

export default {
  numero: 123,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], todos: ["Todos"], nadie: ["nadie"], viene: ["Viene"], silla: ["silla"], y2: ["y", 2], charlar: ["charlar"], otra: ["Otra"],
    mesa: ["mesa"], bolsa: ["bolsa"], que1: ["Que", 2], pelota: ["pelota"], y3: ["Y", 3], alguien: ["alguien"], ejercicio: ["ejercicio"],
    me4: ["me", 4], rodando: ["rodando"], consejo: ["Consejo"], pide: ["pide"], y4: ["y", 4], apoya: ["apoya"], para2: ["Para", 3], comenta: ["Comenta"],
    fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "fitball", "gym", "miran", "nadie", "sirvo", "silla", "charlar", "mesa", "bolsa", "pelota", "entrenar", "fin", "ejercicio",
    "escapo", "rodando", "consejo", "ensenen", "ejercicios", "apoya", "pies", "usas", "comenta"],

  cam: [
    ...plano(0, ["todos", -0.01], A, true),
    ...plano("todos", ["otra", -0.01], W0),
    ...plano("otra", ["que1", -0.01], B),
    ...plano("que1", ["y3", -0.01], A),
    ...plano("y3", ["consejo", -0.25], F),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["para2", 0.3], CX, 1250, 0.96, "s"],
    [["para2", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["que1", 0.03, 2], ["me4", 0.05, 2]],

  actores: {
    ruben: {
      x: [[0, FX + 300], [["viene", 0], FX + 300], [["silla", -0.15], RX, "lin"]],
      face: [[0, -1], [["silla", -0.1], 1]],
      oculto: [[["otra", -0.02], null]],
      agacha: [[0, 0], [["silla", -0.1], 0], [["silla", 0.2], 0.4, "io"]],
      pose: [[0, "reposo"], [["y2", 0], "reposo"], [["y2", 0.25], "explica", "back"]],
      gesto: [[0, "ceja"], ["viene", "sonrisa"], ["y2", "sonrisa"]],
      mira: [[0, 0.6, 0.6], ["viene", 0.6, 0.2], ["silla", 0.6, 0], ["y2", 0.9, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, LX + 120], [["otra", -0.02], LX + 120], ["otra", FX + 170, "step"]],
      face: [[0, -1]],
      oculto: [[["que1", -0.02], null]],
      pose: [[0, "reposo"], [["viene", 0], "reposo"], [["viene", 0.3], "cruzados", "io"], [["otra", -0.02], "cruzados"], ["otra", "bolsa", "step"],
        [["mesa", 0], "bolsa"], [["mesa", 0.3], "reposo", "io"], [["bolsa", 0.2], "reposo"], [["bolsa", 0.5], "cruzados", "io"]],
      gesto: [[0, "ceja"], ["y2", "sonrisa"], ["otra", "neutro"], ["mesa", "sonrisa"], ["que1", "wow"]],
      mira: [[0, 0.6, 0.6], ["y2", 0.6, 0], ["otra", 0.6, 0.5], ["que1", 0.6, 0.3]],
    },
    flaco: {
      x: [[0, FX - 175], [["me4", 0.1], FX - 175], [["me4", 0.45], FX - 110, "o"]],
      face: [[0, 1]],
      oculto: [[0, ["y3", -0.02]]],
      agacha: [[0, 0.3], [["me4", 0.1], 0.3], [["me4", 0.4], 0.15, "io"], [["consejo", 0], 0.15], [["consejo", 0.4], 0, "io"]],
      lean: [[0, 18], [["me4", 0.1], 18], [["me4", 0.4], 30, "o"], [["rodando", 0.4], 30], [["rodando", 0.8], 0, "io"]],
      pose: [[0, MANOS], [["me4", 0.2], MANOS], [["me4", 0.45], "miedo", "io"], [["consejo", 0], "miedo"], [["consejo", 0.3], "reposo", "io"]],
      gesto: [[0, "esfuerzo"], ["me4", "wow"], ["rodando", "miedo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0.5], ["me4", 0.9, 0.2], ["consejo", 0.6, 0.2]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // el fitball: habla, lo usan de silla y de mesa… y se escapa rodando
      tipo: "fitball", fondo: true, x: FX, y: 1800, r: R, t0: -1, t1: ["consejo", -0.05],
      cejas: [[0, 0], ["nadie", -0.6], ["viene", 0.3], ["silla", 0.6], ["otra", -0.4], ["mesa", 0.5], ["que1", 1], ["y3", -0.3], ["alguien", 0], ["me4", -0.8]],
      mira: [[0, 0], ["todos", 0.6], ["nadie", 0], ["viene", 1], ["silla", 0.4], ["otra", 1], ["que1", 0], ["y3", -1]],
      yk: [[0, 0], [["silla", 0.05], 0], [["silla", 0.25], 8, "o"], [["otra", -0.02], 8], ["otra", 0, "step"]],
      xk: [[0, 0], [["me4", 0], 0], [["me4", 0.9], RUEDA, "o"]],
      rot: [[0, 0], [["me4", 0], 0], [["me4", 0.9], (RUEDA / R) * 57.3, "o"]],
      temblor: [[0, 0], [["que1", 0], 0], [["que1", 0.05], 0.6], [["y3", -0.05], 0.6], ["y3", 0]],
    },
    {
      // de vuelta en su sitio para el consejo
      tipo: "fitball", fondo: true, x: FX + 240, y: 1800, r: R, t0: "consejo",
      cejas: [[0, 0]], mira: [[0, 0.5], ["para2", 0]],
    },
    { tipo: "icono", quien: "ruben", dx: 90, dy: -170, icono: "chat-circle-dots", color: "#F4F4F0", size: 90, tiembla: true, deco: true, t0: "y2", t1: ["otra", -0.05] },
    { tipo: "icono", quien: "laura", dx: -80, dy: -170, icono: "chat-teardrop-dots", color: "#F4F4F0", size: 80, tiembla: true, deco: true, t0: "charlar", t1: ["otra", -0.05] },
    { tipo: "prop", que: "bolsa", quien: "laura", t0: "otra", t1: "mesa" },
    { tipo: "prop", que: "bolsa", x: FX, y: 1800 - 2 * R - 150, t0: "mesa", t1: ["y3", -0.02] },
    { tipo: "icono", x: FX - 170, y: 1530, icono: "lightning", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "que1", t1: ["y3", -0.05] },
    { tipo: "icono", x: FX + 170, y: 1530, icono: "lightning", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: "que1", t1: ["y3", -0.05] },
    { tipo: "pildora", x: A[0], y: 1440, texto: "POV: ERES EL FITBALL", icono: "basketball", color: "#8B5CF6", t0: -1, t1: ["todos", -0.25], size: 32, w: 590 },
    { tipo: "pildora", x: W0[0], y: 1080, texto: "TODOS ME MIRAN…", icono: "eyes", color: "#6B7280", t0: "todos", t1: ["nadie", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: W0[0], y: 1080, texto: "…¿Y PARA QUÉ SIRVO?", icono: "question", color: "#8B5CF6", t0: "nadie", t1: ["viene", -0.05], size: 48, w: 760 },
    { tipo: "pildora", x: W0[0], y: 1080, texto: "ME USA DE SILLA…", icono: "chair", color: "#EF4444", t0: "viene", t1: ["y2", -0.05], size: 48, w: 680 },
    { tipo: "pildora", x: W0[0], y: 1080, texto: "…Y A CHARLAR", icono: "chat-circle-dots", color: "#6B7280", t0: "y2", t1: ["otra", -0.25], size: 48, w: 540 },
    { tipo: "pildora", x: B[0], y: 1250, texto: "OTRA, DE MESA…", icono: "table", color: "#DB2777", t0: "otra", t1: ["bolsa", -0.05], size: 38, w: 560 },
    { tipo: "pildora", x: B[0], y: 1250, texto: "…¡PARA LA BOLSA!", icono: "backpack", color: "#DB2777", t0: "bolsa", t1: ["que1", -0.25], size: 38, w: 600 },
    { tipo: "pildora", x: A[0], y: 1440, texto: "¡QUE SOY UNA PELOTA…", icono: "basketball", color: "#EF4444", t0: "que1", t1: ["pelota", 0.35], size: 32, w: 590 },
    { tipo: "pildora", x: A[0], y: 1440, texto: "…DE ENTRENAR!", icono: "barbell", color: "#EF4444", t0: ["pelota", 0.4], t1: ["y3", -0.25], size: 32, w: 420 },
    { tipo: "pildora", x: F[0], y: 1080, texto: "POR FIN, UN EJERCICIO…", icono: "person-simple-tai-chi", color: "#16A34A", t0: "y3", t1: ["me4", -0.05], size: 46, w: 860 },
    { tipo: "pildora", x: F[0], y: 1080, texto: "…¡Y ME ESCAPO RODANDO!", icono: "arrows-clockwise", color: "#EF4444", t0: "me4", t1: ["consejo", 0.1], size: 46, w: 880 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["para2", 0.5], cierra: ["para2", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "pide", icono: "chalkboard-teacher", color: "#1D6BFF", texto: "PIDE QUE TE ENSEÑEN", size: 54 },
      { t: "apoya", icono: "footprints", color: "#16A34A", texto: "APOYA BIEN LOS PIES", size: 54 },
    ],
  },
  cta: { t: ["para2", 0.1], siguenos: "comenta", x: CX, y: 872, titulo: "¿PARA QUÉ LO USAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡de sofá!" },

  sfx: [
    ["pov", "pop-2", -14, "el fitball"],
    ...["todos", "otra", "que1", "y3"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["nadie", "pop-3", -16, "¿para qué sirvo?"],
    [["silla", 0.15], "boing", -14, "se sienta"],
    ["y2", "pop-2", -16, "a charlar"],
    ["mesa", "golpe-madera", -15, "la bolsa encima"],
    ["que1", "boing", -14, "¡que soy una pelota!"],
    ["ejercicio", "pop-3", -15, "un ejercicio"],
    ["me4", "whoosh-1", -13, "se escapa"],
    [["me4", 0.1], "boing", -15, "rueda"],
    ["consejo", "pop-1", -11, "consejo"],
    ["pide", "pop-2", -14, "fila"],
    ["apoya", "pop-2", -14, "fila"],
    [["para2", 0.25], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
