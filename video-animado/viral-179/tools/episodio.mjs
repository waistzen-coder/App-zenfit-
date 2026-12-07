// Vídeo viral 179: «Expectativa vs realidad: hacer fondos en una silla». Narración en primera persona (Laura).
// Expectativa: manos en la silla, bajo despacio y subo; ¡uno, dos, tres! / realidad: la silla tenía ruedas (se va
// rodando y ella acaba sentada en el suelo). Expectativa: veinte fondos seguidos / realidad: al tercero, se queda
// sentada en el suelo. Consejo: una silla fija, que no se mueva, y baja despacio, sin forzar (y lo hace así). Sin
// promesas de salud: solo técnica. Sillas nuevas en el motor común («silla» y «sillaRuedas», props de perfil); las
// piernas, con «remo»/«rema» (los pies fijos en el suelo, delante, y las rodillas se doblan solas al bajar).
const H = 3420; // la cadera de Laura arriba del fondo
const SX = H - 60; // la silla (el asiento, de SX - 80 a SX + 80, arriba en 1650)
const SUELO = 1800;
const PIES = [H + 180, SUELO - 6]; // los pies, fijos en el suelo durante los fondos
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [H + 20, 1420, 0.92];
const P = [H + 40, 1440, 1.0]; // expectativa
const R = [H + 20, 1440, 1.06]; // realidad, más cerca
const CX = H + 40;
const PY_P = 1035, PY_R = 1060; // las píldoras
// los estados del cuerpo (los brazos, con el izquierdo al revés: positivo = hacia atrás)
const DE_PIE = { x: H + 140, y: SUELO, pose: "reposo", lean: 0 };
const ARRIBA = { x: H, y: 1879, pose: { aL: 15, eL: 0, aR: -15, eR: 0 }, lean: 0 }; // brazos estirados, manos en el asiento
const ARRIBA_R = { ...ARRIBA, y: 1869 }; // en la silla de ruedas (el asiento, 10 más alto)
const ABAJO = { x: H + 51, y: 1954, pose: { aL: 75, eL: -75, aR: -75, eR: 75 }, lean: 0 }; // codos a 90°
const MEDIO = { x: H + 26, y: 1915, pose: { aL: 45, eL: -45, aR: -45, eR: 45 }, lean: 0 };
const CAE = { x: H + 20, y: 1960, pose: { aL: -120, eL: -20, aR: 120, eR: 20 }, lean: -6 }; // se va al suelo, los brazos arriba
const SENTADA = { x: H + 51, y: 2012, pose: { aL: 30, eL: 0, aR: -30, eR: 0 }, lean: -10 }; // sentada en el suelo
const fondo = (w, d, baja = 0.17, sube = 0.17) => [[[w, d], ARRIBA], [[w, d + baja], ABAJO, "io"], [[w, d + baja + sube], ARRIBA, "io"]];
const SEQ = [
  [0, DE_PIE], [["e2", -0.01], DE_PIE], [["e2", 0], ARRIBA, "step"],
  [["bajo", 0], ARRIBA], [["despacio", 0.5], ABAJO, "io"], [["y1", 0], ABAJO], [["subo", 0.25], ARRIBA, "io"],
  ...fondo("uno", -0.02), ...fondo("dos", -0.02), ...fondo("tres", -0.02),
  [["r2", -0.01], ARRIBA], [["r2", 0], ARRIBA_R, "step"], [["la2", 0], ARRIBA_R], [["tenia", 0.2], MEDIO, "io"],
  [["ruedas", 0], MEDIO], [["ruedas", 0.18], CAE, "i"], [["ruedas", 0.32], SENTADA, "i"],
  [["e3", -0.01], SENTADA], [["e3", 0], ARRIBA, "step"],
  ...[0, 0.42, 0.84, 1.26].flatMap((d) => fondo("veinte", d - 0.25, 0.2, 0.2)),
  [["r3", -0.01], ARRIBA], [["r3", 0], ARRIBA, "step"],
  [["r3", 0.12], ARRIBA], [["r3", 0.35], ABAJO, "io"], [["al", 0], ARRIBA, "io"],
  [["al", 0.05], ARRIBA], [["al", 0.3], ABAJO, "io"], [["tercero", 0.25], MEDIO, "io"], [["tercero", 0.42], ABAJO, "io"],
  [["sentada", 0], ABAJO], [["sentada", 0.3], SENTADA, "i"],
  [["consejo", -0.01], SENTADA], [["consejo", 0], ARRIBA, "step"], [["baja", 0], ARRIBA], [["despacio2", 0.5], ABAJO, "io"],
  [["sin", 0], ABAJO], [["sin", 0.45], ARRIBA, "io"],
  [["cuantos", 0.1], ARRIBA], [["cuantos", 0.5], SENTADA, "i"],
];
const pista = (k) => SEQ.map(([t, s, e]) => (e ? [t, s[k], e] : [t, s[k]]));

