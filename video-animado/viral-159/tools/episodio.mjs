// Vídeo viral 159: «Expectativa vs realidad: hacer zancadas». Narración en primera persona (Laura).
// Expectativa: paso largo, bajo despacio… perfecto / realidad: paso largo… y me tambaleo como en un barco.
// Expectativa: diez con cada pierna (alterna rápido y limpio) / realidad: ¿esta era la derecha… o la izquierda? (levanta
// una rodilla, luego la otra, con interrogaciones). Consejo: mira al frente y baja despacio, sin prisa (y lo hace).
// Sin promesas de salud. La zancada son las piernas a mano («patas»): la de delante con el muslo casi horizontal y la
// tibia vertical, la de atrás con el muslo casi vertical y la tibia hacia atrás; la cadera baja 110.
const X0 = 3400;
const SUELO = 1800;
const ABAJO = SUELO + 110; // en la zancada, la cadera baja 110
const PIE0 = { L: 0, R: 0, kL: 0, kR: 0 };
const ZR = { L: -15, kL: 75, R: 85, kR: 90 }; // zancada con la derecha delante
const ZL = { L: 85, kL: 90, R: -15, kR: 75 }; // zancada con la izquierda delante
const RODR = { L: 0, kL: 0, R: 70, kR: 80 }; // levanta la rodilla derecha
const RODL = { L: 70, kL: 80, R: 0, kR: 0 }; // levanta la izquierda
const BALANCE = { aL: 80, eL: 0, aR: 80, eR: 0 }; // los brazos en cruz para no caerse
const plano = (desde, hasta, [x, y, z], primero = false) => [
  [desde, x, y, z, primero ? undefined : "step"],
  [hasta, x, y + (z > 1.1 ? -4 : 0), z * 1.04, "s"],
];
const W = [X0, 1450, 0.95];
const P = [X0, 1440, 1.05]; // de cuerpo entero, con sitio arriba para las píldoras
const R1 = [X0, 1470, 1.2]; // el barco
const CX = X0;
const PY = 1088; // las píldoras, por encima de la cabeza
// el barco: la cadera y el tronco se mecen (de «tambaleo» a «expectativa 3»)
const MECE = [0, 0.32, 0.64, 0.96, 1.28, 1.6];
// diez con cada pierna: derecha, izquierda, derecha (rápido y limpio)
const DIEZ = [["diez", ZR], ["cada", ZL], ["pierna", ZR]];

