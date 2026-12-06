// Vídeo viral 138: «POV: eres la pesa rusa (todos te balancean con los brazos)». Narra la pesa rusa (objeto nuevo del
// motor común: «pesarusa», una kettlebell con cara que los personajes agarran con las dos manos: quien + agarra).
// Rubén la coge y la balancea solo con los brazos. «¡Que no! ¡El impulso sale de la cadera!» (y Rubén lo hace bien:
// bisagra de cadera… y la cadera empuja). Luego Laura la sube por encima de la cabeza arqueando la espalda: «¡Ay, ay,
// ay!». Consejo: empieza con poco peso y pide a un monitor que te enseñe la técnica. Sin promesas de salud.
const RX = 3350; // Rubén (y luego Laura), de perfil, mirando a la derecha
const LX = RX;
const KX = RX + 50; // donde está la pesa en el suelo, delante de ellos
const S = 0.62; // escala de la pesa rusa (bola de radio 130 × 0.62 ≈ 81; el asa queda a 205 del suelo)
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const C = [KX, 1600, 1.4]; // la pesa en el suelo, de cerca
const W = [RX + 120, 1400, 0.95]; // Rubén la balancea con los brazos
const Q = [RX + 80, 1440, 1.05]; // «¡que no!» y la cadera
const L = [LX + 120, 1400, 0.95]; // Laura, por encima de la cabeza
const A = [LX - 120, 1150, 1.25]; // «¡ay, ay, ay!»
const CX = LX + 100;

// brazos juntos hacia delante (las dos manos en el asa): A = cuánto suben (0 abajo, 90 al frente, 180 arriba)
const P = (a, e = 0) => ({ aL: -a, eL: e, aR: a, eR: -e });
// fotogramas [cuándo, brazos, inclinación, sentadilla, curva]: de ahí salen la postura, la inclinación y el giro de
// la pesa (cuelga en la línea de los brazos: giro = inclinación total − brazos)
const movs = (kf) => ({
  pose: kf.map(([t, a, , , e]) => [t, P(a), e]),
  lean: kf.map(([t, , l, , e]) => [t, l, e]),
  agacha: kf.map(([t, , , g, e]) => [t, g, e]),
  rot: kf.map(([t, a, l, g, e]) => [t, l + 30 * g - a, e]),
});
const RUBEN = movs([
  [0, 8, 0, 0],
  [["coge", 0], 8, 0, 0],
  [["coge", 0.3], 12, 0, 0.4, "io"], // se agacha y la coge
  [["y1", 0.1], 8, 0, 0, "io"],
  // dos balanceos solo con los brazos (y echándose atrás)
  [["balancea", 0], 8, 0, 0],
  [["balancea", 0.38], 95, -8, 0, "io"],
  [["balancea", 0.76], 8, 0, 0, "io"],
  [["balancea", 1.14], 95, -8, 0, "io"],
  [["balancea", 1.52], 8, 0, 0, "io"],
  // bien hecho: bisagra de cadera (la pesa atrás, entre las piernas)… y la cadera empuja
  [["impulso", 0], 8, 0, 0],
  [["impulso", 0.45], 32, 38, 0.25, "io"],
  [["cadera", 0], 32, 38, 0.25],
  [["cadera", 0.3], 90, 0, 0, "o"],
  [["cadera", 0.7], 10, 0, 0, "io"],
]);
const LAURA = movs([
  [0, 8, 0, 0],
  [["y2", 0], 8, 0, 0],
  [["sube", 0], 12, 0, 0.4, "io"], // se agacha y la coge
  [["sube", 0.45], 90, 0, 0, "io"],
  [["cabeza", 0], 175, 0, 0, "io"], // por encima de la cabeza
  [["arqueando", 0], 175, 0, 0],
  [["arqueando", 0.4], 190, -20, 0, "io"], // arqueando la espalda
  [["consejo", 0], 190, -20, 0],
  [["consejo", 0.7], 10, 0, 0, "io"],
]);

