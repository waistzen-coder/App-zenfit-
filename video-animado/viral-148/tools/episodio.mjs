// Vídeo viral 148: «POV: eres la polea del gym (todos te sueltan de golpe)». Habla la polea, en primera persona (como la
// pesa rusa del 138 y el reloj del 143). Viene uno, le pone todo el peso y tira con todas sus fuerzas: una repetición,
// otra… y la suelta de golpe: ¡clonc! «¡Que soy de hierro, no de goma!». Viene otra: diez repeticiones perfectas… y al
// final, también la suelta. Consejo: acompaña el peso hasta abajo y suelta despacio (Laura lo hace). Sin promesas de salud.
// Novedad del motor común: «poleaviva», la máquina de poleas con cara en los discos que suben; el cable va de la polea
// de delante a las manos de quien tira (o.tira: [desde, hasta, quién]) y, al soltarlo, vuelve a colgar.
const PX = 4250; // el centro de la pila de discos (delante del espejo)
const UX = 3945; // donde se pone quien tira (bajo la polea de delante, mirando a la máquina)
const ENTRA = 3450; // de dónde vienen (fuera del plano)
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.15 ? -4 : 0), z * 1.04, "s"],
];
const A = [4220, 1450, 1.3]; // la polea, de cerca
const B = [4130, 1400, 0.95]; // quien tira y la polea
const CX = 4130;
// tríceps en polea (los personajes miran de frente): las manos juntas delante del pecho y, al tirar, juntas a la altura
// de la cadera
const ARRIBA = { aL: 24, eL: -112, aR: 24, eR: -112 };
const ABAJO = { aL: 12, eL: -38, aR: 12, eR: -38 };
const SUBE_G = -180, SUBE_L = -160; // cuánto suben los discos (el de todo el peso y Laura)
// las repeticiones de él: [inicio (arriba), abajo]
const REPS_G = [[["tira", 0.1], ["tira", 0.55]], [["una", -0.25], ["una", 0.2]], [["otra1", -0.2], ["otra1", 0.25]]];
// las diez perfectas de ella (cinco a la vista, 0,4 s cada una)
const REPS_L = Array.from({ length: 5 }, (_, k) => [["diez", 0.1 + 0.4 * k], ["diez", 0.3 + 0.4 * k], ["diez", 0.5 + 0.4 * k]]);
const golpe = (w) => [[[w, 0], null], [[w, 0.15], 0, "i"], [[w, 0.25], -14, "o"], [[w, 0.35], 0, "i"]];

const ykG = [[0, 0], ...REPS_G.flatMap(([a, b], k) => [[a, 0, k ? "io" : undefined], [b, SUBE_G, "io"]]), [["suelta1", 0], SUBE_G],
  ...golpe("suelta1").slice(1)].filter((k) => k[1] !== null);
const ykL = [[["diez", 0], 0], ...REPS_L.flatMap(([a, b, c]) => [[a, 0], [b, SUBE_L, "io"], [c, 0, "io"]]), [["tambien1", -0.3], 0],
  [["tambien1", 0.1], SUBE_L, "io"], [["suelta2", 0], SUBE_L], ...golpe("suelta2").slice(1),
  // el consejo: tira, y acompaña el peso hasta abajo despacio
  [["acompana", 0], 0], [["acompana", 0.35], SUBE_L, "io"], [["peso2", 0], SUBE_L], [["y4", 0], 0, "io"]];