export default {
  numero: 159,
  sinMarcador: true,
  ropa: { laura: { pantalon: "#7C6FE0" } }, // mallas claras para que se lean las piernas en la zancada
  palabras: {
    hacer: ["hacer"], e1: ["Expectativa", 2], paso1: ["paso", 1], bajo: ["bajo"], despacio: ["despacio", 1], perfecto: ["perfecto"], r1: ["Realidad", 2], paso2: ["paso", 2], largo: ["largo", 2],
    y1: ["y", 1], tambaleo: ["tambaleo"], como: ["como"], barco: ["barco"], e2: ["Expectativa", 3], diez: ["diez"], cada: ["cada"],
    pierna: ["pierna"], r2: ["Realidad", 3], esta: ["esta"], derecha: ["derecha"], o: ["o"], izquierda: ["izquierda"], consejo: ["Consejo"],
    mira: ["mira"], baja: ["baja"], prisa: ["prisa"], tu: ["Tú"], comenta: ["Comenta"], fin: ["Comenta", 1, "fin"],
  },
  clave: ["expectativa", "realidad", "zancadas", "paso", "largo", "bajo", "despacio", "perfecto", "tambaleo", "barco", "diez", "pierna",
    "derecha", "izquierda", "consejo", "mira", "frente", "baja", "prisa", "tambaleas", "comenta"],

  cam: [
    ...plano(0, ["e1", -0.01], W, true),
    ...plano("e1", ["r1", -0.01], P),
    ...plano("r1", ["e2", -0.01], R1),
    ...plano("e2", ["r2", -0.01], P),
    ...plano("r2", ["consejo", -0.25], P),
    [["consejo", 0.2], CX, 1330, 0.95, "io3"],
    [["tu", -0.45], CX, 1330, 0.95, "s"],
    [["tu", -0.05], CX, 1180, 0.97, "io3"],
    [["fin", 0.5], CX, 1179, 0.99, "s"],
  ],
  sacudidas: [[["barco", 0.1], 0.04, 2]],

  actores: {
    laura: {
      m: 0.1,
      x: [[0, X0], [["tambaleo", 0], X0], ...MECE.map((d, k) => [["tambaleo", d + 0.16], X0 + (k % 2 ? -16 : 16), "io"]), [["e2", -0.01], X0], ["e2", X0, "step"]],
      face: [[0, 1]],
      sinPasos: [[-1, 99]],
      y: [[0, SUELO],
        [["paso1", 0], SUELO], [["despacio", 0.3], ABAJO, "io"], [["r1", -0.01], ABAJO], ["r1", SUELO, "step"],
        [["paso2", 0], SUELO], [["largo", 0.2], ABAJO, "io"], [["e2", -0.01], ABAJO], ["e2", SUELO, "step"],
        ...DIEZ.flatMap(([w]) => [[[w, 0], SUELO], [[w, 0.14], ABAJO, "io"], [[w, 0.28], SUELO, "io"]]),
        [["mira", 0], SUELO], [["baja", 0], SUELO], [["prisa", 0.2], ABAJO, "io"], [["tu", -0.3], ABAJO], [["tu", 0.1], SUELO, "io"]],
      patas: [[0, PIE0],
        [["paso1", 0], PIE0], [["despacio", 0.3], ZR, "io"], [["r1", -0.01], ZR], ["r1", PIE0, "step"],
        [["paso2", 0], PIE0], [["largo", 0.2], ZR, "io"], [["e2", -0.01], ZR], ["e2", PIE0, "step"],
        ...DIEZ.flatMap(([w, z]) => [[[w, 0], PIE0], [[w, 0.14], z, "io"], [[w, 0.28], PIE0, "io"]]),
        [["esta", -0.1], PIE0], [["esta", 0.15], RODR, "io"], [["o", -0.1], RODR], [["o", 0.1], PIE0, "io"], [["izquierda", -0.05], PIE0],
        [["izquierda", 0.2], RODL, "io"], [["consejo", -0.01], RODL], ["consejo", PIE0, "step"],
        [["baja", 0], PIE0], [["prisa", 0.2], ZR, "io"], [["tu", -0.3], ZR], [["tu", 0.1], PIE0, "io"]],
      lean: [[0, 0], [["tambaleo", 0], 0], ...MECE.map((d, k) => [["tambaleo", d + 0.16], k % 2 ? 10 : -10, "io"]), [["e2", -0.01], 0], ["e2", 0, "step"]],
      pose: [[0, "reposo"], [["tambaleo", -0.05], "reposo"], [["tambaleo", 0.12], BALANCE, "io"], [["e2", -0.01], BALANCE], ["e2", "reposo", "step"],
        [["r2", -0.01], "reposo"], ["r2", "suplica", "step"], [["consejo", -0.01], "suplica"], ["consejo", "reposo", "step"]],
      gesto: [[0, "sonrisa"], ["e1", "orgullo"], ["perfecto", "sonrisa"], ["r1", "neutro"], ["tambaleo", "miedo"], ["e2", "orgullo"], ["r2", "ceja"],
        ["izquierda", "pena"], ["consejo", "serio"], ["baja", "esfuerzo"], ["tu", "sonrisa"]],
      mira: [[0, 0.6, 0], ["tambaleo", 0.6, 0.3], ["e2", 0.6, 0], ["esta", 0.3, 1], ["o", -0.3, 1], ["consejo", 0.6, 0], ["mira", 1, 0]],
      temblor: [[0, 0], [["tambaleo", 0], 0], [["tambaleo", 0.1], 0.6], [["e2", -0.01], 0.6], ["e2", 0, "step"]],
    },
  },

  objetos: [
    { tipo: "pared", x: 1900, w: 2800, t0: -1 },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#F2C230", t0: -1, nivel: [[0, 0], [["e1", -0.01], 0], ["e1", 0.14], [["r1", -0.01], 0.14], ["r1", 0], [["e2", -0.01], 0], ["e2", 0.14], [["r2", -0.01], 0.14], ["r2", 0]] },
    { tipo: "oscuro", x: 1900, w: 2800, color: "#0B1630", t0: -1, nivel: [[0, 0], [["r1", -0.01], 0], ["r1", 0.3], [["e2", -0.01], 0.3], ["e2", 0], [["r2", -0.01], 0], ["r2", 0.3], [["consejo", -0.3], 0.3], ["consejo", 0]] },
    { tipo: "prop", que: "esterillaYoga", x: X0 + 20, y: SUELO + 2, color: "#DB2777", fondo: true, t0: -1 },
    { tipo: "brillos", quien: "laura", t0: "e1", t1: ["r1", -0.05] },
    { tipo: "brillos", quien: "laura", t0: "e2", t1: ["r2", -0.05] },
    { tipo: "gotas", quien: "laura", t0: "tambaleo", t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 + 230, y: 1330, icono: "medal", color: "#F59E0B", size: 80, deco: true, t0: "perfecto", t1: ["r1", -0.05] },
    { tipo: "icono", x: X0 + 240, y: 1330, icono: "boat", color: "#38BDF8", size: 90, tiembla: true, deco: true, t0: "barco", t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 - 240, y: 1380, icono: "waves", color: "#38BDF8", size: 80, tiembla: true, deco: true, t0: "tambaleo", t1: ["e2", -0.05] },
    { tipo: "icono", x: X0 + 200, y: 1330, icono: "question", color: "#F59E0B", size: 80, tiembla: true, deco: true, t0: "esta", t1: ["consejo", -0.05] },
    { tipo: "icono", x: X0 - 200, y: 1330, icono: "question", color: "#F59E0B", size: 80, tiembla: true, deco: true, t0: "o", t1: ["consejo", -0.05] },
    { tipo: "pildora", x: W[0], y: 1050, texto: "EXPECTATIVA VS REALIDAD", icono: "sparkle", color: "#1D6BFF", t0: -1, t1: ["hacer", -0.05], size: 54, w: 990 },
    { tipo: "pildora", x: W[0], y: 1050, texto: "HACER ZANCADAS", icono: "sneaker-move", color: "#DB2777", t0: "hacer", t1: ["e1", -0.25], size: 56, w: 700 },
    { tipo: "pildora", x: P[0], y: PY, texto: "PASO LARGO…", icono: "sneaker-move", color: "#22C55E", t0: "paso1", t1: ["bajo", -0.05], size: 44, w: 480 },
    { tipo: "pildora", x: P[0], y: PY, texto: "…BAJO DESPACIO…", icono: "hourglass", color: "#22C55E", t0: "bajo", t1: ["perfecto", -0.05], size: 44, w: 610 },
    { tipo: "pildora", x: P[0], y: PY, texto: "…¡PERFECTO!", icono: "medal", color: "#F59E0B", t0: "perfecto", t1: ["r1", -0.25], size: 44, w: 480 },
    { tipo: "pildora", x: R1[0], y: 1195, texto: "PASO LARGO…", icono: "sneaker-move", color: "#6B7280", t0: "paso2", t1: ["y1", -0.05], size: 40, w: 440 },
    { tipo: "pildora", x: R1[0], y: 1195, texto: "…Y ME TAMBALEO…", icono: "waves", color: "#6B7280", t0: "y1", t1: ["como", -0.05], size: 40, w: 560 },
    { tipo: "pildora", x: R1[0], y: 1195, texto: "…¡COMO EN UN BARCO!", icono: "boat", color: "#EF4444", t0: "como", t1: ["e2", -0.25], size: 40, w: 660 },
    { tipo: "pildora", x: P[0], y: PY, texto: "DIEZ CON CADA PIERNA", icono: "sneaker-move", color: "#22C55E", t0: "diez", t1: ["r2", -0.25], size: 44, w: 740 },
    { tipo: "pildora", x: P[0], y: PY, texto: "¿ESTA ERA LA DERECHA…", icono: "question", color: "#6B7280", t0: "esta", t1: ["o", -0.05], size: 44, w: 760 },
    { tipo: "pildora", x: P[0], y: PY, texto: "…O LA IZQUIERDA?", icono: "question", color: "#EF4444", t0: "o", t1: ["consejo", -0.25], size: 44, w: 610 },
  ],
  tarjeta: {
    x: CX - 500, y: 790, w: 1000, t0: "consejo", hasta: "tu", cierra: ["tu", -0.5], titulo: "CONSEJO", iconoTitulo: "lightbulb",
    filas: [
      { t: "mira", icono: "eye", color: "#1D6BFF", texto: "MIRA AL FRENTE", size: 54 },
      { t: "baja", icono: "hourglass", color: "#16A34A", texto: "BAJA DESPACIO, SIN PRISA", size: 50 },
    ],
  },
  cta: { t: ["tu", -0.25], siguenos: "comenta", x: CX, y: 902, titulo: "¿TE TAMBALEAS?", icono: "chat-circle-dots", boton: ["ENVIAR", "ENVIADO"], ejemplo: "¡como un barco!" },

  sfx: [
    ["hacer", "pop-1", -13, "título"],
    ...["e1", "r1", "e2", "r2"].map((k) => [k, "whoosh-3", -18, "corte"]),
    [["despacio", 0.3], "whoosh-1", -20, "baja despacio"],
    ["perfecto", "campanilla", -16, "¡perfecto!"],
    [["largo", 0.2], "golpe-madera", -18, "baja de golpe"],
    ...MECE.filter((_, k) => k % 2 === 0).map((d) => [["tambaleo", d + 0.16], "whoosh-2", -20, "se mece"]),
    ["barco", "boing", -16, "como un barco"],
    ...DIEZ.map(([w]) => [[w, 0.14], "pop-2", -19, "zancada"]),
    ["esta", "pop-3", -17, "¿derecha?"],
    ["izquierda", "pop-3", -16, "¿izquierda?"],
    ["consejo", "pop-1", -11, "consejo"],
    ["mira", "pop-2", -14, "fila"],
    ["baja", "pop-2", -14, "fila"],
    [["tu", -0.3], "whoosh-3", -13, "llamada"],
    [["comenta", 0.1], "pop-1", -13, "la mano"],
    [["comenta", 0.25], "click-1", -8, "ENVIAR"],
  ],
};
