// Vídeo viral 164: «Expectativa vs realidad: hacer saltos de tijera». Narración en primera persona (Laura).
// Expectativa: brazos arriba, piernas abiertas… ligera como una pluma (saltos limpios, al ritmo) / realidad: brazos
// arriba… piernas cerradas… ¡no coordino nada! (brazos y piernas cada uno a su aire). Expectativa: cincuenta seguidos
// (rápidos) / realidad: diez… y me falta el aire (se dobla, con las manos hacia las rodillas). Consejo: empieza despacio
// y coordina brazos y piernas (y lo hace, despacio). Sin promesas de salud: el consejo es solo de técnica.
// Un salto de tijera: la cadera sube 42 y baja (0,22 s); en el aire cambian brazos y piernas a la vez.
const X0 = 3400;
const SUELO = 1800;
const PIE0 = { L: 0, R: 0, kL: 0, kR: 0 };
const ABRE = { L: -22, R: 22, kL: 0, kR: 0 }; // piernas abiertas
const ARRIBA = { aL: 165, eL: 10, aR: 165, eR: 10 }; // brazos arriba
const ABAJO = { aL: 12, eL: 8, aR: 12, eR: 8 }; // brazos abajo
const SOLO_R = { aL: 12, eL: 8, aR: 165, eR: 10 }; // solo el derecho arriba
const SOLO_L = { aL: 165, eL: 10, aR: 12, eR: 8 }; // solo el izquierdo arriba
const RODILLAS = { aL: 6, eL: -12, aR: 6, eR: -12 }; // doblada, las manos hacia las rodillas
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X0, 1380, 0.95];
const P = [X0, 1345, 1.05]; // expectativa
const R = [X0, 1350, 1.12]; // realidad, más cerca
const CX = X0;
const PY = 1002, RY = 1010; // las píldoras, por encima de los brazos en alto
// los saltos: [palabra, segundos, brazos, piernas, altura]
const EXP1 = Array.from({ length: 8 }, (_, k) => ["brazos1", -0.05 + 0.45 * k, k % 2 ? ABAJO : ARRIBA, k % 2 ? PIE0 : ABRE, 42]);
const REA1 = [["brazos2", -0.05, ARRIBA, PIE0, 30], ["piernas2", -0.05, ABAJO, PIE0, 30],
  ["no", -0.05, ABAJO, ABRE, 30], ["no", 0.27, SOLO_R, PIE0, 30], ["no", 0.59, SOLO_L, ABRE, 30], ["no", 0.91, ABAJO, PIE0, 24]];
const EXP2 = Array.from({ length: 6 }, (_, k) => ["e2", 0.25 + 0.3 * k, k % 2 ? ABAJO : ARRIBA, k % 2 ? PIE0 : ABRE, 36]);
const REA2 = [["r2", 0.15, ARRIBA, ABRE, 26], ["diez", 0, ABAJO, PIE0, 18]];
const CONS = [["coordina", -0.05, ARRIBA, ABRE, 30], ["piernas3", -0.05, ABAJO, PIE0, 30]];
const SALTOS = [...EXP1, ...REA1, ...EXP2, ...REA2, ...CONS];
// claves de altura, pose y piernas a partir de los saltos (cada cambio, en el aire)
const yK = [[0, SUELO], ...SALTOS.flatMap(([w, d, , , h]) => [[[w, d], SUELO], [[w, d + 0.11], SUELO - h, "o"], [[w, d + 0.22], SUELO, "i"]])];
const cambios = (i, ini) => {
  let prev = ini;
  return SALTOS.flatMap((s) => { const k = [[[s[0], s[1]], prev], [[s[0], s[1] + 0.14], s[i], "io"]]; prev = s[i]; return k; });
};