export default {
  numero: 148,
  sinMarcador: true,
  ropa: { gym: { ropa: "#0EA5E9", cinta: "#F97316" } },
  palabras: {
    del: ["del"], viene1: ["Viene", 1], pone: ["pone"], peso1: ["peso", 1], y1: ["y", 1], tira: ["tira"], fuerzas: ["fuerzas"], una: ["Una"],
    otra1: ["otra", 1], y2: ["y", 2], suelta1: ["suelta", 1], golpe: ["golpe"], clonc: ["Clonc"], que: ["Que"], no: ["no"], goma: ["goma"],
    viene2: ["Viene", 2], otra2: ["otra", 2], diez: ["diez"], perfectas: ["perfectas"], y3: ["y", 3], final: ["final"], tambien1: ["también", 1],
    suelta2: ["suelta", 2], consejo: ["Consejo"], acompana: ["acompaña"], peso2: ["peso", 2], abajo: ["abajo"], y4: ["y", 4], suelta3: ["suelta", 3],
    despacio: ["despacio"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["pov", "polea", "gym", "peso", "tira", "fuerzas", "repeticion", "otra", "suelta", "golpe", "clonc", "hierro", "goma", "diez",
    "repeticiones", "perfectas", "final", "consejo", "acompana", "abajo", "despacio", "sueltas", "comenta"],

  cam: [
    ...plano(0, ["viene1", -0.01], A, true),
    ...plano("viene1", ["clonc", -0.01], B),
    ...plano("clonc", ["viene2", -0.01], A),
    ...plano("viene2", ["consejo", -0.01], B),
    [["consejo", 0], CX, 1250 + 190, 1.0, "step"],
    [["consejo", 0.35], CX, 1250, 0.95, "io3"],
    [["tu", 0.3], CX, 1250, 0.96, "s"],
    [["tu", 0.7], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],
  sacudidas: [[["suelta1", 0.15], 0.06, 3], [["suelta2", 0.15], 0.06, 3]],

  actores: {
    gym: {
      x: [[0, ENTRA], [["viene1", 0], ENTRA], [["pone", 0], UX, "lin"], [["que", 0], UX], [["goma", 0.3], ENTRA, "lin"]],
      face: [[0, 1], [["que", 0], -1]],
      oculto: [[-1, ["viene1", 0]], [["viene2", 0], null]],
      pose: [[0, "reposo"], [["pone", 0], "reposo"], [["pone", 0.2], "dedo", "io"], [["tira", -0.3], "dedo"], [["tira", 0], ARRIBA, "io"],
        ...REPS_G.flatMap(([a, b], k) => [[a, ARRIBA, k ? "io" : undefined], [b, ABAJO, "io"]]), [["suelta1", 0], ABAJO], [["suelta1", 0.2], "flex", "io"],
        [["que", -0.1], "flex"], [["que", 0.2], "reposo", "io"]],
      gesto: [[0, "neutro"], ["pone", "orgullo"], ["tira", "esfuerzo"], ["suelta1", "sonrisa"], ["clonc", "orgullo"]],
      mira: [[0, 0.6, 0], ["pone", 0.6, 0.5], ["tira", 0.6, -0.2], ["suelta1", 0.6, 0], ["que", 0.6, 0]],
    },
    laura: {
      m: 0.1,
      x: [[0, ENTRA], [["viene2", 0], ENTRA], [["otra2", 0.3], UX, "lin"]],
      face: [[0, 1]],
      oculto: [[-1, ["viene2", 0]]],
      pose: [[0, "reposo"], [["otra2", 0.3], "reposo"], [["diez", -0.1], ARRIBA, "io"],
        ...REPS_L.flatMap(([a, b, c]) => [[a, ARRIBA], [b, ABAJO, "io"], [c, ARRIBA, "io"]]), [["tambien1", -0.3], ARRIBA], [["tambien1", 0.1], ABAJO, "io"],
        [["suelta2", 0], ABAJO], [["suelta2", 0.25], "reposo", "io"], [["acompana", -0.3], "reposo"], [["acompana", 0], ARRIBA, "io"],
        [["acompana", 0.35], ABAJO, "io"], [["peso2", 0], ABAJO], [["y4", 0], ARRIBA, "io"], [["despacio", 0.3], ARRIBA], [["despacio", 0.6], "reposo", "io"]],
      gesto: [[0, "neutro"], ["diez", "orgullo"], ["perfectas", "sonrisa"], ["suelta2", "sonrisa"], ["consejo", "sonrisa"], ["acompana", "esfuerzo"],
        ["despacio", "sonrisa"]],
      mira: [[0, 0.6, 0], ["diez", 0.6, -0.2], ["suelta2", 0.6, 0], ["consejo", 0.6, 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    {
      // la polea: habla todo el rato
      tipo: "poleaviva", x: PX, y: 1800, s: 1, lado: -1, t0: -1, habla: [[0, 99]],
      tira: [[["tira", 0], ["suelta1", 0], "gym"], [["diez", -0.1], ["suelta2", 0], "laura"], [["acompana", -0.05], ["despacio", 0.3], "laura"]],
      yk: [...ykG, ...ykL],
      cejas: [[0, 0], ["pone", -0.6], ["tira", -1], ["suelta1", 1], ["viene2", 0], ["diez", -0.4], ["perfectas", 0], ["tambien1", 1], ["consejo", 0],
        ["tu", 0]],
      mira: [[0, 0], ["viene1", -1], ["clonc", 0], ["viene2", -1], ["consejo", -1], ["tu", 0]],
      temblor: [[0, 0], [["tira", 0], 0], [["tira", 0.3], 0.3], [["suelta1", 0.1], 0.3], [["suelta1", 0.15], 1], [["goma", 0.6], 0.6], [["viene2", 0], 0],
        [["suelta2", 0.1], 0], [["suelta2", 0.15], 1], [["consejo", -0.1], 1], ["consejo", 0]],
    },
    // el sudor de la polea, los golpes y las diez perfectas
    { tipo: "icono", x: PX + 170, y: 1260, icono: "drop", color: "#38BDF8", size: 70, deco: true, t0: "tira", t1: ["suelta1", 0] },
    { tipo: "icono", x: PX + 170, y: 1300, icono: "lightning", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "golpe", t1: ["viene2", -0.05] },
    { tipo: "icono", x: PX - 170, y: 1300, icono: "lightning", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "clonc", t1: ["viene2", -0.05] },
    { tipo: "icono", x: PX + 170, y: 1200, icono: "star", color: "#F59E0B", size: 70, deco: true, t0: "perfectas", t1: ["y3", -0.05] },
    { tipo: "icono", x: PX + 170, y: 1300, icono: "lightning", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "suelta2", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: A[0], y: 1170, texto: "POV: ERES LA POLEA…", icono: "barbell", color: "#1D6BFF", t0: -1, t1: ["del", -0.05], size: 42, w: 680 },
    { tipo: "pildora", x: A[0], y: 1170, texto: "…DEL GYM", icono: "barbell", color: "#1D6BFF", t0: "del", t1: ["viene1", -0.25], size: 46, w: 400 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "VIENE UNO…", icono: "person-simple-walk", color: "#0EA5E9", t0: "viene1", t1: ["pone", -0.05], size: 50, w: 480 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "…¡Y ME PONE TODO EL PESO!", icono: "barbell", color: "#EF4444", t0: "pone", t1: ["y1", -0.05], size: 50, w: 900 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "¡Y TIRA A TOPE!", icono: "hand-grabbing", color: "#0EA5E9", t0: "y1", t1: ["una", -0.05], size: 54, w: 600 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "UNA REPETICIÓN…", icono: "repeat", color: "#0EA5E9", t0: "una", t1: ["otra1", -0.05], size: 50, w: 640 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "…OTRA…", icono: "repeat", color: "#0EA5E9", t0: "otra1", t1: ["y2", -0.05], size: 50, w: 400 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "¡Y ME SUELTA DE GOLPE!", icono: "warning", color: "#EF4444", t0: "y2", t1: ["clonc", -0.05], size: 48, w: 820 },
    { tipo: "pildora", x: A[0], y: 1170, texto: "¡CLONC!", icono: "lightning", color: "#F59E0B", t0: "clonc", t1: ["que", -0.05], size: 56, w: 420 },
    { tipo: "pildora", x: A[0], y: 1170, texto: "«¡SOY DE HIERRO…»", icono: "smiley-angry", color: "#EF4444", t0: "que", t1: ["no", -0.05], size: 44, w: 620 },
    { tipo: "pildora", x: A[0], y: 1170, texto: "«…NO DE GOMA!»", icono: "smiley-angry", color: "#EF4444", t0: "no", t1: ["viene2", -0.25], size: 44, w: 560 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "VIENE OTRA…", icono: "person-simple-walk", color: "#DB2777", t0: "viene2", t1: ["diez", -0.05], size: 50, w: 500 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "¡DIEZ PERFECTAS!", icono: "check-circle", color: "#16A34A", t0: "diez", t1: ["y3", -0.05], size: 54, w: 660 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "Y AL FINAL…", icono: "hourglass-medium", color: "#6B7280", t0: "y3", t1: ["tambien1", -0.05], size: 50, w: 480 },
    { tipo: "pildora", x: B[0], y: 1010, texto: "…¡TAMBIÉN ME SUELTA!", icono: "warning", color: "#EF4444", t0: "tambien1", t1: ["consejo", 0.1], size: 48, w: 780 },
  ],
  tarjeta: {
    x: CX - 500, y: 740, w: 1000, t0: "consejo", hasta: ["tu", 0.5], cierra: ["tu", 0.15], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "acompana", icono: "arrow-fat-down", color: "#1D6BFF", texto: "ACOMPÁÑALO HASTA ABAJO", size: 52 },
      { t: "suelta3", icono: "hourglass-medium", color: "#16A34A", texto: "SUELTA DESPACIO", size: 54 },
    ],
  },
  cta: { t: ["tu", 0.1], siguenos: "comenta", x: CX, y: 872, titulo: "¿TÚ TAMBIÉN LA SUELTAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡yo la acompaño!" },

  sfx: [
    ...["viene1", "clonc", "viene2"].map((k) => [k, "whoosh-3", -19, "corte"]),
    [["pone", 0.2], "click-2", -12, "el pasador"],
    ...REPS_G.map(([a]) => [a, "whoosh-1", -20, "tira"]),
    [["suelta1", 0.15], "disco-metal", -9, "¡clonc!"],
    [["suelta1", 0.15], "golpe-climax", -15, "¡clonc!"],
    ...REPS_L.map(([a]) => [a, "whoosh-1", -23, "repetición"]),
    ["perfectas", "campanilla", -16, "perfectas"],
    [["suelta2", 0.15], "disco-metal", -9, "¡clonc!"],
    [["suelta2", 0.15], "golpe-climax", -15, "¡clonc!"],
    ["consejo", "pop-1", -11, "consejo"],
    ["acompana", "pop-2", -14, "fila"],
    ["suelta3", "pop-2", -14, "fila"],
    [["tu", 0.1], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
