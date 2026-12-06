// Vídeo viral 154: «Expectativa vs realidad: hacer abdominales». Narración en primera persona (el flaco).
// Expectativa: subo y bajo sin parar, cincuenta seguidas / realidad: subo… a la mitad… y vuelvo a caer.
// Expectativa: en silencio, como un profesional / realidad: resoplo como una tetera (sale vapor de la cabeza).
// Consejo: no tires del cuello y sube despacio (y lo hace, despacio). Sin promesas de salud.
// El flaco está sentado en la esterilla todo el vídeo: las piernas dobladas a mano («patas») y el tronco con «lean»
// (gira sobre la cadera: -80 tumbado, 0 sentado).
const X0 = 3400; // la cadera del flaco
const SUELO = 1800;
const YS = SUELO - 12 + 216; // sentado: la pelvis apoyada en la esterilla (14 de alto)
const RODILLAS = { L: 126, R: 132, kL: 86, kR: 92 }; // los muslos hacia arriba y las tibias al suelo
const PECHO = { aL: -55, eL: -8, aR: 55, eR: 8 }; // los brazos estirados hacia las rodillas (tumbado, apuntan arriba; nunca al suelo)
const TUMB = -80, ARR = 14, MED = -42; // tumbado, arriba del todo y a la mitad
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X0 - 60, 1450, 0.9];
const P = [X0 - 60, 1540, 1.15]; // las expectativas: cabe tumbado y arriba
const R1 = [X0 - 100, 1580, 1.3]; // atascado a la mitad
const R2 = [X0 - 40, 1500, 1.2]; // el vapor de la tetera (deja sitio arriba)
const CX = X0 - 60;
const PY = 1222, PY1 = 1295, PY2 = 1192; // las píldoras, por encima de la cabeza
// cincuenta seguidas: seis abdominales rápidos (subir en 0,2 s y bajar en 0,22)
const RAPIDAS = Array.from({ length: 6 }, (_, k) => 0.43 * k);
// en silencio, como un profesional: dos lentos y perfectos
const LENTAS = [0, 0.9];

