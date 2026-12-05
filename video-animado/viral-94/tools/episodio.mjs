// Vídeo viral 94: «Expectativa vs realidad: tu primera clase de yoga». Narración en primera persona (el flaco).
// Expectativa: la postura del árbol, firme y en calma / realidad: dos segundos… y a la pata coja por toda la sala.
// Expectativa: se toca los pies con las manos / realidad: llega a las rodillas (mientras Marta, la monitora, lo hace perfecto).
// Consejo: no te compares, respira y ve a tu ritmo. Sin promesas de salud.
// Usa las piernas a mano del motor («patas») y «sinPasos» para saltar a la pata coja sin andar.
const X = 3600; // el flaco, en su esterilla
const MX = 4250; // Marta, la monitora, delante de la clase
const SUELO = 1800, ALTO = 1752;
const PIE0 = { L: 0, R: 0, kL: 0, kR: 0 };
const ARBOL = { L: 0, R: 58, kL: 0, kR: 125 }; // la pierna de delante doblada, el pie en la otra rodilla
const COJA = { L: 0, R: 34, kL: 0, kR: 96 };
const PIES = { aL: -80, eL: 0, aR: 80, eR: 0 }; // con el tronco doblado, los brazos caen hasta los pies
const RODILLAS = { aL: -24, eL: 4, aR: 40, eR: 4 }; // brazoL gira al revés que brazoR
const AGITA1 = { aL: 128, eL: 34, aR: 62, eR: -24 };
const AGITA2 = { aL: 62, eL: -24, aR: 128, eR: 34 };
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [3850, 1390, 0.9];
const E1 = [X, 1340, 1.05];
const R1 = [3830, 1400, 0.92];
const E2 = [3650, 1340, 1.05];
const R2 = [3900, 1400, 1.0];
const CX = 3850;
// saltos a la pata coja: de «pata» −0,3 s a «sala» +0,45 s, uno cada 0,24 s
const P = 0.24, H0 = -0.3, NS = 8;
const SALTOS = Array.from({ length: NS }, (_, k) => H0 + k * P);
const DE = (o) => ["pata", o];