export default {
  numero: 179,
  sinMarcador: true,
  // leggings claros para que se vean bien las piernas
  ropa: { laura: { pantalon: "#7C6BD6" } },
  palabras: {
    hacer: ["hacer"], e2: ["Expectativa", 2], manos: ["manos"], bajo: ["bajo"], despacio: ["despacio", 1], y1: ["y", 1], subo: ["subo"],
    uno: ["Uno"], dos: ["dos"], tres: ["tres"], r2: ["Realidad", 2], la2: ["la", 2], tenia: ["tenía"], ruedas: ["ruedas"],
    e3: ["Expectativa", 3], veinte: ["veinte"], r3: ["Realidad", 3], al: ["al"], tercero: ["tercero"], me: ["me"], sentada: ["sentada"],
    suelo: ["suelo"], consejo: ["Consejo"], fija: ["fija"], que: ["que"], baja: ["baja"], despacio2: ["despacio", 2], sin: ["sin"],
    cuantos: ["Cuántos"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "fondos", "silla", "manos", "bajo", "despacio", "subo", "uno", "dos", "tres", "ruedas", "veinte",
    "seguidos", "tercero", "sentada", "suelo", "consejo", "fija", "mueva", "baja", "forzar", "cuantos", "comenta"],

  cam: [
    ...plano(0, ["e2", -0.01], W, true),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["e3", -0.01], R),
    ...plano("e3", ["r3", -0.01], P),
    ...plano("r3", ["consejo", -0.25], R),
    [["consejo", 0.2], CX, 1220, 0.95, "io3"],
    [["cuantos", -0.45], CX, 1220, 0.95, "s"],
    [["cuantos", -0.05], CX, 1180, 0.97, "io3"],
    [["fin", 0.5], CX, 1179, 0.99, "s"],
  ],
  sacudidas: [[["ruedas", 0.32], 0.08, 3], [["sentada", 0.3], 0.06, 3]],

  actores: {
    laura: {
      m: 0.1,
      x: pista("x"),
      y: pista("y"),
      pose: pista("pose"),
      lean: pista("lean"),
      face: [[0, 1]],
      sinPasos: [[-1, 99]],
      remo: PIES,
      rema: [[["e2", -0.01], 99]],
      gesto: [[0, "sonrisa"], ["e2", "orgullo"], ["r2", "sonrisa"], ["tenia", "miedo"], [["ruedas", 0.32], "cansado"], ["e3", "orgullo"],
        ["r3", "esfuerzo"], ["sentada", "cansado"], ["consejo", "serio"], ["baja", "esfuerzo"], ["sin", "sonrisa"], [["cuantos", 0.5], "cansado"],
        ["comenta", "sonrisa"]],
      mira: [[0, 0.6, 0], ["tenia", -0.6, 0.3], [["ruedas", 0.32], 0.6, 0]],
      temblor: [[0, 0], [["r3", 0], 0], [["r3", 0.1], 0.6], [["sentada", 0.3], 0.6], [["sentada", 0.4], 0]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0], [["e3", -0.01], 0], ["e3", 0.14], [["r3", -0.01], 0.14], ["r3", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r2", -0.01], 0], ["r2", 0.3], [["e3", -0.01], 0.3], ["e3", 0], [["r3", -0.01], 0], ["r3", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    // la silla de madera (expectativas, la segunda realidad y el consejo) y la de ruedas (la primera realidad), que se va rodando
    { tipo: "prop", que: "silla", x: SX, y: SUELO, fondo: true, t0: -1, t1: ["r2", -0.01] },
    { tipo: "prop", que: "sillaRuedas", x: SX, y: SUELO, fondo: true, t0: ["r2", -0.01], t1: ["e3", -0.01], xk: [[0, 0], [["tenia", 0.1], 0], [["ruedas", 0.6], -440, "o"]] },
    { tipo: "prop", que: "silla", x: SX, y: SUELO, fondo: true, t0: ["e3", -0.01], t1: 99 },
    { tipo: "brillos", quien: "laura", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "brillos", quien: "laura", t0: "e3", t1: ["r3", -0.05] },
    { tipo: "gotas", quien: "laura", t0: "r2", t1: ["e3", -0.05] },
    { tipo: "gotas", quien: "laura", t0: "r3", t1: ["consejo", -0.05] },
    { tipo: "icono", x: H + 300, y: 1420, icono: "hand-palm", color: "#22C55E", size: 90, deco: true, t0: "manos", t1: ["bajo", -0.05] },
    { tipo: "icono", x: H + 300, y: 1420, icono: "arrow-fat-down", color: "#22C55E", size: 90, deco: true, t0: "bajo", t1: ["subo", -0.05] },
    { tipo: "icono", x: H + 300, y: 1420, icono: "arrow-fat-up", color: "#22C55E", size: 90, deco: true, t0: "subo", t1: ["r2", -0.05] },
    { tipo: "icono", x: SX - 150, y: 1420, icono: "warning", color: "#F59E0B", size: 90, tiembla: true, deco: true, t0: "ruedas", t1: ["e3", -0.05] },
    { tipo: "icono", x: H + 300, y: 1420, icono: "smiley-x-eyes", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: ["ruedas", 0.32], t1: ["e3", -0.05] },
    { tipo: "icono", x: H + 300, y: 1420, icono: "trophy", color: "#F59E0B", size: 90, deco: true, t0: "veinte", t1: ["r3", -0.05] },
    { tipo: "icono", x: H + 300, y: 1420, icono: "hourglass", color: "#6B7280", size: 90, tiembla: true, deco: true, t0: "al", t1: ["sentada", -0.05] },
    { tipo: "icono", x: H + 300, y: 1420, icono: "smiley-x-eyes", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: ["sentada", 0.3], t1: ["consejo", -0.05] },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1050, texto: "FONDOS EN UNA SILLA", icono: "chair", color: "#B8864B", t0: "hacer", t1: ["e2", -0.25], size: 54, w: 860 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "MANOS EN LA SILLA…", icono: "hand-palm", color: "#22C55E", t0: "manos", t1: ["bajo", -0.05], size: 48, w: 700 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…BAJO DESPACIO…", icono: "arrow-fat-down", color: "#22C55E", t0: "bajo", t1: ["y1", -0.05], size: 48, w: 640 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "…Y SUBO", icono: "arrow-fat-up", color: "#22C55E", t0: "y1", t1: ["uno", -0.05], size: 48, w: 400 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "¡UNO, DOS, TRES!", icono: "sparkle", color: "#22C55E", t0: "uno", t1: ["r2", -0.25], size: 48, w: 640 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "LA SILLA TENÍA…", icono: "chair", color: "#6B7280", t0: "la2", t1: ["ruedas", -0.05], size: 46, w: 600 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "…¡RUEDAS!", icono: "warning", color: "#EF4444", t0: "ruedas", t1: ["e3", -0.25], size: 46, w: 440 },
    { tipo: "pildora", x: P[0], y: PY_P, texto: "20 FONDOS SEGUIDOS", icono: "trophy", color: "#22C55E", t0: "veinte", t1: ["r3", -0.25], size: 48, w: 720 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "AL TERCERO…", icono: "hourglass", color: "#6B7280", t0: "al", t1: ["me", -0.05], size: 46, w: 500 },
    { tipo: "pildora", x: R[0], y: PY_R, texto: "…¡SENTADA EN EL SUELO!", icono: "smiley-x-eyes", color: "#EF4444", t0: "me", t1: ["consejo", -0.25], size: 46, w: 820 },
  ],
  tarjeta: {
    x: CX - 500, y: 725, w: 1000, t0: "consejo", hasta: "cuantos", cierra: ["cuantos", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "fija", icono: "lock-simple", color: "#16A34A", texto: "UNA SILLA FIJA", size: 54 },
      { t: "baja", icono: "arrow-fat-down", color: "#1D6BFF", texto: "BAJA DESPACIO", size: 54 },
      { t: "sin", icono: "hand-palm", color: "#F59E0B", texto: "SIN FORZAR", size: 54 },
    ],
  },
  cta: { t: ["cuantos", -0.25], siguenos: "comenta", x: CX, y: 902, titulo: "¿CUÁNTOS HACES TÚ?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡tres… y al suelo!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e2", "r2", "e3", "r3"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["manos", "pop-2", -18, "manos en la silla"],
    ...["uno", "dos", "tres"].map((k) => [k, "pop-3", -18, "¡uno, dos, tres!"]),
    [["tenia", 0.1], "whoosh-2", -18, "la silla empieza a rodar"],
    [["ruedas", 0.32], "golpe-madera", -14, "al suelo"],
    ["veinte", "campanilla", -16, "¡veinte!"],
    [["tercero", 0.42], "crujido", -18, "no puede más"],
    [["sentada", 0.3], "golpe-madera", -15, "sentada en el suelo"],
    ["consejo", "pop-1", -11, "consejo"],
    ["fija", "pop-2", -14, "fila"],
    ["baja", "pop-2", -14, "fila"],
    ["sin", "pop-2", -14, "fila"],
    [["cuantos", -0.3], "whoosh-3", -13, "llamada"],
    [["cuantos", 0.5], "golpe-madera", -18, "se sienta en el suelo"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