export default {
  numero: 154,
  sinMarcador: true,
  palabras: {
    hacer: ["hacer"], e1: ["Expectativa", 2], subo1: ["subo", 1], cincuenta: ["cincuenta"], r1: ["Realidad", 2], subo2: ["subo", 2],
    a1: ["a", 1], mitad: ["mitad"], y2: ["y", 2], caer: ["caer"], e2: ["Expectativa", 3], en1: ["en", 1], como1: ["como", 1],
    profesional: ["profesional"], r2: ["Realidad", 3], resoplo: ["resoplo"], como2: ["como", 2], tetera: ["tetera"],
    consejo: ["Consejo"], no: ["no"], sube: ["sube"], resoplas: ["Resoplas"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "abdominales", "subo", "bajo", "parar", "cincuenta", "seguidas", "mitad", "caer", "silencio",
    "profesional", "resoplo", "tetera", "consejo", "cuello", "despacio", "resoplas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], P),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1330, 0.95, "io3"],
    [["resoplas", -0.45], CX, 1330, 0.95, "s"],
    [["resoplas", -0.05], CX, 1230, 0.97, "io3"],
    [["fin", 0.5], CX, 1229, 0.99, "s"],
  ],
  sacudidas: [[["caer", 0.05], 0.1, 3]],

  actores: {
    flaco: {
      x: [[0, X0]],
      face: [[0, 1]],
      y: [[0, YS]],
      patas: [[0, RODILLAS]],
      lean: [[0, 0], [["e1", -0.01], 0], ["e1", TUMB, "step"],
        ...RAPIDAS.flatMap((d) => [[["subo1", d], TUMB], [["subo1", d + 0.2], ARR, "io"], [["subo1", d + 0.42], TUMB, "io"]]),
        [["r1", -0.01], TUMB], ["r1", TUMB, "step"], [["subo2", 0], TUMB], [["mitad", 0.15], MED, "io"], [["caer", -0.3], MED],
        [["caer", 0.05], TUMB, "i"],
        [["e2", -0.01], TUMB], ["e2", TUMB, "step"],
        ...LENTAS.flatMap((d) => [[["en1", d], TUMB], [["en1", d + 0.45], ARR, "io"], [["en1", d + 0.9], TUMB, "io"]]),
        [["r2", -0.01], TUMB], ["r2", TUMB, "step"], [["resoplo", 0], TUMB], [["resoplo", 0.55], -12, "io"],
        [["consejo", -0.01], -12], ["consejo", TUMB, "step"], [["sube", 0], TUMB], [["sube", 1.0], 0, "io"]],
      pose: [[0, PECHO]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["r1", "neutro"], ["subo2", "esfuerzo"], ["mitad", "miedo"], [["caer", 0.1], "cansado"],
        ["e2", "sonrisa"], ["r2", "neutro"], ["resoplo", "esfuerzo"], ["consejo", "serio"], ["sube", "esfuerzo"], ["resoplas", "sonrisa"]],
      mira: [[0, 0.6, 0]],
      temblor: [[0, 0], [["a1", 0], 0], [["a1", 0.1], 0.8], [["caer", -0.3], 0.8], [["caer", -0.25], 0],
        [["resoplo", 0.5], 0], [["resoplo", 0.6], 0.6], [["consejo", -0.01], 0.6], ["consejo", 0, "step"]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X0 - 70, y: SUELO + 2, color: "#1D6BFF", fondo: true, t0: -1 },
    { tipo: "brillos", quien: "flaco", t0: "e1", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "mitad", t1: ["e2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "resoplo", t1: ["consejo", -0.1] },
    // el vapor de la tetera, encima de la cabeza (sentado a medias, tronco a -12)
    { tipo: "olor", x: X0 - 62, y: 1400, color: "#E5E7EB", escala: 0.45, t0: "tetera", t1: ["consejo", -0.1] },
    { tipo: "icono", x: X0 + 90, y: 1470, icono: "wind", color: "#E5E7EB", size: 72, deco: true, t0: "resoplo", t1: ["consejo", -0.05] },
    { tipo: "icono", x: X0 - 360, y: 1600, icono: "star-four", color: "#F59E0B", size: 70, tiembla: true, deco: true, t0: ["caer", 0.05], t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 - 270, y: 1570, icono: "star-four", color: "#FDE68A", size: 50, tiembla: true, deco: true, t0: ["caer", 0.05], t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 + 200, y: 1440, icono: "medal", color: "#F59E0B", size: 80, deco: true, t0: "profesional", t1: ["r2", -0.05] },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1050, texto: "HACER ABDOMINALES", icono: "arrows-down-up", color: "#F59E0B", t0: "hacer", t1: ["e1", -0.25], size: 56, w: 820 },
    { tipo: "pildora", x: P[0], y: PY, texto: "SUBO Y BAJO SIN PARAR…", icono: "arrows-down-up", color: "#22C55E", t0: "subo1", t1: ["cincuenta", -0.05], size: 42, w: 740 },
    { tipo: "pildora", x: P[0], y: PY, texto: "¡CINCUENTA SEGUIDAS!", icono: "lightning", color: "#F59E0B", t0: "cincuenta", t1: ["r1", -0.25], size: 42, w: 700 },
    { tipo: "pildora", x: R1[0], y: PY1, texto: "SUBO…", icono: "arrow-fat-up", color: "#6B7280", t0: "subo2", t1: ["a1", -0.05], size: 40, w: 320 },
    { tipo: "pildora", x: R1[0], y: PY1, texto: "A LA MITAD…", icono: "hourglass-medium", color: "#6B7280", t0: "a1", t1: ["y2", -0.05], size: 40, w: 440 },
    { tipo: "pildora", x: R1[0], y: PY1, texto: "…¡Y VUELVO A CAER!", icono: "smiley-x-eyes", color: "#EF4444", t0: "y2", t1: ["e2", -0.25], size: 40, w: 600 },
    { tipo: "pildora", x: P[0], y: PY, texto: "EN SILENCIO…", icono: "speaker-simple-slash", color: "#22C55E", t0: "en1", t1: ["como1", -0.05], size: 42, w: 480 },
    { tipo: "pildora", x: P[0], y: PY, texto: "…COMO UN PROFESIONAL", icono: "medal", color: "#F59E0B", t0: "como1", t1: ["r2", -0.25], size: 42, w: 700 },
    { tipo: "pildora", x: R2[0], y: PY2, texto: "RESOPLO…", icono: "wind", color: "#6B7280", t0: "resoplo", t1: ["como2", -0.05], size: 42, w: 420 },
    { tipo: "pildora", x: R2[0], y: PY2, texto: "…¡COMO UNA TETERA!", icono: "bowl-steam", color: "#EF4444", t0: "como2", t1: ["consejo", -0.25], size: 42, w: 640 },
  ],
  tarjeta: {
    x: CX - 500, y: 790, w: 1000, t0: "consejo", hasta: "resoplas", cierra: ["resoplas", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "no", icono: "prohibit", color: "#EF4444", texto: "NO TIRES DEL CUELLO", size: 52 },
      { t: "sube", icono: "hourglass", color: "#16A34A", texto: "SUBE DESPACIO", size: 54 },
    ],
  },
  cta: { t: ["resoplas", -0.25], siguenos: "comenta", x: CX, y: 952, titulo: "¿RESOPLAS O EN SILENCIO?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡tetera total!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ...RAPIDAS.map((d) => [["subo1", d + 0.2], "pop-2", -19, "repetición"]),
    ["cincuenta", "campanilla", -16, "¡cincuenta!"],
    ["subo2", "whoosh-1", -19, "sube"],
    ["mitad", "pop-3", -16, "se atasca"],
    [["caer", 0.05], "golpe-climax", -13, "se cae"],
    [["caer", 0.15], "boing", -18, "estrellitas"],
    ...LENTAS.map((d) => [["en1", d + 0.45], "whoosh-1", -21, "abdominal lento"]),
    ["profesional", "campanilla", -15, "profesional"],
    ["resoplo", "whoosh-2", -15, "resoplido"],
    [["resoplo", 0.5], "whoosh-2", -17, "resoplido"],
    ["tetera", "whoosh-3", -16, "vapor"],
    ["consejo", "pop-1", -11, "consejo"],
    ["no", "pop-2", -14, "fila"],
    ["sube", "pop-2", -14, "fila"],
    [["resoplas", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