export default {
  numero: 94,
  sinMarcador: true,
  palabras: {
    tu: ["tu"], clase: ["clase"], e1: ["Expectativa", 2], postura: ["postura"], firme: ["firme"], r1: ["Realidad", 2], dos: ["dos"], pata: ["pata"],
    sala: ["sala"], e2: ["Expectativa", 3], toco: ["toco"], pies: ["pies"], r2: ["Realidad", 3], llego: ["llego"], rodillas: ["rodillas"],
    consejo: ["Consejo"], compares: ["compares"], respira: ["respira"], ritmo: ["ritmo"], que: ["Qué"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "yoga", "postura", "arbol", "firme", "calma", "dos", "segundos", "pata", "coja", "sala", "pies", "manos", "rodillas",
    "consejo", "compares", "respira", "ritmo", "resiste", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], E1),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], E2),
    ...plano("r2", ["consejo", -0.25], R2),
    [["consejo", 0.2], CX, 1250, 0.95, "io3"],
    [["que", -0.45], CX, 1250, 0.95, "s"],
    [["que", -0.05], CX, 1150, 0.97, "io3"],
    [["fin", 0.5], CX, 1149, 0.99, "s"],
  ],

  actores: {
    flaco: {
      x: [[0, X], [DE(H0), X], [DE(0.55), 3410, "io"], [DE(1.45), 3790, "io"], [["e2", -0.01], 3790], ["e2", X, "step"]],
      sinPasos: [[DE(H0), ["e2", 0]]],
      face: [[0, 1], [DE(H0 + 0.05), -1], [DE(0.6), 1]],
      y: [[0, SUELO], ...SALTOS.flatMap((o) => [[DE(o), SUELO], [DE(o + P / 2), ALTO, "o"], [DE(o + P), SUELO, "i"]])],
      patas: [[0, PIE0], [["postura", 0], PIE0], [["postura", 0.35], ARBOL, "back"], [["r1", -0.01], ARBOL], [["r1", 0], PIE0, "step"],
        [["dos", 0], PIE0], [["dos", 0.3], ARBOL, "io"], [DE(H0 - 0.1), ARBOL], [DE(H0 + 0.05), COJA, "io"], [["sala", 0.45], COJA], [["sala", 0.65], PIE0, "io"]],
      pose: [[0, "reposo"], [["postura", 0], "reposo"], [["postura", 0.35], "arriba", "back"], [["r1", -0.01], "arriba"], [["r1", 0], "reposo", "step"],
        [["dos", 0], "reposo"], [["dos", 0.3], "arriba", "io"], [DE(H0 - 0.1), "arriba"],
        ...SALTOS.map((o, k) => [DE(o + 0.1), k % 2 ? AGITA2 : AGITA1, "io"]), [["sala", 0.65], "reposo", "io"],
        [["e2", 0], "reposo", "step"], [["toco", 0], "reposo"], [["toco", 0.45], PIES, "io"], [["r2", -0.01], PIES], [["r2", 0], "reposo", "step"],
        [["llego", 0], "reposo"], [["llego", 0.4], RODILLAS, "io"], [["consejo", -0.02], RODILLAS], [["consejo", 0.25], "reposo", "io"]],
      lean: [[0, 0], [["dos", 0.3], 0], ...Array.from({ length: 5 }, (_, k) => [["dos", 0.5 + k * 0.22], k % 2 ? -8 : 8, "io"]), [DE(H0), 0, "io"],
        [["e2", 0], 0, "step"], [["toco", 0], 0], [["toco", 0.45], 78, "io"], [["r2", -0.01], 78], [["r2", 0], 0, "step"],
        [["llego", 0], 0], [["llego", 0.4], 32, "io"], [["consejo", -0.02], 32], [["consejo", 0.25], 0, "io"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["firme", "dormido"], ["r1", "neutro"], ["dos", "esfuerzo"], ["pata", "miedo"], [["sala", 0.5], "pena"],
        ["e2", "orgullo"], ["r2", "neutro"], ["llego", "esfuerzo"], ["rodillas", "pena"], ["consejo", "sonrisa"]],
      ojos: [[0, 1], [["firme", 0], 1], [["firme", 0.25], 0.15], [["r1", -0.01], 0.15], [["r1", 0], 1, "step"]],
      mira: [[0, 0.6, 0], ["e1", 0.5, -0.1], ["r1", 0.6, 0], ["pata", 0.4, 0.3], ["e2", 0.5, 0], ["toco", 0.6, 0.6], ["r2", 0.6, 0], ["llego", 0.5, 0.5], ["consejo", 0.5, 0.1]],
      temblor: [[0, 0], [["dos", 0.3], 0], [["dos", 0.4], 0.45], [DE(H0), 0.45], [DE(H0 + 0.05), 0], [["llego", 0.4], 0], [["llego", 0.5], 0.5], [["consejo", -0.02], 0.5], ["consejo", 0]],
    },
    marta: {
      x: [[0, MX]],
      face: [[0, -1]],
      patas: [[0, PIE0], [["dos", 0], PIE0], [["dos", 0.35], ARBOL, "io"], [["e2", -0.01], ARBOL], ["e2", PIE0, "step"]],
      pose: [[0, "reposo"], [["dos", 0], "reposo"], [["dos", 0.35], "arriba", "io"], [["e2", -0.01], "arriba"], ["e2", "reposo", "step"],
        [["llego", -0.2], "reposo"], [["llego", 0.25], PIES, "io"], [["consejo", -0.02], PIES], [["consejo", 0.25], "reposo", "io"]],
      lean: [[0, 0], [["llego", -0.2], 0], [["llego", 0.25], 78, "io"], [["consejo", -0.02], 78], [["consejo", 0.25], 0, "io"]],
      gesto: [[0, "sonrisa"], ["dos", "dormido"], ["e2", "sonrisa"], ["llego", "dormido"], ["consejo", "sonrisa"]],
      ojos: [[0, 1], [["dos", 0.2], 1], [["dos", 0.45], 0.15], [["e2", -0.01], 0.15], ["e2", 1, "step"]],
      mira: [[0, 0.6, 0], ["consejo", 0.5, 0.1]],
      oculto: [["e1", "r1"], ["e2", "r2"]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X, y: SUELO + 2, fondo: true, t0: -1 },
    { tipo: "prop", que: "esterillaYoga", x: MX, y: SUELO + 2, color: "#22C55E", fondo: true, t0: -1, t1: ["e1", -0.01] },
    { tipo: "prop", que: "esterillaYoga", x: MX, y: SUELO + 2, color: "#22C55E", fondo: true, t0: "r1", t1: ["e2", -0.01] },
    { tipo: "prop", que: "esterillaYoga", x: MX, y: SUELO + 2, color: "#22C55E", fondo: true, t0: "r2" },
    { tipo: "brillos", quien: "flaco", t0: "postura", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "flaco", t0: "toco", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "pata", t1: ["e2", -0.05] },
    { tipo: "gotas", quien: "flaco", t0: "llego", t1: ["consejo", -0.1] },
    { tipo: "pildora", x: W[0], y: 950, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["tu", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 950, texto: "TU 1ª CLASE DE YOGA", icono: "flower-lotus", color: "#D946EF", t0: "tu", t1: ["e1", -0.25], size: 54, w: 820 },
    { tipo: "pildora", x: E1[0], y: 960, texto: "POSTURA DEL ÁRBOL", icono: "tree", color: "#22C55E", t0: "postura", t1: ["firme", -0.05], size: 48, w: 720 },
    { tipo: "pildora", x: E1[0], y: 960, texto: "FIRME Y EN CALMA", icono: "flower-lotus", color: "#D946EF", t0: "firme", t1: ["r1", -0.25], size: 48, w: 680 },
    { tipo: "pildora", x: R1[0], y: 970, texto: "2 SEGUNDOS…", icono: "timer", color: "#6B7280", t0: "dos", t1: ["pata", -0.05], size: 52, w: 520 },
    { tipo: "pildora", x: R1[0], y: 970, texto: "¡A LA PATA COJA!", icono: "warning", color: "#EF4444", t0: "pata", t1: ["e2", -0.25], size: 52, w: 660 },
    { tipo: "pildora", x: E2[0], y: 960, texto: "TOCAR LOS PIES", icono: "hand-palm", color: "#D946EF", t0: "toco", t1: ["r2", -0.25], size: 48, w: 620 },
    { tipo: "pildora", x: R2[0], y: 1000, texto: "HASTA LAS RODILLAS", icono: "ruler", color: "#EF4444", t0: "rodillas", t1: ["consejo", -0.25], size: 48, w: 760 },
  ],
  tarjeta: {
    x: CX - 500, y: 710, w: 1000, t0: "consejo", hasta: "que", cierra: ["que", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "compares", icono: "users-three", color: "#6B7280", texto: "NO TE COMPARES", size: 52 },
      { t: "respira", icono: "wind", color: "#1D6BFF", texto: "RESPIRA", size: 52 },
      { t: "ritmo", icono: "timer", color: "#22C55E", texto: "VE A TU RITMO", size: 52 },
    ],
  },
  cta: { t: ["que", -0.25], siguenos: "comenta", x: CX, y: 872, titulo: "¿CUÁL SE TE RESISTE?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡el árbol, siempre!" },

  sfx: [
    ["tu", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    ["postura", "campanilla", -16, "el árbol"],
    ["firme", "pop-2", -15, "firme y en calma"],
    ["dos", "pop-3", -15, "2 segundos"],
    ...SALTOS.map((o) => [DE(o + P / 2), "click-2", -22, "salto"]),
    ["pata", "boing", -14, "a la pata coja"],
    ["toco", "campanilla", -16, "tocar los pies"],
    ["rodillas", "boing", -15, "hasta las rodillas"],
    ["consejo", "pop-1", -11, "consejo"],
    ["compares", "pop-2", -14, "fila"],
    ["respira", "pop-2", -14, "fila"],
    ["ritmo", "pop-2", -14, "fila"],
    [["que", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