export default {
  numero: 164,
  sinMarcador: true,
  ropa: { laura: { pantalon: "#7C6FE0" } }, // mallas claras para que se lean las piernas
  palabras: {
    hacer: ["hacer"], e1: ["Expectativa", 2], brazos1: ["brazos", 1], piernas1: ["piernas", 1], ligera: ["ligera"], pluma: ["pluma"],
    r1: ["Realidad", 2], brazos2: ["brazos", 2], piernas2: ["piernas", 2], no: ["no"], e2: ["Expectativa", 3], cincuenta: ["cincuenta"],
    r2: ["Realidad", 3], diez: ["diez"], y1: ["y", 1], falta: ["falta"], aire: ["aire"], consejo: ["Consejo"], empieza: ["empieza"],
    coordina: ["coordina"], piernas3: ["piernas", 3], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "saltos", "tijera", "brazos", "arriba", "piernas", "abiertas", "ligera", "pluma", "cerradas", "coordino",
    "nada", "cincuenta", "seguidos", "diez", "aire", "consejo", "empieza", "despacio", "coordina", "descoordinas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], P),
    ...plano("r1", ["e2", -0.01], R),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["consejo", -0.25], R),
    [["consejo", 0.2], CX, 1220, 0.95, "io3"],
    [["tu", -0.45], CX, 1220, 0.95, "s"],
    [["tu", -0.05], CX, 1180, 0.97, "io3"],
    [["fin", 0.5], CX, 1179, 0.99, "s"],
  ],
  sacudidas: [["no", 0.04, 2]],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, X0]],
      face: [[0, 1]],
      sinPasos: [[-1, 99]],
      y: yK,
      patas: [[0, PIE0], ...cambios(3, PIE0)],
      pose: [[0, ABAJO], ...cambios(2, ABAJO), [["falta", -0.1], ABAJO], [["falta", 0.2], RODILLAS, "io"], [["consejo", -0.01], RODILLAS],
        ["consejo", ABAJO, "step"]],
      lean: [[0, 0], [["falta", -0.1], 0], [["falta", 0.2], 12, "o"], [["consejo", -0.01], 12], ["consejo", 0, "step"]],
      agacha: [[0, 0], [["falta", -0.1], 0], [["falta", 0.2], 0.3, "o"], [["consejo", -0.01], 0.3], ["consejo", 0, "step"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["pluma", "sonrisa"], ["r1", "esfuerzo"], ["no", "miedo"], ["e2", "orgullo"], ["r2", "esfuerzo"],
        ["falta", "cansado"], ["consejo", "serio"], ["coordina", "sonrisa"], ["tu", "sonrisa"]],
      mira: [[0, 0.6, 0], ["no", 0.3, 0.8], ["e2", 0.6, 0], ["falta", 0.5, 0.6], ["consejo", 0.6, 0]],
      temblor: [[0, 0], [["no", 0], 0], [["no", 0.1], 0.5], [["e2", -0.01], 0.5], ["e2", 0, "step"]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X0 + 20, y: SUELO + 2, color: "#DB2777", fondo: true, t0: -1 },
    { tipo: "brillos", quien: "laura", t0: "e1", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "laura", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "laura", t0: "no", t1: ["e2", -0.05] },
    { tipo: "gotas", quien: "laura", t0: "diez", t1: ["consejo", -0.05] },
    { tipo: "icono", x: X0 + 240, y: 1300, icono: "feather", color: "#A78BFA", size: 90, tiembla: true, deco: true, t0: "pluma", t1: ["r1", -0.05] },
    { tipo: "icono", x: X0 + 240, y: 1300, icono: "shuffle", color: "#EF4444", size: 90, tiembla: true, deco: true, t0: "no", t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 - 240, y: 1300, icono: "question", color: "#F59E0B", size: 80, tiembla: true, deco: true, t0: "no", t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 + 240, y: 1300, icono: "lightning", color: "#F59E0B", size: 90, deco: true, t0: "cincuenta", t1: ["r2", -0.05] },
    { tipo: "icono", x: X0 + 230, y: 1330, icono: "wind", color: "#38BDF8", size: 90, tiembla: true, deco: true, t0: "aire", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1050, texto: "SALTOS DE TIJERA", icono: "arrows-out-line-horizontal", color: "#DB2777", t0: "hacer", t1: ["e1", -0.25], size: 56, w: 760 },
    { tipo: "pildora", x: P[0], y: PY, texto: "BRAZOS ARRIBA…", icono: "arrow-fat-up", color: "#22C55E", t0: "brazos1", t1: ["piernas1", -0.05], size: 46, w: 560 },
    { tipo: "pildora", x: P[0], y: PY, texto: "…PIERNAS ABIERTAS…", icono: "arrows-out-line-horizontal", color: "#22C55E", t0: "piernas1", t1: ["ligera", -0.05], size: 46, w: 700 },
    { tipo: "pildora", x: P[0], y: PY, texto: "…¡LIGERA COMO UNA PLUMA!", icono: "feather", color: "#A78BFA", t0: "ligera", t1: ["r1", -0.25], size: 46, w: 860 },
    { tipo: "pildora", x: R[0], y: RY, texto: "BRAZOS ARRIBA…", icono: "arrow-fat-up", color: "#6B7280", t0: "brazos2", t1: ["piernas2", -0.05], size: 44, w: 540 },
    { tipo: "pildora", x: R[0], y: RY, texto: "…PIERNAS CERRADAS…", icono: "arrows-in-line-horizontal", color: "#6B7280", t0: "piernas2", t1: ["no", -0.05], size: 44, w: 680 },
    { tipo: "pildora", x: R[0], y: RY, texto: "¡NO COORDINO NADA!", icono: "shuffle", color: "#EF4444", t0: "no", t1: ["e2", -0.25], size: 44, w: 660 },
    { tipo: "pildora", x: P[0], y: PY, texto: "50 SEGUIDOS", icono: "lightning", color: "#22C55E", t0: "cincuenta", t1: ["r2", -0.25], size: 46, w: 480 },
    { tipo: "pildora", x: R[0], y: RY, texto: "DIEZ…", icono: "hourglass", color: "#6B7280", t0: "diez", t1: ["y1", -0.05], size: 44, w: 300 },
    { tipo: "pildora", x: R[0], y: RY, texto: "…Y ME FALTA EL AIRE", icono: "wind", color: "#EF4444", t0: "y1", t1: ["consejo", -0.25], size: 44, w: 700 },
  ],
  tarjeta: {
    x: CX - 500, y: 725, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "empieza", icono: "hourglass", color: "#16A34A", texto: "EMPIEZA DESPACIO", size: 54 },
      { t: "coordina", icono: "arrows-out-line-horizontal", color: "#1D6BFF", texto: "COORDINA BRAZOS Y PIERNAS", size: 50 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 902, titulo: "¿TE DESCOORDINAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡mis brazos van por libre!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ...EXP1.filter((_, k) => k % 2 === 0).map(([w, d]) => [[w, d + 0.22], "pop-2", -21, "aterriza"]),
    ["pluma", "campanilla", -16, "¡ligera!"],
    ...REA1.map(([w, d]) => [[w, d + 0.22], "golpe-madera", -20, "aterriza de golpe"]),
    ["no", "boing", -16, "¡no coordino nada!"],
    ["cincuenta", "campanilla", -16, "50 seguidos"],
    [["falta", 0.2], "whoosh-1", -19, "se dobla"],
    ["consejo", "pop-1", -11, "consejo"],
    ["empieza", "pop-2", -14, "fila"],
    ["coordina", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