export default {
  numero: 138,
  sinMarcador: true,
  palabras: {
    pov: ["POV"], viene1: ["Viene", 1], uno: ["uno"], me1: ["me", 1], coge: ["coge"], y1: ["y", 1], balancea: ["balancea"], solo: ["solo"],
    que1: ["Que", 1], no: ["no"], impulso: ["impulso"], cadera: ["cadera"], viene2: ["Viene", 2], otra: ["otra"], y2: ["y", 2], sube: ["sube"],
    encima: ["encima"], cabeza: ["cabeza"], arqueando: ["arqueando"], ay1: ["Ay", 1], consejo: ["Consejo"], empieza: ["empieza"], pide: ["pide"],
    tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "pesa", "rusa", "coge", "balancea", "brazos", "no", "impulso", "cadera", "otra", "sube", "cabeza", "arqueando", "espalda",
    "ay", "consejo", "poco", "peso", "monitor", "tecnica", "comenta"],

  cam: [
    ...plano(0, ["viene1", -0.01], C, true),
    ...plano("viene1", ["que1", -0.01], W),
    ...plano("que1", ["viene2", -0.01], Q),
    ...plano("viene2", ["ay1", -0.01], L),
    ...plano("ay1", ["consejo", -0.25], A),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["tu", -0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.15], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [["no", 0.03, 2], ["ay1", 0.05, 2]],

  actores: {
    ruben: {
      oculto: [[-1, ["viene1", -0.02]], [["viene2", 0], 99]],
      x: [[0, 2850], [["viene1", 0], 2850], [["me1", 0], RX, "lin"]],
      face: [[0, 1]],
      pose: RUBEN.pose,
      lean: RUBEN.lean,
      agacha: RUBEN.agacha,
      gesto: [[0, "neutro"], ["coge", "esfuerzo"], ["balancea", "orgullo"], ["que1", "wow"], ["impulso", "esfuerzo"], ["cadera", "sonrisa"]],
      mira: [[0, 0.6, 0], ["coge", 0.6, 0.8], ["y1", 0.6, 0]],
    },
    laura: {
      oculto: [[-1, ["viene2", -0.02]]],
      x: [[0, 2850], [["viene2", 0], 2850], [["y2", -0.02], LX, "lin"]],
      face: [[0, 1]],
      pose: LAURA.pose,
      lean: LAURA.lean,
      agacha: LAURA.agacha,
      temblor: [[0, 0], [["arqueando", 0], 0], [["arqueando", 0.4], 0.5], [["consejo", 0], 0.5], [["consejo", 0.3], 0]],
      gesto: [[0, "neutro"], ["y2", "esfuerzo"], ["cabeza", "orgullo"], ["arqueando", "esfuerzo"], ["consejo", "sonrisa"]],
      mira: [[0, 0.6, 0], ["y2", 0.6, 0.8], ["sube", 0.6, -0.4], ["consejo", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 3400, t0: -1 },
    {
      // la pesa rusa de Rubén (gancho del vídeo: en el suelo)
      tipo: "pesarusa", x: KX, y: 1800, s: S, t0: -1, t1: ["viene2", 0], quien: "ruben", agarra: [[["coge", 0.3], 99]],
      rot: [[0, 0], ...RUBEN.rot.slice(2)],
      temblor: [[0, 0], [["que1", 0], 0], [["que1", 0.05], 0.6], [["impulso", -0.1], 0.6], ["impulso", 0]],
      cejas: [[0, 0], ["balancea", -0.6], ["que1", 1], ["cadera", -0.2]],
      mira: [[0, 0], ["viene1", -1], ["coge", 0]],
    },
    {
      // la de Laura
      tipo: "pesarusa", x: KX, y: 1800, s: S, t0: ["viene2", 0], quien: "laura", agarra: [[["sube", 0], 99]],
      rot: [[0, 0], ...LAURA.rot.slice(2)],
      temblor: [[0, 0], [["ay1", 0], 0], [["ay1", 0.05], 0.7], [["consejo", -0.05], 0.7], ["consejo", 0]],
      cejas: [[0, 0], ["sube", -0.4], ["arqueando", -1], ["consejo", 0]],
      mira: [[0, 0], ["viene2", -1], ["sube", 0]],
    },
    { tipo: "icono", x: RX - 250, y: 1250, icono: "x-circle", color: "#EF4444", size: 96, deco: true, t0: "solo", t1: ["que1", -0.05] },
    { tipo: "icono", x: RX + 260, y: 1500, icono: "smiley-angry", color: "#EF4444", size: 90, deco: true, t0: "que1", t1: ["impulso", -0.05] },
    { tipo: "icono", x: RX - 250, y: 1250, icono: "check-circle", color: "#16A34A", size: 96, deco: true, t0: "cadera", t1: ["viene2", -0.05] },
    { tipo: "icono", x: LX - 300, y: 1400, icono: "warning", color: "#EF4444", size: 96, deco: true, t0: "arqueando", t1: ["ay1", -0.05] },
    { tipo: "pildora", x: C[0], y: 1350, texto: "POV: LA PESA RUSA", icono: "eye", color: "#2563EB", t0: -1, t1: ["viene1", -0.25], size: 36, w: 620 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "VIENE UNO… ¡ME COGE!", icono: "hand-grabbing", color: "#1D6BFF", t0: "viene1", t1: ["balancea", -0.05], size: 50, w: 780 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "ME BALANCEA…", icono: "arrows-clockwise", color: "#1D6BFF", t0: "balancea", t1: ["solo", -0.05], size: 50, w: 540 },
    { tipo: "pildora", x: W[0], y: 1020, texto: "¡SOLO CON LOS BRAZOS!", icono: "x-circle", color: "#EF4444", t0: "solo", t1: ["que1", -0.25], size: 50, w: 800 },
    { tipo: "pildora", x: Q[0], y: 1090, texto: "¡QUE NO!", icono: "prohibit", color: "#EF4444", t0: "que1", t1: ["impulso", -0.05], size: 52, w: 420 },
    { tipo: "pildora", x: Q[0], y: 1090, texto: "IMPULSO: ¡LA CADERA!", icono: "check-circle", color: "#16A34A", t0: "impulso", t1: ["viene2", -0.25], size: 48, w: 780 },
    { tipo: "pildora", x: L[0], y: 1880, texto: "VIENE OTRA…", icono: "person-simple-walk", color: "#1D6BFF", t0: "viene2", t1: ["sube", -0.05], size: 50, w: 500 },
    { tipo: "pildora", x: L[0], y: 1880, texto: "ME SUBE…", icono: "arrow-fat-up", color: "#1D6BFF", t0: "sube", t1: ["encima", -0.05], size: 50, w: 420 },
    { tipo: "pildora", x: L[0], y: 1880, texto: "¡ENCIMA DE LA CABEZA!", icono: "arrow-fat-up", color: "#F59E0B", t0: "encima", t1: ["arqueando", -0.05], size: 50, w: 800 },
    { tipo: "pildora", x: L[0], y: 1880, texto: "…¡ARQUEANDO LA ESPALDA!", icono: "warning", color: "#EF4444", t0: "arqueando", t1: ["ay1", -0.05], size: 50, w: 860 },
    { tipo: "pildora", x: A[0], y: 870, texto: "¡AY, AY, AY!", icono: "warning", color: "#EF4444", t0: "ay1", t1: ["consejo", -0.25], size: 44, w: 560 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["tu", 0.5], cierra: ["tu", -0.3], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "empieza", icono: "feather", color: "#16A34A", texto: "EMPIEZA CON POCO PESO", size: 52 },
      { t: "pide", icono: "chalkboard-teacher", color: "#1D6BFF", texto: "PIDE AYUDA A UN MONITOR", size: 50 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿YA ME SABES USAR?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡de cadera!" },

  sfx: [
    ["pov", "pop-1", -14, "POV"],
    ...["viene1", "que1", "viene2", "ay1"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["coge", 0.3], "disco-metal", -16, "la coge"],
    [["balancea", 0.15], "whoosh-1", -17, "balanceo"],
    [["balancea", 0.9], "whoosh-1", -17, "balanceo"],
    ["solo", "pop-2", -15, "solo con los brazos"],
    ["no", "boing", -15, "¡que no!"],
    [["impulso", 0.1], "whoosh-2", -19, "bisagra"],
    [["cadera", 0.05], "whoosh-1", -14, "la cadera empuja"],
    [["cadera", 0.3], "campanilla", -16, "¡así!"],
    [["sube", 0.2], "whoosh-1", -17, "la sube"],
    ["encima", "pop-2", -15, "encima de la cabeza"],
    ["arqueando", "pop-3", -14, "la espalda"],
    ["consejo", "pop-1", -11, "consejo"],
    ["empieza", "pop-2", -14, "fila"],
    ["pide", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
